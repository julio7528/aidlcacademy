# Feature-Driven Incremental Development Control

## Purpose and scope

This guide is the authoritative operational reference for macro- and micro-level development control under the approved [methodological principles](../methodology-principles.md) and [normative rules](../methodology-rules.md). It enables features to be specified, approved, implemented, verified, accepted, and released incrementally.

A feature is a coherent software capability or meaningful increment of product functionality that can be specified, implemented, and evaluated. It may represent a user interface, business capability, application service, integration, technical or infrastructure capability, or cross-cutting software improvement. A feature may span multiple pages, tasks, or components. Complex features can contain multiple AI-DLC Units of Work and smaller verifiable execution increments. Apply R11 when scope, complexity, or risk justifies decomposition.

## Roadmap-First Progressive Elaboration

Development begins with human intent and macro-level product planning in the [Product Roadmap](product-roadmap.md), the first product planning document. It consolidates product intent, context, vision, objectives, expected value, global constraints, high-level feature discovery, initial prioritization, and delivery planning. These are planning activities and information categories within the Roadmap, not separate mandatory artifacts. Roadmap initialization prepares context for feature-level AI-DLC execution and is not an additional official AI-DLC phase.

The approach uses six complementary operational guidelines. Together they operationalize the approved principles and rules without creating additional principles or normative rules.

| Guideline | Application |
| --- | --- |
| Macro First | Understand product purpose, context, objectives, and high-level capabilities before feature elaboration. |
| Progressive Elaboration | Increase detail as development needs become clearer. |
| Feature on Demand | Elaborate an individual feature when selected for the requested work. |
| Incremental Execution | Develop, verify, validate, and deliver features incrementally. |
| Continuous Alignment | Keep the Roadmap, Feature Lifecycles, approved specifications, contracts, implementation, and evidence consistent. |
| Human Authority | Preserve human control over product direction, priorities, normative commitments, execution authorization, and acceptance. |

### Macro-to-micro separation

| Information | Macro — Product Roadmap | Micro — Individual Feature |
| --- | --- | --- |
| Product intent and vision | Recorded for the overall product. | Inherited context, refined where relevant. |
| Product context | Overall problem and setting. | Context relevant to the selected feature. |
| Product objectives | Product-level objectives and outcomes. | Objectives linked to the selected capability. |
| High-level capabilities | Registry of known capabilities. | Detailed elaboration of a selected capability. |
| Priorities and delivery increments | Product planning and sequencing. | Applicable feature assignment. |
| Product-wide constraints | Concise global concerns. | Applicable detailed constraints. |
| Dependencies | Known high-level dependencies. | Detailed dependencies when needed. |
| Functional requirements | No detailed requirements. | SPEC. |
| Non-functional requirements | High-level global concerns where known. | SPEC and CONTRACT. |
| User stories | No feature-level stories. | When applicable. |
| Acceptance criteria | No feature-level criteria. | SPEC and CONTRACT. |
| Contractual obligations | Not maintained at this level. | CONTRACT. |
| Technical design | No detailed design. | Applicable design artifacts. |
| Database schemas, API endpoints, interface components | No detailed definitions. | Applicable feature design artifacts. |
| Implementation tasks and test cases | No detailed tasks or cases. | Feature planning and verification records. |
| Implementation | Product progress summary only. | Construction. |
| Verification evidence | Consolidated progress only. | Feature evidence. |
| Human acceptance | Consolidated status only. | Feature acceptance record. |

Shared architectural, security, or integration decisions can affect multiple features. Resolve material ambiguity before dependent implementation, and record shared decisions in the [Feature Development Decision Log](decision-log.md).

### Feature elaboration on demand

Register high-level features before detailed requirement elaboration. Progressively increase detail as needs become clear. Elaborate a feature and its relevant dependencies when selected for development. Create the feature directory and supporting records when actual elaboration requires them. The [Feature Lifecycle template](feature-lifecycle-template.md) remains the standard micro-level control mechanism.

Jointly elaborate feature SPEC and CONTRACT and obtain applicable human approval and execution authorization before implementation. One explicit human decision may cover both when it clearly grants both. Complex features may be decomposed into AI-DLC Units of Work and smaller execution increments. Authorized independent features can progress separately or concurrently. An accepted feature may await a subsequent release. Discovering or refining another feature does not by itself invalidate accepted work. Assess identified impacts through controlled evolution.

