import type { Insets } from 'react-native';

/** Smallest recommended touch target on a phone, in pixels. */
export const MIN_TOUCH_TARGET_PX = 44;

/**
 * Insets that grow a visual box up to {@link MIN_TOUCH_TARGET_PX} without changing its layout.
 * Returns undefined when the visual box is already large enough.
 */
export function hitSlopBelow44(visualPx: number): Insets | undefined {
  if (visualPx >= MIN_TOUCH_TARGET_PX) {
    return undefined;
  }
  const inset = Math.ceil((MIN_TOUCH_TARGET_PX - visualPx) / 2);
  return { top: inset, right: inset, bottom: inset, left: inset };
}
