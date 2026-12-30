# How-to: Intake a shadcn component

Task: bring in a new shadcn component, or an upstream fix, without dropping the contract, the tokens, or a GV-only file.

The reason for each restore rule is in [Shadcn intake](../explanation/shadcn-intake.md). The line-by-line checklist is [What an overwrite must keep](../reference/shadcn-preserve.md).

Work on a branch. Read the diff before committing. A clean `validate` run does not replace that read: the CLI can remove a contract import and still leave a file that typechecks against a wider props type.

## Compare upstream

Run the read-only report from the repository root. It requests the public catalog and selected registry items. It never installs dependencies, writes components or advances the review baseline.

```bash
bun run shadcn:review
bun run shadcn:review --item direction --item select --json
bun run shadcn:review --offline /path/to/capture
```

The default comparison uses the [December review](../reference/shadcn-reviews/2026-12-30/review.json). Use `--baseline path/to/review.json` for a different reviewed snapshot with the same registry and style. Offline mode reads the raw catalog from `index.json` and raw style items from `<name>.json` in the capture directory. Include prior samples, additions and each requested item. It makes no network requests.

| Result                  | Action                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Added or removed        | Check for renames, equivalents and local ownership. A removal never authorizes deleting a GV component.                    |
| Changed                 | Compare file hashes and dependency lists in the JSON report. Review the affected web components and native counterparts.   |
| Unchanged               | The sampled paths, source hashes and declared dependencies match. GV customizations still need protection.                 |
| Unreviewed or unsampled | An unreviewed item lacks a prior source sample. Unsampled names have only a catalog comparison. Request one with `--item`. |
| Unknown                 | Retry the failed lookup. An unavailable or malformed catalog produces no removal list. Incomplete reports exit nonzero.    |

Local dependents follow the generated web manifest. Native counterparts come from public value exports. A missing native export can be intentional, so check the [parity matrix](../reference/parity-matrix.md). The dependency walk stops at helpers outside the UI catalog. Use the CLI preview below to inspect those files and their packages. Run reviews manually until two rounds have succeeded.

## Expand the comparison

Use `--all` to inspect every UI item in the catalog. The normal command keeps requests limited to prior samples, previously unknown items, new names and explicit selections. The [expanded candidate](../reference/shadcn-reviews/2026-12-30/candidate.json) preserves 63 sources for a second manual review. The original three-source review remains the default.

```bash
bun run shadcn:review --all --json
bun run shadcn:review --baseline docs/reference/shadcn-reviews/2026-12-30/candidate.json --check --json
```

For changed items, use `localDependents` for the component itself and `dependencyImpact` for the wider set of web consumers if shared primitives are overwritten. `nativeDependents` follows the native manifest from the matched exports. `upstreamDependents` describes the upstream registry. These are review lists. They do not imply every consumer will change. Check `removedImpact` before deciding what to do about a missing upstream name.

### Save a candidate

Redirect `--snapshot` to a fresh file. Shell redirection truncates an existing destination before the command starts. Keep the reviewed baseline separate.

```bash
candidate=$(mktemp)
bun run shadcn:review --all --snapshot > "$candidate"
```

The candidate includes raw registry items and per-file SHA-256 digests. Its date is the capture date. For offline input, record the actual retrieval date before sharing. Retain the upstream license alongside redistributed sources. A failed lookup for a previously sampled item stops snapshot output. A new unknown can produce an incomplete candidate with a nonzero exit. Review the unknown list and the catalog diff before accepting any snapshot.

### Interpret exit codes

| Exit | Meaning                                                                                                                  |
| ---- | ------------------------------------------------------------------------------------------------------------------------ |
| 0    | All requested lookups succeeded. With `--check`, no sampled changes, unreviewed items or catalog differences were found. |
| 1    | Incomplete lookup or invalid input. Resolve this before relying on the comparison.                                       |
| 2    | With `--check`, a complete comparison found changes that need review.                                                    |

Use `--check --json` for a monitor and `--snapshot` separately for a candidate. No scheduled job is enabled. Wait for the second manual round before scheduling.

## Preview one item

Start with the [first review and source samples](../reference/shadcn-reviews/2026-12-30/README.md). Read the style and aliases from `packages/ui-web/components.json`. In a disposable checkout, change to `packages/ui-web` and preview the item with the reviewed CLI version.

