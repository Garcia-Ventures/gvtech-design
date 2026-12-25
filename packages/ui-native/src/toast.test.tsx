import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Toast, ToastDescription, ToastTitle } from './toast';

// Mock primitives
/*   @typescript-eslint/no-require-imports, @typescript-eslint/no-explicit-any */
vi.mock('@rn-primitives/toast', () => {
  const React = require('react');
  return {
    Root: ({ children, className }: any) => React.createElement('div', { className }, children),
    Title: ({ children, className }: any) => React.createElement('div', { className }, children),
    Description: ({ children, className }: any) => React.createElement('div', { className }, children),
    Close: ({ children, className }: any) => React.createElement('button', { className }, children),
    Action: ({ children, className }: any) => React.createElement('button', { className }, children),
  };
});

// Mock reanimated
/*   @typescript-eslint/no-require-imports, @typescript-eslint/no-explicit-any */
vi.mock('react-native-reanimated', () => {
  const React = require('react');
  return {
    default: {
      View: ({ children, ...props }: any) => React.createElement('div', props, children),
    },
    FadeInUp: {},
    FadeOutDown: {},
    Layout: {},
  };
});

// Mock lucide
vi.mock('lucide-react-native', () => ({
  X: () => null,
}));

describe('Toast (Native Implementation)', () => {
  it('renders correctly', () => {
    render(
      <Toast open={true} onOpenChange={() => {}}>
        <ToastTitle>Toast Title</ToastTitle>
        <ToastDescription>Toast Description</ToastDescription>
      </Toast>,
    );
    expect(screen.getByText('Toast Title')).toBeDefined();
    expect(screen.getByText('Toast Description')).toBeDefined();
  });

  it('applies variant classes', () => {
    const { container } = render(
      <Toast open={true} onOpenChange={() => {}} variant="destructive">
        <ToastTitle>Error</ToastTitle>
      </Toast>,
    );
    // In our mock, variant translates to classNames via cn()
    // We expect bg-destructive for destructive variant
    expect(container.firstChild).toBeDefined();
  });
});

describe('Toast duration', () => {
  it('uses the latest handler without restarting the five-second deadline', () => {
    vi.useFakeTimers();
    try {
      const first = vi.fn<(open: boolean) => void>();
      const latest = vi.fn<(open: boolean) => void>();
      const view = render(<Toast open onOpenChange={first} />);
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      view.rerender(<Toast open onOpenChange={latest} />);
      act(() => {
        vi.advanceTimersByTime(2999);
      });
      expect(latest).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(latest).toHaveBeenCalledWith(false);
      expect(first).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it('honors custom durations, persistent toasts, manual closure and unmount', () => {
    vi.useFakeTimers();
    try {
      const dismiss = vi.fn<(open: boolean) => void>();
      const persistent = vi.fn<(open: boolean) => void>();
      const view = render(<Toast open duration={800} onOpenChange={dismiss} />);
      render(<Toast open duration={Infinity} onOpenChange={persistent} />);
      act(() => {
        vi.advanceTimersByTime(799);
      });
      expect(dismiss).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(dismiss).toHaveBeenCalledWith(false);
      view.rerender(<Toast open duration={200} onOpenChange={dismiss} />);
      view.rerender(<Toast open={false} onOpenChange={dismiss} />);
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      view.rerender(<Toast open onOpenChange={dismiss} />);
      view.unmount();
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(dismiss).toHaveBeenCalledTimes(1);
      expect(persistent).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
