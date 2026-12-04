#Product Development Roadmap

The Product Roadmap is the first product planning artifact and the authoritative macro-level product planning and consolidated progress record. It develops a concise view of the overall product before detailed feature elaboration. Consult the [development control guide](README.md) for the Roadmap-First Progressive Elaboration approach and the [Feature Lifecycle template](feature-lifecycle-template.md) when an individual feature is selected for development.

## Product Overview

| Field | Value |
| --- | --- |
| Product name | Cadastro de Clientes CJ |
| Human intent | Build a private, simple, low-cost personal system to centralize and manage business customers, using AI as the primary interaction mechanism; no commercial purpose. **Confirmed.** |
| Product context and problem | The owner needs to create, find, update, and delete individual and company customer records. The current process is unspecified. **Confirmed context; current practice is open.** |
| Product vision | A private web application where the owner manages structured customer records primarily through natural-language conversations with an AI agent. A filtered customer report and direct editing form provide complementary workflows. |
| Target users | One authorized user: the product owner, who is also the end user and business owner. No multiuser or third-party use is planned. **Confirmed.** |
| Relevant stakeholders | Product owner, who is also the sole user and decision authority. |

Keep this section strategic and concise. Distinguish confirmed information from assumptions and open questions. Product intent, context, and vision are planning information maintained here, not separate mandatory artifacts.

## Product Objectives

| Objective | Description |
| --- | --- |
| Primary product objective | Provide a private, authenticated, AI-agent-based customer CRUD system operated through natural language. |
| Supporting objectives | Centralize and standardize customer records; simplify entry and updates; support natural-language queries; reduce missing or inconsistent information; protect personal data; keep operations and LLM use low-cost; bound agent actions through backend authorization. |
| Expected product value | Make customer management simpler and more efficient by letting the owner state an intent while the agent guides information gathering and performs authorized operations. |
| Intended outcomes | The owner can manage PF and PJ records in conversation, browse records directly, choose how to edit a record, and complete an address using its Brazilian postal code (CEP). The backend validates and executes customer operations. |
| Product-level success indicators, if known or approved | The authorized user can authenticate; conversationally create a customer with missing required information requested; store structured PF/PJ records; query, update, and delete records through natural language; resolve ambiguity before execution; and use the private application hosted on Vercel. No numeric targets have been defined. |

Describe outcomes at product level. Record only success indicators already known or approved. Detailed feature acceptance criteria belong to the applicable feature SPEC and CONTRACT.

## Global Constraints