Present the initial Roadmap for human review and validation of product direction and relevant planning decisions. It may evolve throughout the product lifecycle under applicable authorization and controlled evolution. Roadmap review does not independently authorize implementation. Feature selection authorizes only applicable elaboration requested by the user. Implementation remains governed by the approved SPEC and CONTRACT and applicable execution authorization.

### Product initialization

The following diagram illustrates the product entry sequence. It does not create a Product Initialization phase in AI-DLC.

```mermaid
flowchart TD
    A["Human Intent"] --> B["Read AGENTS.md"]
    B --> C{"Product Roadmap Initialized?"}
    C -->|No| D["Macro-Level Product Discovery"]
    C -->|Yes| E["Review Existing Product Roadmap"]
    D --> F["Product Intent, Context and Vision"]
    F --> G["Objectives, Value and Global Constraints"]
    G --> H["High-Level Feature Discovery"]
    H --> I["Priorities, Dependencies and Increments"]
    I --> J["Initial Product Roadmap"]
    J --> K{"Human Review"}
    K -->|Revision Required| D
    K -->|Validated| L["Feature Selection"]
    E --> L
    L --> M["Feature Elaboration on Demand"]
    M --> N["Individual Feature Lifecycle"]
    N --> O["SPEC and CONTRACT"]
    O --> A1["Human Approval"]
    A1 --> B1["Execution Authorization"]
    B1 --> P["AI-DLC Execution"]
    P --> Q["Verification and Validation"]
    Q --> R["Human Acceptance"]
    R --> S{"Deployment Authorized?"}
    S -->|No| X["Await Release"]
    S -->|Yes| U["Operations"]
    U --> V["Release after Operational Validation"]
    R --> T["Update Product Roadmap"]
    V --> T
    T --> L
```

### Macro-to-micro control

The identifiers shown below are illustrative. Planned features remain at the macro level until selected.

```mermaid
flowchart TD
    A["Human Intent"] --> B
    subgraph MACRO["Macro - Product Roadmap"]
        B["Product Overview"] --> C["Objectives and Expected Value"]
        C --> D["Global Constraints"]
        D --> E["Feature Registry"]
        E --> F["Priorities, Dependencies and Increments"]
    end
    F --> G["Human-Directed Feature Selection"]
    G --> H["FEAT-001 - Selected"]
    F --> I["FEAT-002 - Planned"]
    F --> J["FEAT-003 - Planned"]
    subgraph MICRO["Micro - Selected Feature"]
        H --> K["Feature Lifecycle"]
        K --> L["Feature Definition"]
        L --> M["SPEC"]
        L --> N["CONTRACT"]
        M <--> N
        M --> O["Inception"]
        N --> O
        O --> P["Human Approval"]
        P --> Q{"Execution Authorized?"}
        Q -->|Yes| R["Construction and Implementation"]
        R --> S["Verification and Validation"]
        S --> T["Human Acceptance"]
        T --> U{"Deployment Authorized?"}
        U -->|Yes| V["Operations"]
        V --> W["Released after Operational Validation"]
    end
    T --> X["Update Product Roadmap"]
    W --> X
    X -.-> E
```

### Progressive feature elaboration

The Roadmap captures high-level capabilities. This illustrative sequence shows detailed requirements being developed for one selected feature while other features remain at planning level.

```mermaid
flowchart LR
    A["Product Roadmap"] --> B["FEAT-001 - Selected"]
    A --> C["FEAT-002 - Planned"]
    A --> D["FEAT-003 - Planned"]
    B --> E["Detailed SPEC"]
    B --> F["Detailed CONTRACT"]
    E <--> F
    E --> G["Human Approval"]
    F --> G
    G --> H["Execution Authorization"]
    H --> I["Authorized Execution"]
    I --> J["Verified and Accepted"]
    J --> K["Update Product Roadmap"]
    K --> L["Select Next Feature"]
    C -.-> L
    D -.-> L
```

### Bibliographic alignment

