# How-to: Set up React Native

Task: install `@gv-tech/ui-native` in an Expo app so a Button paints with GV semantic tokens in light and dark.

Tested with Expo SDK 58, NativeWind `5.0.0-rc.1`, and `react-native-css` `3.1.0-rc.1`, the same set `apps/native-playground` uses. `@gv-tech/ui-native` and `@gv-tech/design-tokens` release together. Install both from that release.

The supported install is the npm package. Copying `packages/ui-native` with the shadcn CLI does not configure Metro, Babel, NativeWind, or tokens.

## 1. Install

```bash
bun add @gv-tech/ui-native @gv-tech/design-tokens nativewind@5.0.0-rc.1 react-native-css@3.1.0-rc.1 tailwindcss@4 @tailwindcss/postcss@4 postcss
bunx expo install expo-system-ui react-native-reanimated react-native-svg react-native-worklets lucide-react-native
```

Install Worklets alongside Reanimated. Reanimated declares which Worklets version it needs. The Expo SDK 58 playground pairs Reanimated `4.7.1` with Worklets `0.13.0`. Keep the pair aligned when updating Expo.

Pin both NativeWind packages exactly. `nativewind@5.0.0-rc.1` requires `react-native-css@3.1.0-rc.1`.

`expo install` picks the SDK build of Reanimated, SVG, and worklets. Reanimated 4 uses `react-native-worklets/plugin`, not `react-native-reanimated/plugin`.

NativeWind v5 needs `lightningcss` `1.30.1` in the app. Overrides in this repository do not apply to an app that depends on the published package. Add both fields when the installer reads them:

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

Then reinstall.

## 2. Global CSS

Create `postcss.config.mjs` at the app root so Metro can compile Tailwind utilities.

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

`native.css` is generated from `theme.ts` and `palette.ts`. Its `@theme` block registers `bg-primary`, sidebar, brand, and semantic colors, and its radius tokens are pixels because React Native does not resolve CSS `calc()`. Light values sit on `:root`. Dark values sit in `@media (prefers-color-scheme: dark)`. NativeWind v5 rejects a `.dark` class selector.

Do not import `@gv-tech/design-tokens/theme.css` here. That file is the web sheet. It adds shadcn `@custom-variant` rules NativeWind does not use.

`@source` must see the package source. Metro loads the `react-native` export, which is `packages/ui-native/src/index.ts`, not `dist`. The playground points the second `@source` at `../../../packages/ui-native/src` because it consumes the workspace package. Tailwind v4 does not load a `content` array in `tailwind.config.js` unless the CSS file has `@config`, and `nativewind/preset` is not an export of NativeWind v5.

Import the CSS relative to the entry. The workspace playground uses `../global.css` from `src/app/App.tsx`. For `src/App.tsx`, use the following import.

```tsx
import './global.css';
```

## 3. Metro

`inlineVariables.exclude` lists every `--color-*` token. Without it, NativeWind bakes the light color into `bg-primary` and the dark media query never applies.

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

`apps/native-playground/metro.config.js` also wraps Nx and `react-native-svg-transformer`. Leave those out of an app. Set `userInterfaceStyle` to `automatic` in `app.json` so Expo follows the system scheme. `ThemeProvider` calls `Appearance.setColorScheme`, which is what the dark media query hears.

## 4. Babel

`react-native-worklets/plugin` stays last:

```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: ['react-native-worklets/plugin'],
  };
};
```

The playground also lists `@babel/plugin-proposal-export-namespace-from` before the worklets plugin. A new Expo SDK 58 app does not need that plugin.

## 5. TypeScript

`nativewind-env.d.ts` at the project root:

```ts
/// <reference types="nativewind/types" />
/// <reference types="expo/types" />
```

Include it from `tsconfig.json`. The Expo reference declares CSS side-effect imports for strict TypeScript builds.

## 6. Render

Wrap the tree in `ThemeProvider`. It sets `Appearance`, which switches the dark media query. Screen roots use `flex-1`. Button wraps bare labels in native Text and applies its foreground token. Press handlers are `onPress`.

```tsx
import './global.css';
import { Button, PortalHost, ThemeProvider } from '@gv-tech/ui-native';
import { View } from 'react-native';

export default function App() {
  return (
    <ThemeProvider value="system">
      <View className="bg-background flex-1 items-center justify-center p-6">
        <Button onPress={() => {}}>Continue</Button>
      </View>
      <PortalHost />
    </ThemeProvider>
  );
}
```

For plain Expo with `main` set to `index.js`, [register the root](../../scripts/fixtures/expo/index.js). With Expo Router, keep the router entry and place the CSS import, provider and host in the root layout.

Mount one `PortalHost` inside the root `ThemeProvider`, after the screen content. Import it from the same release of `@gv-tech/ui-native` as Dialog. Without the host the trigger can change state while the dialog stays invisible. Older releases without this export require `PortalHost` from the same instance of `@rn-primitives/portal` used by the dialog.

[The example dialog](../../scripts/fixtures/expo/src/DialogExample.tsx) wraps one Button in `DialogTrigger asChild` and another in `DialogClose asChild`. Its title and description appear inside `DialogContent`. Pass a single element to each `asChild` slot. Use a plain label only when the primitive renders its own control.

For a busy button, supply an explicit `accessibilityLabel` alongside `accessibilityState={{ busy: true }}` so Android includes the action name with the busy state.

The default button uses `bg-primary` (forest green in light, bright green in dark).

## 7. Bare React Native

Install Reanimated for that CLI, then use the same Babel plugin, Metro `withNativeWind` wrapper, CSS entry, and `inlineVariables` exclude list. There is no Expo install step to pick SDK versions. Match Reanimated and SVG to the peers in `@gv-tech/ui-native`, then select Worklets using the installed Reanimated package’s peer range.

## When it looks wrong

- Classes missing after a production bundle: `@source` is not seeing `node_modules/@gv-tech/ui-native/src`.
- Unstyled primary: `native.css` is not imported, so `@theme` never registered `--color-primary`.
- Dark mode stays on the light primary: `inlineVariables.exclude` is missing, or the screen is outside `ThemeProvider`.
- Metro or lightningcss deserialization errors: [Debug NativeWind](./debug-nativewind.md).
- `onClick`, `onChange`, or `htmlFor`: [Divergence Registry](../reference/divergence-registry.md).

## Verify a standalone consumer

From the design system root, build and pack the current packages. The check requires registry access for uncached packages.

```bash
bun --filter @gv-tech/design-tokens build
bun --filter @gv-tech/ui-core build
bun --filter @gv-tech/ui-native build
bun run check:expo
```

The [Expo fixture](../../scripts/fixtures/expo/src/App.tsx) runs outside the workspace. CI checks TypeScript, both Metro production bundles and the compiled light and dark values for the screen, Button and label. A separate Vitest test uses the DOM shim for role, name, disabled and busy state, and theme switching.

Use `bun run check:expo --keep` to retain the temporary project. From the printed directory run `bunx expo start --go`. With TalkBack or VoiceOver, check that Switch theme is announced as a button, activating it changes the theme, and Saving is disabled. Open the dialog, confirm the title and description are announced, then activate Done. Reopen it and try the Close button, then repeat with Android Back or the iOS accessibility escape gesture. Check that background controls are skipped while the dialog is open. Confirm focus returns to the trigger. Compilation alone cannot verify screen reader output.
