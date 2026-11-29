import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from './breadcrumb';

vi.mock('lucide-react-native', () => ({
  ChevronRight: () => null,
  MoreHorizontal: () => null,
}));

vi.mock('@rn-primitives/slot', () => {
  const ReactMock = require('react');
  const Slot = ({ children }: { children?: React.ReactNode }) => ReactMock.createElement('div', {}, children);
  return { Slot };
});

describe('Breadcrumb (Native Implementation)', () => {
  it('renders the current page', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getByText('Settings')).toBeDefined();
  });
});
