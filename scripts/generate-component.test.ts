import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

import { afterEach, beforeEach, expect, it } from 'vitest';

const docs = 'apps/playground-web/src';
const nav = docs + '/config/docs.ts';
const routes = docs + '/routes/doc-routes.tsx';
const native = 'packages/ui-native/src';
const web = 'packages/ui-web/src';
const core = 'packages/ui-core/src';
const indexes = [core, web, native, docs + '/pages/web', docs + '/pages/native'].map((dir) => dir + '/index.ts');
let root: string;
const read = (file: string) => readFileSync(join(root, file), 'utf8');
const generate = (...args: string[]) =>
  execFileSync('bun', [resolve('scripts/generate-component.ts'), 'ReviewPanel', ...args], { cwd: root, stdio: 'pipe' });

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'gv-scaffold-'));
  for (const file of [...indexes, nav, routes]) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    copyFileSync(file, join(root, file));
  }
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

it.each([true, false])('scaffolds a complete component and preserves edits (web-only %s)', (webOnly) => {
  const args = webOnly ? ['--web-only'] : [];
  generate(...args);
  expect(read(core + '/contracts/review-panel.ts')).toContain('ReviewPanelBaseProps');
  expect(read(core + '/index.ts')).toContain("from './contracts/review-panel'");
  expect(read(web + '/review-panel.tsx')).toContain("from 'cn'");
  expect(read(web + '/index.ts')).toContain("from './review-panel'");
  expect(read(docs + '/pages/web/ReviewPanelDocs.tsx')).toContain('<ReviewPanel>Content');
  expect(read(docs + '/pages/web/index.ts')).toContain('WebReviewPanelDocs');
  expect(read(routes)).toContain("web: web('WebReviewPanelDocs')");
  expect(read(nav)).toContain("href: 'review-panel'");
  expect(read(nav).split("href: 'review-panel',")[1].trimStart()).toMatch(
    webOnly ? /^platforms: \['web'\]/ : /^platforms: \['web', 'native'\]/,
  );
  const impl = native + '/review-panel.tsx';
  const page = docs + '/pages/native/ReviewPanelDocs.tsx';
  for (const file of [impl, page]) expect(existsSync(join(root, file))).toBe(!webOnly);
  for (const file of [native + '/index.ts', docs + '/pages/native/index.ts', routes])
    expect(read(file).includes(file === routes ? 'NativeReviewPanelDocs' : 'ReviewPanel')).toBe(!webOnly);
  const target = join(root, web, 'review-panel.tsx');
  writeFileSync(target, '// hand edited');
  const snapshot = [...indexes, nav, routes].map(read);
  generate(...args);
  expect([...indexes, nav, routes].map(read)).toEqual(snapshot);
  expect(readFileSync(target, 'utf8')).toBe('// hand edited');
});

it('rejects a component title used as a category before writing', () => {
  expect(() => generate('--category', 'Button')).toThrow(/Unknown docs category/);
  expect(existsSync(join(root, core, 'contracts/review-panel.ts'))).toBe(false);
});

it('uses native text wrapping and the native package in examples', () => {
  generate();
  expect(read(native + '/review-panel.tsx')).toContain('wrapTextChildren(children)');
  expect(read(docs + '/pages/native/ReviewPanelDocs.tsx')).toContain('@gv-tech/ui-native');
});
