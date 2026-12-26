import { theme } from '@gv-tech/design-tokens';
import { render, screen } from '@testing-library/react';
import { Moon, Sun, SunMoon } from 'lucide-react-native';
import { describe, expect, it, vi } from 'vitest';

import { ThemeContext } from './theme-provider';
import { ThemeToggle } from './theme-toggle';

// Mock lucide-react-native
vi.mock('lucide-react-native', () => ({
  Sun: vi.fn<(props: React.ComponentProps<typeof Sun>) => null>(() => null),
  Moon: vi.fn<(props: React.ComponentProps<typeof Sun>) => null>(() => null),
  SunMoon: vi.fn<(props: React.ComponentProps<typeof Sun>) => null>(() => null),
}));

// Mock Dropdown Menu primitives
vi.mock('@rn-primitives/dropdown-menu', () => {
  const React = require('react');
  const Mock = ({ children }: { children?: React.ReactNode }) => React.createElement('div', {}, children);
  return {
    Root: Mock,
    Trigger: Mock,
    Portal: Mock,
    Group: Mock,
    RadioGroup: Mock,
    Sub: Mock,
    Overlay: Mock,
    Content: Mock,
    Item: Mock,
    CheckboxItem: Mock,
    RadioItem: Mock,
    Label: Mock,
    Separator: Mock,
    SubTrigger: Mock,
    SubContent: Mock,
    ItemIndicator: Mock,
  };
});

// Mock reanimated
vi.mock('react-native-reanimated', () => {
  const React = require('react');
  return {
    default: {
      View: ({ children, style }: { children?: React.ReactNode; style?: React.CSSProperties }) =>
        React.createElement('div', { style }, children),
    },
    useAnimatedStyle: () => ({}),
    useDerivedValue: (val: unknown) => ({ value: typeof val === 'function' ? (val as () => unknown)() : val }),
    interpolate: () => 0,
    withTiming: (val: unknown) => val,
    FadeIn: { duration: () => ({}) },
    FadeOut: { duration: () => ({}) },
    Extrapolation: { CLAMP: 'clamp' },
  };
});

describe('ThemeToggle (Native Implementation)', () => {
  it('renders correctly', () => {
    const { rerender } = render(<ThemeToggle variant="binary" />);
    expect(screen).toBeDefined();

    rerender(<ThemeToggle variant="ternary" />);
    expect(screen).toBeDefined();
  });

  it('handles custom theme', () => {
    render(<ThemeToggle customTheme="dark" />);
    expect(screen).toBeDefined();
  });
});

it.each(['light', 'dark'] as const)('passes the %s foreground to trigger and menu icons', (mode) => {
  const tokens = theme[mode];
  for (const icon of [Sun, Moon, SunMoon]) vi.mocked(icon).mockClear();
  render(
    <ThemeContext.Provider value={{ theme: mode, resolvedTheme: mode, tokens }}>
      <ThemeToggle variant="ternary" />
    </ThemeContext.Provider>,
  );
  for (const icon of [Sun, Moon, SunMoon]) {
    const calls = vi.mocked(icon).mock.calls.map(([props]) => props);
    for (const size of [14, 18]) {
      expect(calls).toContainEqual(expect.objectContaining({ size, color: tokens.foreground }));
    }
  }
});
