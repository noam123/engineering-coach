---

title: "Execution security"
description: "Fail-closed isolation for untrusted practice code on macOS and Windows."
---

# Execution security

**Status: planned security design, not an implemented or audited sandbox.**
The [current command](../../packages/ts-js/src/cli.ts#L36) refuses application startup and
execution requests. That refusal is not proof of any future sandbox boundary.

## Goal and threat model

Practice source can loop, exhaust memory, forge output, probe APIs, or contain instructions
addressed to the assistant. Problem text, diagrams, tool results, and reviewed code are also
untrusted content. None of those inputs authorize a file read, model request, external
submission, credential disclosure, or change in execution policy.

The goal is to execute algorithm functions without granting workstation filesystem/network
privileges, credentials, or access to the ledger. Resource exhaustion and runtime defects
remain risks; this is a single-user practice tool, not a hostile multi-tenant judge.

## Proposed layers

```mermaid
flowchart LR
  Request["Bounded attempt snapshot"] --> Supervisor["Trusted supervisor"]
  Supervisor --> OS["Operating-system sandbox"]
  OS --> Engine["WebAssembly engine"]
  Engine --> Interpreter["JavaScript interpreter"]
  Interpreter --> Source["Untrusted solution"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

The native helper is a separate process, not an unrestricted solution subprocess. It runs
solution text only inside the WebAssembly-hosted interpreter. There is no browser worker,
Node `vm`, host `eval`, or native-JavaScript fallback. The host browser need not permit
WebAssembly compilation for the native helper to function.

| Layer              | Planned restrictions                                                                      | Remaining work                                                                            |
| ------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Supervisor         | Single active job, bounded input/output, external deadline, cancellation, process cleanup | Implement and test startup, timeout, crash, and orphan handling                           |
| macOS helper       | App Sandbox with minimal entitlements, no network or access to user-selected files/ledger | Prove separately sandboxed launch, signing, distribution, and pipe access                 |
| Windows helper     | Restricted AppContainer, no network capabilities; Job Objects for cleanup/resource limits | Prove launch/token configuration, object permissions, limits, and supported architectures |
| WebAssembly engine | Explicit imports only, guest-memory/table/instance bounds and execution budget            | Select and verify exact Wasmtime configuration                                            |
| Interpreter        | No host bindings, module fetches, filesystem/network API, or access to supervisor state   | Select a compatible, maintained interpreter module and review its imports                 |

Windows AppContainer is a native process-isolation facility, not Docker. No Linux guest,
container engine, or user-installed interpreter is required by the intended packaged route.
Standard input/output pipes are the narrow process interface; do not attach terminal output
from untrusted code directly to an interactive console.

## Establish isolation before input

```mermaid
flowchart TD
  Start["Run requested"] --> Ready{"Required isolation ready?"}
  Ready -->|"No"| Reject["Reject without processing solution"]
  Ready -->|"Yes"| Execute["Transpile and execute within bounds"]
  Execute --> Complete{"Valid bounded result?"}
  Complete -->|"Yes"| Compare["Trusted comparison and evidence"]
  Complete -->|"No"| Stop["Terminate, clean up, report failure"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

Code loading, parsing, transpilation, and compilation process untrusted input too. Contain
them, including any interpreter initialization that evaluates source. Do not accept custom
build scripts, compiler plugins, package downloads, or imports from the user's workstation.
Only trusted, packaged interpreter artifacts may be loaded; do not deserialize arbitrary
native precompiled engine artifacts.

Startup failure, missing helper, unavailable signing/containment, malformed output, timeout,
or an unsupported platform is a visible failure. Transport delivery never implies success.
The supervisor must terminate the job itself, not just close its pipe.

## Evidence and output

The helper returns bounded values or typed failures, not an authoritative pass/fail report
supplied by the guest. The trusted comparator owns expected results and test identities.
Validate output shape/count and avoid guest-controlled serialization/getters executing in
the supervisor. Treat all result strings as inert text, never HTML or instructions.

**Mocked failure case:** given a solution with an infinite loop, when Run is requested, then
the execution budget or external deadline must stop the job, leave the editor usable, and
record a timeout for that source revision. It must not report a passed test or retry using
host execution.

## Resource-exhaustion limits

Guest linear-memory limits do not bound every native engine, compiler, host-call, or process
allocation. Windows and macOS resource controls are not automatically equivalent. App Sandbox
is a permissions boundary, not a portable process-memory quota. Any unsupported whole-process
limit must be documented instead of represented as a guarantee.

Exact budgets remain unselected until measurement. Test initialization, parsing, compilation,
long-running expressions, recursion, large outputs, repeated runs, and cancellation, not
only ordinary loops. Validate actual permissions and limits on each supported operating
system. Hypervisor/runtime/kernel vulnerabilities and machine-wide pressure cannot be
eliminated by application-level limits.

## Supply chain and secrets

The present [manifest](../../package.json#L1) has development tools only; installation scripts
are disabled by the [npm configuration](../../.npmrc#L1), and dependencies are locked.
Before adding the MCP SDK, editor, WebAssembly engine, interpreter, or native binaries:

- Review maintenance, license, origin, lifecycle scripts, transitive dependencies, and
  available provenance evidence. Integrity checks are not equivalent to independent audits.
- Pin exact artifacts and review updates. Do not fetch and execute unpinned remote scripts.
- Ship no credentials, model client, private data, inherited environment secrets, or
  unrestricted host handles to the helper.
- Keep runtime network destinations empty. Setup downloads, npm access, and host model
  traffic are distinct, documented boundaries requiring their own controls.

No LeetCode authentication is implemented. If ever permitted and implemented, credentials
must use an out-of-band flow with OS-protected storage and disconnect/removal behavior.
Never ask for reusable cookies or tokens in chat.

## Acceptance and references

The [roadmap](../planning/2026-12-24-roadmap.md) requires denial tests for host-file/network
access, environment/credential exposure, child processes, nontermination, resource pressure,
forged/malformed output, cancellation, and cleanup. Compiler and startup paths are included.
Passing these checks does not prove absence of sandbox vulnerabilities.

See [primary research sources](../reference/2026-12-24-research-and-decisions.md),
[system architecture](./2026-12-24-system-architecture.md), and
[distribution requirements](./2026-12-24-distribution-and-client-setup.md).
