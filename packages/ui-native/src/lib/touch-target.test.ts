import { describe, expect, it } from 'vitest';

import { hitSlopBelow44, MIN_TOUCH_TARGET_PX } from './touch-target';

describe('hitSlopBelow44', () => {
  it('expands a 28px box to 44px', () => {
    expect(hitSlopBelow44(28)).toEqual({ top: 8, right: 8, bottom: 8, left: 8 });
  });

  it('leaves a box that is already 44px', () => {
    expect(MIN_TOUCH_TARGET_PX).toBe(44);
    expect(hitSlopBelow44(44)).toBeUndefined();
    expect(hitSlopBelow44(48)).toBeUndefined();
  });
});
