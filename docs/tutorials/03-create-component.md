# Tutorial: Create a Component (Contract-First)

> Learning-oriented. Scaffold `Stat` end-to-end: contract → web → native → docs → registry.

## 1. Scaffold

```bash
bun run generate:component Stat --category "Data Display"
# script: scripts/generate-component.ts
```

For a web-only component, use `bun run generate:component Stat --web-only` instead. This keeps the contract and web example, registers only the web tab and skips the native implementation, exports and example. Record the native decision in the parity matrix and divergence registry. A later native implementation needs its own review.

Use a category heading from `apps/playground-web/src/config/docs.ts`. If both the route and navigation entry already exist, the generator leaves the component untouched. If only one exists, resolve the partial registration before trying again.

The default command creates the following files and preserves existing edits.

- `packages/ui-core/src/contracts/stat.ts` — `StatBaseProps`
- `packages/ui-web/src/stat.tsx` — Radix/Tailwind impl
- `packages/ui-native/src/stat.tsx` — RN + NativeWind impl
- `apps/playground-web/src/pages/web/StatDocs.tsx`
- `apps/playground-web/src/pages/native/StatDocs.tsx`

And appends exports to `packages/*/src/index.ts`, playground `pages/*/index.ts`, `routes/doc-routes.tsx`, `config/docs.ts`.

## 2. Define the contract first

Edit `packages/ui-core/src/contracts/stat.ts`:

```ts
// Stat component contract.
import * as React from 'react';

export interface StatBaseProps {
  className?: string;
  children?: React.ReactNode;
  value: string;
  label: string;
}
```

Rules (see [Contract-First](../explanation/contract-first.md)):

- Names, props, variants, sizes live here — not in platform files.
- No token forks — import from `@gv-tech/design-tokens`.
- Document divergence intent if native UX must differ (e.g. Dialog → modal).

## 3. Implement web + native against the contract

Web (`packages/ui-web/src/stat.tsx`):

```tsx
import type { StatBaseProps } from '@gv-tech/ui-core';
export interface StatProps extends StatBaseProps, React.ComponentPropsWithoutRef<'div'> {}
```

Native (`packages/ui-native/src/stat.tsx`):

```tsx
import type { StatBaseProps } from '@gv-tech/ui-core';
import { View, Text } from 'react-native';
export interface StatProps extends StatBaseProps {}
```

Prefer `@rn-primitives/*` when one exists; otherwise `View`/`Text`/`Pressable`/`TextInput` + Reanimated. See [Add Native Primitive](../how-to/add-native-primitive.md).

## 4. Wire playground docs

Fill in `StatDocs.tsx` (web + native) with `ComponentShowcase` + `PropsTable` examples. Confirm route appears in `doc-routes.tsx` under `path: 'stat'`.

When the contract exports a variant or size array, build the props-table type from that array. Button does this with `quoteUnion` in `apps/playground-web/src/lib/button-contract-docs.ts`, and `button-contract-docs.test.ts` fails if either Button page stops referencing `buttonSizeValues`.

Run:

```bash
bun run dev
# check Web tab + Native tab for Stat
```

Add diff notes to [Divergence Registry](../reference/divergence-registry.md) if behavior differs.

## 5. Validate

```bash
bun run build:registry
bun run generate:contract-tests
bun run validate
```

Then open a PR with Conventional Commits (`feat(stat): …`). CI runs lint + typecheck + vitest + Nx build graph.

## Checklist (copy into PR)

- [ ] Contract matches web + native props/variants/sizes
- [ ] Both impls import from `@gv-tech/ui-core` + `@gv-tech/design-tokens`
- [ ] Web + native tests passing (`bun run test`)
- [ ] Playground tabs wired, divergence noted
- [ ] `bun run build:registry` re-run

Reference: [CLI Scripts](../reference/cli-scripts.md).

When the component comes from shadcn, follow [Intake a shadcn component](../how-to/intake-shadcn.md) instead of hand-copying the upstream file. The scaffold is still how the contract, the native file, and the playground pages start.
