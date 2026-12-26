import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'gv-consumer-'));
const options = { cwd: fixture, stdio: 'inherit' } as const;
const readPackage = (dir: string) => JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));

try {
  const native = readPackage('apps/native-playground').dependencies;
  const web = readPackage('apps/playground-web').dependencies;
  const types = readPackage('.').devDependencies;
  const dependencies: Record<string, string> = {
    react: native.react,
    'react-dom': web['react-dom'],
    'react-native': native['react-native'],
    '@types/react': types['@types/react'],
    '@types/react-dom': types['@types/react-dom'],
  };
  if (process.argv.includes('--playground')) {
    for (const peer of [
      'react-native-reanimated',
      'react-native-worklets',
      'react-native-svg',
      'nativewind',
      'react-native-css',
    ]) {
      dependencies[peer] = native[peer];
    }
  }
  for (const pkg of ['design-tokens', 'ui-core', 'ui-web', 'ui-native']) {
    const cwd = path.resolve('packages', pkg);
    const { name } = readPackage(cwd);
    const archive = pkg + '.tgz';
    execFileSync('bun', ['pm', 'pack', '--filename', path.join(fixture, archive), '--quiet'], { cwd });
    dependencies[name] = 'file:./' + archive;
  }
  fs.writeFileSync(path.join(fixture, 'package.json'), JSON.stringify({ private: true, dependencies }));
  const install = spawnSync('bun', ['install', '--ignore-scripts'], {
    cwd: fixture,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
  if (install.error) throw install.error;
  process.stdout.write(install.stdout);
  process.stderr.write(install.stderr);
  if (install.status !== 0) throw new Error('Packed consumer install failed');
  if (/incorrect peer dependency/i.test(install.stderr + install.stdout)) {
    throw new Error('Resolve incompatible peer versions before publishing');
  }
  fs.writeFileSync(
    path.join(fixture, 'sample.tsx'),
    `
import { Button } from '@gv-tech/ui-web';
import { Button as SubButton } from '@gv-tech/ui-web/button';
import { Button as NativeButton } from '@gv-tech/ui-native';
export const sample = [
  <Button onClick={() => {}}>Save</Button>,
  <SubButton>Next</SubButton>,
  <NativeButton onPress={() => {}}>Save</NativeButton>,
];
`,
  );
  execFileSync(
    path.resolve('node_modules/.bin/tsc'),
    [
      '--strict',
      '--skipLibCheck',
      '--noEmit',
      '--module',
      'ESNext',
      '--moduleResolution',
      'bundler',
      '--target',
      'es2022',
      '--jsx',
      'react-jsx',
      'sample.tsx',
    ],
    options,
  );
  execFileSync(
    'node',
    [
      '--input-type=module',
      '-e',
      `
import assert from 'node:assert/strict';
import { Button } from '@gv-tech/ui-web';
import { Button as SubButton } from '@gv-tech/ui-web/button';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
for (const Component of [Button, SubButton]) {
  assert.match(renderToStaticMarkup(createElement(Component, null, 'Save')), />Save<\\/button>/);
}
`,
    ],
    options,
  );
  execFileSync(
    'node',
    [
      '--conditions=react-native',
      '--input-type=module',
      '-e',
      `
import { accessSync } from 'node:fs';
const entry = import.meta.resolve('@gv-tech/ui-native');
if (!entry.endsWith('/src/index.ts')) throw Error(entry);
accessSync(new URL(entry));
`,
    ],
    options,
  );
  console.log('Packed types, web rendering and native entry passed');
} finally {
  fs.rmSync(fixture, { recursive: true, force: true });
}
