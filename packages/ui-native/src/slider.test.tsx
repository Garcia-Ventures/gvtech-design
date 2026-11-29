import { fireEvent, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Slider } from './slider';

vi.mock('@rn-primitives/slider', () => {
  const ReactMock = require('react');
  return {
    Root: ({ children, onValueChange }: { children?: React.ReactNode; onValueChange?: (value: number[]) => void }) =>
      ReactMock.createElement(
        'div',
        {},
        ReactMock.createElement('button', { type: 'button', onClick: () => onValueChange?.([40]) }, 'Set value'),
        children,
      ),
    Track: ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children),
    Range: () => ReactMock.createElement('div'),
    Thumb: () => ReactMock.createElement('div'),
  };
});

describe('Slider (Native Implementation)', () => {
  it('reports a value change as an array', () => {
    const onValueChange = vi.fn<(value: number[]) => void>();
    render(<Slider value={[10]} onValueChange={onValueChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Set value' }));
    expect(onValueChange).toHaveBeenCalledWith([40]);
  });
});