| Reference | Source-supported concepts | Application in this control model |
| --- | --- | --- |
| REF-009 — Raja, §§III–IV | AI-DLC begins from high-level Intent. It describes a Level 1 Plan validated by the team before Inception, then elaborates Intent into Units. Units can contain stories, requirements, risks, and criteria. Bolts are smaller iterations planned and validated by the team. | Product Roadmap consolidates product-level context and high-level planning. A validated Level 1 Plan retains its AI-DLC role of organizing the workflow before Inception. A feature is not necessarily one Unit. Establish Units, detailed feature planning, and execution increments when needed. |
| REF-002 — Cortés, pp. 14, 47–48 | The text describes incremental progress through successive approximations and delivery of working functionality for feedback. | Develop and validate selected features through progressive, reviewable increments and adapt later work as requirements evolve. |
| REF-010 — Santana, pp. 2–4 | The material describes iterative discovery and refinement, problem context, product vision, stakeholders, and artifacts for scope and prioritization. | Consolidate concise product-level information and initial high-level capability planning in the Roadmap, then refine feature detail as selected. |
| REF-008 — Piskala, §§II–III | Spec-Anchored development maintains authoritative specifications alongside evolving software. The report describes specify, plan, implement, and validate workflows at different rigor levels. | Elaborate and maintain aligned SPEC and CONTRACT artifacts for selected feature implementation and verification. |
| REF-003 — Díaz et al., §4.1 and §5.7 | The conceptual SDD account distinguishes durable normative system specifications, task-specific feature specifications, and reusable procedural skills. | Keep approved principles and rules, product planning, feature specifications, and reusable execution guidance in their respective roles. |
| REF-001 — Alenezi, §§5–6 | The proposed governance model links versioned specification elements to generated artifacts and verification evidence, with quality constraints and human oversight. | Maintain traceability and proportional verification as feature detail increases. |

Roadmap-First Progressive Elaboration is this project's approved methodological adaptation. The referenced publications inform its design. They do not prescribe a Product Roadmap as an official mandatory AI-DLC artifact or require this exact entry sequence. REF-003 presents a conceptual framework with an immature evidence base, and REF-008 is a technical-report preprint. See the [bibliographic guide](../references/bibliography.md) for publication status and limitations.

## Macro and micro development control

The [Product Roadmap](product-roadmap.md) provides macro control over product direction, feature identification, priorities, dependencies, delivery increments, and consolidated progress.

The Feature Lifecycle provides micro control over an individual selected feature's execution, SPEC and CONTRACT alignment, stage activities, implementation, verification, validation, acceptance, and operational status. The individual lifecycle is authoritative for detailed execution status and evidence references. The [Feature Development Decision Log](decision-log.md) records material decisions affecting features and shared development. The Roadmap derives its summaries from the lifecycle once it exists. The identifiers in this diagram are illustrative.

```mermaid
flowchart TD
    A["Human Intent"] --> B["Product Roadmap"]
    B --> C["High-Level Feature Registry"]
    C --> D["Human-Directed Feature Selection"]
    D --> E["Selected Feature Lifecycle"]
    E --> F["SPEC and CONTRACT"]
    F --> G["AI-DLC Execution"]
    G --> H["Verification and Validation"]
    H --> I["Human Acceptance"]
    I -->|Deployment Authorized| J["Operations and Authorized Release"]
    I --> K["Update Product Roadmap"]
    J --> K
    K --> D
```

Register a high-level capability in the Roadmap when identified. When selected for elaboration, copy the [Feature Lifecycle template](feature-lifecycle-template.md) into its lifecycle.md record, create supporting paths as needed, and add a valid relative link in the registry. The expected feature layout is:

```text
features/
└── FEAT-NNN-feature-name/
    ├── lifecycle.md
    ├── spec.md
    ├── contract.md
    ├── inception/
    ├── construction/
    ├── operations/
    └── evidence/
```

Use the adaptive [SPEC template](spec-template.md) and [CONTRACT template](contract-template.md) when elaborating an actual selected feature.

## Incremental development model

The Roadmap can contain features awaiting elaboration. A selected feature enters its lifecycle when prioritized and authorized. Elaborate the selected feature and the dependencies relevant to its work to the depth required for that work. Independent features may progress concurrently when authorized and technically appropriate. Dependent activities proceed once their prerequisite capabilities and decisions are available.

Features can be accepted independently, and one release may group several accepted features. Acceptance records a human decision on the feature. Deployment requires its own authorization, and released status requires successful delivery and operational validation. New features can be introduced while prior acceptances remain valid. Changes that affect accepted features follow controlled evolution, with impact assessment across linked artifacts, obligations, and evidence.

## Adaptive execution profiles

Profiles apply proportional rigor under P09 and R15. The parent agent recommends the least burdensome profile that provides sufficient confidence and meets applicable obligations, considering risk, complexity, uncertainty, dependencies, impact, and reversibility. A small change may still be high risk. Record the selected profile and concise rationale in the Feature Lifecycle and adapt them when material information changes. Include the recommendation in the existing approval interaction when practical.

