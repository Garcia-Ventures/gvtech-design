import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Input } from './input';

describe('Input (Native Implementation)', () => {
  it('renders correctly', () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeDefined();
  });

  it('handles onChangeText', () => {
    const onChangeText = vi.fn<() => void>();
    render(<Input placeholder="Enter text" onChangeText={onChangeText} />);

    const input = screen.getByPlaceholderText('Enter text');
    fireEvent.change(input, { target: { value: 'Hello' } });

    // Note: In react-native-web, onChange mapping might vary
    expect(onChangeText).toHaveBeenCalledWith('Hello');
  });

  it('blocks editing when disabled and restores editing when enabled', async () => {
    const user = userEvent.setup();
    const onChangeText = vi.fn<(text: string) => void>();
    const field = (disabled: boolean) => (
      <Input accessibilityLabel="Name" disabled={disabled} editable readOnly={false} onChangeText={onChangeText} />
    );
    const { rerender } = render(field(true));
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input).toHaveProperty('readOnly', true);
    expect(input).toHaveAttribute('aria-disabled', 'true');
    await user.type(input, 'Ada');
    expect(onChangeText).not.toHaveBeenCalled();
    rerender(field(false));
    expect(input).not.toHaveAttribute('aria-disabled');
    await user.type(input, 'Ada');
    expect(onChangeText).toHaveBeenLastCalledWith('Ada');
  });

  it('keeps editable=false read-only without marking the field disabled', () => {
    render(<Input placeholder="Enter text" editable={false} />);
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).not.toHaveAttribute('aria-disabled');
    expect(input).toHaveProperty('readOnly', true);
  });
});
