import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Kbd, KbdGroup } from './kbd';

describe('Kbd (Native Implementation)', () => {
  it('renders the key label', () => {
    render(
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );
    expect(screen.getByText('⌘')).toBeDefined();
    expect(screen.getByText('K')).toBeDefined();
  });
});
