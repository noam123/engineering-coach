---

title: "Repository foundation"
description: "The implemented private workspace, diagnostic command, and development boundaries."
---

# Repository foundation

**Status: implemented scaffold.** This is not completion of the coding-practice milestone.
**Owner:** the `ts-js` workspace and root development configuration.

## Goal and scope

Make the repository buildable and navigable before adding host integration or execution.
The implementation must expose its incomplete state instead of succeeding as a fake server.

| Area        | Implemented entry point                                                         | Behavior                                                     |
| ----------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Workspace   | [Root manifest](../../../../package.json#L1)                                    | Private npm workspace and build/lint/typecheck/test commands |
| Flavor      | [Package manifest](../../../../packages/ts-js/package.json#L1)                  | Private proposed `@engineering-coach/ts-js` distribution     |
| Diagnostics | [Command entry point](../../../../packages/ts-js/src/cli.ts#L1)                 | Help/status only; startup and execution fail                 |
| Contract    | [Status type](../../../../packages/ts-js/src/types/scaffold-status-types.ts#L1) | Explicitly unimplemented product components                  |
| Coverage    | [Command tests](../../../../packages/ts-js/tests/cli.test.ts#L1)                | Built-process behavior, errors, and source non-echo          |

## Runtime behavior and safety

```mermaid
flowchart LR
  CLI["Diagnostic command"] --> Dispatch["Exact command dispatch"]
  Dispatch --> Help["Help or JSON scaffold status"]
  Dispatch --> Refuse["Reject launch or unsupported execution"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

The command has no execution, filesystem-write, network, model, or persistence operations.
It is not registered with an AI client. Its subprocess tests run only this trusted command,
not arbitrary practice source. Caller-supplied unsupported arguments are not echoed.
Errors go to standard error with a nonzero exit; refusal leaves standard output empty.

```mermaid
flowchart LR
  Edit["Edit scaffold"] --> Lint["Biome check"]
  Lint --> Types["TypeScript check"]
  Types --> Build["Compile trusted application"]
  Build --> Test["Node built-in command tests"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

## Configuration and dependencies

Use the [development guide](../../../setup/2026-12-24-local-development.md).
No production dependencies or lifecycle hooks are needed. TypeScript compiles the trusted
application, Node runs tests, and Biome checks TypeScript/JSON and formats Markdown.
The [base compiler settings](../../../../tsconfig.base.json#L1) enable strict checking.

Dependencies use exact direct versions and a lockfile with integrity values. The
[npm configuration](../../../../.npmrc#L1) disables install scripts and omits registry-specific
resolved URLs so one contributor's mirror is not imposed on other machines. Dependency
origin/metadata review is not an authoritative provenance audit.

## Validation and deferred scope

Automated validation covers diagnostic help/status, refusal to impersonate an MCP server,
and explicit rejection without echoing caller-supplied source. It does not prove a sandbox,
AI coaching, embedded rendering, Windows execution, or packaged installation.
Current checks were run on macOS Apple silicon only.

All product modules remain [planned](../../../planning/2026-12-24-roadmap.md), including real
MCP SDK integration, editor, interpreter, native helper, original-exercise loader, SQLite
ledger, and host-generated feedback. No native binary, application installer, model key,
runtime download, or external service configuration is added by this foundation.
