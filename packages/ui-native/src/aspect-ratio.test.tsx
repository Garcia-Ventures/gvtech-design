import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { AspectRatio } from './aspect-ratio';
import { Text } from './text';

vi.mock('@rn-primitives/aspect-ratio', () => {
  const ReactMock = require('react');
  return {
    Root: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children),
  };
});

describe('AspectRatio (Native Implementation)', () => {
  it('renders its children', () => {
    render(
      <AspectRatio ratio={16 / 9}>
        <Text>Frame</Text>
      </AspectRatio>,
    );
    expect(screen.getByText('Frame')).toBeDefined();
  });
});
