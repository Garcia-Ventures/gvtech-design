import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ContextMenu, ContextMenuTrigger } from './context-menu';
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

vi.mock('@rn-primitives/context-menu', () => {
  const ReactMock = require('react');
  const Pass = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  return {
    Root: Pass,
    Trigger: Pass,
    Portal: Pass,
    Group: Pass,
    RadioGroup: Pass,
    Sub: Pass,
    Overlay: Pass,
    Content: Pass,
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

describe('ContextMenu (Native Implementation)', () => {
  it('renders the trigger', () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>
          <Text>Row</Text>
        </ContextMenuTrigger>
      </ContextMenu>,
    );
    expect(screen.getByText('Row')).toBeDefined();
  });
});
