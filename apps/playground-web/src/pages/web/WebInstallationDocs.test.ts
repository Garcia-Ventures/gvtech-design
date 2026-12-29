import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '../../../../..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

it('uses the same Next.js setup in the playground and the first-use guides', () => {
  const page = read('apps/playground-web/src/pages/web/WebInstallationDocs.tsx');
  for (const file of ['app/globals.css', 'app/layout.jsx', 'app/page.jsx', 'postcss.config.mjs']) {
    expect(page).toContain(`scripts/fixtures/next/${file}?raw`);
  }
  const css = read('scripts/fixtures/next/app/globals.css').trim();
  for (const guide of ['README.md', 'docs/tutorials/02-first-app-usage.md']) {
    expect(read(guide)).toContain(css);
  }
});
