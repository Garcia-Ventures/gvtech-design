import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { FlutterComponentPreview } from './FlutterComponentPreview';

afterEach(() => {
  vi.unstubAllEnvs();
});

it('shows alpha status without requesting a Flutter bundle by default', () => {
  vi.stubEnv('VITE_FLUTTER_PREVIEW', undefined);
  const { container } = render(<FlutterComponentPreview />);
  expect(screen.getByText(/Flutter is in alpha/)).toBeDefined();
  expect(container.querySelector('iframe')).toBeNull();
  expect(screen.queryByRole('link')).toBeNull();
});

it('loads the requested route in the optional Flutter build', () => {
  vi.stubEnv('VITE_FLUTTER_PREVIEW', 'true');
  render(<FlutterComponentPreview route="button" title="Button preview" />);
  expect(screen.getByTitle('Button preview').getAttribute('src')).toMatch(
    /^\/flutter\/index\.html\?theme=.+#\/button$/,
  );
});
