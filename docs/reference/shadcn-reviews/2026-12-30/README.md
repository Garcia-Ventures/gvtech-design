# shadcn review · 2026-12-30

First manual round for [radix-nova](../../../how-to/intake-shadcn.md). The [review snapshot](./review.json) stores the sorted names from the [upstream index](https://ui.shadcn.com/r/index.json), three registry items and the SHA-256 of each decoded UTF-8 source file. The [upstream MIT license](./LICENSE.md) applies to those samples. CLI previews used shadcn 4.24.1 with the project's RTL and alias settings in a temporary copy.

**65 upstream UI names, 63 matching local module names, two candidates.** This is the first observation. Matching names do not prove equivalent behavior. Changes and removals since earlier releases are unknown. No component or dependency was updated.

| Item                                                                    | Finding                                                                                                                                                                                                                                               | Decision                                                                                                                       |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [Button](https://ui.shadcn.com/r/styles/radix-nova/button.json)         | The CLI diff removes the ButtonBaseProps import and contract assertion. It also reorders utility classes.                                                                                                                                             | Keep the existing implementation. Review future interaction changes against both button implementations.                       |
| [Code Block](https://ui.shadcn.com/r/styles/radix-nova/code-block.json) | Dry run adds code-block.tsx, hooks/use-highlighted-code.ts and lib/highlighter.tsx, overwrites Button and lists cn and shiki. The playground already has a [private copy control](../../../../apps/playground-web/src/components/docs/CodeBlock.tsx). | Defer until highlighting cost and demand for a public API are reviewed. Native needs a selectable text and clipboard strategy. |
| [Trace](https://ui.shadcn.com/r/styles/radix-nova/trace.json)           | Declares cn and Collapsible. Both packages already export Collapsible. Only the registry source was inspected.                                                                                                                                        | Defer pending a use case beyond Collapsible. Check native expanded state and accessible names before sharing an API.           |

## Expanded capture from the same round

The [candidate](./candidate.json) contains the 63 retrievable source items under the [upstream license](./LICENSE.md). All three previously sampled sources matched. The other 60 are initial observations. Form returned metadata without files and Toast returned HTTP 404 for radix-nova. Both names remain in the catalog and should be retried. Neither result establishes removal.

The Code Block preview includes Button. The local dependency graphs identify 17 web and 7 native consumers of that primitive. Review these consumers if Button changes. This capture does not approve any upstream update or count as the second manual round.

## Next review · 2027-01-13

1. Revisit both candidates. Compare the catalog with the saved names and compare sampled sources by digest. Treat failed lookups as unknown. A previously unsampled component needs an initial review.
2. Protect the local Direction implementation despite the upstream name match. The eight local names absent from this catalog are scroll-to-top, search, support-fab, table-of-contents, text, theme-provider, theme-toggle and toaster. Keep them out of automatic removal.
3. Repeat the [preview procedure](../../../how-to/intake-shadcn.md) before changing anything. Keep these observations separate from accepted upstream versions. Advance an accepted version only after the corresponding change merges.
