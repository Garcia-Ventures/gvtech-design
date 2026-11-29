import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Menubar, MenubarMenu, MenubarTrigger } from './menubar';
import { Text } from './text';

vi.mock('lucide-react-native', () => ({
  Check: () => null,
  ChevronRight: () => null,
  Circle: () => null,
}));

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

vi.mock('@rn-primitives/menubar', () => {
  const ReactMock = require('react');
  const Pass = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  return {
    Root: Pass,
    Menu: Pass,
    Portal: Pass,
    Group: Pass,
    RadioGroup: Pass,
    Sub: Pass,
    Overlay: Pass,
    Content: Pass,
    Trigger: Pass,
    Item: Pass,
    CheckboxItem: Pass,
    RadioItem: Pass,
    Label: Pass,
    Separator: Pass,
    SubTrigger: Pass,
    SubContent: Pass,
    ItemIndicator: Pass,
  };
});

describe('Menubar (Native Implementation)', () => {
  it('renders a menu trigger', () => {
    render(
      <Menubar>
        <MenubarMenu value={undefined}>
          <MenubarTrigger>
            <Text>File</Text>
          </MenubarTrigger>
        </MenubarMenu>
      </Menubar>,
    );
    expect(screen.getByText('File')).toBeDefined();
  });
});
