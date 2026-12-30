import { createHash } from 'node:crypto';

type JsonObject = Record<string, unknown>;
export function object(value: unknown): JsonObject {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected a JSON object');
  return value as JsonObject;
}

export function componentName(value: unknown) {
  if (typeof value !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) throw new Error('Invalid registry name');
  return value;
}

function strings(value: unknown): string[] {
  if (!Array.isArray(value) || value.some((entry) => typeof entry !== 'string'))
    throw new Error('Expected a string list');
  return [...new Set<string>(value)].toSorted((a, b) => a.localeCompare(b));
}

export function catalog(value: unknown, local = false) {
  if (!Array.isArray(value)) throw new Error('Expected an array of registry entries');
  const entries = new Map<string, string[]>();
  for (const row of value) {
    const item = object(row);
    if (typeof item.type !== 'string') throw new Error('Missing registry type');
    if (item.type !== 'registry:ui') continue;
    const name = local && typeof item.name === 'string' ? item.name : componentName(item.name);
    if (entries.has(name)) throw new Error('Duplicate catalog item ' + name);
    entries.set(name, strings(item.registryDependencies ?? []));
  }
  if (!entries.size) throw new Error('Empty UI catalog');
  return entries;
}

export function summarize(name: string, value: unknown) {
  const item = object(value);
  if (item.name !== name || item.type !== 'registry:ui' || !Array.isArray(item.files) || !item.files.length)
    throw new Error('Missing or mismatched registry item');
  const files = item.files
    .map((entry: unknown) => {
      const { path, content } = object(entry);
      if (typeof path !== 'string' || !path || typeof content !== 'string' || !content)
        throw new Error('Missing file path or source');
      return { path, sha256: createHash('sha256').update(content).digest('hex') };
    })
    .toSorted((a, b) => a.path.localeCompare(b.path));
  if (new Set(files.map((file) => file.path)).size !== files.length) throw new Error('Duplicate file path');
  return {
    files,
    dependencies: strings(item.dependencies ?? []),
    devDependencies: strings(item.devDependencies ?? []),
    registryDependencies: strings(item.registryDependencies ?? []),
  };
}

export function baseline(value: unknown) {
  const record = object(value);
  const names = strings(record.catalog).map(componentName);
  if (!names.length) throw new Error('Empty review catalog');
  const samples = new Map<string, ReturnType<typeof summarize>>();
  for (const [name, raw] of Object.entries(object(record.samples))) {
    const sample = object(raw);
    const item = summarize(name, sample.item);
    // The first manual review stored one digest per component.
    const valid =
      sample.files === undefined
        ? item.files.length === 1 && sample.sourceSha256 === item.files[0].sha256
        : JSON.stringify(sample.files) === JSON.stringify(item.files);
    if (!names.includes(name) || !valid) throw new Error('Invalid review sample or source digest: ' + name);
    samples.set(name, item);
  }
  return { names, samples };
}

export function compare(before: ReturnType<typeof summarize> | undefined, after: ReturnType<typeof summarize>) {
  if (!before) return { status: 'unreviewed', changes: [] };
  const changes = (['files', 'dependencies', 'devDependencies', 'registryDependencies'] as const).filter(
    (key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]),
  );
  return { status: changes.length ? 'changed' : 'unchanged', changes };
}

export function related(name: string, graph: Map<string, string[]>) {
  const seen = new Set([name]);
  for (const current of seen) for (const dep of graph.get(current) ?? []) seen.add(dep);
  seen.delete(name);
  return [...seen].toSorted((a, b) => a.localeCompare(b));
}

export function reverseDependencies(graph: Map<string, string[]>) {
  const reverse = new Map<string, string[]>();
  for (const [name, deps] of graph) {
    for (const dep of deps) reverse.set(dep, [...(reverse.get(dep) ?? []), name]);
  }
  return reverse;
}

export function impactOf(names: string[], consumers: Map<string, string[]>) {
  const impacted = new Set(names.flatMap((name) => related(name, consumers)));
  for (const name of names) impacted.delete(name);
  return [...impacted].toSorted();
}
