import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

interface Item {
  name: string;
  registryDependencies: string[];
  dependencies: string[];
  files: { path: string; content: string }[];
}

const output = 'apps/playground-web/public/registry';
const readItem = (dir: string, name: string): Item =>
  JSON.parse(fs.readFileSync(path.join(dir, name + '.json'), 'utf8'));

for (const platform of ['web', 'native']) {
  const dir = platform === 'web' ? output : path.join(output, 'native');
  const manifest: { items: Item[] } = JSON.parse(fs.readFileSync('packages/ui-' + platform + '/registry.json', 'utf8'));
  const names = manifest.items.map((item) => item.name);
  const index: Item[] = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
  assert.deepEqual(
    index.map((item) => item.name),
    names,
  );
  for (const item of manifest.items) {
    assert.doesNotMatch(item.name, /^__|^setupTests$|\.(test|spec)$/);
    const generated = readItem(dir, item.name);
    assert.deepEqual(generated.registryDependencies, item.registryDependencies);
    for (const dep of item.registryDependencies) assert(names.includes(dep), item.name + ' references missing ' + dep);
    for (const file of generated.files) {
      for (const match of file.content.matchAll(/from\s+['"](?:@\/)?\.\/([\w-]+)['"]/g)) {
        const sibling = match[1];
        assert(
          names.includes(sibling) && item.registryDependencies.includes(sibling),
          item.name + ' missing ' + sibling,
        );
      }
    }
  }
  console.log(platform, names.length, 'registry items checked');
}

// Materialize only the declared dependency closure, outside workspace resolution.
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'gv-registry-'));
try {
  const pending = new Set(['button-group']);
  const deps = new Set(['react', 'react-dom', '@types/react', '@types/react-dom']);
  for (const name of pending) {
    const item = readItem(output, name);
    for (const dep of item.registryDependencies) pending.add(dep);
    for (const dep of item.dependencies) deps.add(dep);
    for (const file of item.files) {
      const target = path.join(fixture, file.path);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, file.content);
    }
  }
  assert(pending.has('separator'));
  for (const dep of deps) {
    const target = path.join(fixture, 'node_modules', dep);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const source = ['packages/ui-web/node_modules', 'node_modules']
      .map((dir) => path.resolve(dir, dep))
      .find((dir) => fs.existsSync(dir));
    assert(source, 'Missing ' + dep);
    fs.symlinkSync(fs.realpathSync(source), target, 'dir');
  }
  fs.writeFileSync(
    path.join(fixture, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        paths: { '@/*': ['./ui/*'] },
        jsx: 'react-jsx',
        module: 'ESNext',
        moduleResolution: 'bundler',
        target: 'ES2022',
        strict: true,
        skipLibCheck: true,
        noEmit: true,
      },
    }),
  );
  fs.writeFileSync(
    path.join(fixture, 'app.tsx'),
    `
import {renderToStaticMarkup} from 'react-dom/server';
import {ButtonGroup,ButtonGroupSeparator} from './ui/button-group';
for(const orientation of ['horizontal','vertical'] as const){
 const html=renderToStaticMarkup(<ButtonGroup orientation={orientation}><button>A</button><ButtonGroupSeparator/><button>B</button></ButtonGroup>);
 if(!html.includes('data-orientation="'+orientation+'"') || !html.includes('data-slot="button-group-separator"')) throw Error(html);
}
`,
  );
  execFileSync(path.resolve('node_modules/.bin/tsc'), ['-p', fixture], { cwd: fixture, stdio: 'inherit' });
  execFileSync('bun', ['--no-install', 'app.tsx'], { cwd: fixture, stdio: 'inherit' });
  console.log('Button Group compiled and rendered in both orientations');
} finally {
  fs.rmSync(fixture, { recursive: true, force: true });
}
