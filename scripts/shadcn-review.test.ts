import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, beforeEach, expect, it } from 'vitest';

import { baseline, compare, related, summarize } from './shadcn-review';

const fixture = JSON.parse(readFileSync('docs/reference/shadcn-reviews/2026-12-30/review.json', 'utf8'));
const samples = baseline(fixture);
let dir: string;
const write = (name: string, data: unknown) => writeFileSync(join(dir, name + '.json'), JSON.stringify(data));
function run(...args: string[]) {
  const result = spawnSync('bun', ['scripts/check-shadcn.ts', '--offline', dir, '--json', ...args], {
    encoding: 'utf8',
  });
  return { code: result.status, report: JSON.parse(result.stdout) };
}
const index = samples.names.map((name) => ({ name, type: 'registry:ui' }));
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'gv-review-'));
  write('index', index);
  for (const name of samples.samples.keys()) write(name, fixture.samples[name].item);
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

it('keeps the observed names separate from verified sources and flags local ownership', () => {
  const { code, report } = run();
  expect(code).toBe(0);
  expect(report.collisions).toContain('direction');
  expect(report.unsampled).toHaveLength(samples.names.length - 3);
  expect(report.reviews).toContainEqual(
    expect.objectContaining({
      name: 'code-block',
      status: 'unchanged',
      localWeb: ['button'],
      nativeReview: ['button'],
      needsDecision: true,
      unresolved: ['use-highlighted-code'],
    }),
  );
});

it('detects additions, removals and source changes without using GV overrides as a baseline', () => {
  write('index', [...index.filter((entry) => entry.name !== 'trace'), { name: 'candidate', type: 'registry:ui' }]);
  write('candidate', { ...fixture.samples.button.item, name: 'candidate', registryDependencies: ['direction'] });
  const button = structuredClone(fixture.samples.button.item);
  button.files[0].content += '\n// updated';
  write('button', button);
  const { report, code } = run();
  expect(code).toBe(0);
  expect(report.added).toEqual(['candidate']);
  expect(report.removed).toEqual(['trace']);
  expect(report.reviews).toContainEqual(
    expect.objectContaining({ name: 'button', localDependents: expect.arrayContaining(['dialog']) }),
  );
  expect(report.reviews).toContainEqual(
    expect.objectContaining({ name: 'candidate', status: 'unreviewed', protected: ['direction'] }),
  );
  expect(report.reviews).toContainEqual(
    expect.objectContaining({ name: 'button', status: 'changed', changes: ['files'] }),
  );
});

it('marks missing or malformed samples unknown and retains successful checks', () => {
  write('button', {});
  const { report, code } = run('--item', 'direction');
  expect(code).toBe(1);
  expect(report.reviews).toContainEqual(expect.objectContaining({ name: 'direction', status: 'unknown' }));
  expect(report.reviews).toContainEqual(expect.objectContaining({ name: 'button', status: 'unknown' }));
  expect(report.reviews).toContainEqual(expect.objectContaining({ name: 'trace', status: 'unchanged' }));
  expect(report.removed).toEqual([]);
});

it('does not infer mass removals from an empty catalog', () => {
  write('index', []);
  const { code, report } = run();
  expect(code).toBe(1);
  expect(report.status).toBe('unknown');
  expect(report).not.toHaveProperty('removed');
});

it('compares dependency sets independently of ordering and tracks transitive cycles', () => {
  const item = fixture.samples['code-block'].item;
  const before = summarize('code-block', item);
  const after = summarize('code-block', {
    ...item,
    registryDependencies: item.registryDependencies.toReversed(),
    dependencies: ['cn', 'example'],
  });
  expect(compare(before, after).changes).toEqual(['dependencies']);
  expect(
    related(
      'a',
      new Map([
        ['a', ['b']],
        ['b', ['a', 'c']],
      ]),
    ),
  ).toEqual(['b', 'c']);
});

it('rejects a corrupted review baseline', () => {
  const bad = structuredClone(fixture);
  bad.samples.button.sourceSha256 = 'broken';
  expect(() => baseline(bad)).toThrow(/digest/);
});
