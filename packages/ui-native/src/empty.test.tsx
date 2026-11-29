import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Empty, EmptyDescription, EmptyTitle } from './empty';

describe('Empty (Native Implementation)', () => {
  it('renders the title and description', () => {
    render(
      <Empty>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try another search.</EmptyDescription>
      </Empty>,
    );
    expect(screen.getByText('No results')).toBeDefined();
    expect(screen.getByText('Try another search.')).toBeDefined();
  });
});
