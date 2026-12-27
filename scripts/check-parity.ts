import { existsSync, readdirSync, readFileSync } from 'node:fs';

import ts from 'typescript';

const read = (path: string) => readFileSync(path, 'utf8');
const errors: string[] = [];
const gaps = new Map<string, string[]>();
function report(category: string, id: string) {
  const list = gaps.get(category) ?? [];
  list.push(id);
  gaps.set(category, list);
}

function rows(file: string) {
  const result = new Map<string, string[]>();
  for (const line of read(`docs/reference/${file}.md`).split('\n')) {
    if (!line.startsWith('|')) continue;
    const [label, ...cells] = line
      .slice(1)
      .split('|')
      .map((cell) => cell.trim());
    if (label === 'Component' || /^[:-]/.test(label)) continue;
    const slug = label.replaceAll('*', '').toLowerCase().replaceAll(' ', '-');
    const id = slug === 'empty-state' ? 'empty' : slug;
    if (result.has(id)) errors.push(`${file}: duplicate ${id}`);
    result.set(id, cells);
  }
  return result;
}

function barrel(platform: string) {
  const path = `packages/ui-${platform}/src/index.ts`;
  const source = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest);
  const modules = new Map<string, string[]>();
  for (const node of source.statements) {
    if (!ts.isExportDeclaration(node) || !node.moduleSpecifier || !ts.isStringLiteral(node.moduleSpecifier)) continue;
    const core = platform === 'core';
    const prefix = core ? './contracts/' : './';
    const spec = node.moduleSpecifier.text;
    if (!spec.startsWith(prefix) || (!core && node.isTypeOnly)) continue;
    const id = spec.slice(prefix.length);
    if (id.includes('/')) continue;
    if (!node.exportClause || !ts.isNamedExports(node.exportClause)) {
      errors.push(`${platform}/${id}: use explicit named exports for parity review`);
      continue;
    }
    const names = node.exportClause.elements.filter((el) => core || !el.isTypeOnly).map((el) => el.name.text);
    if (names.length) modules.set(id, [...(modules.get(id) ?? []), ...names]);
  }
  return modules;
}

const registry = rows('component-registry');
const matrix = rows('parity-matrix');
const core = barrel('core');
const contracts = readdirSync('packages/ui-core/src/contracts')
  .filter((f) => f.endsWith('.ts'))
  .map((f) => f.slice(0, -3));
const inventory = new Set([
  ...registry.keys(),
  ...matrix.keys(),
  ...contracts.map((id) => (id === 'radio' ? 'radio-group' : id)),
]);
const platforms = (['web', 'native'] as const).map((platform) => {
  const dir = `packages/ui-${platform}/src`;
  const modules = barrel(platform);
  for (const id of modules.keys()) inventory.add(id);
  for (const file of readdirSync(dir)) {
    if (/^[\w-]+\.tsx$/.test(file) && file !== 'portal-slot.tsx') inventory.add(file.slice(0, -4));
  }
  const checks = new Set(Array.from(read(`${dir}/__contracts.ts`).matchAll(/export const _test_(\w+):/g), (m) => m[1]));
  return { platform, dir, modules, checks };
});
// Existing exceptions are reported. New omissions require explicit review.
const unchecked = new Set(['web/combobox', 'native/combobox', 'web/sonner', 'web/support-fab', 'native/support-fab']);
const hosts = new Set(['theme-provider', 'toaster']);
const routes = read('apps/playground-web/src/routes/doc-routes.tsx');
const primary: Record<string, string> = {
  chart: 'ChartContainer',
  direction: 'DirectionProvider',
  resizable: 'ResizablePanelGroup',
  sonner: 'SonnerToaster',
};
for (const id of [...inventory].toSorted()) {
  const row = registry.get(id);
  const status = matrix.get(id);
  if (!row || !status) {
    errors.push(`${id}: missing ${!row ? 'component registry' : 'parity matrix'} row. Review native support.`);
    continue;
  }
  if (row[0] !== '✅' || !['✅', '⏳', '🚫'].includes(row[1]) || row[0] !== status[0] || row[1] !== status[1])
    errors.push(`${id}: invalid or inconsistent web/native status in registry and matrix`);
  const contract = id === 'radio-group' ? 'radio' : id;
  if (!contracts.includes(contract) || !core.has(contract)) {
    if (id === 'support-fab') report('Missing shared contract', id);
    else errors.push(`${id}: missing contract file or ui-core export`);
  }
  const route = routes
    .split(/\bpath:\s*['"]/)
    .find((chunk) => chunk.startsWith(id + "'") || chunk.startsWith(id + '"'));
  for (const [index, { platform, dir, modules, checks }] of platforms.entries()) {
    const names = modules.get(id) ?? [];
    const supported = row[index] === '✅';
    const key = `${platform}/${id}`;
    const tested = existsSync(`${dir}/${id}.test.tsx`);
    if (row[index + 2] !== (tested ? '🟢' : '—'))
      errors.push(`${key}: registry test mark must be ${tested ? '🟢' : '—'}`);
    if (!supported) {
      if (names.length) errors.push(`${key}: unexpected public exports ${names.join(', ')}`);
      continue;
    }
    if (!existsSync(`${dir}/${id}.tsx`)) errors.push(`${key}: missing implementation`);
    const expected = primary[id] ?? id.replaceAll('-', '');
    const name = names.find((n) => n.toLowerCase() === expected.toLowerCase());
    if (!name) errors.push(`${key}: missing public component export (${expected})`);
    else if (!checks.has(name)) {
      report(`${platform} missing primary contract check`, id);
      if (!unchecked.has(key)) errors.push(`${key}: regenerate contract tests and verify ${name}`);
    }
    if (!tested) report(`${platform} missing colocated test`, id);
    if (!route?.includes(platform + ':')) {
      report(`${platform} missing playground tab`, id);
      if (!hosts.has(id)) errors.push(`${key}: add a playground tab in doc-routes.tsx`);
    }
  }
}
for (const [category, ids] of gaps) console.log(`${category} (${ids.length}): ${ids.join(', ')}`);
for (const error of errors) console.error(error);
console.log(`Parity audit: ${inventory.size} families, ${errors.length} errors`);
if (errors.length) process.exitCode = 1;
