import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Text } from './text';

// Mock primitives
vi.mock('@rn-primitives/tabs', () => {
  const TabsContext = React.createContext({ value: '', onValueChange: (_value: string) => {} });

  return {
    Root: ({
      children,
      value,
      defaultValue,
      onValueChange,
    }: {
      children: React.ReactNode;
      value?: string;
      defaultValue?: string;
      onValueChange?: (value: string) => void;
    }) => {
      const [internalValue, setInternalValue] = React.useState(defaultValue || '');
      const currentValue = value !== undefined ? value : internalValue;
      const handleChange = (v: string) => {
        if (value === undefined) {
          setInternalValue(v);
        }
        onValueChange?.(v);
      };
      return React.createElement(
        TabsContext.Provider,
        { value: { value: currentValue, onValueChange: handleChange } },
        children,
      );
    },
    List: ({ children, className }: { children: React.ReactNode; className?: string }) =>
      React.createElement('div', { className }, children),
    Trigger: ({ children, value, className }: { children: React.ReactNode; value: string; className?: string }) => {
      const { onValueChange } = React.useContext(TabsContext);
      return React.createElement('button', { className, onClick: () => onValueChange?.(value) }, children);
    },
    Content: ({ children, value, className }: { children: React.ReactNode; value: string; className?: string }) => {
      const { value: currentValue } = React.useContext(TabsContext);
      return currentValue === value ? React.createElement('div', { className }, children) : null;
    },
    useRootContext: () => ({ value: '' }),
  };
});

describe('Tabs (Native Implementation)', () => {
  it('renders correctly', () => {
    render(
      <Tabs value="tab1" onValueChange={vi.fn<() => void>()}>
        <TabsList>
          <TabsTrigger value="tab1">
            <Text>Tab 1</Text>
          </TabsTrigger>
          <TabsTrigger value="tab2">
            <Text>Tab 2</Text>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">
          <Text>Content 1</Text>
        </TabsContent>
        <TabsContent value="tab2">
          <Text>Content 2</Text>
        </TabsContent>
      </Tabs>,
    );

    expect(screen.getByText('Tab 1')).toBeDefined();
    expect(screen.getByText('Tab 2')).toBeDefined();
    expect(screen.getByText('Content 1')).toBeDefined();
  });

  it('handles tab switching', () => {
    const onValueChange = vi.fn<() => void>();
    render(
      <Tabs value="tab1" onValueChange={onValueChange}>
        <TabsList>
          <TabsTrigger value="tab1">
            <Text>Tab 1</Text>
          </TabsTrigger>
          <TabsTrigger value="tab2">
            <Text>Tab 2</Text>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">
          <Text>Content 1</Text>
        </TabsContent>
        <TabsContent value="tab2">
          <Text>Content 2</Text>
        </TabsContent>
      </Tabs>,
    );

    fireEvent.click(screen.getByText('Tab 2'));
    expect(onValueChange).toHaveBeenCalledWith('tab2');
  });

  it('wraps raw string and fragment labels in a Text element', () => {
    // oxlint-disable-next-line react/jsx-no-useless-fragment
    const fragmentLabel = <>{'Fragment label'}</>;
    render(
      <Tabs value="tab1" onValueChange={vi.fn<() => void>()}>
        <TabsList>
          <TabsTrigger value="tab1">Raw label</TabsTrigger>
          <TabsTrigger value="tab2">{fragmentLabel}</TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    // nodeType 1 (element), not 3 (bare text node) — a bare string under the
    // Pressable/View root is what triggers "Unexpected text node" on RN/web.
    expect(screen.getByText('Raw label').closest('button')?.firstChild?.nodeType).toBe(1);
    expect(screen.getByText('Fragment label').closest('button')?.firstChild?.nodeType).toBe(1);
  });

  it('leaves an explicit Text child untouched so clients keep variant and className control', () => {
    render(
      <Tabs value="tab1" onValueChange={vi.fn<() => void>()}>
        <TabsList>
          <TabsTrigger value="tab1">
            <Text variant="caption" className="font-bold">
              Custom label
            </Text>
          </TabsTrigger>
        </TabsList>
      </Tabs>,
    );

    const label = screen.getByText('Custom label');
    // Not double-wrapped: the client's own Text (with its variant/className
    // props intact) sits directly in the trigger. A wrapper would put an
    // intermediate element between the button and the label. Literal utility
    // classes are not assertable here — the react-native-web shim compiles
    // them to generated `css-text-*` classes.
    expect(label.parentElement?.tagName).toBe('BUTTON');
  });
});
