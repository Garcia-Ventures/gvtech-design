import { useRef, useState } from 'react';

export const schedules = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
];

export type SaveSettings = (settings: { name: string; schedule: string }) => Promise<void>;

export default function useSettings(save: SaveSettings) {
  const [name, setName] = useState('');
  const [schedule, setSchedule] = useState(schedules[0]);
  const [status, setStatus] = useState<'editing' | 'invalid' | 'review' | 'saving' | 'failed' | 'saved'>('editing');
  const pending = useRef(false);
  const trimmed = name.trim();

  function review(open: boolean) {
    if (pending.current) return;
    if (!open) setStatus('editing');
    else setStatus(trimmed ? 'review' : 'invalid');
  }

  async function confirm() {
    if (pending.current || status !== 'review') return;
    pending.current = true;
    setStatus('saving');
    try {
      await save({ name: trimmed, schedule: schedule.value });
      setStatus('saved');
    } catch {
      setStatus('failed');
    } finally {
      pending.current = false;
    }
  }

  const message = {
    editing: '',
    invalid: 'Enter a display name.',
    review: '',
    saving: 'Saving changes…',
    failed: 'Could not save. Review your changes and try again.',
    saved: 'Changes saved.',
  }[status];

  return {
    name,
    schedule,
    message,
    review,
    confirm,
    invalid: status === 'invalid',
    saving: status === 'saving',
    reviewing: status === 'review',
    summary: `${trimmed} will receive the ${schedule.label.toLowerCase()} digest.`,
    changeName(value: string) {
      if (pending.current) return;
      setName(value);
      if (status !== 'invalid' || value.trim()) setStatus('editing');
    },
    changeSchedule(value: string | undefined) {
      if (pending.current) return;
      const next = schedules.find((item) => item.value === value);
      if (next) {
        setSchedule(next);
        if (status !== 'invalid') setStatus('editing');
      }
    },
  };
}
