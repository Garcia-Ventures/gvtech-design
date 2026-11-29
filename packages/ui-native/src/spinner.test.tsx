import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Spinner } from './spinner';

describe('Spinner (Native Implementation)', () => {
  it('renders a progress indicator', () => {
    render(<Spinner />);
    expect(screen.getByRole('progressbar')).toBeDefined();
  });
});
