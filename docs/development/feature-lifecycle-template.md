# Feature Lifecycle — FEAT-NNN

Copy this template to `lifecycle.md` in the real feature's directory. Replace the identifier in the title, adjust relative links for the new location, and populate fields as evidence and decisions become available.

## Feature identification

| Field | Value |
| --- | --- |
| Feature ID | |
| Feature name | |
| Objective | |
| Human intent | |
| Expected value | |
| Priority | |
| Delivery increment | |
| Current status | PLANNED |
| Dependencies | |
| Risk and complexity assessment | |
| Selected execution profile | |
| Profile rationale | |
| Delegated autonomy and boundaries | |
| Relevant risks | |
| Escalation conditions, when needed | |
| Created date | |
| Last updated date | |
| Previous status, if blocked | |

## Linked normative artifacts

| Field | Value |
| --- | --- |
| SPEC identifier | |
| SPEC version | |
| SPEC relative link | |
| CONTRACT identifier | |
| CONTRACT version | |
| CONTRACT relative link | |
| Joint consistency status | |
| Human approval reference | |
| Execution authorization reference | |

Record the applicable versions and relative links to the actual files once available. Keep approval of the pair and execution authorization separately identifiable. A single explicit human decision can cover both.

## Adaptive execution

Recommend Fast Track for limited, well-understood low-risk work, Standard for ordinary features, or Enhanced for substantial complexity, uncertainty, criticality, or risk. Choose the least burdensome profile that meets all applicable requirements, considering impact, dependencies, reversibility, and obligations. A small change may be high risk. Adapt the profile when new evidence warrants it and record the rationale.

Record whether autonomy is advisory, delegated execution, or continuous execution and the scope actually authorized. Continuous execution can cover planning, applicable skills and delegation, implementation, verification, corrective iterations, and operational records within approved boundaries. Escalate material ambiguity, required changes to approved commitments, consequential shared architecture, significant new risks, unavailable permissions, or work outside the authorized scope. Human acceptance and deployment authorization remain human decisions.

## Lifecycle progress

| Field | Value |
| --- | --- |
| Applicable activities | |
| Completed activities | |
| Not Applicable activities | |
| Blocked activities | |
| Checklist progress | |
| Current lifecycle stage | |
| Next eligible activity | |
| Pending human decisions | |

Calculate checklist progress as `Completed applicable activities / Total applicable activities`. Exclude justified Not Applicable activities from the denominator and display N/A when no activities apply. The percentage measures checklist completion. Engineering effort and acceptance are assessed separately.

## Activity tracking conventions

Use stable ID prefixes DEF (Feature Definition), INC (Inception), CON (Construction), VV (Verification and Validation), and OPS (Operations).

The catalog is a reference framework. Activities may be combined, iterated, refined progressively, or performed in parallel where appropriate. A single authorized execution cycle may cover several activities. Select applicable work in proportion to risk without creating a separate artifact for each activity.

Each activity has one authoritative state. An empty checkbox without a supporting record means Pending. Use one current Activity records row for activities that have moved beyond Pending and keep its state in sync with the checklist. Valid states are Pending, In Progress, Completed, Not Applicable, and Blocked. Check only Completed activities. Leave other activities unchecked and record Not Applicable explicitly with justification. Conditional exclusions may share one concise rationale that identifies all affected IDs. Record evidence for completed work and describe blockers and required resolutions in the supporting table. No exclusion removes an approved requirement, obligation, or authorization.

## Feature Definition

- [ ] DEF-01 — Identify human intent.
- [ ] DEF-02 — Define feature objective and expected value.
- [ ] DEF-03 — Identify initial scope, dependencies, and constraints.
- [ ] DEF-04 — Create initial SPEC draft.
- [ ] DEF-05 — Create initial CONTRACT draft.

## Inception

- [ ] INC-01 — Analyze workspace and relevant context.
- [ ] INC-02 — Perform reverse engineering when applicable.
- [ ] INC-03 — Analyze requirements.
- [ ] INC-04 — Resolve material requirement ambiguities.
- [ ] INC-05 — Define user stories and acceptance criteria when applicable.
- [ ] INC-06 — Plan the feature workflow.
- [ ] INC-07 — Perform application design when applicable.
- [ ] INC-08 — Define Units of Work when justified.
- [ ] INC-09 — Refine SPEC and CONTRACT.
- [ ] INC-10 — Review SPEC and CONTRACT consistency.
- [ ] INC-11 — Obtain human approval of applicable SPEC and CONTRACT versions.
- [ ] INC-12 — Confirm authorization to begin Construction.

## Construction

- [ ] CON-01 — Perform functional design when applicable.
- [ ] CON-02 — Analyze applicable non-functional requirements.
- [ ] CON-03 — Perform non-functional design when applicable.
- [ ] CON-04 — Perform infrastructure design when applicable.
- [ ] CON-05 — Prepare implementation plan.
- [ ] CON-06 — Implement authorized software changes.
- [ ] CON-07 — Implement and execute applicable unit tests.
- [ ] CON-08 — Execute applicable integration tests.
- [ ] CON-09 — Perform build verification.
- [ ] CON-10 — Produce or update technical documentation.

