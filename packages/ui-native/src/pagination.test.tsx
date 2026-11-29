import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Pagination, PaginationContent, PaginationItem, PaginationPrevious } from './pagination';

vi.mock('lucide-react-native', () => ({
  ChevronLeft: () => null,
  ChevronRight: () => null,
  MoreHorizontal: () => null,
}));

describe('Pagination (Native Implementation)', () => {
  it('calls the previous handler', () => {
    const onPress = vi.fn<() => void>();
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious onPress={onPress} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Go to previous page' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
