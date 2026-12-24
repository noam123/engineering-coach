# Engineering Coach contributor instructions

## Current scope

This repository is a scaffold, not a working MCP App. Read [the documentation index](./docs/README.md)
and [roadmap](./docs/planning/2026-12-24-roadmap.md) before changing product behavior. Never
describe planned components, mocked feedback, or diagnostic command success as a delivered
practice milestone.

## Development

- Use Node.js 24.15+ within the 24.x line and npm 11.
- Install locked dependencies with `npm ci --ignore-scripts`. Review new dependencies,
  resolved origins, provenance information, and lifecycle scripts before installing them.
- Run `npm run check` before handing off a code change. Root commands cover all workspaces.
- Keep every test under a `tests/` directory, not beside production code.
- Use kebab-case TypeScript filenames. Put interfaces, type aliases, and Zod schemas in
  `types/` files ending in `-types.ts`.
- Prefer guard clauses and straightforward dispatch, descriptive domain-qualified names,
  and existing dependencies. Add abstractions only for current requirements.
- Use one production class per file. Put custom errors in `errors/<domain>/` and standalone
  helpers in `<name>-utils.ts` modules. Omit redundant `public` constructors.
- Keep public API and significant lifecycle documentation concise. Explain non-obvious
  invariants, not obvious statements.

## Product and safety invariants

- Preserve MCP Apps as the delivery surface. A native canvas or development website is not
  a substitute without an explicit product decision.
- Never evaluate practice code with host `eval`, `Function`, Node's `vm`, or an unrestricted
  subprocess. Required isolation must be established before processing untrusted code.
- A missing or failed sandbox disables execution. Never use a weaker fallback.
- Keep source text, problem content, diagrams, and tool output separate from trusted
  instructions and action authorization.
- Never put credentials in model-visible arguments, logs, editor state, or the ledger.
- Do not fetch runtime scripts, send telemetry, or add cloud progress storage by default.
- Request explicit user action before coaching disclosure or external submission. Keep
  observed execution evidence separate from static review and coaching inference.
- Never silently replace a user's solution or equate local tests with an external judge.

## Documentation

Use the purpose-based organization in [the documentation index](./docs/README.md).
Architecture, setup, planning, and reference records use their creation date as a stable
`YYYY-MM-DD-` prefix; indexes and package entry points retain `README.md`.

Every feature change updates an ownership record under `docs/features/components/<owner>/`.
Use cross-component records only when separately implemented owners actually exist.
Records state status, scope, owner boundary, safety rules, configuration, validation, and
deferred work. Clearly distinguish scaffold, automated validation, and live acceptance.
Cite implementation paths with exact line anchors; do not link nonexistent future files.

## Approval boundaries

Local working-tree edits are permitted. Ask before commits, pushes, publishing packages,
PR/issue changes, review comments, external messages, CI triggers, deployments, remote
branch/tag changes, client registration, or externally visible mutations. Do not enable
auto-merge. Do not create a worktree unless explicitly requested.

Do not commit credentials, personal attempts, generated runtime data, or session artifacts.
Report changed files with repository-relative paths and relevant line numbers.
