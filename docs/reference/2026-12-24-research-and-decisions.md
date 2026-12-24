---

title: "Research and design decisions"
description: "Primary sources, accepted direction, superseded approaches, and unresolved proof requirements."
---

# Research and design decisions

**Recorded: 2026-12-24.** Documentation research establishes feasibility and constraints, not
live acceptance of this application. Mutable upstream documentation can change; dependency
versions and binary artifacts require their own review before implementation.

## Accepted direction

| Decision                             | Rationale                                                              | Implementation status                                  |
| ------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------ |
| Real MCP App                         | Integrated UI with the host assistant, not a separate practice website | Planned                                                |
| Single-user/local-first              | Keep practice data under user control without SaaS infrastructure      | Planned                                                |
| Host-mediated coaching               | Reuse the user's model access without a second AI backend/key          | Planned; real feedback round-trip unproven             |
| Bundled native WebAssembly helper    | Avoid mandatory container setup and host-browser WASM constraints      | Planned; exact engine/interpreter packaging unresolved |
| macOS and Windows                    | Same request/evidence contract with platform-specific containment      | Planned; no native platform proof yet                  |
| JavaScript/TypeScript first          | Smallest useful language scope                                         | Private diagnostic flavor scaffolded                   |
| Language-specific distributions      | Avoid bundling every future toolchain                                  | Proposed names only; later flavors deferred            |
| Ownership/status-based documentation | Keep implementation facts separate from aspirations                    | Implemented repository convention                      |

```mermaid
flowchart LR
  Goal["Embedded local-first practice"] --> Browser["Browser worker plus QuickJS"]
  Browser --> Containers["Container execution considered"]
  Containers --> Native["Bundled native WebAssembly helper selected"]
  Native --> Proof["Platform and host proof still required"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

The browser-worker design was superseded because worker/WASM permissions depend on host CSP
and browser resource controls do not establish whole-process limits. The container proposal
was superseded as the default because seamless cross-platform setup should not require a
separate engine or Windows virtualization setup. Neither alternative is an automatic fallback.

## MCP Apps and host behavior

| Primary source                                                                                                                                                | Observed documentation                                                                           | What it does not prove                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| [Stable MCP Apps specification](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx)                                 | Negotiated UI extension, `ui://` HTML resources, tool metadata, sandboxed rendering and messages | That any installed host supports every optional interaction |
| [Official SDK](https://github.com/modelcontextprotocol/ext-apps/tree/v2.2.0)                                                                                  | TypeScript view/server/bridge helpers; tagged 2.2.0 source                                       | Registry artifact provenance or our package compatibility   |
| [Copilot app support announcement](https://techcommunity.microsoft.com/blog/azuredevcommunityblog/interactive-mcp-apps-now-in-the-github-copilot-app/4582202) | Interactive app rendering and host-mediated tools/context/messages                               | Our installed macOS/Windows host round-trip                 |
| [VS Code support announcement](https://code.visualstudio.com/blogs/2026/01/26/mcp-apps-support)                                                               | MCP Apps support in that client                                                                  | Equivalent behavior in every Copilot product                |
| [WebAssembly CSP request](https://github.com/modelcontextprotocol/ext-apps/issues/605)                                                                        | Open request for a dedicated WASM permission when checked                                        | Whether a particular host permits or blocks WASM            |
| [Browser CSP behavior](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src#unsafe_webassembly_execution)   | WebAssembly compilation is governed by script policy                                             | Native helper execution constraints                         |

`ui/message` acknowledgment is not completed assistant work. Optional sampling support is not
assumed. Model-context updates do not independently guarantee an assistant turn. Client
installation/discovery mechanisms are separate from the MCP Apps view protocol.

## Execution and operating-system sources

| Source                                                                                                  | Relevance                                                                                                      |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [Wasmtime security model](https://docs.wasmtime.dev/security.html)                                      | Explicit imports/capabilities and guest-memory isolation; not proof of our wrapper                             |
| [Wasmtime platform support](https://docs.wasmtime.dev/stability-platform-support.html)                  | Native macOS/Windows support and platform/compiler caveats                                                     |
| [QuickJS-WASM documentation](https://github.com/justjake/quickjs-emscripten)                            | Interpreter API/limits considered earlier; Emscripten output is not automatically a Wasmtime-compatible module |
| [Javy](https://github.com/bytecodealliance/javy)                                                        | Candidate JavaScript-to-WebAssembly toolchain, not selected or installed                                       |
| [Apple App Sandbox](https://developer.apple.com/documentation/security/app-sandbox)                     | Entitlement-based helper restrictions requiring packaging/launch proof                                         |
| [Windows AppContainer](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation) | Native process permission boundary, not a Linux container runtime                                              |
| [Windows Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects)           | Process lifetime and configurable resource limits                                                              |
| [Apple container](https://github.com/apple/container/tree/1.8.0)                                        | Previously considered per-container Linux virtual machines                                                     |
| [Windows Subsystem for Linux setup](https://learn.microsoft.com/en-us/windows/wsl/install)              | A Linux-based route can require administrator setup and restart                                                |

Do not assume arbitrary Emscripten browser artifacts can be loaded by Wasmtime. Imports,
runtime support, source-evaluation timing, licensing, artifact origin, and lifecycle need
verification. A fixed interpreter module or another verified packaging route must be selected
before adding a runner implementation.

## Language and LeetCode constraints

The [Python WebAssembly notes](https://docs.python.org/3/library/intro.html#webassembly-platforms),
[Go WASI documentation](https://go.dev/blog/wasi), and
[Rust target documentation](https://doc.rust-lang.org/rustc/platform-support/wasm32-wasip1.html)
show language-specific routes and restrictions. They do not establish full native language,
package, thread, process, or filesystem compatibility. Java and .NET compatibility remain
unresolved for this application.

[LeetCode's terms](https://leetcode.com/terms/) prohibit crawling/scraping/spidering and restrict
content use. A permitted supported automated API has not been verified. Use original
exercises and, later, a manual browser path rather than community endpoints or cookie handling.
The earlier reference-package findings are historical input, not an audit of this repository.
No reference MCP package was installed, run, or reused.

## Dependency review for this foundation

The [root manifest](../../package.json#L1) pins TypeScript 5.9.3, Node 24 type definitions,
and Biome 2.6.11. Their package metadata identifies the Microsoft TypeScript, DefinitelyTyped,
and Biome repositories. The lockfile records exact transitive versions and integrity values.
Locked registry records declared no installation hooks; scripts remained disabled.

The local environment required its existing registry mirror after direct public-registry
requests failed. No credentials or mirror URLs are stored in the repository lockfile.
This metadata/integrity review does not claim independent provenance or vulnerability
verification. No MCP SDK, editor, interpreter, or native helper has been installed.

## Open proof requirements

```mermaid
flowchart TD
  Proof["Before claiming product readiness"] --> Host["Real host rendering and coaching round-trip"]
  Proof --> Native["Compatible interpreter and native containment"]
  Proof --> State["Revision-bound evidence and durable ledger"]
  Proof --> Package["Clean-machine packaged installation"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

Choose supported OS versions/architectures, interpreter artifact, execution limits, binary
signing/notarization, native packaging, connection registration, local path/migration rules,
and release license through implementation evidence. See the
[roadmap](../planning/2026-12-24-roadmap.md) for exact acceptance gates.
