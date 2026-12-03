# Feature Development Decision Log

## Purpose and scope

This log records material development decisions that affect one or more features, their dependencies, delivery increments, shared interfaces, or approved execution. Use it to make the decision, its authority, rationale, impact, and follow-up traceable over time.

The log records decisions and their references. It does not grant authority. A proposed decision remains pending until the relevant decision authority approves it. Changes to approved requirements, scope, or contractual obligations require human authorization under the approved methodology.

Record decisions that affect several features or the shared development plan here. For a decision limited to one feature, the feature's `lifecycle.md` may hold the full record. When a feature record refers to an entry here, include the decision ID and relative link. Keep feature-specific execution details with that feature.

## Decision register

| Decision ID | Date | Feature IDs | Decision summary | Status | Decision authority | Record |
| --- | --- | --- | --- | --- | --- | --- |

Assign stable, unique identifiers in the format `DLOG-NNN`. Do not reuse identifiers. Use relative links to full decision records in this document or to the authoritative record when stored elsewhere.

## Recording decisions

For each material decision, add a record using the following fields:

### DLOG-NNN — Decision title

| Field | Value |
| --- | --- |
| Date raised | |
| Date decided | |
| Status | Proposed |
| Decision authority | |
| Affected feature IDs | |
| Related increment | |
| Related lifecycle records | |
| Related SPEC and CONTRACT versions | |
| Related evidence or references | |

**Context**

Describe the situation and the decision that is needed.

**Options considered**

Record relevant options and their material trade-offs.

**Decision**

Record the chosen direction or state that no option has been approved.

**Rationale**

Explain the reasons and link supporting evidence.

**Impact and follow-up**

Identify affected features, dependencies, roadmap entries, lifecycle records, implementation work, approvals, and verification evidence. Name follow-up actions and owners when known.

**Supersedes or is superseded by**

Link related decision IDs when this decision revises or replaces an earlier decision.

## Status conventions

- **Proposed** means the decision is documented and awaits its applicable authority.
- **Approved** means the applicable decision authority approved it. Record the authority and decision date.
- **Rejected** means the applicable authority rejected it. Preserve the record and rationale.
- **Superseded** means a later authorized decision replaced it. Link the successor decision.
- **Withdrawn** means the proposal was withdrawn before approval. Record who withdrew it and when.

Keep historical decisions and their links intact as the roadmap and features evolve. Update the register and affected feature records from actual decisions and results. Identify any impact to approved SPEC or CONTRACT versions and obtain the required authorization before relying on changed commitments.
