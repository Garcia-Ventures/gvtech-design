import type { TestingLibraryMatchers } from '@testing-library/jest-dom/matchers';

// jest-dom's vitest entry augments Assertion with one type parameter.
// Vitest 5's Assertion is <R, T>, so that augmentation does not apply.
declare module 'vitest' {
  interface Assertion<R extends void | Promise<void> = void, T = unknown> extends TestingLibraryMatchers<unknown, R> {}

  interface AsymmetricMatchersContaining extends TestingLibraryMatchers<unknown, void> {}
}
