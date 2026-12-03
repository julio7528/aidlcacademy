# Methodology Diagram — Visual and Structural Optimization

## 1. Objective

Work exclusively within `C:\dev\aidlcacademy`.

Improve the main methodology diagram in the root `README.md`, focusing on visual clarity, professional presentation, methodological accuracy, readability, and comprehension.

The diagram should communicate the complete integrated development methodology to software engineers, researchers, stakeholders, and AI agents.

Preserve the approved methodology. This task concerns its visual and conceptual representation, not the introduction of new methodological requirements.

## 2. Context inspection

Before editing, read:

- `README.md`
- `AGENTS.md`
- `docs/methodology-principles.md`
- `docs/methodology-rules.md`
- `docs/development/README.md`
- `docs/development/product-roadmap.md`
- `docs/development/feature-lifecycle-template.md`
- `docs/development/spec-template.md`
- `docs/development/contract-template.md`

Use these documents to ensure that the diagram accurately represents the current approved methodology.

## 3. Visual design requirements

Replace the existing primary Mermaid diagram with a visually refined version.

Apply the following design principles:

- Professional software engineering documentation style.
- Clear visual hierarchy.
- Balanced spacing between phases.
- Consistent node dimensions where practical.
- Concise English labels.
- Distinct visual grouping for macro planning, micro elaboration, execution, verification, and operations.
- Rounded rectangles for activities.
- Diamond-shaped nodes for decisions.
- Dashed lines for contextual relationships, supporting mechanisms, and feedback.
- Solid arrows for primary execution flow.
- Minimal unnecessary line crossings.
- Consistent typography.
- Readability in GitHub light and dark modes.
- Responsive presentation within ordinary GitHub README widths.

Avoid decorative elements that do not improve comprehension.

The diagram should resemble a professional methodology architecture illustration rather than a generic flowchart.

## 4. Visual identity

Use a restrained, professional color palette.

| Category | Background | Border | Text |
| --- | --- | --- | --- |
| Methodological Foundation | #E2E8F0 | #64748B | #1E293B |
| Human Authority | #F3E8FF | #9333EA | #581C87 |
| Macro Planning | #DBEAFE | #2563EB | #1E3A8A |
| Feature Elaboration | #E0F2FE | #0284C7 | #0C4A6E |
| SPEC and CONTRACT | #E0E7FF | #4F46E5 | #312E81 |
| Fast Track | #DCFCE7 | #16A34A | #14532D |
| Standard | #DBEAFE | #2563EB | #1E3A8A |
| Enhanced | #FEF3C7 | #D97706 | #78350F |
| Construction | #CCFBF1 | #0D9488 | #134E4A |
| Verification | #FEF3C7 | #D97706 | #78350F |
| Accepted and Released | #D1FAE5 | #059669 | #064E3B |
| Execution Environment | #F1F5F9 | #64748B | #334155 |

Implement these categories using Mermaid `classDef` declarations and class assignments.

Use explicit foreground and background colors to maintain text contrast.

Avoid relying on color alone to communicate meaning.

Do not use external stylesheets, remote images, JavaScript, or unsupported Mermaid extensions.

## 5. Required methodological improvements

Ensure the revised diagram explicitly represents the following.

### 5.1 Human Intent

Represent Human Intent as the entry point for product development.

The methodological foundation governs the entire process rather than appearing as a development activity that must be repeated for every feature.

### 5.2 Macro-Level Product Planning

Clearly identify the Product Roadmap as the first product planning artifact.

Represent:

- Product Intent and Vision.
- Product Context and Objectives.
- High-Level Feature Registry.
- Priorities and Dependencies.
- Delivery Increments.
- Human Review.
- Feature Selection.

Keep the macro-level representation concise.

### 5.3 Micro-Level Feature Control

Identify the Feature Lifecycle as the persistent execution control mechanism.

Show that only selected features are progressively elaborated.

### 5.4 Adaptive Execution Profiles

Represent Fast Track, Standard, and Enhanced as alternative levels of execution rigor.

Make it visually clear that these profiles converge into the same underlying methodology.

They are not separate development methodologies.

### 5.5 Coupled SPEC and CONTRACT

Position SPEC and CONTRACT side by side.

Represent:

- Joint elaboration.
- Bidirectional traceability.
- Version alignment.
- Inception refinement.
- Human approval and execution authorization.

### 5.6 Adaptive AI-DLC Execution

Clearly distinguish the three original AI-DLC phases:

- Inception.
- Construction.
- Operations.

Represent Feature Definition and consolidated Verification and Validation as complementary control activities rather than additional official AI-DLC phases.

Implementation must remain within Construction.

### 5.7 Execution Environment

Represent the following supporting capabilities as a transversal environment:

- Parent Agent.
- Specialized Agents.
- Approved Skills.
- MCPs and Tools.
- Bibliographic Knowledge Base.
- Relevant Project Context.
- Graduated Autonomy.

The execution environment supports applicable activities throughout the methodology.

It must not appear as an additional sequential lifecycle phase.

### 5.8 Verification and corrective iteration

