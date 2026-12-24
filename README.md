---

title: "Engineering Coach"
description: "A local-first engineering interview practice workspace delivered as an MCP App."
---

# Engineering Coach

## Practice your reasoning, not answer generation.

Engineering Coach is a planned personal interview-practice workspace for writing code,
explaining invariants, requesting progressive hints, and keeping evidence of what to retry.
System-design practice with a structured whiteboard comes after the coding milestone.

**Current status: repository scaffold only.** The private JavaScript/TypeScript workspace,
diagnostic command, and development checks exist. The MCP server, embedded editor, sandbox
helper, coaching integration, and SQLite ledger do not exist yet. Nothing in this repository
can execute a practice solution or connect itself to an AI client.

## Product direction

- **A real MCP App:** an interactive workspace embedded in a compatible AI client, not a
  client-specific canvas or a separate practice website.
- **Reasoning first:** your approach and code remain yours. Coaching asks questions before
  giving progressively more concrete hints; reviews do not silently rewrite solutions.
- **Local execution and progress:** a bundled, separately sandboxed helper runs code;
  a local learning ledger survives application restarts.
- **Host-provided AI:** explicitly requested coaching uses the host assistant. There is no
  separate model API key or application-owned paid AI backend.
- **macOS and Windows:** platform-specific helper builds behind the same execution contract.
  JavaScript/TypeScript first; other language distributions only after validation.

## Intended flow

```mermaid
flowchart LR
  attempt["Explain and write"] --> run["Run local tests"]
  run --> reflect["Inspect evidence"]
  reflect --> coach["Request hint or review"]
  coach --> ledger["Record and revisit"]
  ledger --> attempt
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

This is the target product flow, not a recording of implemented behavior. Passing local tests
will never be labeled as passing LeetCode's judge.

## Work on the scaffold

Use Node.js 24.15 or later within the 24.x line and npm 11:

```bash
npm ci --ignore-scripts
npm run check
npm run status
```

`check` runs lint/format checks, type checking, build, and the diagnostic command tests.
`status` prints the explicitly unimplemented product components. It does not initialize
personal data, start a model request, or run a solution.

See the [local development guide](./docs/setup/2026-12-24-local-development.md) and
[workspace package](./packages/ts-js/README.md).

## How installation will work

Two distribution routes are planned:

| Route                                            | What the user installs                                                            | Prerequisites                                                     |
| ------------------------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| npm flavor, initially `@engineering-coach/ts-js` | The local server and matching execution assets                                    | A supported Node.js installation                                  |
| Packaged application                             | A platform-specific local installation containing its runtime and selected flavor | Supported operating system and user-approved AI-client connection |

The AI client renders the MCP App after connecting to the installed local server. It is
**not** assumed to install native helpers or provide a portable application store. No
installer, public npm release, or automatic client registration exists yet.

See [distribution and client setup](./docs/architecture/2026-12-24-distribution-and-client-setup.md).

## Documentation

| Start here                                                                      | Purpose                                               |
| ------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [Documentation index](./docs/README.md)                                         | Reading paths and current readiness                   |
| [Architecture](./docs/architecture/2026-12-24-system-architecture.md)           | Components, trust boundaries, and end-to-end flows    |
| [Execution security](./docs/architecture/2026-12-24-execution-security.md)      | Proposed isolation and proof requirements             |
| [Features](./docs/features/README.md)                                           | Coding, coaching, learning ledger, and deferred modes |
| [Roadmap](./docs/planning/2026-12-24-roadmap.md)                                | Ordered milestones with acceptance gates              |
| [Research and decisions](./docs/reference/2026-12-24-research-and-decisions.md) | Sources, superseded options, and unresolved questions |
| [Contributing](./CONTRIBUTING.md)                                               | Development and change expectations                   |

## Privacy and release status

Local-first does not mean offline AI. The host mediates app tool traffic and may observe
or retain it. Requested coaching sends an explicitly selected attempt snapshot to the host's
model provider. Local deletion cannot delete copies retained by that provider.

No telemetry, remote progress storage, LeetCode authentication, or automatic submission is
planned for the first milestone. Packages are private and marked `UNLICENSED` pending an
explicit distribution/license decision. Proposed npm names do not establish scope ownership.
