# Troubleshoot installation and builds

If you are integrating a package, start with [Use in Your App](../tutorials/02-first-app-usage.md). The workspace commands at the end of this page are for contributors.

## React and Next.js

| Symptom                                                   | First check                                                                                                                                                                              | Expected result                                                                                    |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Button looks like plain HTML                              | Load [globals.css](../../scripts/fixtures/next/app/globals.css) from the root layout. Import tokens before Tailwind and resolve `@source` relative to the stylesheet.                    | The scan reaches `@gv-tech/ui-web/dist/**/*.mjs`. The button has a colored background and padding. |
| Utilities work in development but disappear in production | Check the installed package path, including hoisted dependencies. Compare the [PostCSS plugin](../../scripts/fixtures/next/postcss.config.mjs) with your project.                        | The production stylesheet includes classes used only inside library components.                    |
| Switch theme changes nothing                              | Compare the [layout](../../scripts/fixtures/next/app/layout.jsx) and [client page](../../scripts/fixtures/next/app/page.jsx). Use `attribute="class"` and the CSS dark variant together. | The root class and background change together.                                                     |
| Next.js rejects an event handler                          | Put `'use client'` before imports in the interactive module.                                                                                                                             | The page handles clicks while the root layout can remain a server component.                       |

## React Native and Expo

| Symptom                                   | First check                                                                                                                         | Expected result                                                                     |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Button has no styles                      | Import [global.css](../../scripts/fixtures/expo/src/global.css) from the entry. Check the path to `@gv-tech/ui-native/src`.         | NativeWind scans the package source and loads `native.css`.                         |
| Theme label changes but colors stay light | Compare [Metro configuration](../../scripts/fixtures/expo/metro.config.js) and set `userInterfaceStyle` to `automatic`.             | Metro passes `inlineVariables` to NativeWind and dark tokens can change at runtime. |
| Dialog or Select stays invisible          | Check [the root tree](../../scripts/fixtures/expo/src/App.tsx). Mount one `PortalHost` inside `ThemeProvider` after screen content. | The trigger and host use the same portal store.                                     |
| Worklet initialization fails              | Match Worklets to the installed Reanimated peer range. Keep the [Babel plugin](../../scripts/fixtures/expo/babel.config.js) last.   | After restarting Metro, the worklets plugin runs with compatible dependencies.      |
| CSS deserialization fails                 | Check the app's own `lightningcss` pin and reinstall dependencies.                                                                  | The app resolves `1.30.1`. See [NativeWind diagnostics](./debug-nativewind.md).     |

For version pins and file locations, follow [Set up React Native](./setup-react-native.md). Compare the two platforms in the [component guides](../reference/component-guides.md).

## Contributor checks

Run commands from the workspace root after `bun install`. Start with the smallest check for the symptom.

- Missing component or playground tab? Run `bun run check:parity`. Compare the public barrel, [support matrix](../reference/parity-matrix.md), page exports, routes and navigation. Planned components have no native export.
- Stale shadcn manifest? Follow [Update the registry](./update-registry.md). Review the generated diff before committing.
- Stale contract assignments? Run `bun run generate:contract-tests` and inspect the diff. For type errors, compare the implementation with the shared contract. Build ui-core and design-tokens before `bun run check:contracts`.
- Web playground missing token CSS? Run `bun run sync-tokens`, then restart `bun run dev`.
- Metro cache stale? Use `bun run native --clear` to start Metro with a cleared cache. The separate `native:clear` script also requests Android.
- Default site build invoking Flutter? Check the deployed revision and command. Use `bun run build:site` for standard docs. [Flutter alpha](./run-tests-lint-contracts.md#flutter-alpha) is opt-in.
- Release or publishing problem? See [Cut a Release](./cut-release.md).
