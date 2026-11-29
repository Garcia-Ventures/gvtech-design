import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Button, buttonVariants } from './button';
import { Text } from './text';

describe('Button (Native Implementation)', () => {
  it('renders correctly', () => {
    render(
      <Button>
        <Text>Click me</Text>
      </Button>,
    );
    expect(screen.getByText('Click me')).toBeDefined();
  });

  it('handles onPress', () => {
    const onPress = vi.fn<() => void>();
    render(
      <Button onPress={onPress}>
        <Text>Click me</Text>
      </Button>,
    );

    fireEvent.click(screen.getByText('Click me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled and exposes the disabled state', () => {
    const onPress = vi.fn<() => void>();
    render(
      <Button disabled onPress={onPress}>
        <Text>Save</Text>
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.getAttribute('aria-disabled')).toBe('true');
    fireEvent.click(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('keeps the label on a busy button and names an icon button', () => {
    render(
      <Button accessibilityLabel="Close" accessibilityState={{ busy: true }} size="icon-xs">
        <Text>Close</Text>
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Close' });
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(buttonVariants({ size: 'icon-xs' })).toContain('h-7');
    expect(buttonVariants({ size: 'icon-xs' })).toContain('w-7');
  });
});