| Profile | Suitable work | Typical execution |
| --- | --- | --- |
| Fast Track | Well-understood, limited-impact work with few dependencies, reversible decisions, and no significant security or data integrity implications. | Concise SPEC and CONTRACT, lightweight planning, applicable design, essential verification, and a short evidence summary. Minor visual changes or isolated improvements may qualify after risk review. |
| Standard | Ordinary features with moderate complexity, uncertainty, or dependencies. | Sufficiently detailed artifacts, applicable requirements and design, implementation planning, appropriate automated checks, risk-based review, and traceable evidence. |
| Enhanced | Substantial complexity or risk, such as authentication, financial transactions, sensitive data, major architectural changes, difficult integrations or migrations. | Expanded analysis, explicit risks, relevant models, security checks, independent review, detailed evidence, and recovery considerations when applicable. |

Every profile retains approved SPEC and CONTRACT coverage, applicable execution authorization, mandatory requirements and obligations, relevant verification, human acceptance, and deployment authorization. Profiles are adaptable planning aids.

## Graduated autonomy

Autonomy defines the work an agent may perform within its delegation. Tool permissions, security controls, and human decision authority remain independently applicable.

| Level | Delegated role |
| --- | --- |
| 1 — Advisory | Investigate, analyze, recommend, propose decisions, and prepare artifacts. Execution awaiting authorization remains pending. |
| 2 — Delegated Execution | Perform explicitly authorized work within scope and make routine implementation decisions that do not change approved commitments, material constraints, or risk acceptance. |
| 3 — Continuous Execution | After SPEC and CONTRACT approval and execution authorization, plan implementation, use applicable approved skills, delegate appropriate tasks, implement, test, verify, correct defects, repeat checks, consolidate evidence, and update feature records within the authorized scope. |

Record the delegated level and boundaries in the Feature Lifecycle. Level 3 can be recommended for ordinary authorized implementation when suitable, but never supplies authorization by itself. Continue routine work and corrective iterations without unnecessary interruptions or per-activity approvals. Work within available resources and permissions. When iterations cease producing meaningful progress, report the blocker and evidence.

Escalate changes to approved requirements, obligations, scope, or material constraints. Escalate consequential shared architectural decisions, new significant risks, material ambiguities, missing resources or permissions, and other blockers that prevent correct progress within scope. Human acceptance and applicable deployment authorization remain human decisions.

## Engineering baseline and exploration

Establish the minimum shared engineering context as a real product requires it. Depending on the work, this may include architecture, technology choices, code organization, development environment, build and execution commands, tests, version control, dependency management, security and credentials, data, deployment, and operations. Resolve shared decisions before dependent implementation and coordinate across features. Record material shared decisions in the [Decision Log](decision-log.md). Add architecture or engineering documents only when complexity, reuse, or maintenance justifies them. This baseline evolves progressively with the product.

Use research, technical investigation, product experiments, prototypes, proofs of concept, and spikes to evaluate hypotheses or feasibility and compare alternatives. Exploratory implementation requires proportionate approved SPEC and CONTRACT coverage and execution authorization. A concise experimental SPEC can define the question and a concise CONTRACT the evidence needed to answer it. Record findings and relevant decisions in existing feature records or the Decision Log. A failed hypothesis can fulfill the approved learning objective when its evidence obligations are satisfied. Assess an experimental output against production requirements before using it as a production feature.

## Verification and evidence

Prefer automated verification wherever technically feasible and applicable. Select checks according to the stack, risks, approved obligations, and available tools. Depending on the feature, these may include builds, linting, formatting, types, unit, integration, end-to-end, security, contract, and other quality checks. Choose meaningful criteria without imposing universal coverage percentages or tooling. Correct failures within authorized scope and record failures, corrective outcomes, and unresolved limitations proportionately. Changes to approved acceptance criteria require authorization. Automated checks support the human acceptance decision.

An **Evidence Pack** is a concise consolidated view in the existing Feature Lifecycle and supporting references. It identifies the feature and approved SPEC and CONTRACT versions, requirement and obligation coverage, verification results, build and test outcomes, applicable quality and security findings, independent review where required, unresolved defects and limitations, evidence references, and human acceptance status. A short lifecycle summary may suffice for a simple feature. Complex work may reference a structured collection. Keep detailed logs at their source so reviewers can inspect evidence selectively.

