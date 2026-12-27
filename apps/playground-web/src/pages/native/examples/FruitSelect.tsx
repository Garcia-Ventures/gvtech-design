import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@gv-tech/ui-native';
import { useState } from 'react';

export default function FruitSelect() {
  const [fruit, setFruit] = useState<{ value: string; label: string }>();

  return (
    <Select value={fruit} onValueChange={setFruit}>
      <SelectTrigger accessibilityLabel="Fruit">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple" label="Apple" />
        <SelectItem value="banana" label="Banana" />
      </SelectContent>
    </Select>
  );
}
