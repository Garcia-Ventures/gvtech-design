import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Item, ItemDescription, ItemTitle } from './item';

describe('Item (Native Implementation)', () => {
  it('renders the title and description', () => {
    render(
      <Item>
        <ItemTitle>Invoice</ItemTitle>
        <ItemDescription>Due Friday</ItemDescription>
      </Item>,
    );
    expect(screen.getByText('Invoice')).toBeDefined();
    expect(screen.getByText('Due Friday')).toBeDefined();
  });
});