Consider applicable non-functional requirements and relevant risks before implementation. Resolve material changes to approved requirements or obligations through authorized change before affected work proceeds.

## Verification and Validation

- [ ] VV-01 — Verify SPEC compliance.
- [ ] VV-02 — Verify CONTRACT compliance.
- [ ] VV-03 — Verify mandatory requirement and obligation coverage.
- [ ] VV-04 — Perform independent QA review according to risk.
- [ ] VV-05 — Verify applicable security and quality requirements.
- [ ] VV-06 — Consolidate verification evidence.
- [ ] VV-07 — Identify unresolved defects, risks, and limitations.
- [ ] VV-08 — Validate human intent and expected value.
- [ ] VV-09 — Obtain and record human acceptance.

Mark human acceptance complete only after recording the authorized human decision and its supporting evidence.

## Operations

- [ ] OPS-01 — Prepare deployment plan.
- [ ] OPS-02 — Prepare the target environment when applicable.
- [ ] OPS-03 — Verify release readiness.
- [ ] OPS-04 — Obtain deployment authorization.
- [ ] OPS-05 — Execute authorized deployment.
- [ ] OPS-06 — Perform post-deployment verification and validation.
- [ ] OPS-07 — Configure or verify monitoring and observability when applicable.
- [ ] OPS-08 — Produce or update operational documentation.
- [ ] OPS-09 — Record operational feedback and future improvements when available.

An accepted feature can await a future release with its implementation complete. For ongoing monitoring, record initial verification evidence and name the responsible owner.

## Activity records

| Activity ID | State | Responsible role | Evidence or artifact | Date | Justification or blocker |
| --- | --- | --- | --- | --- | --- |

Record details in proportion to the activity. Include a justification for Not Applicable and the blocking condition and required resolution for Blocked. Update the checklist when the recorded activity state changes.

## Traceability and evidence

| Requirement reference | Contract obligation reference | Implementation artifact | Verification activity | Evidence reference | Result |
| --- | --- | --- | --- | --- | --- |

Use Passed, Failed, or Pending for verification results. Associate each item of evidence with its obligation and the applicable approved versions. Record actual results and retain failures and the evidence of their resolution.

For human acceptance, consolidate a proportionate evidence pack in this record or linked evidence: feature ID, approved SPEC and CONTRACT versions, requirement and obligation coverage, applicable verification and build/test results, quality and security findings, independent review when applicable, unresolved defects and limitations, supporting references, and acceptance status. A short summary can suffice for a simple feature. Link detailed evidence rather than copying logs.

## Decisions and changes

| Date | Decision or change | Authority | Affected artifacts | Impact | Status |
| --- | --- | --- | --- | --- | --- |

Record feature-specific decisions and changes with their authority and impact. For a material decision affecting multiple features or shared development, link the [Feature Development Decision Log](decision-log.md) entry by decision ID. Reference human authorization and affected artifact versions where required. A lifecycle record does not independently authorize changes to the SPEC or CONTRACT.

## Blockers and unresolved issues

| ID | Description | Impact | Required action or decision | Status |
| --- | --- | --- | --- | --- |

For a blocked feature, record the previous status, affected dependencies, required decision or action, and resumption conditions.

## Acceptance record

| Field | Value |
| --- | --- |
| Applicable SPEC identifier and version | |
| Applicable CONTRACT identifier and version | |
| Verification result | |
| Evidence references | |
| Unresolved risks and limitations | |
| Human acceptance decision | |
| Acceptance date | |
| Acceptance authority | |
| Conditions or approved exceptions, if applicable | |

Acceptance requires conformance to both applicable approved artifacts. Record failed mandatory obligations and address them through corrective work or an authorized change to the applicable baseline before acceptance. Reference the decision and aligned evidence for any approved exception.

## Release record

| Field | Value |
| --- | --- |
| Release identifier or version | |
| Target environment | |
| Deployment authorization | |
| Deployment date | |
| Deployment result | |
| Post-deployment validation | |
| Operational evidence | |
| Known limitations | |
| Follow-up activities | |

## Feature lifecycle diagram

```mermaid
flowchart TD
    A["Feature Definition"] --> B["Inception"]
    B --> C["SPEC and CONTRACT Approval"]
    C -->|"Execution Authorized"| D["Authorized Construction"]
    D --> E["Implementation and Testing"]
    E --> F["Verification and Validation"]
    F --> G{"Conformance Demonstrated?"}
    G -->|Correct Within Approved Scope| D
    G -->|Baseline Change Needed| B
    G -->|Yes| H{"Human Acceptance"}
    H -->|Revision Required| F
    H -->|Accepted| I["Await Authorized Release"]
    I -->|"Deployment Authorized"| J["Operations"]
    J -->|"Operational Validation Complete"| K["Released"]
```

## Resumption instructions

1. Read the governing project instructions and applicable methodological rules.
2. Read the Product Roadmap.
3. Read the selected feature's lifecycle record.
4. Identify the currently approved SPEC and CONTRACT versions.
5. Inspect the relevant evidence and blockers.
6. Identify the next eligible authorized activity. Confirm that authorization covers the current approved versions and intended work.
7. Resume from the recorded state. Treat unchecked activities according to their recorded states.
8. Update operational records from actual execution results.
