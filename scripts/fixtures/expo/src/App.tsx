import './global.css';
import { theme } from '@gv-tech/design-tokens';
import { Button, PortalHost, Text, ThemeProvider } from '@gv-tech/ui-native';
import { Moon } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import DialogExample from './DialogExample';

export default function App() {
  const [dark, setDark] = useState(false);
  const mode = dark ? 'dark' : 'light';
  return (
    <ThemeProvider value={mode}>
      <View className="bg-background flex-1 items-center justify-center gap-4">
        <Text>{dark ? 'Dark theme' : 'Light theme'}</Text>
        <Button accessibilityLabel="Switch theme" onPress={() => setDark(!dark)}>
          <Moon size={18} color={theme[mode].primaryForeground} />
          Switch theme
        </Button>
        <Button accessibilityLabel="Saving" disabled accessibilityState={{ busy: true }}>
          Saving
        </Button>
        <DialogExample />
      </View>
      <PortalHost />
    </ThemeProvider>
  );
}
