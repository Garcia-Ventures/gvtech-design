import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ScrollArea } from './scroll-area';
import { Text } from './text';

describe('ScrollArea (Native Implementation)', () => {
  it('renders its children', () => {
    render(
      <ScrollArea>
        <Text>Notes</Text>
      </ScrollArea>,
    );
    expect(screen.getByText('Notes')).toBeDefined();
  });
});