## Progressive context and evaluation

Consult governing instructions and relevant rules, the current Roadmap, the selected Feature Lifecycle, applicable approved SPEC and CONTRACT versions, relevant shared decisions and technical artifacts, and applicable approved skills. Retrieve pertinent bibliography when interpreting the methodology. Load context progressively while retaining material constraints and required instructions.

Evaluate the method during real development using existing records where practical. Select relevant indicators such as feature lead time, human interventions, rework, contract compliance, verification outcomes, defects after acceptance or release, documentation overhead, measurable token use, and accepted or released features. Consider delivery speed, quality, traceability, human understanding, autonomy, deployment, and maintainability. Treat observations as observations until supported by appropriate evaluation. Update the methodology log only on explicit human instruction.

This example illustrates delivery increments and dependencies. Its names and relationships are illustrative only.

```mermaid
flowchart LR
    subgraph I1["Increment 01 - Public Website"]
        A["Landing Page"]
    end

    subgraph I2["Increment 02 - Authentication"]
        B["Login"]
        C["Registration"]
    end

    subgraph I3["Increment 03 - Authenticated Experience"]
        D["Dashboard"]
        E["User Profile"]
    end

    subgraph I4["Increment 04 - Administration"]
        F["Administration Panel"]
    end

    B --> D
    B --> E
    B --> F
```

## SPEC and CONTRACT integration

Each implementation activity requires both approved artifacts and authorization to execute under R01–R06 and R17. The SPEC defines human intent, objectives, expected value, scope, requirements, expected behavior, and constraints. The CONTRACT operationalizes that intent through obligations, applicable measurable targets, acceptance conditions, verification methods, and required evidence.

Develop and review both artifacts jointly. Explicitly link compatible versions, keep them consistent, and record human approval of the applicable versions before implementation. Resolve material contradictions and ambiguities before dependent work and escalate unresolved conflicts to the human decision authority. Completion requires simultaneous conformity with both approved artifacts.

Use the adaptive [SPEC template](spec-template.md) and [CONTRACT template](contract-template.md) with the level of detail appropriate to the selected profile. Every mandatory SPEC requirement needs verification criteria, and every CONTRACT obligation needs a traceable SPEC basis. A single explicit human decision may approve the compatible artifact versions and authorize their implementation when it clearly covers both.

Correct implementation within the authorized scope. Changes to approved scope, requirements, obligations, or acceptance criteria require applicable human authorization, impact assessment, and alignment of artifacts and evidence before affected work proceeds. Retain evidence of failures and their resolution.

```mermaid
flowchart TD
    A["Human Intent"] --> B["Product Roadmap"]
    B --> C["Human-Directed Feature Selection"]
    C --> D["Feature Elaboration"]
    D --> E["SPEC"]
    D --> F["CONTRACT"]
    E <-->|"Traceability and Version Alignment"| F
    E --> G["Joint Consistency Review"]
    F --> G
    G --> H{"Human Approval"}
    H -->|Revision Required| E
    H -->|Revision Required| F
    H --> I{"Execution Authorized?"}
    I -->|No| J["Await Authorization"]
    J --> I
    I -->|Yes| K["Implementation"]
    K --> L["SPEC Compliance"]
    K --> M["CONTRACT Compliance"]
    L --> N{"Both Satisfied?"}
    M --> N
    N -->|No| O{"Approved Scope Still Fits?"}
    O -->|Yes, Corrective Work| K
    O -->|Change Required| E
    O -->|Change Required| F
    N -->|Yes| P["Intent and Value Validation"]
    P --> Q{"Human Acceptance"}
    Q -->|Accepted| R["Accepted Feature"]
    Q -->|Revision Required| O
```

## Feature Lifecycle

The model uses five control stages: **Feature Definition**, **Inception**, **Construction**, **Verification and Validation**, and **Operations**. Raja's AI-DLC defines three phases: Inception, Construction, and Operations. Feature Definition and the consolidated Verification and Validation stage are project adaptations.

Implementation belongs to Construction. Verification and validation can occur throughout the lifecycle, from validating intent and requirements to checking implementation and operational outcomes. The consolidated stage brings evidence and remaining checks together for human acceptance. Operations covers authorized deployment, operational validation, monitoring, and feedback.

