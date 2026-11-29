import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu';
import { Text } from './text';

vi.mock('lucide-react-native', () => ({
  Check: () => null,
  ChevronRight: () => null,
  Circle: () => null,
}));

vi.mock('@rn-primitives/dropdown-menu', () => {
  const ReactMock = require('react');
  const Pass = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  const Content = ({ children, side }: { children?: React.ReactNode; side?: string }) =>
    ReactMock.createElement('div', { 'data-side': side }, children);
  const Item = ReactMock.forwardRef(
    (
      { children, onPress, ...props }: { children?: React.ReactNode; onPress?: () => void },
      ref: React.Ref<HTMLButtonElement>,
    ) => ReactMock.createElement('button', { ref, type: 'button', onClick: onPress, ...props }, children),
  );

  return {
    Root: Pass,
    Trigger: Pass,
    Portal: Pass,
    Group: Pass,
    RadioGroup: Pass,
    Sub: Pass,
    Overlay: Pass,
    Content,
    Item,
    CheckboxItem: Pass,
    RadioItem: Pass,
    Label: Pass,
    Separator: Pass,
    SubTrigger: Pass,
    SubContent: Pass,
    ItemIndicator: Pass,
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
  };
});

describe('DropdownMenu (Native Implementation)', () => {
  it('calls onSelect when an item is pressed', () => {
    const onSelect = vi.fn<(event: Event) => void>();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Text>Open</Text>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={onSelect}>
            <Text>Rename</Text>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Rename' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0]?.[0]).toMatchObject({ type: 'select' });
  });

  it('maps left and right sides to bottom', () => {
    render(
      <DropdownMenu>
        <DropdownMenuContent side="left">
          <Text>Panel</Text>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    expect(screen.getByText('Panel').parentElement?.getAttribute('data-side')).toBe('bottom');
  });

  it('keeps Radix out of the native module', () => {
    const nativePath = resolve(dirname(fileURLToPath(import.meta.url)), 'dropdown-menu.tsx');
    const webPath = resolve(dirname(fileURLToPath(import.meta.url)), 'dropdown-menu.web.tsx');
    expect(readFileSync(nativePath, 'utf8')).not.toContain('@radix-ui/react-dropdown-menu');
    expect(readFileSync(webPath, 'utf8')).toContain('@radix-ui/react-dropdown-menu');
  });
});
