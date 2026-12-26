# How-to: Update the Component Registry

Task: keep `reference/component-registry.md` and the shadcn JSON in sync after adding/changing a component.

Pulling upstream source is a different task. Do that first, on a branch, and read the diff: [Intake a shadcn component](./intake-shadcn.md).

## Steps

```bash
bun run build:registry
# script: scripts/build-registry.ts
# → apps/playground-web/public/registry/*.json (+ native/)
# → packages/ui-web/registry.json + packages/ui-native/registry.json
```

Then update `docs/reference/component-registry.md`:

- Flip ✅ / ⏳ for Web / Native / Tests columns.
- Bump the `Last verified:` date at the top.
- If a component stays web-only (Chart, Command, Resizable, Sonner), keep it out of `packages/ui-native/src/index.ts` and on the native ignore list in `scripts/build-registry.ts`. Note the substitute in [Parity Matrix](../reference/parity-matrix.md).
- Planned native work (Attachment, Bubble, Marker, Message, Message Scroller, Questionnaire, Sidebar, Input OTP, Native Select) stays unexported the same way.
- Variant and size unions in playground props tables come from the contract arrays. Button uses `quoteUnion` in `apps/playground-web/src/lib/button-contract-docs.ts`. Follow that for the next component instead of pasting a string union.

## How it works

The builder starts from runtime re-exports in each platform's `src/index.ts`, applies the platform exclusions and includes the native PortalSlot support files. It reads static imports and re-exports, including web siblings written as `@/./separator`. It removes obsolete generated items identified by the previous index and known legacy test filenames.

## Verify the registry

After rebuilding, run the same checks as CI.

```bash
bun --filter @gv-tech/ui-core build
bun run check:registry
git diff -- packages/ui-web/registry.json packages/ui-native/registry.json
```

Review and include expected manifest changes in the PR. CI expects a clean diff after regeneration. The check compares both manifests with playground output, verifies sibling dependencies and renders Button Group in both orientations in a temporary project. It links dependencies already installed in the workspace and maps the UI alias locally. It does not exercise the shadcn CLI. For React Native, use the [package setup](./setup-react-native.md). The native JSON is a reference and does not include every local helper or configure Metro.

## Verify packed packages

Run these from the root before a release or when changing package exports. Build first so the tarballs contain current artifacts.

```bash
bun --filter @gv-tech/design-tokens build
bun --filter @gv-tech/ui-core build
bun --filter @gv-tech/ui-web build
bun --filter @gv-tech/ui-native build
bun run check:consumer
bun run check:consumer --playground
```

The check installs the four tarballs in a temporary project with the playground React and React Native versions. It needs registry access for uncached dependencies. It compiles example calls, server-renders Button through both web entry points and checks the native export condition resolves to an existing source file. The default run lets Bun resolve peers. The second run pins the native animation and styling dependencies to the playground versions. CI fails either run if Bun reports an incorrect peer dependency. Verify styling, Metro bundling and device behavior in the playgrounds.
