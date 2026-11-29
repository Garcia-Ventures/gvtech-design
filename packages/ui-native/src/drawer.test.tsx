import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from './drawer';

vi.mock('@rn-primitives/dialog', () => {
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
    Trigger: ({ children }: { children?: React.ReactNode }) => {
      const { open, onOpenChange } = ReactMock.useContext(DialogContext);
      return ReactMock.createElement('button', { type: 'button', onClick: () => onOpenChange?.(!open) }, children);
    },
    Portal: ({ children }: { children?: React.ReactNode }) => {
      const { open } = ReactMock.useContext(DialogContext);
      return open ? ReactMock.createElement('div', {}, children) : null;
    },
    Overlay: () => null,
    Content: ReactMock.forwardRef(({ children }: { children?: React.ReactNode }, ref: React.Ref<HTMLDivElement>) => {
      const { open } = ReactMock.useContext(DialogContext);
      return open ? ReactMock.createElement('div', { ref }, children) : null;
    }),
    Title: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('h2', {}, children),
    Description: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('p', {}, children),
    Close: ({ children }: { children?: React.ReactNode }) => {
      const { onOpenChange } = ReactMock.useContext(DialogContext);
      return ReactMock.createElement('button', { type: 'button', onClick: () => onOpenChange?.(false) }, children);
    },
  };
});

vi.mock('react-native-reanimated', () => {
  const ReactMock = require('react');
  return {
    default: {
      View: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children),
    },
    FadeIn: { duration: () => ({}) },
    FadeOut: { duration: () => ({}) },
    SlideInDown: { duration: () => ({}) },
    SlideOutDown: { duration: () => ({}) },
  };
});

function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger>Filters</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Filters</DrawerTitle>
        <DrawerClose>Done</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}

describe('Drawer (Native Implementation)', () => {
  it('opens and closes', async () => {
    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: 'Filters' }));
    expect(await screen.findByRole('heading', { name: 'Filters' })).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('heading', { name: 'Filters' })).toBeNull();
  });
});
