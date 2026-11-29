import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from './navigation-menu';
import { Text } from './text';

vi.mock('lucide-react-native', () => ({
  ChevronDown: () => null,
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

vi.mock('@rn-primitives/navigation-menu', () => {
  const ReactMock = require('react');
  const Pass = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  return {
    Root: Pass,
    List: Pass,
    Item: Pass,
    Trigger: Pass,
    Content: Pass,
    Portal: Pass,
    Link: Pass,
    Viewport: Pass,
    Indicator: Pass,
  };
});

describe('NavigationMenu (Native Implementation)', () => {
  it('renders a menu item', () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <Text>Docs</Text>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );
    expect(screen.getByText('Docs')).toBeDefined();
  });
});
