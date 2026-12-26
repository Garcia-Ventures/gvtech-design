import { theme } from '@gv-tech/design-tokens';
import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './dialog';
import { ThemeContext } from './theme-provider';

// Mock primitives
vi.mock('@rn-primitives/dialog', () => {
  const ReactMock = require('react');
  const DialogContext = ReactMock.createContext({ open: false, onOpenChange: (_any: any) => {} });

  return {
    Root: ({ children, open, onOpenChange }: any) =>
      ReactMock.createElement(DialogContext.Provider, { value: { open, onOpenChange } }, children),
    Trigger: ({ children, asChild, ...props }: React.PropsWithChildren<{ asChild?: boolean }>) => {
      const { open, onOpenChange } = ReactMock.useContext(DialogContext);
      if (asChild)
        return ReactMock.cloneElement(ReactMock.Children.only(children), { onClick: () => onOpenChange?.(!open) });
      return ReactMock.createElement('button', { onClick: () => onOpenChange?.(!open), ...props }, children);
    },
    Portal: ({ children }: any) => {
      const { open } = ReactMock.useContext(DialogContext);
      return open ? ReactMock.createElement('div', { 'data-testid': 'portal' }, children) : null;
    },
    Overlay: ReactMock.forwardRef(({ children, _asChild, forceMount, style, ...props }: any, ref: any) => {
      const { open } = ReactMock.useContext(DialogContext);
      if (!open && !forceMount) {
        return null;
      }
      const flattenedStyle = Array.isArray(style) ? Object.assign({}, ...style) : style;
      // Test mocks forward refs into host elements by design
      // eslint-disable-next-line react/refs
      return ReactMock.createElement('div', { ref, style: flattenedStyle, ...props }, children);
    }),
    Content: ReactMock.forwardRef(({ children, _asChild, forceMount, style, ...props }: any, ref: any) => {
      const { open } = ReactMock.useContext(DialogContext);
      if (!open && !forceMount) {
        return null;
      }
      const flattenedStyle = Array.isArray(style) ? Object.assign({}, ...style) : style;
      // Test mocks forward refs into host elements by design
      // eslint-disable-next-line react/refs
      return ReactMock.createElement('div', { ref, style: flattenedStyle, ...props }, children);
    }),
    Title: ReactMock.forwardRef(({ children, _asChild, ...props }: any, ref: any) =>
      ReactMock.createElement('h2', { ref, ...props }, children),
    ),
    Description: ReactMock.forwardRef(({ children, _asChild, ...props }: any, ref: any) =>
      ReactMock.createElement('p', { ref, ...props }, children),
    ),
    Close: ReactMock.forwardRef(
      (
        {
          children,
          asChild,
          accessibilityLabel,
          hitSlop,
          ...props
        }: React.PropsWithChildren<{ asChild?: boolean; accessibilityLabel?: string; hitSlop?: { top: number } }>,
        ref: React.Ref<HTMLButtonElement>,
      ) => {
        const { onOpenChange } = ReactMock.useContext(DialogContext);
        if (asChild)
          return ReactMock.cloneElement(ReactMock.Children.only(children), { onClick: () => onOpenChange?.(false) });
        // Test mocks forward refs into host elements by design
        // eslint-disable-next-line react/refs
        return ReactMock.createElement(
          'button',
          {
            onClick: () => onOpenChange?.(false),
            ref,
            'aria-label': accessibilityLabel,
            'data-inset': hitSlop?.top,
            ...props,
          },
          children,
        );
      },
    ),
    useRootContext: () => ReactMock.useContext(DialogContext),
  };
});

// Mock reanimated
vi.mock('react-native-reanimated', () => {
  const ReactMock = require('react');
  return {
    default: {
      View: ReactMock.forwardRef(({ children, style, ...props }: any, ref: any) => {
        const flattenedStyle = Array.isArray(style) ? Object.assign({}, ...style) : style;
        return ReactMock.createElement('div', { ref, style: flattenedStyle, ...props }, children);
      }),
    },
    FadeIn: { duration: () => ({}) },
    FadeOut: { duration: () => ({}) },
  };
});

// Mock lucide
vi.mock('lucide-react-native', () => ({
  X: ({ color }: { color: string }) => <svg aria-hidden="true" color={color} />,
}));

function TestComponent() {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>Open</DialogTrigger>
      <DialogContent>
        <DialogTitle>Title</DialogTitle>
        <DialogDescription>Description</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}

describe('Dialog (Native Implementation)', () => {
  it('opens and closes correctly', async () => {
    render(<TestComponent />);

    expect(screen.queryByText('Title')).toBeNull();

    fireEvent.click(screen.getByText('Open'));

    expect(await screen.findByText('Title')).toBeDefined();
    expect(screen.getByText('Description')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByText('Title')).toBeNull();
    expect(screen.queryByText('Description')).toBeNull();

    fireEvent.click(screen.getByText('Open'));
    expect(await screen.findByText('Title')).toBeDefined();
  });
});

function SlottedDialog() {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button">Show preview</button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Preview</DialogTitle>
        <DialogClose asChild>
          <button type="button">Done</button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

it('keeps a single element for both native dialog slots', () => {
  render(<SlottedDialog />);
  fireEvent.click(screen.getByRole('button', { name: 'Show preview' }));
  expect(screen.getByText('Preview')).toBeDefined();
  fireEvent.click(screen.getByRole('button', { name: 'Done' }));
  expect(screen.queryByText('Preview')).toBeNull();
});

it.each(['light', 'dark'] as const)('uses the %s foreground and expands the close target', (mode) => {
  render(
    <ThemeContext.Provider value={{ theme: mode, resolvedTheme: mode, tokens: theme[mode] }}>
      <TestComponent />
    </ThemeContext.Provider>,
  );
  fireEvent.click(screen.getByText('Open'));
  const close = screen.getByRole('button', { name: 'Close' });
  expect(close.querySelector('svg')?.getAttribute('color')).toBe(theme[mode].foreground);
  expect(close.getAttribute('data-inset')).toBe('13');
});
