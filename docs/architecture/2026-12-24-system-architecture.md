---

title: "System architecture"
description: "The planned MCP App, local server, sandbox helper, and evidence-based coaching boundaries."
---

# System architecture

**Status: planned design.** Only the repository foundation is implemented. No diagram below
describes an existing execution path. The current executable is
[diagnostic-only](../../packages/ts-js/src/cli.ts#L1).

## Goal and core insight

The user must remain the author of the solution. The application owns reliable local state
and test evidence; the host assistant provides explicitly requested coaching. Neither the
assistant nor untrusted solution output may manufacture execution evidence or authorize
unrelated actions.

Keep three different authorities separate: the editor owns the user's draft, the trusted
runner/comparator owns local test observations, and the coach owns labeled interpretations.
An assistant response is not a test result, an editor rewrite, or proof of independent mastery.

## Components and trust flow

```mermaid
flowchart TD
  subgraph Client["AI client"]
    View["MCP App view: React and CodeMirror"]
    Host["Host: MCP bridge and assistant"]
    View <-->|"User actions and results"| Host
  end
  subgraph Local["Trusted local application"]
    Server["TypeScript server and supervisor"]
    Ledger[("SQLite learning ledger")]
    Server <-->|"Validated local state"| Ledger
  end
  subgraph Execution["Separately sandboxed helper"]
    Helper["Native helper and WebAssembly engine"]
    Guest["Interpreter and untrusted solution"]
    Helper <-->|"Bounded values"| Guest
  end
  Provider["Host model provider"]
  Host <-->|"Local stdio tools and resources"| Server
  Server <-->|"Bounded process protocol"| Helper
  Host <-->|"Requested coaching snapshot"| Provider
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  style Client fill:#161b22,stroke:#30363d,color:#e6edf3;
  style Local fill:#161b22,stroke:#30363d,color:#e6edf3;
  style Execution fill:#161b22,stroke:#30363d,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

| Logical component    | Responsibility                                                                 | Must not do                                                                     |
| -------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| Embedded view        | Problem, approach, editor, explicit actions, evidence, and ledger navigation   | Execute solution text in the browser or silently request coaching               |
| Local server         | MCP tools/resources, attempt revisions, persistence, action correlation        | Provide generic shell, arbitrary URL fetching, or unrestricted filesystem tools |
| Execution supervisor | Validate requests, establish isolation, bound lifetime/output, compare results | Fall back to weaker execution if isolation fails                                |
| Native helper        | Contained transpilation and WebAssembly execution                              | Receive credentials, ledger access, or a model client                           |
| Host assistant       | Progressive questions/hints and grounded review                                | Turn its own reasoning into purported executed evidence                         |
| SQLite ledger        | Durable facts, labeled inferences, and follow-up attempts                      | Depend on conversation memory or store authentication secrets                   |

React, CodeMirror, SQLite, and Wasmtime are intended technologies or candidates, not current
dependencies. Wasmtime's interpreter-module packaging and the operating-system sandbox
launch sequence remain unresolved. See [execution security](./2026-12-24-execution-security.md).

## MCP boundaries

Standard MCP tools/resources do not guarantee an embedded interface. MCP Apps adds a negotiated
`ui://` HTML resource, associated tool metadata, and a host-mediated message bridge. Native
client canvases are a third, client-specific surface and are not an approved substitute.

The production transport is intended to be local standard input/output, avoiding a listening
web server. The first target is GitHub Copilot desktop on macOS and Windows. Documented host
support is not acceptance of our app: rendering, app tool calls, user-message submission,
assistant follow-up, and feedback persistence must each be proven.

An embedded view cannot assume it can call a model. `ui/update-model-context` supplies context
for future turns; `ui/message` requests conversation interaction. A successful transport
acknowledgment is not completed coaching. Model sampling is optional and not a prerequisite
of this design. See [research sources](../reference/2026-12-24-research-and-decisions.md).

## Coding and coaching flow

```mermaid
sequenceDiagram
  autonumber
  participant U as User
  participant V as Embedded view
  participant H as Copilot host
  participant S as Local server and ledger
  participant R as Isolated runner
  U->>V: Explain invariant, edit, click Run tests
  V->>H: Request local run for frozen revision
  H->>S: Validated tool call
  S->>R: Source and inputs after isolation is established
  R-->>S: Bounded values or explicit failure
  S-->>V: Persisted local evidence through host
  U->>V: Preview snapshot and request Hint
  V->>H: Explicit coaching request
  H->>S: Read only the authorized snapshot
  H->>S: Record correlated, labeled feedback
  S-->>V: Feedback for the matching revision
```

**Mocked example:** attempt `attempt-17`, revision `4`, returns `3` for build labels
`["api", "db", "db", "api"]`; the trusted comparator expects `2`. The view shows that local
counterexample. After an explicit Hint action, the assistant can ask when the window becomes
unique again. No passing judge result, solution rewrite, or topic-wide weakness is inferred.

Edits create a new revision. Evidence remains linked to the executed revision; old feedback
becomes visibly stale. Coaching requests need an expiring pending request identity and
matching attempt/revision. Late, duplicate, or unrelated feedback must not overwrite current
state. Assistant-supplied test claims cannot update trusted execution records.

## State and privacy

Drafts should save locally without requiring model turns. Planned attempt records include
problem/version, attempt identity, timestamps, language/runner version, source revision,
reasoning, requested hint level, execution evidence, review inferences, and follow-up.
Hint delivery and user-reported independence are separate from transport acceptance.

Only the selected snapshot and requested ledger context go into coaching requests. The host
still mediates tool calls and can observe or retain payloads even when not sent intentionally
as model context. No claim is made that app-only metadata is invisible to the host.
No application-owned telemetry, cloud ledger, or separate model API is planned.

## Scope and next proof

All implemented code currently belongs to the single private
[JavaScript/TypeScript distribution](../../packages/ts-js/README.md).
Do not create a shared-core package until there is an actual second consumer.

The next coherent slice is the host and sandbox feasibility proof in the
[roadmap](../planning/2026-12-24-roadmap.md). The full milestone adds one original exercise,
real isolated tests, real host-generated hints/review, and restart-persistent learning evidence.
System design and other languages remain [deferred features](../features/README.md).
