---

title: "@engineering-coach/ts-js"
description: "Private JavaScript/TypeScript distribution scaffold and its current boundaries."
---

# @engineering-coach/ts-js

**Status: private scaffold.** This package currently provides a diagnostic command only.
It is not an MCP server, editor, interpreter, or sandbox. It has no production dependencies.

## Intended ownership

This is the first language distribution, not a plugin. Its planned application modules own
the MCP App UI, local server, original exercises, coaching coordination, ledger, and access
to the matching platform helper. These are logical responsibilities, not implemented
packages. Extract shared code only when an actual second consumer needs it.

The [entry point](./src/cli.ts#L1) accepts `--help`, `help`, and `status`. A launch without
arguments or an unsupported command exits unsuccessfully and does not print protocol data
to standard output. The [status contract](./src/types/scaffold-status-types.ts#L1) labels all
product components `notImplemented`.

## Development

From the repository root, after installation:

```bash
npm run build --workspace @engineering-coach/ts-js
npm run typecheck --workspace @engineering-coach/ts-js
npm test
npm run status
```

The root test command builds before running the package tests. To run package tests directly,
build first. Scripts and package contents are defined in the
[manifest](./package.json#L1).

The [command tests](./tests/cli.test.ts#L1) exercise the actual built executable, including
launch refusal and rejection of execution requests without echoing caller-supplied content.
They do **not** establish sandbox security or MCP Apps compatibility.

## Distribution boundary

The proposed public name is not published or reserved by this repository. A future npm
distribution requires Node.js; a packaged installation would contain its own runtime.
Neither route should require a separately installed container runtime.

See [distribution and setup](../../docs/architecture/2026-12-24-distribution-and-client-setup.md),
[execution security](../../docs/architecture/2026-12-24-execution-security.md), and the
[foundation record](../../docs/features/components/ts-js/2026-12-24-repository-foundation.md).
