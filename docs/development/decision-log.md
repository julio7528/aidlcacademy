# Feature Development Decision Log

## Purpose and scope

This log records material development decisions that affect one or more features, their dependencies, delivery increments, shared interfaces, or approved execution. Use it to make the decision, its authority, rationale, impact, and follow-up traceable over time.

The log records decisions and their references. It does not grant authority. A proposed decision remains pending until the relevant decision authority approves it. Changes to approved requirements, scope, or contractual obligations require human authorization under the approved methodology.

Record decisions that affect several features or the shared development plan here. For a decision limited to one feature, the feature's `lifecycle.md` may hold the full record. When a feature record refers to an entry here, include the decision ID and relative link. Keep feature-specific execution details with that feature.

## Decision register

| Decision ID | Date | Feature IDs | Decision summary | Status | Decision authority | Record |
| --- | --- | --- | --- | --- | --- | --- |
| DLOG-001 | 2026-12-03 | FEAT-001–FEAT-007 | Confirmed platform and backend-controlled agent-operation boundaries. | Approved | Product owner (confirmed in initialization brief) | [Decision record](#dlog-001--confirmed-product-platform-and-agent-operation-boundaries) |
| DLOG-002 | 2026-12-03 | FEAT-001–FEAT-003, FEAT-006, FEAT-008–FEAT-009 | Add an authenticated customer report with direct and conversational editing options. | Approved | Product owner | [Decision record](#dlog-002--customer-report-and-editing-options) |
| DLOG-003 | 2026-12-03 | FEAT-002, FEAT-004, FEAT-006, FEAT-009–FEAT-010 | Complete customer addresses from a CEP and evaluate ViaCEP for production. | Approved | Product owner | [Decision record](#dlog-003--address-completion-from-brazilian-postal-codes) |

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

### DLOG-001 — Confirmed product platform and agent-operation boundaries

| Field | Value |
| --- | --- |
| Date raised | 2026-12-03 |
| Date decided | 2026-12-03 |
| Status | Approved |
| Decision authority | Product owner (confirmed in initialization brief) |
| Affected feature IDs | FEAT-001–FEAT-007 |
| Related increment | INC-001–INC-003 |
| Related lifecycle records | None; no feature has been selected for elaboration. |
| Related SPEC and CONTRACT versions | None. |
| Related evidence or references | Product Initialization brief supplied by the product owner. |

**Context**

The planned customer-management features share platform and agent-operation boundaries that affect access to customer information and execution of customer operations.

**Options considered**

No alternatives were evaluated during Roadmap initialization. The product owner supplied these choices as confirmed decisions.

**Decision**

Use a web application, DeepSeek API as the LLM provider, and Vercel for hosting. The agent may perform customer operations only through application backend tools that enforce authorization; it must not have unrestricted database authority. The specific tool-calling mechanism remains open.

**Rationale**

These choices were explicitly confirmed in the product owner's initialization brief. No comparative rationale was supplied.

**Impact and follow-up**

These boundaries apply to FEAT-001–FEAT-007 and INC-001–INC-003. Frameworks, language, database and provider, authentication provider, agent framework, and specific DeepSeek model remain open and should be evaluated during relevant feature elaboration. Tool or function calling is a preferred approach to evaluate, not an approved implementation choice; RAG and vector-based components are not required by this decision.

**Supersedes or is superseded by**

None.

### DLOG-002 — Customer report and editing options

| Field | Value |
| --- | --- |
| Date raised | 2026-12-03 |
| Date decided | 2026-12-03 |
| Status | Approved |
| Decision authority | Product owner |
| Affected feature IDs | FEAT-001–FEAT-003, FEAT-006, FEAT-008–FEAT-009 |
| Related increment | INC-002 (proposed) |
| Related lifecycle records | None |
| Related SPEC and CONTRACT versions | None |
| Related evidence or references | Product owner's request to carry forward the prototype capabilities, [prototype report and form](../../prototype/index.html#report-panel), and [prototype editing flows](../../prototype/script.js). |

**Context**

The product owner asked to preserve the capabilities explored in the signed-in prototype. The report provides a direct way to find records and choose how to edit them. The chat remains the main way to manage customers.

**Options considered**

Keeping editing entirely conversational uses one interaction path. Offering both paths gives the owner a way to inspect and edit fields directly, and requires both paths to follow common authorization and validation rules.

**Decision**

Include FEAT-008 for the authenticated, filtered report and FEAT-009 for editing an existing record through a form. Extend FEAT-006 so a chat launched from a report row targets the selected record. Both editing paths use the same authorized backend and customer records. Direct editing can work without a model call. The approved Roadmap places these additions in INC-002.

**Rationale**

Prototype browser checks covered combined filters, form updates, duplicate document validation, the selected-record restriction in chat, and report refresh after editing. The checks used fictitious records and simulated DeepSeek responses for the conversational path. They inform product scope and discovery.

**Impact and follow-up**

Elaborate report access, visible fields and filter behavior in FEAT-008. Define editable fields and common validation in the applicable feature artifacts. Listing and filtering can be elaborated before the edit entry points are connected. Record continuity across chat turns as part of FEAT-003 and the selected-record restriction as part of FEAT-006. The local JSON store, demo login, on-screen API key configuration and storage, and the prototype instruction file are experimental. Production data storage, credentials, and conversation retention remain open.

**Supersedes or is superseded by**

None.

### DLOG-003 — Address completion from Brazilian postal codes

| Field | Value |
| --- | --- |
| Date raised | 2026-12-03 |
| Date decided | 2026-12-03 |
| Status | Approved |
| Decision authority | Product owner |
| Affected feature IDs | FEAT-002, FEAT-004, FEAT-006, FEAT-009–FEAT-010 |
| Related increment | INC-001 (proposed), with reuse in INC-002 |
| Related lifecycle records | None |
| Related SPEC and CONTRACT versions | None |
| Related evidence or references | Product owner's request to try ViaCEP, [prototype address lookup and storage](../../prototype/server.mjs), and [prototype chat instructions](../../prototype/agent-instructions.json). |

**Context**

The prototype looked up a Brazilian CEP to reduce address entry effort in conversational registration and direct editing. A lookup can provide address components, while the owner supplies the applicable number and complement.

**Options considered**

Manual entry keeps address capture independent of a provider but adds typing. CEP lookup with a fallback reduces typing when lookup succeeds and leaves a path forward if the owner lacks a CEP or the service is unavailable.

**Decision**

Include FEAT-010 as a shared address completion capability, with ViaCEP as a production candidate. Prefill available address fields, collect number and complement when applicable, and allow city-only registration when the lookup cannot be completed. The approved Roadmap places it in INC-001 alongside agentic customer creation, with reuse by both editing paths in INC-002. The production provider and detailed fallback policy remain open.

**Rationale**

A live ViaCEP call resolved the sample CEP. Prototype browser checks used simulated responses to cover invalid and unknown CEPs, service failure, number and complement handling, and persistence. This evidence supports further elaboration with a defined fallback.

**Impact and follow-up**

Define the address data model with FEAT-002 and verify provider suitability and failure behavior during FEAT-010 elaboration. Include relevant address behavior in the creation and editing feature artifacts. Decisions on address requiredness, update rules, production integration, and verification evidence remain with the applicable feature and decision authority.

**Supersedes or is superseded by**

None.
