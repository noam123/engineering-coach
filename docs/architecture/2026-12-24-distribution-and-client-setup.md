---

title: "Distribution and client setup"
description: "How npm flavors and packaged local installations connect to an MCP Apps host."
---

# Distribution and client setup

**Status: planned.** Only the private [ts-js scaffold](../../packages/ts-js/README.md) exists.
No installer, signed helper, public npm package, or automatic client setup is available.

## What is actually installed?

The MCP App is the interface served to the AI client, not a replacement for installation.
The local application supplies the MCP server, UI resource, sandbox helper, and persistence.
The host supplies rendering and the assistant/model connection.

| Route                      | User prerequisites                                       | Contents                                                    | Current state                                            |
| -------------------------- | -------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------- |
| Source checkout            | Node.js 24.15+ within 24.x and npm 11                    | Private development workspace                               | Working scaffold commands only                           |
| npm language flavor        | Supported Node.js and explicit installation              | Local server, UI, selected language assets, matching helper | Planned; package scope ownership unverified              |
| Packaged local application | Supported macOS or Windows, normal installation approval | Application runtime plus the selected flavor and helper     | Planned; installer format and release process unselected |

Both eventual routes must avoid requiring users to install a container engine, interpreter,
or compiler separately. npm still requires Node.js; the packaged route includes its own
server runtime. Packages will have platform/architecture-specific native assets.

## Installation is separate from host connection

```mermaid
sequenceDiagram
  autonumber
  participant U as User
  participant I as Installer or npm
  participant L as Local application
  participant H as Compatible AI client
  U->>I: Approve selected flavor installation
  I->>L: Install runtime and matching assets
  U->>H: Approve local MCP server registration
  H->>L: Launch local server over stdio
  L-->>H: Tools and MCP Apps UI resource
  H-->>U: Render embedded workspace
```

An installer could offer an explicit Connect action for a supported client. The exact
registration mechanism must be verified for that client's version before implementing it.
Do not silently edit global client settings, overwrite unrelated servers, or imply that
MCP Apps specifies a universal installation API.

Client-assisted installation may be possible through a host-specific package/extension
mechanism, but is not assumed or implemented. A model can guide setup; it cannot bypass
administrator policy, signing requirements, user approval, or missing operating-system
features. No exact connection configuration is published until a working server exists.

**Mocked packaged flow:** the user installs the JavaScript/TypeScript edition on Windows,
approves its Copilot connection, and asks to open the practice workspace. Copilot launches
the already installed local server and renders its UI. Clicking Run starts the bundled
Windows helper, not Docker or a global Node installation.

## Language flavors

```mermaid
flowchart LR
  Shared["Shared application behavior"] --> JS["@engineering-coach/ts-js"]
  Shared --> Python["@engineering-coach/python: future"]
  Shared --> Java["@engineering-coach/java: future"]
  JS --> Platform["Matching macOS or Windows assets"]
  Python --> Platform
  Java --> Platform
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

These are distributions of the same application, not separate products. Only ts-js is
scaffolded. A second real consumer may justify extracting shared code; do not create an
empty core package, dynamic plugin registry, or speculative language packages now.

If multiple flavors are installed later, they should use one explicitly located local ledger.
Concurrent access, schema migrations, and incompatible application versions must be handled
deliberately. Record language and runner version on attempts. Installing a flavor must not
silently replace unrelated flavor binaries or migrate/delete data without a defined policy.

## Local data and outbound destinations

The intended ledger lives in the operating system's per-user local application-data area,
outside the repository and outside cloud-synced folders by default. Exact filenames and path
resolution will be established with the persistence implementation. No data directory is
created by the current diagnostic command.

| Phase                  | Intended outbound access                                                  |
| ---------------------- | ------------------------------------------------------------------------- |
| Development install    | Configured npm registry or mirror for pinned public development packages  |
| Product install/update | Explicit package or signed-artifact source; destinations not yet selected |
| Running local tests    | None from the execution helper                                            |
| Requested AI coaching  | Host-configured model provider through the AI client                      |
| Manual LeetCode path   | User-approved browser navigation/submission, outside local execution      |

There is no application telemetry, automatic runtime download, remote ledger, or separate
model API key. Deleting the local ledger cannot remove host/provider copies of prior coaching.

## Release and acceptance gates

Select supported operating-system versions and processor architectures through actual
builds/tests. Initial targets are macOS Apple silicon and Windows x64; Windows ARM64 and
Intel macOS remain unverified, not implicitly supported.

Validate a clean-machine installation without Node.js, Docker, a compiler, or global language
runtime; signing/notarization and update trust; a real host connection; and uninstall behavior.
Uninstall should distinguish removing application assets from explicitly deleting learning
data. Native packaging and client registration remain separate approval-gated actions.

See [execution security](./2026-12-24-execution-security.md),
[feature scope](../features/README.md), and the [roadmap](../planning/2026-12-24-roadmap.md).