```mermaid
flowchart TD
    A["Human Intent"] --> B["Product Roadmap"]
    B --> C["Feature Selection"]
    C --> D["Feature Definition"]
    D --> E["Inception"]
    E --> F{"SPEC and CONTRACT Approved?"}
    F -->|No| E
    F -->|Yes| G{"Execution Authorized?"}
    G -->|No| X["Await Authorization"]
    X --> G
    G -->|Yes| H["Construction"]
    H --> I["Implementation and Testing"]
    I --> J["Verification and Validation"]
    J --> K{"SPEC and CONTRACT Satisfied?"}
    K -->|No| L["Corrective Work"]
    L -->|Within Approved Scope| H
    L -->|Baseline Change Needed| E
    K -->|Yes| M{"Human Acceptance"}
    M -->|Revision Required| L
    M -->|Accepted| N["Accepted Feature"]
    N --> O{"Deployment Authorized?"}
    O -->|Not Yet| P["Await Release"]
    P --> O
    O -->|Yes| Q["Operations"]
    Q --> R["Deployment and Operational Validation"]
    R --> S{"Release Successful?"}
    S -->|No| T["Operational Corrective Action"]
    T --> Q
    S -->|Yes| U["Released Feature"]
    U --> V["Monitoring and Feedback"]
    V --> W["Future Authorized Change or Feature"]
```

## AI-DLC activity mapping

### Feature Definition

Identify human intent, the feature objective and expected value, initial scope, dependencies, and constraints. Draft the SPEC and CONTRACT together.

### Inception

Analyze the workspace and relevant context, including reverse engineering when useful for requirements clarification. Analyze and clarify requirements, define user stories and acceptance criteria where applicable, plan the workflow, perform application design when applicable, and define Units of Work when justified. Refine the SPEC and CONTRACT and review them jointly for consistency, mandatory requirement coverage, and each obligation's basis in the SPEC. Obtain human approval of the applicable versions and confirm execution authorization before entering Construction.

### Construction

Where applicable, perform functional, non-functional, and infrastructure design. When existing code requires higher-level models to support design, reverse engineer it during Construction. Analyze non-functional requirements and relevant risks before coding under R16. Identify applicable quality requirements and relevant risks during specification and refine them in design. If that analysis affects the approved baseline, resolve it through authorized change before affected implementation. Prepare the implementation plan, implement authorized changes, run applicable unit and integration tests, verify the build, and produce technical documentation.

### Verification and Validation

Verify SPEC and CONTRACT compliance and coverage of mandatory requirements and obligations. Include automated checks whenever technically feasible and applicable and independent QA review commensurate with risk. Verify applicable security and quality requirements, consolidate evidence, and disclose unresolved defects, risks, and limitations. Validate the result against original intent, stakeholder needs, and expected value, then obtain and record the human acceptance decision.

### Operations

Plan deployment, prepare environments where applicable, check release readiness, obtain deployment authorization, and execute deployment. Perform post-deployment verification and validation and record the result. Establish monitoring and observability where applicable, maintain operational documentation, and capture feedback and opportunities for improvement.

Select activities and formalization according to P09 and R15. Record a justification when a conditional activity is Not Applicable. Applicable requirements, obligations, normative rules, and authorization boundaries still govern the work.

The lifecycle activity catalog is a reference for selecting applicable work. Activities may be combined, iterated, refined progressively, or run concurrently when dependencies permit. A Fast Track feature may complete several activities in one authorized execution cycle. A shared rationale can cover related conditional exclusions. Record actual outcomes and supporting evidence without creating a separate document for each activity.

### Bibliographic basis

| Reference | Relevant findings |
| --- | --- |
| REF-009 — Raja, §§III–V | Inception elaborates intent into Units. Construction translates Units into tested deployment-ready results through domain design, logical design, coding, and testing. Operations covers deployment, observability, and maintenance. The brownfield example places reverse engineering of existing code into higher-level models in Construction. This guide also allows targeted investigation in Inception when needed to clarify scope and requirements. |
| REF-002 — Cortés, PDF pp. 47–48, and REF-010 — Santana, pp. 2–4 | Incremental development delivers functionality progressively and uses feedback to refine later work. |
| REF-007 — Pereira, ch. 9 | Activity diagrams help analyze alternative use-case flows. The diagrams here apply behavioral modeling to project workflows and states. |
| REF-008 — Piskala, §§II–III | Spec-Anchored development maintains specifications alongside the evolving code and links specification to validation. |
| REF-001 — Alenezi, §§5–6, and REF-003 — Díaz et al., §§4–5 | Alenezi proposes verifiable contractual and quality constraints. Díaz et al. describe authoritative specifications, shared records, and calibrated human-agent autonomy. |

