import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

import ts from 'typescript';

import {
  baseline,
  catalog,
  compare,
  componentName,
  object,
  related,
  summarize,
  reverseDependencies,
  impactOf,
} from './shadcn-review';

const read = (path: string) => readFileSync(path, 'utf8');
const json = (path: string): unknown => JSON.parse(read(path));
const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    baseline: { type: 'string', default: 'docs/reference/shadcn-reviews/2026-12-30/review.json' },
    offline: { type: 'string' },
    item: { type: 'string', multiple: true },
    json: { type: 'boolean' },
    all: { type: 'boolean' },
    check: { type: 'boolean' },
    snapshot: { type: 'boolean' },
  },
});
if (values.snapshot && values.check) throw new Error('Choose either --check or --snapshot');
const registry = 'https://ui.shadcn.com/r';
const style = componentName(object(json('packages/ui-web/components.json')).style);
const record = object(json(values.baseline));
if (record.registry !== registry || record.style !== style)
  throw new Error('Review registry or style differs from packages/ui-web/components.json');
const previous = baseline(record);
const selected = (values.item ?? []).map(componentName);
const web = new Set(
  readdirSync('packages/ui-web/src')
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => f.slice(0, -4)),
);
const consumers = reverseDependencies(catalog(object(json('packages/ui-web/registry.json')).items, true));
const nativeConsumers = reverseDependencies(catalog(object(json('packages/ui-native/registry.json')).items, true));
const native = new Set<string>();
const barrel = ts.createSourceFile('index.ts', read('packages/ui-native/src/index.ts'), ts.ScriptTarget.Latest);
for (const node of barrel.statements) {
  if (
    !ts.isExportDeclaration(node) ||
    node.isTypeOnly ||
    !node.moduleSpecifier ||
    !ts.isStringLiteral(node.moduleSpecifier)
  )
    continue;
  if (
    node.exportClause &&
    ts.isNamedExports(node.exportClause) &&
    !node.exportClause.elements.some((el) => !el.isTypeOnly)
  )
    continue;
  if (node.moduleSpecifier.text.startsWith('./')) native.add(node.moduleSpecifier.text.slice(2));
}
const protectedNames = new Set(
  Array.from(read('docs/reference/shadcn-preserve.md').matchAll(/^- `([\w-]+)\.tsx`/gm), (match) => match[1]),
);
if (!protectedNames.size) throw new Error('Missing protected component list');

async function get(name?: string): Promise<unknown> {
  if (values.offline !== undefined) return json(join(values.offline, (name ?? 'index') + '.json'));
  const url = name ? registry + '/styles/' + style + '/' + name + '.json' : registry + '/index.json';
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(url + ' HTTP ' + response.status);
  return response.json();
}

