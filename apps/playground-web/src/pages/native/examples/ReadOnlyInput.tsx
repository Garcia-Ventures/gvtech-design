import { Input } from '@gv-tech/ui-native';

export default function ReadOnlyInput() {
  return <Input accessibilityLabel="Account" editable={false} value="Guest" />;
}
