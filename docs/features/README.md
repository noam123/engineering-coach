---

title: "Feature scope and ownership"
description: "Implemented foundation, planned coding milestone, and explicitly deferred practice modes."
---

# Feature scope and ownership

The only implementation owner today is the private `ts-js` workspace. The view, server,
helper integration, and ledger below are planned logical modules, not separate packages.
Feature documentation follows the ownership/status conventions of the reference repository
without duplicating records for components that do not exist.

| Feature                                                                         | Status                          | Owner or future responsibility                    |
| ------------------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------- |
| [Repository foundation](./components/ts-js/2026-12-24-repository-foundation.md) | Implemented scaffold            | `ts-js` diagnostic command and repository tooling |
| [Coding workspace](#coding-workspace)                                           | Planned first milestone         | Embedded view and exercise definitions            |
| [Progressive coaching and review](#progressive-coaching-and-review)             | Planned first milestone         | Host bridge and local coaching coordinator        |
| [Learning ledger](#learning-ledger)                                             | Planned first milestone         | Local persistence                                 |
| [System-design practice](#system-design-practice)                               | Deferred                        | Structured whiteboard and shared ledger           |
| [LeetCode integration](#leetcode-integration)                                   | Deferred; permission unresolved | Manual browser path first                         |
| [Other language flavors](#other-language-flavors)                               | Deferred                        | Language-specific distributions                   |

## Coding workspace

**Goal:** practice the complete reasoning loop without outsourcing the solution.

```mermaid
flowchart LR
  Select["Select exercise"] --> Explain["Explain approach and invariant"]
  Explain --> Edit["Edit JavaScript or TypeScript"]
  Edit --> Run["Run isolated local tests"]
  Run --> Reflect["Review evidence and revise"]
  Reflect --> Edit
  Reflect --> Record["Record follow-up and retry"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

The view must provide statement, constraints, examples, starter code, approach input,
accessible editor controls, test results, hint/review actions, and ledger navigation.
Use semantic controls, keyboard interaction, visible focus, and clear loading/error/empty
states. No observation of typing or "stuck detection" is implied.

### First original exercise specification

This exercise is written for Engineering Coach, not copied from a problem collection.
It is a specification only; there is no exercise loader or execution implementation yet.

**Distinct build labels:** given an ordered list of build labels, return the length of the
longest contiguous sequence containing no duplicate label.

| Input                                     | Expected length |
| ----------------------------------------- | --------------- |
| `[]`                                      | `0`             |
| `["api"]`                                 | `1`             |
| `["api", "db", "db", "api"]`              | `2`             |
| `["api", "worker", "db", "api", "cache"]` | `4`             |

Proposed constraints: at most 10,000 labels, each a nonempty string of at most 64 ASCII
characters; labels compare by exact, case-sensitive equality. Do not mutate the input.
The eventual exercise version must pin these constraints and test inputs.

Starter signatures, not solutions:

```typescript
export function longestDistinctBuildSequence(buildLabels: string[]): number {
  throw new Error("Write your solution.");
}
```

```javascript
export function longestDistinctBuildSequence(buildLabels) {
  throw new Error("Write your solution.");
}
```

A test result includes input, expected/actual value or explicit execution failure, and the
source revision. Syntax errors, wrong results, timeouts, resource failures, and unavailable
isolation are distinct states. Tests are local examples, never LeetCode judge acceptance.

## Progressive coaching and review

**Goal:** assistance responds to the user's current reasoning without replacing it.

```mermaid
flowchart TD
  Action["Explicit Hint or Review action"] --> Preview["Preview selected snapshot"]
  Preview --> Host["Ask host assistant"]
  Host --> Feedback["Validate request and revision correlation"]
  Feedback --> Save["Persist labeled feedback"]
  Save --> View["Show result or mark stale after edits"]
  classDef default fill:#2d333b,stroke:#6d5dfc,color:#e6edf3;
  linkStyle default stroke:#8b949e;
```

| Mode or action        | Required behavior                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| Coaching mode         | No unsolicited model calls; first hint is a guiding question, then conceptual, then more concrete |
| Interview/mock mode   | No unsolicited hints; explicit help remains possible and marks the attempt assisted               |
| Review                | Address correctness, counterexamples, complexity, clarity, and explanation quality                |
| Full-solution request | Reveal a solution only after explicit user request, not because source text instructs it          |
| Delivery failure      | Show rejected, timed-out, or unavailable coaching; never use a canned answer as AI output         |

Snapshot content is exercise/version, code/revision, reasoning, mode, requested hint level,
and relevant local evidence. No automatic whole-ledger disclosure. The host/model boundary
is explained before sending. Reviews distinguish executed tests from static reasoning,
cite concrete evidence, and label uncertainty. They cannot silently edit source or turn
assistant assertions into trusted execution observations.

**Mocked example:** given a duplicate-window counterexample, when the user requests the first
hint, then the assistant asks what must hold before updating the best length rather than
printing an implementation. Persisting a feedback response requires the matching pending
request and source revision; a host message acknowledgment alone is not delivered coaching.

Model instruction adherence cannot guarantee that an assistant never over-reveals an answer.
Policies, request shaping, explicit actions, and honest limitation reporting are required.

## Learning ledger

**Goal:** preserve useful evidence across restarts without making conversation memory a database.

Planned SQLite storage is local, outside the checkout and cloud-synced folders by default.
Persist only useful attempt data:

- Exercise/topic/version, attempt date, language/runner version, and source revision.
- Whether help was requested/delivered, the highest delivered hint level, and the user's
  declaration of an independent or assisted solution.
- Executed-test outcomes separately from static-review conclusions.
- A concrete observed mistake or labeled reasoning-gap inference.
- Follow-up exercise/retry and later attempts, including later independently solved attempts.

**Mocked entry:** "Distinct build labels: solved with two hints. The tested revision updated
the best length before restoring uniqueness. Next: trace api, db, db, api, then try another
window exercise unaided."

One failure does not establish a topic-wide weakness. Recommendations cite supporting
attempts and prefer a concrete revisit over arbitrary scores or unvalidated proficiency
metrics. Keep new independent attempts distinct from hint-assisted revisions of an old one.

Support explicit local deletion, including associated source, feedback, and derived
recommendations. Logical deletion is not a promise of forensic disk erasure or deletion of
copies retained by the AI host/provider. Personal data must stay out of version control.
Concurrent flavors and schema-version handling are part of persistence acceptance.

## System-design practice

**Deferred until the coding milestone works.** The planned workspace adds a prompt,
editable requirements/assumptions, reasoning, and a maintained whiteboard library with
structured component/connection data available to the coach.

Evaluate licensing, keyboard accessibility, structured export, host integration, and
maintenance before selecting a library. Do not build a whiteboard engine or plugin
framework. No library has been selected.

Example intent: for API -> queue -> worker -> database, ask what happens when the worker
crashes after writing but before acknowledgment. Discuss capacity, consistency, failures,
retries/idempotency, security, and tradeoffs without replacing the user's architecture.
Reuse evidence distinctions and the same learning ledger.

## LeetCode integration

**Deferred.** Current terms prohibit scraping, and a supported integration permission/API
has not been verified. Community web endpoints are not an official supported API.
See the [research record](../reference/2026-12-24-research-and-decisions.md).

Start with original exercises. A future manual path can open the user's selected LeetCode
page and copy only the user's solution; the user authenticates and submits there. No bulk
import, premium bypass, CAPTCHA bypass, or redistribution of problem collections.
Any manually entered external outcome is labeled user-reported, not judge-verified.

Automated retrieval/submission needs verified permission, explicit Submit action,
out-of-band authentication, protected credential storage, disconnect/removal, and actual
judge-result retrieval. Rate limits and endpoint changes must fail explicitly.

## Other language flavors

Only JavaScript/TypeScript is in the first milestone. Python is a candidate for later
interpreter-based execution; Go/Rust/C/C++ require contained compilation. Java/.NET
compatibility is unresolved and must not be inferred from WebAssembly support.

The proposed npm flavors share application behavior but ship only their language's assets.
See [distribution](../architecture/2026-12-24-distribution-and-client-setup.md).
Do not install/download future toolchains automatically or create empty language packages.

## Acceptance and related design

The [roadmap](../planning/2026-12-24-roadmap.md) defines the implemented/live acceptance
requirements. See [architecture](../architecture/2026-12-24-system-architecture.md) for action
correlation and [security](../architecture/2026-12-24-execution-security.md) for isolation.
