import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DirectionProvider, useDirection } from './direction';
import { Text } from './text';

function ReadDirection() {
  return <Text>{useDirection()}</Text>;
}

describe('Direction (Native Implementation)', () => {
  it('renders children and reports ltr', () => {
    render(
      <DirectionProvider>
        <ReadDirection />
      </DirectionProvider>,
    );
    expect(screen.getByText('ltr')).toBeDefined();
  });
});