Represent verification as an iterative activity.

Distinguish:

- Corrective work within approved scope.
- Changes requiring revision of the approved SPEC and CONTRACT baseline.
- Successful conformity leading to an Evidence Pack.

Baseline changes must return to elaboration and approval before dependent implementation resumes.

### 5.9 Human Acceptance

Represent human acceptance as a distinct decision supported by evidence.

If revision is required, route the flow to the appropriate verification, corrective implementation, or authorized baseline refinement activity.

Do not represent automated verification as equivalent to human acceptance.

### 5.10 Operations and release

Clearly distinguish:

- Accepted Feature.
- Awaiting Release.
- Deployment Authorization.
- Deployment.
- Operational Validation.
- Released Feature.
- Monitoring and Feedback.

An accepted feature does not need to be deployed immediately.

Released status must only follow successful deployment and required operational validation.

### 5.11 Continuous Evolution

Represent continuous feedback into:

- Product Roadmap updates.
- Future feature discovery.
- Feature selection.
- Authorized improvements to existing features.

The Roadmap must be updated after acceptance and other material lifecycle transitions, not only after deployment.

## 6. Recommended Mermaid implementation

Use the following diagram as a design foundation.

Refine its layout as necessary to improve readability while preserving its methodological semantics.

```mermaid
flowchart TD
    subgraph FOUNDATION["01 · METHODOLOGICAL FOUNDATION"]
        direction LR
        P["12 Principles"]
        R["20 Rules"]
        S["Spec-Anchored"]
        H["Human Authority"]
    end

    INTENT(["Human Intent"])

    subgraph MACRO["02 · MACRO — PRODUCT ROADMAP"]
        direction TB
        ROADMAP["Product Roadmap"]
        OVERVIEW["Vision · Context · Objectives"]
        REGISTRY["Features · Priorities · Dependencies"]
        REVIEW{"Human Review"}
        SELECT["Feature Selection"]

        ROADMAP --> OVERVIEW
        OVERVIEW --> REGISTRY
        REGISTRY --> REVIEW
        REVIEW -->|Validated| SELECT
        REVIEW -->|Refine| ROADMAP
    end

    subgraph MICRO["03 · MICRO — FEATURE ELABORATION"]
        direction TB

        LIFE["Feature Lifecycle"]
        PROFILE{"Adaptive Execution Profile"}

        FAST["Fast Track"]
        STANDARD["Standard"]
        ENHANCED["Enhanced"]

        LIFE --> PROFILE

        PROFILE --> FAST
        PROFILE --> STANDARD
        PROFILE --> ENHANCED

        FAST --> DEFINITION
        STANDARD --> DEFINITION
        ENHANCED --> DEFINITION

        DEFINITION["Feature Definition"]

        subgraph ARTIFACTS["Coupled Normative Artifacts"]
            direction LR
            SPEC["Adaptive SPEC"]
            CONTRACT["Adaptive CONTRACT"]
            SPEC <-->|Aligned Versions| CONTRACT
        end

        DEFINITION --> SPEC
        DEFINITION --> CONTRACT
    end

    subgraph INCEPTION["04 · AI-DLC — INCEPTION"]
        direction TB
        REFINE["Requirements · Planning · Design"]
        APPROVAL{"Human Approval and Authorization"}

        REFINE --> APPROVAL
    end

    subgraph EXECUTION["05 · AI-DLC — CONSTRUCTION"]
        direction TB
        BUILD["Implementation"]
        CHECKS["Automated Verification"]
        BUILD --> CHECKS
    end

    subgraph VALIDATION["06 · VERIFICATION AND VALIDATION"]
        direction TB
        VERIFY{"SPEC and CONTRACT Conformance"}
        EVIDENCE["Evidence Pack"]
        ACCEPT{"Human Acceptance"}

        VERIFY -->|Conformance Demonstrated| EVIDENCE
        EVIDENCE --> ACCEPT
    end

    subgraph OPERATIONS["07 · AI-DLC — OPERATIONS"]
        direction TB

        ACCEPTED["Accepted Feature"]
        RELEASE_AUTH{"Deployment Authorized?"}
        WAIT["Await Release"]
        DEPLOY["Deployment"]
        POST{"Operational Validation"}
        RELEASED["Released Feature"]
        MONITOR["Monitoring and Feedback"]

        ACCEPTED --> RELEASE_AUTH
        RELEASE_AUTH -->|Not Yet| WAIT
        WAIT -.-> RELEASE_AUTH
        RELEASE_AUTH -->|Authorized| DEPLOY
        DEPLOY --> POST
        POST -->|Successful| RELEASED
        POST -->|Corrective Action| DEPLOY
        RELEASED --> MONITOR
    end

    subgraph HARNESS["TRANSVERSAL EXECUTION ENVIRONMENT"]
        direction TB
        AGENTS["Parent and Specialized Agents"]
        SKILLS["Approved Skills"]
        TOOLS["MCPs and Tools"]
        KNOWLEDGE["Knowledge Base and Context"]
        AUTONOMY["Graduated Autonomy"]
    end

    EVOLUTION["Roadmap Evolution and Continuous Learning"]

    FOUNDATION -.-> ROADMAP

    INTENT --> ROADMAP
    SELECT --> LIFE

    SPEC --> REFINE
    CONTRACT --> REFINE

    APPROVAL -->|Revision Required| DEFINITION
    APPROVAL -->|Approved and Authorized| BUILD

    CHECKS --> VERIFY

    VERIFY -->|Correct Within Scope| BUILD
    VERIFY -->|Baseline Change Required| DEFINITION

    ACCEPT -->|Revision Required| VERIFY
    ACCEPT -->|Accepted| ACCEPTED

    ACCEPTED --> EVOLUTION
    MONITOR --> EVOLUTION

    EVOLUTION -.-> ROADMAP
    EVOLUTION -.-> SELECT

    HARNESS -.-> LIFE
    HARNESS -.-> REFINE
    HARNESS -.-> BUILD
    HARNESS -.-> VERIFY
    HARNESS -.-> DEPLOY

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

    class P,R,S,H foundation
    class INTENT,REVIEW,APPROVAL,ACCEPT,RELEASE_AUTH human
    class ROADMAP,OVERVIEW,REGISTRY,SELECT macro
    class LIFE,PROFILE,DEFINITION,REFINE micro
    class SPEC,CONTRACT artifact
    class FAST fast
    class STANDARD standard
    class ENHANCED enhanced
    class BUILD,CHECKS,DEPLOY execution
    class VERIFY,EVIDENCE,POST verification
    class ACCEPTED,RELEASED,EVOLUTION outcome
    class WAIT,MONITOR,AGENTS,SKILLS,TOOLS,KNOWLEDGE,AUTONOMY harness
```

