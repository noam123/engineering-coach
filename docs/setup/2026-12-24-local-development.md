---

title: "Local development"
description: "Build, inspect, and validate the repository scaffold without implying a working product."
---

# Local development

**What works now:** install development dependencies, build/type-check the trusted diagnostic
command, check TypeScript/JSON and format Markdown, run its tests, and read scaffold status.
**What does not:** launch an MCP server, render a practice workspace, run solutions, request
coaching, persist attempts, or install a packaged application.

## Prerequisites and setup

Use Node.js 24.15+ within the 24.x line and npm 11. These are contributor requirements,
not the intended prerequisites for the future packaged installation.

```bash
npm ci --ignore-scripts
npm run check
npm run status
```

The [root scripts](../../package.json#L1) dispatch to the
[ts-js workspace scripts](../../packages/ts-js/package.json#L1).
Installation honors the contributor's configured npm registry. Locked versions and integrity
values are retained without embedding a contributor's mirror URLs. Installation scripts are
disabled by the [project configuration](../../.npmrc#L1).

```mermaid
flowchart LR
  Install["Install locked development tools"] --> Check["Lint and type-check"]
  Check --> Build["Build trusted diagnostic command"]
  Build --> Tests["Run subprocess tests"]
  Tests --> Status["Inspect scaffold status"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

## Commands

| Command             | Purpose                                                          |
| ------------------- | ---------------------------------------------------------------- |
| `npm run build`     | Compile workspace source into ignored output                     |
| `npm run typecheck` | Check source and tests without emitting files                    |
| `npm run lint`      | Biome source/configuration checks and Markdown formatting checks |
| `npm run format`    | Apply Biome formatting and safe fixes                            |
| `npm test`          | Build, then run Node's built-in tests                            |
| `npm run check`     | Lint, type-check, build, and test                                |
| `npm run status`    | Build and print diagnostic JSON                                  |

The test command uses Node 24's quoted test glob rather than platform-specific shell
expansion. This is cross-platform intent, not a claim that Windows validation has occurred.
Biome does not check Markdown prose, links, or Mermaid rendering.

To inspect help after a build:

```bash
node packages/ts-js/dist/cli.js --help
```

Launching the command without arguments intentionally fails. It is not a valid command to
register with Copilot as an MCP server yet.

## Current diagnostic output

```json
{
  "phase": "scaffold",
  "plannedLanguages": ["javascript", "typescript"],
  "components": {
    "mcpApp": "notImplemented",
    "sandbox": "notImplemented",
    "coaching": "notImplemented",
    "ledger": "notImplemented"
  }
}
```

This is diagnostic state, not a mocked product response. It creates no personal-data
directory and performs no solution execution or model request.

## Navigate the implementation

| Entry point                                                                            | Read it for                                   |
| -------------------------------------------------------------------------------------- | --------------------------------------------- |
| [Diagnostic command](../../packages/ts-js/src/cli.ts#L1)                               | Exact supported commands and explicit refusal |
| [Status contract](../../packages/ts-js/src/types/scaffold-status-types.ts#L1)          | Truthful component-readiness representation   |
| [Command tests](../../packages/ts-js/tests/cli.test.ts#L1)                             | Actual built-process behavior                 |
| [Compiler configuration](../../tsconfig.base.json#L1)                                  | Strict TypeScript conventions                 |
| [Feature foundation](../features/components/ts-js/2026-12-24-repository-foundation.md) | Scope and evidence boundaries                 |

```mermaid
flowchart TD
  Reader["Contributor"] --> CLI["Read command and its contract"]
  CLI --> Tests["Read subprocess tests"]
  Tests --> Design["Read architecture and security"]
  Design --> Roadmap["Choose next bounded milestone"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

## Data, safety, and troubleshooting

No application database exists yet. Future learning data belongs outside the checkout.
Common generated files, environment files, and databases are excluded by the
[ignore rules](../../.gitignore#L1), but review changes before committing.

If dependency access fails, inspect the configured registry and network access without
printing credentials. Do not disable integrity verification or globally enable package
scripts to work around an installation failure. User-level npm configuration warnings may
come from the local machine; do not rewrite global configuration as part of this scaffold.

The workspace is private and not licensed for public distribution. No installer, external
client configuration, signing identity, CI workflow, or remote service is configured here.
See [distribution](../architecture/2026-12-24-distribution-and-client-setup.md) for the future
installation/connection split.
