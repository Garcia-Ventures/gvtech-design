import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';

import type { SaveSettings } from './useSettings';
import WebSettings from './WebSettings';

it('validates whitespace, follows keyboard order and restores focus on Escape', async () => {
  const user = userEvent.setup();
  const save = vi.fn<SaveSettings>();
  render(<WebSettings save={save} />);
  const name = screen.getByRole('textbox', { name: 'Display name' });
  const review = screen.getByRole('button', { name: 'Review changes' });
  await user.tab();
  expect(name).toHaveFocus();
  await user.keyboard('  {Enter}');
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a display name.');
  expect(screen.queryByRole('dialog')).toBeNull();
  await user.type(name, 'Ada');
  await user.tab();
  expect(screen.getByRole('combobox', { name: 'Digest frequency' })).toHaveFocus();
  await user.tab();
  expect(review).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('dialog', { name: 'Save profile changes?' })).toHaveTextContent(
    'Ada will receive the weekly digest.',
  );
  await user.keyboard('{Escape}');
  await waitFor(() => expect(review).toHaveFocus());
  expect(save).not.toHaveBeenCalled();
});

it('retains edits across cancel and failure, and blocks duplicate saves', async () => {
  const user = userEvent.setup();
  const pending = Promise.withResolvers<void>();
  const save = vi.fn<SaveSettings>().mockRejectedValueOnce(new Error('Offline')).mockReturnValueOnce(pending.promise);
  render(<WebSettings save={save} />);
  const name = screen.getByRole('textbox');
  const review = screen.getByRole('button', { name: 'Review changes' });
  await user.type(name, ' Ada ');
  await user.click(screen.getByRole('combobox'));
  await user.click(screen.getByRole('option', { name: 'Monthly' }));
  await user.click(review);
  await user.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(save).not.toHaveBeenCalled();
  await user.click(review);
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(await screen.findByText(/Could not save/)).toBeVisible();
  expect(name).toHaveValue(' Ada ');
  expect(save).toHaveBeenCalledWith({ name: 'Ada', schedule: 'monthly' });
  await user.click(review);
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(review).toHaveAttribute('aria-busy', 'true');
  expect(screen.getByRole('combobox')).toBeDisabled();
  await user.click(review);
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(save).toHaveBeenCalledTimes(2);
  pending.resolve();
  expect(await screen.findByText('Changes saved.')).toBeVisible();
});

it('keeps the name error until the name contains non-whitespace text', async () => {
  const user = userEvent.setup();
  render(<WebSettings save={vi.fn<SaveSettings>()} />);
  const name = screen.getByRole('textbox');
  await user.click(screen.getByRole('button', { name: 'Review changes' }));
  await user.click(screen.getByRole('combobox'));
  await user.click(screen.getByRole('option', { name: 'Monthly' }));
  await user.type(name, ' ');
  expect(name).toHaveAttribute('aria-invalid', 'true');
  expect(name).toHaveAccessibleDescription(/Enter a display name/);
  await user.type(name, 'A');
  expect(name).toHaveAttribute('aria-invalid', 'false');
  expect(name).not.toHaveAccessibleDescription(/Enter a display name/);
});