| ID | Constraint, dependency, or assumption | Product impact | Decision reference | Status |
| --- | --- | --- | --- | --- |
| GC-001 | Web application, DeepSeek API as LLM provider, and Vercel hosting. | Sets confirmed product platform and provider boundaries across the features; frameworks and specific models remain open. | [DLOG-001](decision-log.md#dlog-001--confirmed-product-platform-and-agent-operation-boundaries) | Confirmed by product owner |
| GC-002 | Private personal use by one authorized user; no commercial, SaaS, multiuser, team, or third-party scope in the initial product. | Constrains access, product experience, and MVP scope. | — | Confirmed by product owner |
| GC-003 | Every customer operation requires authentication and backend authorization; the agent must use controlled application tools and must not have unrestricted database authority. Clear requests need no additional confirmation; resolve material ambiguity before execution. | Protects customer information and bounds agent execution. Detailed controls are deferred to applicable feature elaboration. | [DLOG-001](decision-log.md#dlog-001--confirmed-product-platform-and-agent-operation-boundaries) | Confirmed product constraint |
| GC-004 | Customer information is structured and distinguishes individuals (PF) from companies (PJ). | Applies to persistence and all customer operations. Fields and validation rules remain open. | — | Confirmed product direction |
| GC-005 | Prefer architectural simplicity, low coupling, low cost, suitable free or open-source services, and efficient token and LLM-call use. Evaluate Tool/Function Calling for structured agent operations. | Guides later technical evaluation without selecting a stack or tool-calling mechanism. | — | Confirmed preferences; implementation choices remain open |
| GC-006 | Frontend/backend frameworks, language, database/provider, authentication provider, agent framework, and specific DeepSeek model. | Resolve only as needed during feature elaboration; do not treat as selected architecture. | — | Open |
| GC-007 | PF/PJ fields and requiredness; duplicate-record policy; physical or logical deletion; and conversation-history persistence and retention. | Affects customer data and operation behavior; define in the relevant feature SPEC and CONTRACT. | — | Open |
| GC-008 | Specific privacy, security, data-retention, and integrity controls; other external integrations; visual identity; observability; operating-cost ceiling; and whether RAG is needed. | Resolve when justified by feature scope and risk. RAG, vector storage, embeddings, and persistent agent memory are not required by default. | — | Open |
| GC-009 | The chat remains the main workflow. Direct editing is an optional workflow for existing records and shares backend authorization, validation, and customer data with the chat. | Keeps both editing paths consistent and lets the owner edit without a model call. | [DLOG-002](decision-log.md#dlog-002--customer-report-and-editing-options) | Approved product direction |
| GC-010 | Complete addresses from a Brazilian postal code, with ViaCEP as the provider evaluated in the prototype. | Define fallback behavior and confirm provider suitability before production use. | [DLOG-003](decision-log.md#dlog-003--address-completion-from-brazilian-postal-codes) | Capability approved; production provider open |

Record known product-wide constraints, dependencies, and material assumptions concisely. Record assumptions distinctly from confirmed constraints. Reference material shared decisions in the [Feature Development Decision Log](decision-log.md) and keep their full rationale there. Record technical choices only when authorized.

## Feature Registry

| Feature ID | Feature | Objective | Priority | Increment | Dependencies | Status | Lifecycle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-001 | Private application access | Provide a landing page that introduces conversational registration and give the sole authorized user access to protected customer workflows. | MVP mandatory (owner-provided) | INC-001 | None identified | PLANNED | — |
| FEAT-002 | Customer data foundation (PF/PJ) | Persist structured customer records and distinguish individual from company records. | MVP mandatory (owner-provided) | INC-001 | FEAT-001 for the authenticated product flow | PLANNED | — |
| FEAT-003 | Conversational agent workspace | Provide the primary chat experience and agent orchestration. Carry context across turns in the current conversation, ask for missing information, and invoke backend-controlled tools. | MVP mandatory (owner-provided) | INC-001 | FEAT-001, FEAT-002 | PLANNED | — |
| FEAT-004 | Agentic customer creation | Gather required information conversationally and create structured PF/PJ customer records through an authorized backend operation. Use the CEP workflow for address completion where available. | MVP mandatory (owner-provided) | INC-001 | FEAT-001–FEAT-003. Optional address completion uses FEAT-010. | PLANNED | — |
| FEAT-005 | Agentic customer query | Interpret natural-language search requests and present matching customer records in an organized form. | MVP mandatory (owner-provided) | INC-002 | FEAT-001–FEAT-004 | PLANNED | — |
| FEAT-006 | Agentic customer update | Identify the intended customer, resolve ambiguity, and apply authorized changes requested in natural language. When launched from the report, keep the edit scoped to the selected record. | MVP mandatory (owner-provided) | INC-002 | FEAT-001–FEAT-004. The report entry point uses FEAT-008. Optional address completion uses FEAT-010. | PLANNED | — |
| FEAT-007 | Agentic customer deletion | Identify the intended customer and execute a clear, authorized deletion request; clarify material ambiguity before execution. | MVP mandatory (owner-provided) | INC-003 | FEAT-001–FEAT-004; deletion policy decision | PLANNED | — |
| FEAT-008 | Filtered customer report | Let the authorized owner review customer records, combine filters by name, person type, city, or CPF/CNPJ, and open either editing option when available. | MVP (Roadmap approved) | INC-002 | FEAT-001, FEAT-002. Edit entry points use FEAT-006 and FEAT-009. | PLANNED | — |
| FEAT-009 | Direct customer editing | Edit the selected record in a form with shared backend validation and persistence. The workflow can run without a model call. | MVP (Roadmap approved) | INC-002 | FEAT-001, FEAT-002, FEAT-008. Postal code assistance uses FEAT-010 when available. | PLANNED | — |
| FEAT-010 | Address completion by postal code | Look up a Brazilian CEP to populate street, neighborhood, city, and state when available. Let the owner supply a number and complement when applicable, or proceed with the city alone when the lookup cannot be completed. | MVP (Roadmap approved) | INC-001 | FEAT-001, FEAT-002. Provider and fallback policy follow [DLOG-003](decision-log.md#dlog-003--address-completion-from-brazilian-postal-codes). | PLANNED | — |

Describe each feature as a concise high-level capability. Assign stable IDs in the format `FEAT-NNN`. Register features as they are identified and label priorities as proposed until human-directed. A registry entry may remain PLANNED without an individual directory, SPEC, CONTRACT, or lifecycle record. Use `FEAT-NNN-feature-name` for the directory. Add a valid relative link to the lifecycle.md record when individual elaboration begins and that record exists.

Keep detailed requirements, user stories, acceptance criteria, contractual obligations, technical designs, implementation tasks, and test cases in the applicable feature artifacts. Preserve cancelled IDs and never reuse them.

## Delivery Increments

| Increment ID | Objective | Included features | Dependencies | Delivery status |
| --- | --- | --- | --- | --- |
| INC-001 | MVP slice 1: private access and conversational customer creation, with address completion by CEP. | FEAT-001–FEAT-004, FEAT-010 | None outside the increment. Resolve the provider and fallback policy for CEP before relying on that integration. | PLANNED |
| INC-002 | MVP slice 2: natural-language customer search and updates, with a filtered report and direct editing. | FEAT-005–FEAT-006, FEAT-008–FEAT-009 | INC-001 | PLANNED |
| INC-003 | MVP slice 3: authorized customer deletion and completion of the proposed MVP. | FEAT-007 | INC-001; resolve the deletion policy during feature elaboration | PLANNED |

The product owner approved the Roadmap on 2026-12-03 after alignment with the prototype capabilities. The approved initial plan includes FEAT-008, FEAT-009, and FEAT-010 in the increments above. INC-003 has no technical dependency on INC-002. Provider selection and feature-level details remain open.

An increment may contain one or more features. Initial increments can be planned using high-level capabilities before all features are elaborated. Keep feature acceptance distinct from deployment and actual release. Several accepted features may be grouped for a later release under applicable deployment authorization.

## Development Progress

### Progress summary

| Metric | Value |
| --- | --- |
| Identified features | 10 |
| Features in progress | 0 |
| Features blocked | 0 |
| Features accepted, cumulative | 0 |
| Features released | 0 |
| Features cancelled | 0 |
| Accepted feature ratio | 0% |
| Released feature ratio | 0% |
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
| — | No active feature blockers; dependencies are recorded in the Feature Registry. | No feature is in progress. | Select a feature and resolve its dependencies during elaboration. | None active |

Include a reference to a relevant shared decision when one exists.

## Current Focus

| Field | Value |
| --- | --- |
| Current development objective | Begin feature elaboration following the approved Product Roadmap. |
| Current delivery increment | None active; INC-001 is first in the approved plan. |
| Selected feature or features | None; awaiting explicit selection. |
| Active features | None. |
| Next eligible feature | FEAT-001 (Private application access) is the recommended first feature for elaboration because it supports both the conversational and direct workflows. The product owner selects the feature explicitly. |
| Pending human decisions | Select a feature. Production decisions on CEP and other details remain open until applicable feature elaboration. |
| Relevant dependencies | The registry links reporting and both editing paths to shared records. The CEP provider and fallback policy and the deletion policy remain open. |
| Immediate development focus | Select the first feature for joint SPEC and CONTRACT elaboration. |

### Roadmap maintenance

Maintain this living planning artifact throughout the product lifecycle. Update it from human-directed product planning and prioritization decisions and from verified feature status. Reconcile a new feature with this Roadmap before its feature-level elaboration. Link material decisions to their Decision Log entries. Use each existing Feature Lifecycle as the authoritative record of detailed feature status and evidence. Keep the Roadmap consistent with those lifecycle records. Maintain operational progress from actual results. Count acceptance only with a human decision and supporting evidence. Count release only with deployment authorization, successful deployment, and required operational validation.
