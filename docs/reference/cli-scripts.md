# Reference: CLI & Scripts

| Command                                                | Script                                                    | What it does                                                                                                  |
| :----------------------------------------------------- | :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `bun run dev`                                          | `bun --filter playground-web dev`                         | Web playground (Vite)                                                                                         |
| `bun run native*`                                      | `nx run native-playground:start [--android] [--clear]`    | Expo playground (CNG)                                                                                         |
| `bun run generate:component <N> [-c cat] [--web-only]` | `scripts/generate-component.ts`                           | Scaffold contract + web/native + docs + routes                                                                |
| `bun run build:registry`                               | `scripts/build-registry.ts`                               | Emit shadcn JSON (`public/registry`, `packages/*/registry.json`)                                              |
| `bun run shadcn:update`                                | `shadcn add --all --overwrite --yes` in `packages/ui-web` | Refresh vendored web components. Review the diff with [Intake a shadcn component](../how-to/intake-shadcn.md) |
| `bun run generate:contract-tests`                      | `scripts/generate-contract-tests.ts`                      | Parity tests from `ui-core` contracts                                                                         |
| `bun run sync-tokens`                                  | `scripts/sync-tokens.ts`                                  | `theme.css` + Flutter `gv_tokens.g.dart` from TS tokens                                                       |
| `bun run test` / `test:ci` / `test:watch`              | `vitest`                                                  | Unit tests (RTL + rn-web shims)                                                                               |
| `bun run lint` / `lint:fix`                            | `eslint . --cache`                                        | Lint                                                                                                          |
| `bun run build`                                        | `build:registry` + `VITE_LIB=true vite build`             | Library bundle                                                                                                |
| `bun run check:expo [--keep]`                          | `scripts/check-expo.ts`                                   | Export a standalone Expo app for Android and iOS and verify native token colors                               |
| `bun run check:next`                                   | `scripts/check-next.ts`                                   | Verify packed web libraries in a Next.js static export with Chrome                                            |
| `bun run build:site`                                   | playground-web build                                      | Docs site                                                                                                     |
| `bun run validate [--fix]`                             | `scripts/validate.ts`                                     | Tokens → registry → contracts → CSS → format → lint → typecheck → Vitest → builds                             |
| `bun run validate:flutter`                             | Flutter analyze and test                                  | Optional alpha checks                                                                                         |
| `bun run build:flutter-web`                            | `scripts/build-flutter-web.sh`                            | Generate the optional Flutter preview assets                                                                  |
| `bun run build:site:flutter`                           | Flutter web + playground-web build                        | Docs site with alpha previews enabled                                                                         |

Nx layer (`nx.json`): task graph + cache, `@nx/expo` plugin targets (`start/build/prebuild/serve/export/submit/run-ios/run-android`), release group `@gv-tech/*` lock-step.
