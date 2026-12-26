# GV Tech Flutter UI (alpha)

This package is experimental and unpublished (`publish_to: none`). It is outside the JavaScript release group. Flutter analysis, tests and web previews are temporarily excluded from standard validation and CI.

Run these commands from the repository root.

```bash
bun run sync-tokens
bun run validate:flutter
bun run build:site:flutter
```

Token sync generates `lib/src/tokens/gv_tokens.g.dart` from the shared TypeScript tokens. Edit the token sources and regenerate the file. The optional checks require a Flutter SDK. See [Flutter alpha](../../docs/how-to/run-tests-lint-contracts.md#flutter-alpha) for local preview instructions and the criteria for restoring the checks.
