# Product Development Roadmap

The Product Roadmap is the first product planning artifact and the authoritative macro-level product planning and consolidated progress record. It develops a concise view of the overall product before detailed feature elaboration. Consult the [development control guide](README.md) for the Roadmap-First Progressive Elaboration approach and the [Feature Lifecycle template](feature-lifecycle-template.md) when an individual feature is selected for development.

## Product Overview

| Field | Value |
| --- | --- |
| Product name | |
| Human intent | |
| Product context and problem | |
| Product vision | |
| Target users | |
| Relevant stakeholders | |

Keep this section strategic and concise. Distinguish confirmed information from assumptions and open questions. Product intent, context, and vision are planning information maintained here, not separate mandatory artifacts.

## Product Objectives

| Objective | Description |
| --- | --- |
| Primary product objective | |
| Supporting objectives | |
| Expected product value | |
| Intended outcomes | |
| Product-level success indicators, if known or approved | |

Describe outcomes at product level. Record only success indicators already known or approved. Detailed feature acceptance criteria belong to the applicable feature SPEC and CONTRACT.

## Global Constraints

| ID | Constraint, dependency, or assumption | Product impact | Decision reference | Status |
| --- | --- | --- | --- | --- |

Record known product-wide constraints, dependencies, and material assumptions concisely. Record assumptions distinctly from confirmed constraints. Reference material shared decisions in the [Feature Development Decision Log](decision-log.md) and keep their full rationale there. Record technical choices only when authorized.

## Feature Registry

| Feature ID | Feature | Objective | Priority | Increment | Dependencies | Status | Lifecycle |
| --- | --- | --- | --- | --- | --- | --- | --- |

Describe each feature as a concise high-level capability. Assign stable IDs in the format `FEAT-NNN`. Register features as they are identified and label priorities as proposed until human-directed. A registry entry may remain PLANNED without an individual directory, SPEC, CONTRACT, or lifecycle record. Use `FEAT-NNN-feature-name` for the directory. Add a valid relative link to the lifecycle.md record when individual elaboration begins and that record exists.

Keep detailed requirements, user stories, acceptance criteria, contractual obligations, technical designs, implementation tasks, and test cases in the applicable feature artifacts. Preserve cancelled IDs and never reuse them.

## Delivery Increments

| Increment ID | Objective | Included features | Dependencies | Delivery status |
| --- | --- | --- | --- | --- |

An increment may contain one or more features. Initial increments can be planned using high-level capabilities before all features are elaborated. Keep feature acceptance distinct from deployment and actual release. Several accepted features may be grouped for a later release under applicable deployment authorization.

## Development Progress

### Progress summary

| Metric | Value |
| --- | --- |
| Identified features | 0 |
| Features in progress | 0 |
| Features blocked | 0 |
| Features accepted, cumulative | 0 |
| Features released | 0 |
| Features cancelled | 0 |
| Accepted feature ratio | N/A |
| Released feature ratio | N/A |
| Active feature count | 0 |
| Blocked feature count | 0 |

- **Identified features** counts all registered IDs, including cancelled ones.
- **Features in progress** and **active feature count** count features in INCEPTION, CONSTRUCTION, VERIFICATION, or OPERATIONS. Count current BLOCKED and CANCELLED statuses separately.
- **Features accepted, cumulative** counts each feature with a valid recorded human acceptance once, including features in OPERATIONS or RELEASED and features subsequently blocked while their acceptance remains valid.
- **Features released** counts features with recorded successful release and completed required operational validation.
- **Accepted and released ratios** divide the corresponding count among non-cancelled features by the number of non-cancelled identified features. Display N/A when that denominator is zero.

These indicators measure feature counts and proportions. They do not measure engineering effort, delivery time, or total project completion.

### Dependencies and blockers

| Feature ID | Dependency or blocker | Impact | Required resolution | Status |
| --- | --- | --- | --- | --- |

Include a reference to a relevant shared decision when one exists.

## Current Focus

| Field | Value |
| --- | --- |
| Current development objective | |
| Current delivery increment | |
| Selected feature or features | |
| Active features | |
| Next eligible feature | |
| Pending human decisions | |
| Relevant dependencies | |
| Immediate development focus | |

### Roadmap maintenance

Maintain this living planning artifact throughout the product lifecycle. Update it from human-directed product planning and prioritization decisions and from verified feature status. Reconcile a new feature with this Roadmap before its feature-level elaboration. Link material decisions to their Decision Log entries. Use each existing Feature Lifecycle as the authoritative record of detailed feature status and evidence. Keep the Roadmap consistent with those lifecycle records. Maintain operational progress from actual results. Count acceptance only with a human decision and supporting evidence. Count release only with deployment authorization, successful deployment, and required operational validation.
