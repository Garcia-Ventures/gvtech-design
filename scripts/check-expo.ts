import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'gv-expo-'));
const keep = process.argv.includes('--keep');
const options = { cwd: fixture, stdio: 'inherit', env: { ...process.env, CI: '1', EXPO_NO_TELEMETRY: '1' } } as const;
try {
  fs.cpSync('scripts/fixtures/expo', fixture, { recursive: true });
  const root = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const native = JSON.parse(fs.readFileSync('apps/native-playground/package.json', 'utf8')).dependencies;
  const dependencies: Record<string, string> = {};
  for (const name of [
    'expo',
    'expo-system-ui',
    'react',
    'react-dom',
    'react-native',
    'nativewind',
    'react-native-css',
    'react-native-reanimated',
    'react-native-worklets',
    'react-native-svg',
    'lucide-react-native',
    'babel-preset-expo',
    '@tailwindcss/postcss',
    'tailwindcss',
    'postcss',
    'typescript',
    '@types/react',
  ]) {
    dependencies[name] = native[name] ?? root.dependencies[name] ?? root.devDependencies[name];
  }
  for (const pkg of ['design-tokens', 'ui-core', 'ui-native']) {
    execFileSync('bun', ['pm', 'pack', '--filename', path.join(fixture, pkg + '.tgz'), '--quiet'], {
      cwd: path.resolve('packages', pkg),
    });
    dependencies['@gv-tech/' + pkg] = 'file:./' + pkg + '.tgz';
  }
  const overrides = { lightningcss: '1.30.1' };
  fs.writeFileSync(
    path.join(fixture, 'package.json'),
    JSON.stringify(
      {
        name: 'gv-consumer',
        version: '1.0.0',
        main: 'index.js',
        private: true,
        dependencies,
        overrides,
        resolutions: overrides,
      },
      null,
      2,
    ),
  );
  execFileSync('bun', ['install', '--ignore-scripts'], options);
  execFileSync('node', ['node_modules/typescript/bin/tsc', '--noEmit'], options);
  execFileSync(
    'node',
    ['node_modules/expo/bin/cli', 'export', '--platform', 'android', '--platform', 'ios', '--max-workers', '2'],
    options,
  );
  execFileSync('node', ['verify.mjs'], options);
} finally {
  if (keep) console.log('Expo fixture:', fixture);
  else fs.rmSync(fixture, { recursive: true, force: true });
}
