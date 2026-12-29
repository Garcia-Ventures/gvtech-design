# GV Tech Design System — Documentation

> Contributor-first docs organized with the [Diataxis framework](https://diataxis.fr/).
> Start here, then follow the quadrant that matches your goal.

## How to navigate

| I want to…                       | Go to                                                                   | Diataxis quadrant                    |
| :------------------------------- | :---------------------------------------------------------------------- | :----------------------------------- |
| Learn by doing, step-by-step     | [Tutorials](./tutorials/01-local-setup.md)                              | Tutorials — learning-oriented        |
| Solve a specific task            | [Troubleshoot installation and builds](./how-to/troubleshoot-common.md) | How-to — task-oriented               |
| Look up an API or status         | [Reference](./reference/component-registry.md)                          | Reference — information-oriented     |
| Understand why we do it this way | [Explanation](./explanation/architecture-overview.md)                   | Explanation — understanding-oriented |
| Pull a shadcn component safely   | [Intake a shadcn component](./how-to/intake-shadcn.md)                  | How-to — task-oriented               |

## Entry points by role

### New contributor (recommended path)

1. [Local Setup](./tutorials/01-local-setup.md) — clone, `bun install`, run `playground-web` + `native-playground`.
2. [Create a Component](./tutorials/03-create-component.md) — contract-first with `generate:component`.
3. [Run Tests, Lint, Contracts](./how-to/run-tests-lint-contracts.md) — validate before PR. Native contributors also read [Build native UI](./how-to/build-native-ui.md).
4. [Contract-First Philosophy](./explanation/contract-first.md) — why `ui-core` is source of truth.
5. [Shadcn intake](./explanation/shadcn-intake.md) — what an overwrite may change, and what it must keep.
6. [Enhancement program](./explanation/enhancement-program.md) — tracked DX and UX work, with IDs and acceptance lines.

### App consumer (web / native)

[Build a profile settings form](./how-to/profile-settings.md) with validation, confirmation and retry on both platforms.

[Flutter is alpha](./how-to/run-tests-lint-contracts.md#flutter-alpha). Its checks and live previews are opt-in.

1. [Use in Your App](./tutorials/02-first-app-usage.md) — pick web, native, or owned source.
2. [Set up React Native](./how-to/setup-react-native.md) — Metro, Babel, `native.css`, `ThemeProvider`.
3. [Build native UI](./how-to/build-native-ui.md) — contracts, accessibility, and what the Vitest shim does not prove.
4. [Use Tokens](./how-to/use-tokens-tailwind-v4.md) — web `theme.css` import, dark mode.
5. [Button, Input, Select and Dialog](./reference/component-guides.md) · [Component Status](./reference/component-registry.md) + [Parity Matrix](./reference/parity-matrix.md).
6. [Divergence Registry](./reference/divergence-registry.md) — `onClick` vs `onPress`, `Dialog` vs modal, etc.
7. [Enhancement program](./explanation/enhancement-program.md) — known gaps and the order we will close them.
8. [React and React Native developer experience plan](./explanation/developer-experience-plan.md) — installation audit, parity checks and recurring shadcn review.

## Map

```text
docs/
  index.md                  ← you are here
  tutorials/               ← learning: setup, first usage, create component
  how-to/                 ← tasks: tokens, react native setup, primitives, nativewind, release, troubleshoot
  reference/              ← facts: registry, parity, divergence, contracts, tokens, CLI
  explanation/            ← understanding: architecture, contract-first, ADRs, brand, roadmap, enhancement program
  archive/                ← superseded docs with deprecation banners
```

Related roots (not moved, linked):

- Root [README.md](../README.md) — 30-second install + demo.
- Root [DESIGN.md](../DESIGN.md) — product UI visual language for design agents.
- [.github/CONTRIBUTING.md](../.github/CONTRIBUTING.md) — contribution gate (Conventional Commits + lint/test).
- [.github/RELEASING.md](../.github/RELEASING.md) — pointer to Nx Release how-to.
- Playground site: `apps/playground-web` (web + native tabs), `apps/native-playground` (Expo on-device).
