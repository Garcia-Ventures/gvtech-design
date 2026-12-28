import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Text,
} from '@gv-tech/ui-native';
import * as React from 'react';
import { AccessibilityInfo, Keyboard, Platform, type TextInput, View } from 'react-native';

import useSettings, { type SaveSettings, schedules } from './useSettings';

export default function NativeSettings({ save }: { save: SaveSettings }) {
  const form = useSettings(save);
  const input = React.useRef<TextInput>(null);
  React.useEffect(() => {
    if (Platform.OS === 'ios' && form.message) AccessibilityInfo.announceForAccessibility(form.message);
  }, [form.message]);

  function review(open: boolean) {
    form.review(open);
    if (open && !form.name.trim()) input.current?.focus();
    else Keyboard.dismiss();
  }

  return (
    <View className="gap-3">
      <Text>Display name</Text>
      <Input
        ref={input}
        accessibilityLabel="Display name"
        accessibilityHint={form.invalid ? form.message : 'Shown in the digest greeting.'}
        value={form.name}
        editable={!form.saving}
        onChangeText={form.changeName}
        onSubmitEditing={() => review(true)}
      />
      <Text variant="caption">Shown in the digest greeting.</Text>
      {form.invalid && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="assertive" className="text-destructive">
          {form.message}
        </Text>
      )}
      <Text>Digest frequency</Text>
      <Select
        value={form.schedule}
        onValueChange={(option) => form.changeSchedule(option?.value)}
        disabled={form.saving}
      >
        <SelectTrigger accessibilityLabel="Digest frequency" disabled={form.saving}>
          <SelectValue placeholder="Choose frequency" />
        </SelectTrigger>
        <SelectContent>
          {schedules.map((item) => (
            <SelectItem key={item.value} value={item.value} label={item.label} />
          ))}
        </SelectContent>
      </Select>
      <Dialog open={form.reviewing} onOpenChange={review}>
        <DialogTrigger asChild disabled={form.saving}>
          <Button disabled={form.saving} accessibilityState={{ busy: form.saving }}>
            Review changes
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Save profile changes?</DialogTitle>
          <DialogDescription>{form.summary}</DialogDescription>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onPress={form.confirm}>Save changes</Button>
        </DialogContent>
      </Dialog>
      {!form.invalid && <Text accessibilityLiveRegion="polite">{form.message}</Text>}
    </View>
  );
}
