import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Combobox, ComboboxTrigger, ComboboxValue } from './combobox';

vi.mock('lucide-react-native', () => ({
  Check: () => null,
  ChevronDown: () => null,
  X: () => null,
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

vi.mock('@rn-primitives/dialog', () => {
  const ReactMock = require('react');
  const Pass = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  return {
    Root: Pass,
    Trigger: Pass,
    Portal: Pass,
    Overlay: Pass,
    Content: Pass,
    Title: Pass,
    Description: Pass,
    Close: Pass,
  };
});

describe('Combobox (Native Implementation)', () => {
  it('renders the trigger value', () => {
    render(
      <Combobox>
        <ComboboxTrigger>
          <ComboboxValue>Apple</ComboboxValue>
        </ComboboxTrigger>
      </Combobox>,
    );
    expect(screen.getByText('Apple')).toBeDefined();
  });
});
