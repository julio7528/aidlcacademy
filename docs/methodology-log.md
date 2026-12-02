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