The two-level control model, paired and versioned SPEC and CONTRACT artifacts, authorization gates, activity lists, and status conventions are project-specific operational choices. The SDD references above are preprints. The [bibliographic index](../references/bibliography.md) records editions, consultation guidance, and source limitations.

## Feature status model

| Status | Meaning |
| --- | --- |
| PLANNED | Feature identified in the Product Roadmap. |
| INCEPTION | Feature definition and requirements elaboration are in progress. |
| READY | The applicable SPEC and CONTRACT have been approved and the feature is ready for authorized implementation. |
| CONSTRUCTION | Authorized implementation activities are in progress. |
| VERIFICATION | Consolidated verification and validation activities are in progress. |
| ACCEPTED | The feature has received human acceptance. |
| OPERATIONS | Authorized deployment or operational transition is in progress. |
| RELEASED | The feature has been released and required operational validation has been completed. |
| BLOCKED | Progress is prevented by a dependency, unresolved issue, or required decision. |
| CANCELLED | Development has been cancelled through an authorized decision. |

Feature Definition can take place during PLANNED and INCEPTION. READY records artifact approval and readiness. Construction begins only after execution authorization. ACCEPTED may persist until deployment is authorized. Assess deployment failures against applicable acceptance conditions and resolve any impact through the approved methodology. Prior acceptance remains valid while its basis holds. Released features remain subject to monitoring, feedback, and authorized evolution.

The diagram shows normal progression. BLOCKED and CANCELLED apply across stages. On blocking, preserve the previous lifecycle status, reason, affected dependencies, required decision or action, and resumption conditions. On resolution, resume from the eligible state supported by the record. Record cancellation only on an authorized decision.

```mermaid
stateDiagram-v2
    [*] --> PLANNED
    PLANNED --> INCEPTION
    INCEPTION --> READY: Artifacts approved
    READY --> CONSTRUCTION: Execution authorized
    CONSTRUCTION --> VERIFICATION
    VERIFICATION --> CONSTRUCTION: Corrective work
    VERIFICATION --> ACCEPTED: Human acceptance
    ACCEPTED --> OPERATIONS: Deployment authorized
    OPERATIONS --> RELEASED: Operational validation
    RELEASED --> [*]
```

## Agent responsibilities

| Agent | Applicable responsibilities |
| --- | --- |
| Parent Codex Agent | Coordination, dependencies, feature control, delegation, integration, and consolidation. |
| architecture | Architectural analysis, design, component boundaries, and technical trade-offs. |
| frontend | User interface implementation, interaction behavior, accessibility, and presentation-layer quality. |
| backend | Application services, business logic, interfaces, and integrations. |
| database | Data modeling, persistence, integrity, migrations, and performance. |
| testing | Test planning, implementation, execution, and verification. |
| qa | Independent quality and compliance assessment. |
| documentation | Technical documentation, engineering records, and artifact consistency. |

The [approved agent definitions](../../.codex/agents/README.md) govern specialized responsibilities. Apply approved skills that fit the feature, selected stack, and authorized work. Delegate contextually when justified and keep authority within the assigned scope.

## Document authority and update policies

| Artifact | Responsibility | Update policy |
| --- | --- | --- |
| methodology-principles.md | Approved methodological principles. | Explicit human authorization. |
| methodology-rules.md | Approved normative rules. | Explicit human authorization. |
| methodology-log.md | Reusable methodological history. | Explicit human instruction only. |
| product-roadmap.md | Consolidated product planning and feature progress. | Updated from authorized planning decisions and verified feature status. |
| decision-log.md | Material development decisions affecting one or more features. | Updated when decisions are proposed, decided, or superseded, with authority and impacts recorded. |
| feature-lifecycle-template.md | Reusable feature execution control. | Adapted for authorized feature work. |
| spec-template.md | Adaptive feature specification structure. | Used to prepare versioned feature specifications. |
| contract-template.md | Adaptive contractual verification structure. | Used to prepare versioned feature contracts. |
| lifecycle.md | Individual feature execution control. | Updated during authorized execution based on actual progress. |
| spec.md | Approved feature specification. | Normative changes require human authorization. |
| contract.md | Approved feature obligations and acceptance conditions. | Normative changes require human authorization. |
| evidence/ | Verification and validation records. | Updated when relevant evidence is produced. |