## 7. Diagram refinement instructions

Do not blindly copy the proposed Mermaid diagram.

Review its layout and improve it where necessary.

In particular:

- Prevent excessively wide subgraphs.
- Reduce long feedback loops and unnecessary arrow crossings.
- Maintain a readable primary top-to-bottom flow.
- Keep supporting capabilities visually separate from sequential activities.
- Clearly distinguish human decisions from automated activities.
- Make alternative execution profiles visually parallel.
- Keep SPEC and CONTRACT visually balanced.
- Clarify that Accepted Feature is the outcome of human acceptance, before Operations begins.
- Clarify that deployment correction is subject to existing authorization boundaries.
- Represent the methodological foundation as governing the complete model.
- Avoid implying that every feature follows an identical rigid sequence of activities.

If the full diagram becomes excessively large, simplify internal node labels or consolidate related supporting concepts.

Do not remove essential methodological relationships merely to reduce diagram size.

Prefer one well-organized primary diagram over several fragmented diagrams in the root README.

## 8. Diagram introduction and legend

Add a concise introductory paragraph explaining the model.

Suggested text:

"The methodology combines a stable normative foundation with adaptive, risk-proportional execution. Product development begins with a macro-level Roadmap, followed by progressive feature elaboration, coupled specifications and contracts, autonomous authorized execution, evidence-based human acceptance, and incremental delivery."

Below the diagram, include a concise visual legend explaining:

- Slate: methodological foundation and supporting environment.
- Purple: human authority and decisions.
- Blue: macro planning.
- Cyan: feature elaboration and Inception.
- Indigo: SPEC and CONTRACT.
- Teal: implementation and deployment.
- Amber: verification and risk-sensitive activities.
- Green: accepted outcomes and continuous improvement.

Explain that Fast Track, Standard, and Enhanced represent adaptive execution profiles rather than separate methodologies.

## 9. Validation

Validate the updated diagram using existing available Mermaid-compatible tooling.

If a renderer is available:

- Render the diagram.
- Inspect the actual visual output.
- Verify readable node labels.
- Verify arrow placement.
- Verify grouping.
- Check for overlapping elements.
- Check text contrast.
- Check light-mode and dark-mode compatibility where possible.
- Correct visual problems and render again.

Use existing tooling only. Do not install additional dependencies without authorization.

If visual rendering is unavailable, perform a Mermaid syntax and structural review and explicitly report that visual rendering was not verified.

Verify methodological consistency against the existing project documentation.

## 10. Modification boundaries

Modify only:

`C:\dev\aidlcacademy\README.md`

Preserve the existing project introduction, documentation index, methodological explanations, and relative links.

Do not:

- Modify methodological principles or normative rules.
- Modify AGENTS.md.
- Modify the development control documents.
- Modify SPEC or CONTRACT templates.
- Modify agents or skills.
- Create additional diagram files.
- Introduce new methodological requirements.
- Update methodology-log.md.
- Implement application code.
- Perform Git commits or pushes.

## 11. Final report

Report:

- Visual improvements.
- Methodological representation improvements.
- Mermaid syntax validation results.
- Actual rendering validation results, if performed.
- Remaining visual limitations.
- Confirmation that only README.md was modified.

The final diagram must be visually professional, methodologically accurate, readable, editable, and suitable for presentation as the primary illustration of the AI-DLC Academy methodology.