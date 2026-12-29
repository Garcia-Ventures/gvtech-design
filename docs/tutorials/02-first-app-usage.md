# Tutorial: Use in Your App

> Learning-oriented. Pick one install path, then render a Button on that platform's tokens.

`@gv-tech/ui-web`, `@gv-tech/ui-native`, `@gv-tech/design-tokens`, and `@gv-tech/ui-core` release together. Install them from the same release.

## Pick a path

| You want…                                  | Install                                           |
| :----------------------------------------- | :------------------------------------------------ |
| Web components from the published build    | `@gv-tech/ui-web` and `@gv-tech/design-tokens`    |
| Native components from the published build | `@gv-tech/ui-native` and `@gv-tech/design-tokens` |
| Every web component from one package       | `@gv-tech/design-system`                          |
| To own the web source in the app           | The shadcn registry URL below                     |

Follow one row. The meta package is the web bundle. It is not a shortcut around the native Metro setup.

## Web — published build

```bash
bun add @gv-tech/ui-web @gv-tech/design-tokens next-themes
```

This assumes Tailwind v4 is configured. In a new Next.js app, run `bun add -d tailwindcss@4 @tailwindcss/postcss@4 postcss` and use the [PostCSS config](../../scripts/fixtures/next/postcss.config.mjs) at the app root.

In the global stylesheet, import tokens before Tailwind. Dark mode is in [Use Tokens](../how-to/use-tokens-tailwind-v4.md).

```css
@import '@gv-tech/design-tokens/theme.css';
@import 'tailwindcss';
@source '../node_modules/@gv-tech/ui-web/dist/**/*.mjs';
@custom-variant dark (&:where(.dark, .dark *));
```

This example assumes `app/globals.css`. Resolve `@source` relative to the stylesheet. For `src/app/globals.css`, use `../../node_modules/@gv-tech/ui-web/dist/**/*.mjs`. Tailwind needs this scan to generate the component styles.

```tsx
import { Button } from '@gv-tech/ui-web';

export function App() {
  return <Button>Click me</Button>;
}
```

For Next.js App Router, try the [root layout](../../scripts/fixtures/next/app/layout.jsx) and [client page](../../scripts/fixtures/next/app/page.jsx). Both buttons should be styled. Switch theme should update the page background.

`@gv-tech/design-system` exports the same web components. Use it when one package is worth the wider install. Use the same imports and change the scan path to `../node_modules/@gv-tech/design-system/dist/**/*.mjs`.

## Web — own the source

```bash
bun add @gv-tech/design-tokens
bunx shadcn@latest add "https://design.gventureshq.com/registry/button.json"
```

In a configured shadcn app this copies Button. Import it from your local UI directory. Keep the `theme.css` import above. Registry JSON is built by `bun run build:registry`.

The native registry provides source only. It does not configure Metro, Babel, NativeWind, or tokens. The supported native install is the published package and the setup how-to.

## Native — published build

Follow [Set up React Native](../how-to/setup-react-native.md) for the complete Expo installation, dependency pins, CSS, Metro and Babel. Use the [example app](../../scripts/fixtures/expo/src/App.tsx) with its [dialog](../../scripts/fixtures/expo/src/DialogExample.tsx). Put both files beside `src/global.css`.

Press **Switch theme** and check that both the label and colors change. Press **Open dialog**, then **Done**. Native buttons use `onPress`.

If either check fails, [match the symptom to a setup step](../how-to/troubleshoot-common.md).

## Check support before you build

- [Component Registry](../reference/component-registry.md) — implemented, planned, or web-only.
- [Parity Matrix](../reference/parity-matrix.md) — notes per group.
- [Divergence Registry](../reference/divergence-registry.md) — `Input` uses `onChangeText`, `Dialog` is a modal, `Sonner` is `Toast` on native.

## Next

- Theming: [Use Tokens](../how-to/use-tokens-tailwind-v4.md) on web, [Set up React Native](../how-to/setup-react-native.md) on native.
- Contributing a component: [Create a Component](./03-create-component.md).
