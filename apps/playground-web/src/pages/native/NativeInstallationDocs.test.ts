import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

describe('NativeInstallationDocs', () => {
  const source = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'NativeInstallationDocs.tsx'), 'utf8');

  it('matches the NativeWind v5 install and rejects the v4 samples', () => {
    const fixture = (file: string) => {
      expect(source).toContain(`scripts/fixtures/expo/${file}?raw`);
      return readFileSync(
        resolve(dirname(fileURLToPath(import.meta.url)), '../../../../../scripts/fixtures/expo', file),
        'utf8',
      );
    };
    const css = fixture('src/global.css');
    expect(css).toContain('@gv-tech/design-tokens/native.css');
    expect(css).toContain('ui-native/src/');
    expect(css).not.toContain('dist/**/*.mjs');
    expect(css).not.toContain('@gv-tech/design-tokens/theme.css');
    expect(fixture('metro.config.js')).toContain('inlineVariables');
    expect(fixture('babel.config.js')).toContain('react-native-worklets/plugin');
    expect(fixture('postcss.config.mjs')).toContain('@tailwindcss/postcss');
    expect(fixture('nativewind-env.d.ts')).toContain('nativewind/types');
    expect(fixture('index.js')).toContain('registerRootComponent(App)');
    expect(fixture('src/App.tsx')).toContain('<PortalHost />');
    expect(fixture('src/DialogExample.tsx')).toContain('<DialogContent>');
    expect(source).toContain('inlineVariables');
    expect(source).toContain('react-native-worklets/plugin');
    expect(source).not.toContain('nativewind/preset');
    expect(source).not.toContain('@gv-tech/design-tokens/theme.css');
    expect(source).not.toContain('dist/**/*.mjs');
  });
});
