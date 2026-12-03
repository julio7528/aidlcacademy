# Methodology Log

This log may be updated only upon explicit human instruction and must never be updated automatically. It must always be written in English and document only reusable methodology, including applied processes, methodological decisions, principles, practices, techniques, procedures, and lessons learned. Exclude all project-specific data and details.

## Step 001 - Resource Authority and Source-of-Truth Method

- **Date:** 2026-12-02
- **Objective:** Establish a reusable method for identifying authoritative resources and resolving conflicts among sources.
- **Method applied:** Identify the resource categories a project depends on; designate an authoritative source for each category; define precedence when sources disagree; document the decision and access boundaries in the appropriate project guidance.

## Step 002 - Integration Authorization Method

- **Date:** 2026-12-02
- **Objective:** Establish a reusable method for selecting and governing tools and platform capabilities.
- **Method applied:** Maintain an explicit allowlist of approved integrations and capabilities; distinguish external integrations from native platform capabilities; define access boundaries for resources; use the corresponding approved capability when available.

## Step 003 - Bibliographic Knowledge Base Method

- **Date:** 2026-12-02
- **Objective:** Define a reusable method for establishing and maintaining a bibliographic knowledge base.
- **Method applied:** Verify bibliographic metadata from reliable sources; apply a consistent, platform-compatible naming convention; preserve source files and formats; maintain an alphabetical index with citations, links, subject tags, evidence-based summaries, methodological contributions, application guidance, and consultation instructions.
- **Naming guidance:** Use `Title - Author - Year.extension`; for multiple authors, use the first author's surname followed by `et al.`; use `Undated` when the year cannot be established; retain the original title language and file format.
- **Organization guidance:** Keep supporting publications in a dedicated collection and maintain a separate index suitable for version control. Exclude complete publications from repository tracking while keeping the index eligible.
- **Consultation guidance:** Retrieve only relevant sections. Distinguish source-supported concepts from proposed applications, and treat references as evidence rather than authorization to change approved decisions.
- **Future skill preparation:** Keep indexing and consultation guidance consolidated while manageable. Propose separate retrieval aids or skills only when a demonstrated need exists and after explicit human approval.
- **Review guidance:** Record bibliographic discrepancies for human review instead of silently changing approved citations. Reassess supporting artifacts as the collection grows.

## Step 004 - Standard Agent Definition

- **Date:** 2026-12-02
- **Objective:** Define reusable specialist responsibilities that support delegated engineering work without displacing human or parent-agent authority.
- **Method applied:** Decompose work into responsibility-oriented roles; give each role explicit scope and reporting expectations; keep implementation choices and runtime settings outside role definitions; require coordination when tasks share dependencies or files.
- **Outcome:** A role map was prepared across orchestration, requirements, architecture, implementation, quality, testing, security, and documentation responsibilities.
- **Lesson learned:** Clear responsibility boundaries make delegation easier to review while leaving detailed procedures to the selected specification and task context.

## Step 005 - Reference-Guided Skill Application

- **Date:** 2026-12-02
- **Objective:** Ground methodological work in the supporting publications and use compatible skills.
- **Method applied:** Consult the bibliographic index and relevant sections of the supporting books to understand the concepts applicable to the work. Apply available skills that are compatible with the method and the task, distinguishing the publications' concepts from proposed adaptations and respecting approved decisions.

## Step 006 - Mandatory Skill Integration and Role Mapping

- **Date:** 2026-12-02
- **Objective:** Establish a reusable set of required engineering capabilities and connect them to specialist responsibilities.
- **Method applied:** Evaluate skill provenance, licensing, compatibility, dependencies, and execution risks; integrate approved capabilities as scoped copies or documented adaptations; retain source and version information; map capabilities to specialist roles and validate skill metadata and agent definitions.
- **Mandatory skills:** Apply `frontend-design`, `vercel-react-best-practices`, `web-design-guidelines`, `supabase-postgres-best-practices`, `webapp-testing`, `tdd`, `code-review`, `diagnosing-bugs`, `doc-coauthoring`, `writing-for-agents`, and `codebase-design` whenever their respective capabilities are applicable to the assigned work. Apply technology-specific guidance only when compatible with the selected stack and follow governing instructions and access boundaries.
- **Execution guidance:** Review external scripts before execution. Skill use does not independently authorize delegation, external access, or changes to approved decisions. Record adaptations and unresolved source or licensing limitations.
- **Lesson learned:** Role mapping makes required capabilities discoverable while preserving contextual applicability, provenance, and human oversight.

