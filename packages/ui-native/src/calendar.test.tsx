import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Calendar } from './calendar';

vi.mock('@react-native-community/datetimepicker', () => {
  const ReactMock = require('react');
  return {
    default: ({ onValueChange }: { onValueChange?: (event: unknown, date: Date) => void }) =>
      ReactMock.createElement(
        'button',
        {
          type: 'button',
          onClick: () => onValueChange?.({ type: 'set' }, new Date('2026-06-01T00:00:00.000Z')),
        },
        'Pick date',
      ),
  };
});

describe('Calendar (Native Implementation)', () => {
  it('forwards the picker change', () => {
    const onChange = vi.fn<(event: unknown, date?: Date) => void>();
    render(<Calendar value={new Date('2026-01-01T00:00:00.000Z')} onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: 'Pick date' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[1]).toEqual(new Date('2026-06-01T00:00:00.000Z'));
  });
});
