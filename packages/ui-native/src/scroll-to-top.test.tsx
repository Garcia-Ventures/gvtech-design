import { act, render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ScrollToTop, type ScrollToTopHandle } from './scroll-to-top';

vi.mock('lucide-react-native', () => ({
  ArrowUp: () => null,
}));

describe('ScrollToTop (Native Implementation)', () => {
  it('appears after the scroll offset passes the threshold', () => {
    const ref = React.createRef<ScrollToTopHandle>();
    render(<ScrollToTop ref={ref} />);
    expect(screen.queryByRole('button', { name: 'Scroll to top' })).toBeNull();

    act(() => {
      ref.current?.handleScroll({
        nativeEvent: { contentOffset: { y: 300 } },
      } as never);
    });

    expect(screen.getByRole('button', { name: 'Scroll to top' })).toBeDefined();
  });
});
