---
name: gvtech
description: Set up and use @gv-tech/ui-web and @gv-tech/ui-native, including Tailwind v4, NativeWind v5, and theme tokens.
---

# GV Tech design system

Use this when installing or building UI with `@gv-tech/ui-web` or `@gv-tech/ui-native` in an application. Props come from `@gv-tech/ui-core`. Import components from the platform package. Style with semantic classes (`bg-background`, `text-foreground`, `bg-primary`, `border-border`, `bg-muted`) and merge classes with `cn()`.

Icons are `lucide-react` on web and `lucide-react-native` on native.

## Web

```bash
npm install @gv-tech/ui-web @gv-tech/design-tokens lucide-react next-themes
```

In the global stylesheet, import tokens before Tailwind, then scan the published components:

```css
@import '@gv-tech/design-tokens/theme.css';
@import 'tailwindcss';
@source '../node_modules/@gv-tech/ui-web/dist/**/*.mjs';
@custom-variant dark (&:where(.dark, .dark *));
```

This example assumes `app/globals.css`. Resolve `@source` relative to the stylesheet. For `src/app/globals.css`, use `../../node_modules/@gv-tech/ui-web/dist/**/*.mjs`. Tailwind needs this scan to generate the component styles.

`theme.css` already contains the `@theme` color map and the `:root` / `.dark` HSL channels. Do not paste a second copy.

Wrap the root with `ThemeProvider` from `@gv-tech/ui-web` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`). It toggles the `.dark` class.

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from '@gv-tech/ui-web';
```

## Native

Matches `docs/how-to/setup-react-native.md`. Expo SDK 58, NativeWind `5.0.0-rc.1`, `react-native-css` `3.1.0-rc.1`. Do not paste HSL channels and do not import `theme.css`. The app imports `@gv-tech/design-tokens/native.css`. That file's `@theme` block registers the color utilities. Dark values use `prefers-color-scheme`. Pass `inlineVariables` from `@gv-tech/design-tokens/native-preset` into Metro so those colors stay dynamic. Do not `require('nativewind/preset')`. NativeWind v5 does not export it.

`nativewind` and `tailwindcss` are peers of `@gv-tech/ui-native`. Install them in the app so Metro loads one copy.

```bash
npm install @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
npx expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native
```

Pin `lightningcss` to `1.30.1` in the app (`overrides`, and `resolutions` when the installer reads that field). A pin in the design-system repo does not apply here.

```json
{
  "overrides": {
    "lightningcss": "1.30.1"
  },
  "resolutions": {
    "lightningcss": "1.30.1"
  }
}
```

In `postcss.config.mjs` at the app root:

```js
export default { plugins: { '@tailwindcss/postcss': {} } };
```

`src/global.css`:

```css
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css';
@import 'nativewind/theme';
@import '@gv-tech/design-tokens/native.css';

@source './**/*.{js,jsx,ts,tsx}';
@source '../node_modules/@gv-tech/ui-native/src/**/*.{js,jsx,ts,tsx}';
```

Import that file from the app entry (`App.tsx` or `index.js`). `@source` scans source, not `dist`. Metro resolves the `react-native` export to source. Paths are relative to the CSS file.

Metro:

```js
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const { inlineVariables } = require('@gv-tech/design-tokens/native-preset');

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {
  input: './src/global.css',
  inlineVariables,
});
```

`nativewind-env.d.ts` at the project root, included from `tsconfig.json`:

```ts
/// <reference types="nativewind/types" />
/// <reference types="expo/types" />
```

For native Dialog, import `PortalHost` from `@gv-tech/ui-native` and mount it once inside `ThemeProvider` after the screen content. Pass one element to `DialogTrigger asChild` and `DialogClose asChild`.

Babel. `react-native-worklets/plugin` last. Reanimated 4 does not use `react-native-reanimated/plugin`.

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-worklets/plugin'],
  };
};
```

Screen roots use `flex-1 bg-background`. Text strings go inside `<Text>`. Press handlers are `onPress`, not `onClick`. `ThemeProvider` calls `Appearance.setColorScheme`, which is what the dark media query follows. Set `userInterfaceStyle` to `automatic`.

```tsx
import { Button, Text, ThemeProvider } from '@gv-tech/ui-native';
import { View } from 'react-native';

export default function App() {
  return (
    <ThemeProvider value="system">
      <View className="bg-background flex-1 items-center justify-center p-6">
        <Button onPress={() => {}}>
          <Text>Continue</Text>
        </Button>
      </View>
    </ThemeProvider>
  );
}
```
