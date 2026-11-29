import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SupportFab } from './support-fab';

vi.mock('lucide-react-native', () => ({
  Coffee: () => null,
  ExternalLink: () => null,
  X: () => null,
}));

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

vi.mock('@rn-primitives/dialog', () => {
  const ReactMock = require('react');
  const Pass = ReactMock.forwardRef(({ children }: { children?: React.ReactNode }, ref: React.Ref<HTMLDivElement>) =>
    ReactMock.createElement('div', { ref }, children),
  );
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

describe('SupportFab (Native Implementation)', () => {
  it('renders a named support button', () => {
    render(<SupportFab creatorId="gvtech" />);
    expect(screen.getByRole('button', { name: 'Support this project' })).toBeDefined();
  });
});
