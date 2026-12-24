---

title: "Engineering Coach documentation"
description: "Reading paths, status vocabulary, and purpose-based documentation."
---

# Engineering Coach documentation

**Current readiness:** the repository scaffold and diagnostic command exist. The coaching
workspace, native helper, and persistence have not been implemented or live-tested.

## Onboarding

- **Architecture reading path:** [system architecture](./architecture/2026-12-24-system-architecture.md),
  then [execution security](./architecture/2026-12-24-execution-security.md).
- **Contributor walkthrough:** [local development](./setup/2026-12-24-local-development.md),
  then the [package entry point](../packages/ts-js/README.md) and
  [foundation record](./features/components/ts-js/2026-12-24-repository-foundation.md).

## Documentation map

| Area         | Entry point                                                                                      | Purpose                                                  |
| ------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Architecture | [System architecture](./architecture/2026-12-24-system-architecture.md)                          | Responsibilities, authority, and request flow            |
| Isolation    | [Execution security](./architecture/2026-12-24-execution-security.md)                            | Sandbox design, limitations, and verification gates      |
| Distribution | [Installation and client connection](./architecture/2026-12-24-distribution-and-client-setup.md) | npm flavors, bundled runtimes, and host responsibilities |
| Features     | [Feature index and specifications](./features/README.md)                                         | Coding, coaching, ledger, whiteboard, and LeetCode scope |
| Planning     | [Roadmap](./planning/2026-12-24-roadmap.md)                                                      | Dependency-ordered milestones and acceptance             |
| Setup        | [Local development](./setup/2026-12-24-local-development.md)                                     | Commands that work in this checkout                      |
| Reference    | [Research and decisions](./reference/2026-12-24-research-and-decisions.md)                       | Primary sources and unresolved implementation choices    |

## Readiness vocabulary

| Status               | Meaning                                                                    |
| -------------------- | -------------------------------------------------------------------------- |
| Scaffold             | Structure and development commands exist; no product behavior is implied   |
| Planned              | Agreed direction without implementation                                    |
| Candidate            | A technology or integration still requiring evaluation                     |
| Automated validation | Specific checks pass; does not imply live host or platform acceptance      |
| Live acceptance      | The documented user flow was actually exercised in the named host/platform |
| Deferred             | Explicitly outside the current milestone                                   |

## Documentation conventions

The structure follows the useful conventions of the
[model-rendering-protocol documentation](https://github.com/noam123/model-rendering-protocol/tree/main/docs):
purpose-based directories, stable creation-date prefixes, package READMEs, and explicit
feature ownership/status. This is organizational reference, not a runtime dependency.

Indexes retain conventional `README.md` names. Other design, setup, planning, and reference
records use `YYYY-MM-DD-` creation-date prefixes that do not change during later edits.
Feature records identify actual implementation owners. Future modules do not justify empty
packages or duplicated owner documents.
