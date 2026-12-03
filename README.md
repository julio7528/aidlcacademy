# AI-DLC Academy

AI-DLC Academy develops a software engineering methodology integrating classical Software Engineering, the AI-Driven Development Life Cycle (AI-DLC), Specification-Driven Development (SDD), and complementary modern practices.

The approved method retains classical Software Engineering foundations within the AI-DLC lifecycle and adopts Spec-Anchored development. Each implementation is governed by approved, versioned SPEC and CONTRACT artifacts linked as a complementary pair. Principles explain the methodological rationale; normative rules define required behavior. Approved agents, skills, and supporting tools help apply the method under human authority.

The bibliographic knowledge base grounds methodological decisions and distinguishes source-supported concepts from project adaptations. Project instructions set operating policies and authorization boundaries, while the methodology log records reusable practices under human direction.

## Project documentation

| Component | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Project instructions, operational policies, and authorization boundaries. |
| [Methodological principles](docs/methodology-principles.md) | Approved principles and the Spec-Anchored specification authority model. |
| [Methodological rules](docs/methodology-rules.md) | Normative behaviors that operationalize the principles. |
| [.codex/agents/README.md](.codex/agents/README.md) | Specialized agent responsibilities and delegation guidance. |
| [.agents/skills/](.agents/skills/) | Approved reusable engineering capabilities. |
| [.agents/skills/SOURCES.md](.agents/skills/SOURCES.md) | External skill provenance, licensing, and source information. |
| [docs/references/bibliography.md](docs/references/bibliography.md) | Bibliographic knowledge base and consultation guide. |
| [docs/methodology-log.md](docs/methodology-log.md) | Human-directed chronological record of the applied methodology. |

## Incremental Software Development

The methodology combines a stable normative foundation with adaptive execution. It organizes development through Roadmap-First planning and progressively elaborated features, governed by coupled specifications and contracts. Execution rigor and delegated autonomy are calibrated to complexity, uncertainty, and risk, supporting incremental delivery with verification and human authority.

The approved development entry point is the [Product Roadmap](docs/development/product-roadmap.md). It consolidates macro-level product direction, context, objectives, constraints, high-level capabilities, priorities, dependencies, and delivery increments. Individual features are progressively elaborated when selected. Detailed requirements, specifications, contracts, technical design, execution, and evidence stay with the applicable feature artifacts. The [development control guide](docs/development/README.md) defines the macro-to-micro model. The [Feature Lifecycle template](docs/development/feature-lifecycle-template.md) supports feature-level control, and the [Feature Development Decision Log](docs/development/decision-log.md) records material shared decisions.

Features can progress incrementally through their own AI-DLC lifecycle under aligned SPEC and CONTRACT versions, without exhaustive upfront specification of the whole product. Human artifact approval and execution authorization are distinct and may be covered by one explicit decision. Acceptance requires supporting evidence and a human decision. Release follows applicable deployment authorization and required operational validation. Product initialization and continuation follow [AGENTS.md](AGENTS.md).

The diagram follows Human Intent through Roadmap planning, progressive feature elaboration, and risk-proportionate execution. Inception, Construction, and Operations are the three AI-DLC phases. Feature Definition and consolidated Verification and Validation provide complementary control. Verification continues throughout development, and the execution environment supports work wherever applicable.

