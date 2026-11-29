import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { InputGroup, InputGroupAddon, InputGroupText } from './input-group';

describe('InputGroup (Native Implementation)', () => {
  it('renders the addon text', () => {
    render(
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(screen.getByText('https://')).toBeDefined();
  });
});