## Step 007 - Methodological Principles and Normative Rules Definition

- **Date:** 2026-12-02
- **Objective:** Establish a reusable, human-approved foundation for integrating classical Software Engineering, AI-DLC, Spec-Anchored development, and contract-based verification.
- **Method applied:** Review relevant publications, identify source-supported concepts, distinguish adaptations and original methodological contributions, define approved principles P01–P12, and translate them into normative rules R01–R20 with explicit principle mappings.
- **Approved foundation:** Adopt Spec-Anchored development as the standard and maintain the SPEC and CONTRACT as complementary, explicitly coupled, versioned artifacts throughout the software lifecycle.
- **Separation of concerns:** Use principles to explain the methodology's rationale, rules to define required behavior, and future operational mechanisms to implement them without redefining the approved foundation.
- **Human authority:** Preserve human decision authority over consequential requirements, changes, risk acceptance, and final acceptance. The principles and rules in this milestone were approved by the human decision authority.
- **Bibliographic practice:** Ground decisions in relevant publications while preserving publication status and evidence limits; distinguish source-supported concepts from methodological adaptations and project-approved contributions.
- **Lesson learned:** Keep source review independent, reconcile drafts against verified publications before finalization, and trace every normative rule to its supporting principles. When the mapping exposes an ambiguity or gap, report it for human resolution rather than silently adding or weakening a requirement.

## Step 008 - Feature-Driven Incremental Development Control

- **Date:** 2026-12-03
- **Objective:** Apply the approved methodological foundation through a reusable model for planning product development and controlling individual feature lifecycles.
- **Method applied:** Separate macro-level product planning from micro-level feature execution. Let the roadmap consolidate priorities, dependencies, increments, and progress while the individual feature lifecycle remains authoritative for detailed status, decisions, and evidence. Introduce feature records as needed rather than requiring the full product to be specified in advance.
- **Specification and contract control:** Maintain SPEC and CONTRACT as a jointly reviewed, explicitly linked, version-aligned normative pair. Distinguish approval of the artifacts from authorization to implement. Require traceability among product objectives, feature intent, requirements, obligations, implementation, verification, evidence, acceptance, and release. Route changes to approved commitments through human authorization and impact assessment.
- **Lifecycle application:** Retain AI-DLC's Inception, Construction, and Operations phases. Treat early feature framing and consolidated verification and validation for acceptance as control-model adaptations. Keep implementation in Construction and recognize verification and validation throughout the lifecycle. Distinguish human acceptance from deployment authorization and successful operational release.
- **Operational records:** Use stable feature and activity identifiers, evidence-linked activity states, justified Not Applicable decisions, and blocker records that retain prior status and resumption conditions. Calculate checklist completion over applicable activities only. Use feature counts as progress indicators without interpreting them as effort, elapsed time, or total product completion.
- **Risk and authority:** Select activities, decomposition, and verification rigor according to complexity, criticality, uncertainty, and risk. Preserve applicable requirements and obligations, human decision authority, independent review proportional to risk, and evidence-backed completion.
- **Bibliographic findings:** The AI-DLC reference supports Inception, Construction, and Operations, with intent elaboration, unit-based construction, testing, deployment, observability, and maintenance. Its brownfield example locates code reverse engineering for design models in Construction. The incremental development references support progressive delivery and feedback. The SDD references inform maintained, authoritative specifications and specification-to-validation traceability. These source-supported concepts inform the model; the two-level control structure, lifecycle adaptations, paired SPEC and CONTRACT governance, status conventions, and operational records are methodological applications.
- **Lesson learned:** A roadmap can coordinate progressive product direction without competing with feature-level records when it derives detailed status and evidence from each lifecycle. Recording readiness, execution authorization, acceptance, and deployment as distinct conditions keeps human authority visible while supporting incremental delivery.