```mermaid
flowchart TB
    INTENT(["Human Intent"])
    FOUNDATION(["Methodological foundation<br/>12 principles ? 20 rules<br/>Spec-Anchored development"])
    AUTHORITY(["Human Authority"])

    subgraph MACRO["Macro ? Product Planning"]
        ROADMAP(["Product Roadmap<br/>First planning artifact"])
        DIRECTION(["Product intent and vision<br/>Context and objectives"])
        PLAN(["Feature registry ? Priorities<br/>Dependencies ? Delivery increments"])
        REVIEW{"Human review"}
        SELECT(["Select a feature"])

        ROADMAP --> DIRECTION --> PLAN --> REVIEW
        REVIEW -->|Validated| SELECT
        REVIEW -.->|Refine| ROADMAP
    end

    subgraph MICRO["Micro ? Selected Feature"]
        LIFE(["Feature Lifecycle<br/>Persistent execution record"])
        PROFILE{"Execution profile"}
        subgraph PATHS["Levels of rigor"]
            direction LR
            FAST(["Fast Track"])
            STANDARD(["Standard"])
            ENHANCED(["Enhanced"])
            FAST ~~~ STANDARD ~~~ ENHANCED
        end
        DEFINE(["Feature Definition<br/>Joint elaboration"])
        subgraph PAIR["Coupled normative artifacts"]
            direction LR
            SPEC(["SPEC"])
            CONTRACT(["CONTRACT"])
            SPEC <-->|Traceability and version alignment| CONTRACT
        end

        LIFE --> PROFILE --> PATHS --> DEFINE --> PAIR
    end

    subgraph INCEPTION["AI-DLC ? Inception"]
        REFINE(["Refine the pair<br/>Requirements ? Planning ? Design"])
        APPROVE{"Human approval and<br/>execution authorization"}
        REFINE --> APPROVE
    end

    subgraph CONSTRUCTION["AI-DLC ? Construction"]
        BUILD(["Implement within<br/>delegated autonomy"])
        CHECK(["Run applicable<br/>automated checks"])
        BUILD --> CHECK
    end

    subgraph VALIDATION["Complementary Control ? Verification and Validation"]
        VERIFY{"Conformance and<br/>intent demonstrated?"}
        EVIDENCE(["Evidence Pack"])
        ACCEPT{"Human acceptance"}
        VERIFY -->|Demonstrated| EVIDENCE --> ACCEPT
    end

    ACCEPTED(["Accepted Feature"])
    DEPLOY_AUTH{"Deployment authorized?"}
    WAIT(["Await Release"])

    subgraph OPERATIONS["AI-DLC ? Operations"]
        DEPLOY(["Deploy"])
        POST{"Operational<br/>validation passed?"}
        RELEASED(["Released Feature"])
        MONITOR(["Monitoring and feedback"])
        DEPLOY --> POST -->|Passed| RELEASED --> MONITOR
    end

    HARNESS(["Transversal Execution Environment<br/>Parent Agent ? Specialized Agents<br/>Approved Skills ? MCPs and Tools<br/>Bibliographic Knowledge Base<br/>Relevant Project Context ? Graduated Autonomy"])
    REVISE{"Route revision<br/>by impact"}
    EVOLVE(["Update the Product Roadmap<br/>Discover and select future features<br/>Plan authorized improvements"])

    INTENT --> ROADMAP
    FOUNDATION -.->|Governs the model| ROADMAP
    AUTHORITY -.-> REVIEW
    SELECT --> LIFE
    PAIR --> REFINE
    APPROVE -->|Approved and authorized| BUILD
    APPROVE -.->|Revise pair| DEFINE
    CHECK --> VERIFY

    VERIFY -->|Revision needed| REVISE
    ACCEPT -->|Revision requested| REVISE
    REVISE -.->|Evidence or validation| VERIFY
    REVISE -.->|Correction within scope| BUILD
    REVISE -.->|Baseline change requires human authorization| DEFINE

    ACCEPT -->|Accepted| ACCEPTED --> DEPLOY_AUTH
    DEPLOY_AUTH -->|Pending| WAIT
    WAIT -.->|When authorized| DEPLOY_AUTH
    DEPLOY_AUTH -->|Authorized| DEPLOY
    POST -->|Correction needed| REVISE
    REVISE -.->|Retry under applicable authorization| DEPLOY_AUTH

    ACCEPTED -.-> EVOLVE
    RELEASED -.-> EVOLVE
    MONITOR -.-> EVOLVE
    LIFE -.->|Material status changes| EVOLVE
    EVOLVE -.-> ROADMAP
    HARNESS -.-> LIFE
    HARNESS -.-> BUILD

    classDef foundation fill:#E2E8F0,stroke:#64748B,color:#1E293B,stroke-width:1.5px
    classDef human fill:#F3E8FF,stroke:#9333EA,color:#581C87,stroke-width:2px
    classDef macro fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.5px
    classDef micro fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.5px
    classDef artifact fill:#E0E7FF,stroke:#4F46E5,color:#312E81,stroke-width:2px
    classDef fast fill:#DCFCE7,stroke:#16A34A,color:#14532D
    classDef standard fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef enhanced fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef execution fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1.5px
    classDef verification fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.5px
    classDef outcome fill:#D1FAE5,stroke:#059669,color:#064E3B,stroke-width:2px
    classDef harness fill:#F1F5F9,stroke:#64748B,color:#334155

    class FOUNDATION foundation
    class INTENT,AUTHORITY,REVIEW,SELECT,APPROVE,ACCEPT,DEPLOY_AUTH human
    class ROADMAP,DIRECTION,PLAN macro
    class LIFE,PROFILE,DEFINE,REFINE micro
    class SPEC,CONTRACT artifact
    class FAST fast
    class STANDARD standard
    class ENHANCED enhanced
    class BUILD,DEPLOY execution
    class CHECK,VERIFY,EVIDENCE,REVISE,POST verification
    class ACCEPTED,RELEASED,EVOLVE outcome
    class HARNESS,WAIT,MONITOR harness

    style MACRO fill:transparent,stroke:#2563EB
    style MICRO fill:transparent,stroke:#0284C7
    style PATHS fill:transparent,stroke:#64748B
    style PAIR fill:transparent,stroke:#4F46E5
    style INCEPTION fill:transparent,stroke:#0284C7
    style CONSTRUCTION fill:transparent,stroke:#0D9488
    style VALIDATION fill:transparent,stroke:#D97706
    style OPERATIONS fill:transparent,stroke:#059669
```

**Visual legend.** Slate marks the foundation and execution environment. Purple marks human authority and decisions. Blue marks macro planning, cyan marks feature elaboration and Inception, and indigo marks SPEC and CONTRACT. Teal marks implementation and deployment. Amber marks verification and risk-sensitive activities. Green marks accepted outcomes and continuous improvement. Fast Track, Standard, and Enhanced adjust the rigor of the same lifecycle. Dashed arrows show governance, support, and feedback.


Use the [adaptive SPEC template](docs/development/spec-template.md) and [adaptive CONTRACT template](docs/development/contract-template.md) to elaborate the selected feature's normative artifacts jointly.
