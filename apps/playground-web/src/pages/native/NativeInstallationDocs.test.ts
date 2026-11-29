import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

describe('NativeInstallationDocs', () => {
  const source = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), 'NativeInstallationDocs.tsx'), 'utf8');

  it('matches the NativeWind v5 install and rejects the v4 samples', () => {
    expect(source).toContain('@gv-tech/design-tokens/native.css');
    expect(source).toContain('inlineVariables');
    expect(source).toContain('react-native-worklets/plugin');
    expect(source).not.toContain('nativewind/preset');
    expect(source).not.toContain('@gv-tech/design-tokens/theme.css');
    expect(source).not.toContain('dist/**/*.mjs');
  });
});