const list = (names: string[]) => names.join(', ') || 'none';
async function run() {
  const current = catalog(await get());
  const added = [...current.keys()].filter((name) => !previous.names.includes(name));
  const removed = previous.names.filter((name) => !current.has(name));
  const collisions = [...protectedNames].filter((name) => current.has(name));
  const retry = Array.isArray(record.unknown) ? record.unknown.map(componentName) : [];
  const queue = new Set([...previous.samples.keys(), ...retry, ...added, ...selected]);
  if (values.all) for (const name of current.keys()) queue.add(name);
  const samples = new Map<string, unknown>();
  const items = [];
  for (const name of queue) {
    if (!current.has(name) && previous.names.includes(name)) continue;
    const before = previous.samples.get(name);
    try {
      if (!current.has(name)) throw new Error('Requested item absent from catalog');
      const raw = await get(name);
      const after = summarize(name, raw);
      if (values.snapshot) samples.set(name, { files: after.files, item: raw });
      current.set(name, after.registryDependencies);
      items.push({ name, ...compare(before, after), before, after });
    } catch (error) {
      items.push({ name, status: 'unknown', error: String(error) });
      process.exitCode = 1;
    }
  }
  const reverse = reverseDependencies(current);
  const reviews = items.map((item) => {
    const dependencies = related(item.name, current);
    const affected = [item.name, ...dependencies];
    const nativeReview = affected.filter((name) => native.has(name));
    return {
      ...item,
      dependencies,
      unresolved: dependencies.filter((name) => !current.has(name)),
      webSource: web.has(item.name),
      localDependents: related(item.name, consumers),
      dependencyImpact: impactOf(affected, consumers),
      nativeDependents: impactOf(nativeReview, nativeConsumers),
      upstreamDependents: related(item.name, reverse),
      localWeb: affected.filter((name) => web.has(name)),
      protected: affected.filter((name) => protectedNames.has(name)),
      nativeReview,
      needsDecision: !native.has(item.name),
    };
  });
  const unsampled = [...current.keys()].filter((name) => !queue.has(name));
  const unknown = reviews.filter((item) => item.status === 'unknown').map((item) => item.name);
  if (values.snapshot) {
    if (unknown.some((name) => previous.samples.has(name)))
      throw new Error('Cannot capture a previously sampled item: ' + unknown.join(', '));
    console.log(
      JSON.stringify(
        {
          registry,
          style,
          cli: record.cli,
          retrieved: new Date().toISOString().slice(0, 10),
          catalog: [...current.keys()].toSorted(),
          unknown,
          samples: Object.fromEntries(samples),
        },
        null,
        2,
      ),
    );
    if (unknown.length) console.error('Incomplete candidate. Unknown sources: ' + list(unknown));
    return;
  }
  const changed = reviews.filter((item) => item.status === 'changed').map((item) => item.name);
  const unreviewed = reviews.filter((item) => item.status === 'unreviewed').map((item) => item.name);
  const needsReview = Boolean(added.length || removed.length || changed.length || unreviewed.length);
  if (values.check && needsReview && !unknown.length) process.exitCode = 2;
  const report = {
    changed,
    unreviewed,
    needsReview,
    registry,
    style,
    reviewedAt: new Date().toISOString(),
    source: values.offline === undefined ? 'live' : 'offline',
    baseline: record.retrieved,
    previewCli: record.cli,
    catalogSize: current.size,
    unknown,
    sampled: current.size - unsampled.length - unknown.filter((name) => current.has(name)).length,
    removedImpact: removed.map((name) => ({
      name,
      web: web.has(name),
      native: native.has(name),
      protected: protectedNames.has(name),
      localDependents: related(name, consumers),
      nativeDependents: related(name, nativeConsumers),
    })),
    added,
    removed,
    collisions,
    unsampled,
    reviews,
  };
  if (values.json) return console.log(JSON.stringify(report, null, 2));
  console.log(
    `${style} vs ${record.retrieved} | ${current.size} upstream UI names | ${unsampled.length} sources not sampled`,
  );
  console.log(
    `Added: ${list(added)}\nRemoved from catalog: ${list(removed)}\nProtected name collisions: ${list(collisions)}`,
  );
  console.log(`Verified sources: ${report.sampled} | Unknown: ${list(unknown)}`);
  for (const removal of report.removedImpact)
    console.log(
      `Review removal of ${removal.name} (web: ${removal.web}, native: ${removal.native}, protected: ${removal.protected}). Dependents: ${list([...new Set([...removal.localDependents, ...removal.nativeDependents])])}`,
    );
  for (const item of reviews) {
    console.log(`\n${item.name}: ${item.status}`);
    if ('error' in item) console.log(item.error);
    else {
      if (item.changes.length) console.log('Changed fields: ' + list(item.changes));
      console.log('Packages: ' + list([...item.after.dependencies, ...item.after.devDependencies]));
    }
    console.log('Registry dependencies: ' + list(item.dependencies));
    if (item.unresolved.length) console.log('Outside UI catalog, verify via CLI preview: ' + list(item.unresolved));
    if (!item.webSource) console.log('No matching web module. Check for an equivalent before adding.');
    console.log('Review local web overrides: ' + list(item.localWeb));
    if (item.dependencyImpact.length)
      console.log('Web dependents including shared primitives: ' + list(item.dependencyImpact));
    if (item.nativeDependents.length) console.log('Native dependents to review: ' + list(item.nativeDependents));
    if (item.upstreamDependents.length) console.log('Upstream dependents: ' + list(item.upstreamDependents));
    if (item.protected.length) console.log('Protected: ' + list(item.protected));
    if (item.needsDecision) console.log('Decide native support before export.');
    console.log('Review native counterparts: ' + list(item.nativeReview));
  }
  console.log(
    '\nReview contracts, aliases, tokens and slot callbacks in docs/reference/shadcn-preserve.md before a CLI dry run.',
  );
}
run().catch((error) => {
  process.exitCode = 1;
  const failure = { status: 'unknown', error: String(error) };
  if (values.snapshot) console.error(failure.error);
  else if (values.json) console.log(JSON.stringify(failure));
  else console.error('Catalog unknown. No removals inferred.', failure.error);
});
