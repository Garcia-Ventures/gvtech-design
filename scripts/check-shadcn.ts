import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

import ts from 'typescript';

import { baseline, catalog, compare, componentName, object, related, summarize } from './shadcn-review';

const read = (path: string) => readFileSync(path, 'utf8');
const json = (path: string): unknown => JSON.parse(read(path));
const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    baseline: { type: 'string', default: 'docs/reference/shadcn-reviews/2026-12-30/review.json' },
    offline: { type: 'string' },
    item: { type: 'string', multiple: true },
    json: { type: 'boolean' },
  },
});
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
const consumers = new Map<string, string[]>();
for (const [name, deps] of catalog(object(json('packages/ui-web/registry.json')).items)) {
  for (const dep of deps) consumers.set(dep, [...(consumers.get(dep) ?? []), name]);
}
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
  const queue = new Set([...previous.samples.keys(), ...added, ...selected]);
  const items = [];
  for (const name of queue) {
    if (!current.has(name) && previous.names.includes(name)) continue;
    const before = previous.samples.get(name);
    try {
      if (!current.has(name)) throw new Error('Requested item absent from catalog');
      const after = summarize(name, await get(name));
      current.set(name, after.registryDependencies);
      items.push({ name, ...compare(before, after), before, after });
    } catch (error) {
      items.push({ name, status: 'unknown', error: String(error) });
      process.exitCode = 1;
    }
  }
  const reviews = items.map((item) => {
    const dependencies = related(item.name, current);
    const affected = [item.name, ...dependencies];
    return {
      ...item,
      dependencies,
      unresolved: dependencies.filter((name) => !current.has(name)),
      webSource: web.has(item.name),
      localDependents: related(item.name, consumers),
      localWeb: affected.filter((name) => web.has(name)),
      protected: affected.filter((name) => protectedNames.has(name)),
      nativeReview: affected.filter((name) => native.has(name)),
      needsDecision: !native.has(item.name),
    };
  });
  const unsampled = [...current.keys()].filter((name) => !queue.has(name));
  const report = {
    registry,
    style,
    reviewedAt: new Date().toISOString(),
    source: values.offline === undefined ? 'live' : 'offline',
    baseline: record.retrieved,
    previewCli: record.cli,
    catalogSize: current.size,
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
    if (item.localDependents.length) console.log('Local dependents: ' + list(item.localDependents));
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
  if (values.json) console.log(JSON.stringify(failure));
  else console.error('Catalog unknown. No removals inferred.', failure.error);
});
