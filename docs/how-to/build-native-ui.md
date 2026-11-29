# How-to: Build native UI

Task: add or change a React Native control in `@gv-tech/ui-native` without shipping a placeholder or a web-only install.

The component procedure is [Add a native primitive](./add-native-primitive.md). App setup is [Set up React Native](./setup-react-native.md). Styling failures are [Debug NativeWind](./debug-nativewind.md).

## Contract first

Read `packages/ui-core/src/contracts/<name>.ts` before writing the component. Props, variants, and sizes come from that file. Do not export a module whose visible output is a "Not Implemented" label. Chart, Command, Resizable, and Sonner stay web-only. Sidebar, Input OTP, Native Select, and the messaging family stay unexported until the behavior is real. Record that choice in the [Parity Matrix](../reference/parity-matrix.md).

## Props that differ from the web

Press handlers are `onPress`. Text changes are `onChangeText`. A label uses `nativeID`, not `htmlFor`. The full list is the [Divergence Registry](../reference/divergence-registry.md).

## Accessibility

Set `accessibilityRole`, `accessibilityState`, and `accessibilityLabel` on interactive controls. An icon-only button needs `accessibilityLabel`. A busy button keeps its label and sets `accessibilityState.busy`. Use `disabled` only when the action itself is unavailable.

The visual box for button sizes `xs` and `icon-xs` stays 28px (`h-7` / `w-7`). `hitSlopBelow44` in `packages/ui-native/src/lib/touch-target.ts` grows the press area to 44px. Use that helper instead of a one-off inset.

`ThemeProvider` switches dark mode by calling `Appearance.setColorScheme`. NativeWind v5 reads `prefers-color-scheme`. The `dark` class on the provider view is a web-shim leftover and does not drive the native stylesheet.

## Tests

Vitest plus the react-native-web shim proves the tree, the text, a press, and accessibility props. It does not prove device pixels, native gestures, the DateTimePicker UI, or Reanimated timing. Run those checks with `bun run native` and `.agents/skills/native-playground/SKILL.md`.

A green mark in the [Component Registry](../reference/component-registry.md) means a Vitest file exists. It is not a device pass.

## After a public-surface change

Run `bun run build:registry`. Update the component registry, the parity matrix, and the divergence registry in the same change.
