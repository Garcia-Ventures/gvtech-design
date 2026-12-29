# Tutorial: Local Setup

> Learning-oriented. Follow start to finish — you will end with web + native playgrounds running.

## Prerequisites

- Node >= 22.13, `bun@1.4.2` (`package.json:packageManager`), Xcode/Android Studio only if running on-device (Expo Go works otherwise).
- Clone: `git clone https://github.com/Garcia-Ventures/gvtech-design.git && cd gvtech-design`

## 1. Install

```bash
bun install
```

This installs the Nx workspace (`nx.json`), Bun workspaces (`packages/*`, `apps/*`), and Expo SDK 58 deps.

## 2. Run the web playground

```bash
bun run dev
# → bun --filter playground-web dev → http://localhost:5173
# Live reference: https://design.gventureshq.com/
```

You should see the component docs site with Web + Native tabs (routes in `apps/playground-web/src/routes/doc-routes.tsx`).

## 3. Run the native playground (Expo)

```bash
bun run native
# → nx run native-playground:start (Expo + CNG, no /ios,/android dirs)
```

For Metro alone, use the command above. Both `native:android` and `native:clear` request an Android target.

Scan the QR code with Expo Go / dev build. See [Expo ADR](../explanation/adrs/expo-playground.md).

## 4. Verify your setup

From the repository root, run `bun run check:parity` and `bun run build:site`. Expect zero parity errors and a successful production build. See [troubleshooting](../how-to/troubleshoot-common.md) for failures and [validation](../how-to/run-tests-lint-contracts.md) for the full contributor checks.

## Next

- [Use in Your App](./02-first-app-usage.md) if you consume the library.
- [Create a Component](./03-create-component.md) if you contribute components.
- Stuck? See [Troubleshoot](../how-to/troubleshoot-common.md).
