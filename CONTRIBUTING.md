---

title: "Contributing"
description: "Develop the scaffold without confusing planned capabilities with working behavior."
---

# Contributing

Start with the [local development guide](./docs/setup/2026-12-24-local-development.md).
The [repository instructions](./AGENTS.md) define code, documentation, and approval rules.

## Small, complete slices

The current package is private and diagnostic-only. Do not add a sample AI reply, browser
preview, or unisolated execution path merely to make a demonstration appear complete.
Implement the next [roadmap acceptance gate](./docs/planning/2026-12-24-roadmap.md) with
explicit failure states and evidence.

1. Read the relevant architecture and feature records.
2. Make the smallest complete change; do not fix unrelated issues.
3. Add behavior-focused tests for changed behavior and safety boundaries.
4. Update the ownership record and any setup instructions affected by the change.
5. Run `npm run check` and distinguish automated checks from live host/platform acceptance.

Tests belong under the owning package's `tests/` directory. TypeScript contracts and schemas
belong under `types/` in files ending in `-types.ts`. Do not add production API surface solely
to make tests convenient.

## Dependencies and generated files

The scaffold uses TypeScript for compilation, Node's built-in test runner, and Biome for
TypeScript/JSON checks and Markdown formatting. Biome does not validate the prose or links in the
Markdown documentation.

Use exact dependency versions and commit the lockfile. Installation scripts are disabled in
the [project npm configuration](./.npmrc#L1). Review any exception before enabling it.
The [ignore rules](./.gitignore#L1) exclude generated output and common local data files;
they are a backstop, not permission to store credentials or personal progress in the repo.

No automated publishing, hosted execution, or CI workflow is configured. Package publication,
code signing, distribution licensing, and the npm scope remain separate release decisions.
