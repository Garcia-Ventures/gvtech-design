import { Input } from '@gv-tech/ui-native';
import { useState } from 'react';
import { Text } from 'react-native';

export default function InputExample() {
  const [value, setValue] = useState('');

  return (
    <>
      <Text>Email</Text>
      <Input
        accessibilityLabel="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={value}
        onChangeText={setValue}
      />
    </>
  );
}