```bash
bunx --bun shadcn@4.24.1 add code-block --dry-run --overwrite --yes
bunx --bun shadcn@4.24.1 add button --dry-run --overwrite --yes --diff
```

Check every transitive overwrite before accepting a new component. Keep both previews and the actual intake on the same CLI version. For a new web-only family, scaffold with `bun run generate:component <Name> --web-only` from the repository root before applying upstream source. Restore the contract and add the documented native substitute.

## Choose the command

Refresh one component that is already vendored, or add one by its registry name. From `packages/ui-web`:

```bash
bunx --bun shadcn@4.24.1 add <name> --overwrite --yes
```

Refresh every vendored component. From the repo root:

```bash
bun run shadcn:update
```

That script is `shadcn add --all --overwrite --yes` inside `packages/ui-web`. Prefer the single-component command unless you intend to review the whole catalog.

`packages/ui-native` is out of this command. Copying it with the shadcn CLI does not configure Metro or tokens. Native setup stays [Set up React Native](./setup-react-native.md).

## Review the diff

1. Open the full `packages/ui-web` diff. Restore anything the checklist says must remain. If the command deleted a file, restore that file from git.
2. For a component we already ship, put new props, variants, and sizes in `packages/ui-core/src/contracts/<kebab>.ts` as `<Name>BaseProps`. Keep HTML and React element props on the web component. Export the contract from `packages/ui-core/src/index.ts`.
3. Type the web component as the element props plus `<Name>BaseProps`. Keep `import { cn } from 'cn'` and sibling imports as `@/./<name>`.
4. Implement the same contract in `packages/ui-native`, or add a row to [Parity Matrix](../reference/parity-matrix.md) and [Divergence Registry](../reference/divergence-registry.md) that says why native does not export it. Chart, Command, Resizable, and Sonner stay web-only until a product asks. Attachment, Bubble, Marker, Message, Message Scroller, Questionnaire, Sidebar, Input OTP, and Native Select stay unexported until the native behavior is real.
5. Add playground pages when the component is new. Register them in `apps/playground-web/src/routes/doc-routes.tsx` and `src/config/docs.ts`. `bun run generate:component <Name>` scaffolds the contract, both implementations, and the pages when you want a stub first. Skip files the scaffold would overwrite if the shadcn file is already the one you want.
6. When the upstream file warns on a slot callback parameter (`className`, `props`, or the same shape), add that file to the `eslint/no-shadow` override in `oxlint.config.mts` and to the preserve reference. Leave the parameter name as upstream wrote it.

## Document both platform tabs

Follow the [first four component guides](../reference/component-guides.md). Use `ComponentGuide` for installation, public imports, usage and accessibility. Mark native overlays that require the root portal host. Then show a working example and a prop table with the actual platform value and event types. For unsupported native controls, document the substitute instead of showing an unavailable import.

Keep standalone native examples in `apps/playground-web/src/pages/native/examples/`. Import the TSX file with `?raw` for display so the playground typecheck covers the same code. Run `bunx tsc -p apps/playground-web/tsconfig.app.json --noEmit`. Link the contract and tests and state which interactions need manual checks.

## Gate

```bash
bun run generate:contract-tests
bun run check:parity
bun run validate
```

The parity audit checks component families against public barrel exports, shared contract files, the registry and the matrix. It flags new gaps in primary component assignments in `__contracts.ts` and playground route tabs. Review reported exceptions before adding one. ThemeProvider and Toaster are hosts without dedicated tabs. Combobox, SupportFab and Sonner checks require every shared prop key, including optional keys. Web Sonner uses the public alias `SonnerToaster`.

CI builds ui-core and design-tokens before running `bun run check:contracts`. This compares both assignment files with freshly generated output in memory, runs the parity audit and typechecks both packages. If assignments are stale, run `bun run generate:contract-tests` and review the diff.

Missing colocated tests are reported. A stale test mark fails CI. The audit checks file presence and declarations only. Run the tests separately and review behavior on each platform.

When the public component set changed, also run `bun run build:registry` and update [Component Registry](../reference/component-registry.md), the parity matrix, and the divergence registry together. The registry how-to is [Update the component registry](./update-registry.md).

Commit with a Conventional Commit. The body should say which upstream component moved, and which checklist rows you restored.
