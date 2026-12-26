import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'gv-next-'));
const options = { cwd: fixture, stdio: 'inherit', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } } as const;
try {
  fs.cpSync('scripts/fixtures/next', fixture, { recursive: true });
  const web = JSON.parse(fs.readFileSync('apps/playground-web/package.json', 'utf8')).dependencies;
  const root = JSON.parse(fs.readFileSync('package.json', 'utf8')).devDependencies;
  const dependencies: Record<string, string> = {
    next: '16.5.3',
    'playwright-core': '1.66.1',
    react: web.react,
    'next-themes': web['next-themes'],
    'react-dom': web['react-dom'],
    tailwindcss: root.tailwindcss,
    '@tailwindcss/postcss': root['@tailwindcss/postcss'],
    postcss: root.postcss,
  };
  for (const pkg of ['design-tokens', 'ui-core', 'ui-web']) {
    execFileSync('bun', ['pm', 'pack', '--filename', path.join(fixture, pkg + '.tgz'), '--quiet'], {
      cwd: path.resolve('packages', pkg),
    });
    dependencies['@gv-tech/' + pkg] = 'file:./' + pkg + '.tgz';
  }
  fs.writeFileSync(path.join(fixture, 'package.json'), JSON.stringify({ private: true, dependencies }));
  execFileSync('bun', ['install', '--ignore-scripts'], options);
  execFileSync('node', ['node_modules/next/dist/bin/next', 'build'], options);
  execFileSync('node', ['verify.mjs'], options);
} finally {
  fs.rmSync(fixture, { recursive: true, force: true });
}
