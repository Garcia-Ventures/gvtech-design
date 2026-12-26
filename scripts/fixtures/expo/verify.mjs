import assert from 'node:assert/strict';
import fs from 'node:fs';

import { theme } from '@gv-tech/design-tokens';
import preset from '@gv-tech/design-tokens/native-preset';
import postcss from 'postcss';
import { compile } from 'react-native-css/compiler';

import config from './postcss.config.mjs';

const from = 'src/global.css';
const plugins = await Promise.all(
  Object.entries(config.plugins).map(async ([name, options]) => (await import(name)).default(options)),
);
const { css } = await postcss(plugins).process(fs.readFileSync(from), { from });
// The app pins react-native-css. Its compact sheet stores rules in s and root variables in vr.
const sheet = compile(css, { inlineVariables: preset.inlineVariables }).stylesheet();
const rules = new Map(sheet.s);
const variables = new Map(sheet.vr);
for (const [name, token, key] of [
  ['bg-background', 'color-background', 'background'],
  ['bg-primary', 'color-primary', 'primary'],
  ['text-primary-foreground', 'color-primary-foreground', 'primaryForeground'],
]) {
  assert(
    rules
      .get(name)
      ?.some((rule) =>
        rule.d.some((entry) => Array.isArray(entry[0]) && entry[0][1] === 'var' && entry[0][2] === token),
      ),
    name + ' must reference ' + token,
  );
  const values = variables.get(token);
  const light = values.find(([, condition]) => !condition);
  const dark = values.find(([, condition]) =>
    condition?.some(([, feature, value]) => feature === 'prefers-color-scheme' && value === 'dark'),
  );
  for (const [mode, entry] of [
    ['light', light],
    ['dark', dark],
  ]) {
    const expected = compile('.sample { color: ' + theme[mode][key] + '; }').stylesheet().s[0][1][0].d[0].color;
    assert.equal(entry?.[0], expected, mode + ' ' + name);
  }
  assert.notEqual(light[0], dark[0]);
  console.log(name, light[0], dark[0]);
}

const { fileMetadata } = JSON.parse(fs.readFileSync('dist/metadata.json', 'utf8'));
for (const platform of ['ios', 'android']) {
  assert(fs.statSync('dist/' + fileMetadata[platform].bundle).size > 0, platform + ' bundle missing');
}
