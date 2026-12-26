import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import App from './fixtures/expo/src/App';

// Real portal placement and native dismissal are covered by the device flow.
vi.mock('./fixtures/expo/src/DialogExample', () => ({ default: () => null }));
vi.mock('lucide-react-native', () => ({ Moon: () => null }));
vi.mock('./fixtures/expo/src/global.css', () => ({}));

// The packed entry is exercised by Metro. Load only the components needed by the DOM shim.
vi.mock('@gv-tech/ui-native', async () => ({
  PortalHost: () => null,
  Button: (await import('../packages/ui-native/src/button')).Button,
  Text: (await import('../packages/ui-native/src/text')).Text,
  ThemeProvider: (await import('../packages/ui-native/src/theme-provider')).ThemeProvider,
}));

it('exposes the Expo theme action and disabled busy state', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Switch theme' });
  const saving = screen.getByRole('button', { name: 'Saving' });
  expect(saving.getAttribute('aria-disabled')).toBe('true');
  expect(saving.getAttribute('aria-busy')).toBe('true');
  expect(screen.getByText('Light theme')).toBeDefined();
  fireEvent.click(toggle);
  expect(screen.getByText('Dark theme')).toBeDefined();
  fireEvent.click(toggle);
  expect(screen.getByText('Light theme')).toBeDefined();
});
