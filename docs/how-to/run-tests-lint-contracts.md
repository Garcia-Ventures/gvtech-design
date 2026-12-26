# How-to: Run Tests, Lint, and Contract Checks

Task: validate a PR before opening it.

## Fast loop (per package, cached by Nx)

```bash
bun run test # vitest --passWithNoTests (use test:watch locally)
bun run lint # eslint . --cache
bun run build:registry
bun run generate:contract-tests
```

## Local validation and CI

```bash
bun run validate     # sync-tokens → registry → contract-tests → CSS → format → lint → typecheck → vitest → builds
bun run validate:fix # same, with --fix for prettier/eslint
bun run test:ci      # CI=true vitest --run --reporter=dot
```

Low-resource machines (≤4 CPU / ≤8GB): `validate.ts` auto-switches to sequential, disables Nx daemon, caps heap. Force with `bun run validate -- --sequential`; force parallel with `--parallel`.

## Flutter alpha

Flutter is temporarily outside the default validation, CI and release gates. Token sync still writes the Dart tokens using TypeScript. A Flutter SDK is unnecessary for the standard build. CI runs the JS checks and builds the docs with `bun run build:site`. Flutter pages show an alpha notice instead of requesting a live preview.

To work on Flutter, run these separately from the repository root.

```bash
bun run validate:flutter    # requires a local Flutter SDK
bun run build:site:flutter  # builds Flutter web and enables previews in the docs
```

The preview build can download Flutter into `/tmp/flutter` if the SDK is missing. For local previews, run `bun run build:flutter-web` and then `VITE_FLUTTER_PREVIEW=true bun run dev`.

Once the supported SDK passes analysis, tests and a clean web build, restore `bun run validate:flutter` in `scripts/validate.ts` and switch the CI site step to `bun run build:site:flutter`.

## Contract parity

- `ui-web` and `ui-native` must import types from `@gv-tech/ui-core` — never redefine props locally.
- After editing a contract, run `generate:contract-tests` + `build:registry`, then `test` for both platforms.
- Native tests run in Vitest via `react-native-web` shims (per Expo ADR) — no device needed. What that shim proves, and what it does not, is in [Build native UI](./build-native-ui.md).

Required by `.github/CONTRIBUTING.md`: Conventional Commits + green `lint` + `test`.