During authorized work, maintain feature statuses, decision references, dates, blockers, evidence references, and activity records in proportion to the work. Record material cross-feature decisions in the [Feature Development Decision Log](decision-log.md), then link affected lifecycle and roadmap records to the decision ID. Mark activities complete only when supported by results. Completion of the checklist measures recorded activity execution. Feature completion requires evidence of conformity to both approved artifacts and the applicable acceptance decision. Record normative changes, human acceptance, and deployment authorization only on the corresponding authorized human decisions.

## Traceability model

Maintain bidirectional traceability from product objective through the Roadmap, selected feature, human intent, versioned SPEC and requirement identifiers, versioned CONTRACT and obligation identifiers, implementation artifacts, verification activities, evidence, human acceptance, and release information. Use stable references so a reader can follow a result back to its governing obligation and requirement, and follow a requirement forward to its coverage and evidence. This model is conceptual. Exact identifiers beyond the feature and lifecycle activity identifiers defined here, artifact schemas, and machine-readable validation mechanisms will be defined separately.

```mermaid
flowchart TD
    A["Product Objective"] --> B["Product Roadmap"]
    B --> C["High-Level Feature"]
    C --> D["Human-Directed Selection"]
    D --> E["Human Intent"]
    E --> F["SPEC and Version"]
    F --> G["Requirements"]
    G --> H["CONTRACT and Version"]
    H --> I["Contractual Obligations"]
    I --> J["Implementation Artifacts"]
    J --> K["Verification Activities"]
    I --> K
    K --> L["Evidence"]
    L --> M["Human Acceptance"]
    M --> N["Release Information"]
    L -.-> I
    J -.-> G
    N -.-> B
```

## Relationship with the approved principles

| Principle | Application |
| --- | --- |
| P01 — Human Authority | Human approval, authorization, acceptance, and risk decisions. |
| P02 — Specification First | Approved specifications govern implementation. |
| P03 — Contract First | Acceptance obligations are established before implementation. |
| P04 — Coupled Artifacts | SPEC and CONTRACT remain explicitly linked and consistent. |
| P05 — Traceability | Feature, requirement, obligation, implementation, and evidence relationships. |
| P06 — Evidence-Based Completion | Progress and completion depend on verifiable results. |
| P07 — Controlled Evolution | Authorized changes and version alignment. |
| P08 — Independent Verification | Contextual QA, testing, and independent review. |
| P09 — Proportional Rigor | Conditional activities and risk-based formalization. |
| P10 — Intent and Value Alignment | Feature objectives and stakeholder validation. |
| P11 — Incremental Delivery | Independent and progressive feature development. |
| P12 — Quality by Design | Applicable quality concerns considered before implementation. |

Use the [principles](../methodology-principles.md) and [rules](../methodology-rules.md) for the authoritative definitions and compliance checks.

## Overall methodology diagram

The diagram shows how the methodology, control records, and execution environment work together across projects and technology stacks.

```mermaid
flowchart TD
    A["Human Intent and Authority"] --> C

    subgraph FOUNDATION["Methodological Foundation"]
        C["12 Principles"]
        D["20 Normative Rules"]
        E["Spec-Anchored Development"]
        C --> D
        D --> E
    end

    E --> F["Product Roadmap - Macro Control"]
    F --> G["Human-Directed Feature Selection"]
    G --> G1["Selected Feature Lifecycle - Micro Control"]

    subgraph FEATURE["Feature Control"]
        H["SPEC"]
        I["CONTRACT"]
        H <--> I
        J["Feature Definition"] --> H
        J --> I
        H --> K["Inception"]
        I --> K
        K --> K1["Human Approval"]
        K1 -->|"Separate Execution Authorization"| L["Construction and Implementation"]
        L --> M["Verification and Validation"]
        M --> N["Human Acceptance"]
        N -->|"Separate Deployment Authorization"| O["Operations"]
        O --> O1["Operational Validation and Release"]
    end

    G1 --> J

    subgraph HARNESS["Execution Environment"]
        P["Parent Codex Agent"]
        Q["Specialized Agents"]
        R["Approved Skills"]
        S["MCPs and Tools"]
        T["Bibliographic Knowledge Base"]
    end

    HARNESS -.-> K
    HARNESS -.-> L
    HARNESS -.-> M
    HARNESS -.-> O

    O1 --> U["Incremental Software Delivery"]
    U --> V["Monitoring and Feedback"]
    V -.-> F
```
