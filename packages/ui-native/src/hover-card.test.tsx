import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HoverCard, HoverCardTrigger } from './hover-card';
import { Text } from './text';

vi.mock('@rn-primitives/hover-card', () => {
  const ReactMock = require('react');
  const Pass = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  return { Root: Pass, Trigger: Pass, Portal: Pass, Content: Pass };
});

describe('HoverCard (Native Implementation)', () => {
  it('renders the trigger', () => {
    render(
      <HoverCard>
        <HoverCardTrigger>
          <Text>Profile</Text>
        </HoverCardTrigger>
      </HoverCard>,
    );
    expect(screen.getByText('Profile')).toBeDefined();
  });
});
