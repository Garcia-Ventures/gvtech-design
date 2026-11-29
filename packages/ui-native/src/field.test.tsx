import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Field, FieldError, FieldLabel } from './field';

describe('Field (Native Implementation)', () => {
  it('shows the first error message', () => {
    render(
      <Field>
        <FieldLabel>Email</FieldLabel>
        <FieldError errors={[{ message: 'Required' }]} />
      </Field>,
    );
    expect(screen.getByText('Email')).toBeDefined();
    expect(screen.getByText('Required')).toBeDefined();
  });
});
