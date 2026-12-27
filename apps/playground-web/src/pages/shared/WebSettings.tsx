import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@gv-tech/ui-web';
import { useId, useRef } from 'react';

import useSettings, { type SaveSettings, schedules } from './useSettings';

export default function WebSettings({ save }: { save: SaveSettings }) {
  const form = useSettings(save);
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  function review(open: boolean) {
    form.review(open);
    if (open && !form.name.trim()) input.current?.focus();
  }

  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        review(true);
      }}
    >
      <Label htmlFor={id}>Display name</Label>
      <Input
        id={id}
        ref={input}
        value={form.name}
        readOnly={form.saving}
        onChange={(event) => form.changeName(event.currentTarget.value)}
        aria-invalid={form.invalid}
        aria-describedby={id + '-hint ' + id + '-error'}
      />
      <p id={id + '-hint'} className="text-muted-foreground text-sm">
        Shown in the digest greeting.
      </p>
      <p id={id + '-error'} role="alert" className="text-destructive empty:hidden">
        {form.invalid && form.message}
      </p>
      <Label htmlFor={id + '-schedule'}>Digest frequency</Label>
      <Select value={form.schedule.value} onValueChange={form.changeSchedule} disabled={form.saving}>
        <SelectTrigger id={id + '-schedule'} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {schedules.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Dialog open={form.reviewing} onOpenChange={review}>
        <DialogTrigger asChild>
          <Button type="button" aria-disabled={form.saving} aria-busy={form.saving}>
            Review changes
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Save profile changes?</DialogTitle>
          <DialogDescription>{form.summary}</DialogDescription>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button type="button" onClick={form.confirm}>
            Save changes
          </Button>
        </DialogContent>
      </Dialog>
      <output className="text-sm">{!form.invalid && form.message}</output>
    </form>
  );
}
