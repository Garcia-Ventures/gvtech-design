import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './alert-dialog';

vi.mock('@rn-primitives/alert-dialog', () => {
  const ReactMock = require('react');
  const DialogContext = ReactMock.createContext({ open: false, onOpenChange: (_open: boolean) => {} });

  return {
    Root: ({
      children,
      open,
      onOpenChange,
    }: {
      children?: React.ReactNode;
      open?: boolean;
      onOpenChange?: (open: boolean) => void;
    }) => ReactMock.createElement(DialogContext.Provider, { value: { open, onOpenChange } }, children),
    Trigger: ({ children, ...props }: { children?: React.ReactNode }) => {
      const { open, onOpenChange } = ReactMock.useContext(DialogContext);
      return ReactMock.createElement(
        'button',
        { type: 'button', onClick: () => onOpenChange?.(!open), ...props },
        children,
      );
    },
    Portal: ({ children }: { children?: React.ReactNode }) => {
      const { open } = ReactMock.useContext(DialogContext);
      return open ? ReactMock.createElement('div', {}, children) : null;
    },
    Overlay: ReactMock.forwardRef(({ children }: { children?: React.ReactNode }, ref: React.Ref<HTMLDivElement>) => {
      const { open } = ReactMock.useContext(DialogContext);
      return open ? ReactMock.createElement('div', { ref }, children) : null;
    }),
    Content: ReactMock.forwardRef(({ children }: { children?: React.ReactNode }, ref: React.Ref<HTMLDivElement>) => {
      const { open } = ReactMock.useContext(DialogContext);
      return open ? ReactMock.createElement('div', { ref }, children) : null;
    }),
    Title: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('h2', {}, children),
    Description: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('p', {}, children),
    Action: ({ children }: { children?: React.ReactNode }) =>
      ReactMock.createElement('button', { type: 'button' }, children),
    Cancel: ReactMock.forwardRef(({ children }: { children?: React.ReactNode }, ref: React.Ref<HTMLButtonElement>) => {
      const { onOpenChange } = ReactMock.useContext(DialogContext);
      return ReactMock.createElement('button', { ref, type: 'button', onClick: () => onOpenChange?.(false) }, children);
    }),
  };
});

vi.mock('react-native-reanimated', () => {
  const ReactMock = require('react');
  return {
    default: {
      View: ReactMock.forwardRef(({ children }: { children?: React.ReactNode }, ref: React.Ref<HTMLDivElement>) =>
        ReactMock.createElement('div', { ref }, children),
      ),
    },
    FadeIn: { duration: () => ({}) },
    FadeOut: { duration: () => ({}) },
  };
});

function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger>Delete</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Remove file</AlertDialogTitle>
        <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        <AlertDialogCancel>Keep</AlertDialogCancel>
        <AlertDialogAction>Confirm</AlertDialogAction>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe('AlertDialog (Native Implementation)', () => {
  it('opens and dismisses', async () => {
    render(<Example />);
    expect(screen.queryByText('Remove file')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Remove file')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Keep' }));
    expect(screen.queryByText('Remove file')).toBeNull();
  });

  it('wraps raw trigger, action, and cancel labels in a Text element', async () => {
    render(<Example />);

    // nodeType 1 (element), not 3 (bare text node under the Pressable root)
    expect(screen.getByText('Delete').closest('button')?.firstChild?.nodeType).toBe(1);

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Keep')).toBeDefined();
    expect(screen.getByText('Keep').closest('button')?.firstChild?.nodeType).toBe(1);
    expect(screen.getByText('Confirm').closest('button')?.firstChild?.nodeType).toBe(1);
  });
});
