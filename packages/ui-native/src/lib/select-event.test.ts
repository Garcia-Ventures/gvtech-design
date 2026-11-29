import { describe, expect, it } from 'vitest';

import { selectEvent } from './select-event';

describe('selectEvent', () => {
  it('returns a select event', () => {
    expect(selectEvent().type).toBe('select');
  });
});
