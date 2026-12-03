# Project Instructions

## Project Infrastructure

- Project-specific resource locators are stored in `project-links.local.yaml`, which is excluded from Git. Do not inspect, disclose, or use locator values unless the project administrator explicitly authorizes it. If a task needs a locator, ask the administrator; do not guess or reconstruct one.
- After authorization, scope operations to the Supabase project, GitHub repository, or Google Drive folder recorded in that file. Google Drive is the primary and most up-to-date source of project files and takes precedence over GitHub.

## Approved MCP Integrations and Tools

Use the corresponding approved integration when available. Access to resources identified by project-specific locators follows the authorization rule above.

### MCP integrations

- GitHub: project operations are limited to the authorized repository.
- Gmail.
- Google Calendar.
- Google Drive: project operations are limited to the authorized folder and follow its source-of-truth precedence above.
- Figma.
- Supabase: operations are limited exclusively to the authorized project.
- ChatGPT Space.
- ChatGPT Library.
- Web Search.
- Automations.
- Plugin Creator.
- Plugin Management.

### Native platform capabilities

Use native Codex capabilities for projects, conversations, and workspaces when available. These are platform capabilities, not separate MCP integrations.

## Bibliographic Knowledge Base

- `docs/references/bibliography.md` is the official bibliographic index and consultation guide; `docs/references/books/` contains its supporting publications.
- Consult relevant publications when analyzing, proposing, evaluating, or making methodological decisions about Software Engineering, AI-DLC, SDD, modeling, requirements, architecture, quality, governance, or agentic development.
- Use references to inform and enrich methodological development. Distinguish source-supported concepts from project-specific proposals, and consult only relevant sections rather than loading the entire collection.
- Bibliographic evidence informs recommendations but does not authorize changes to approved decisions.

## Methodology Log

- Update `docs/methodology-log.md` only upon explicit human instruction; never update it automatically.
- Write entries in English and record only reusable methodology: applied processes, decisions, principles, practices, techniques, procedures, and lessons learned.
- Exclude project-specific data, business requirements, infrastructure identifiers, credentials, domain-specific information, and implementation details. When generalizing historical entries, preserve their sequence and methodological meaning.

## Project Skill Initialization and Reuse

- Treat skill selection, evaluation, and configuration as important early activities when establishing a software development environment.
- Approved project skills are maintained in `.agents/skills/`. Consult and configure relevant available skills before substantive work, selecting them according to the assigned activity and technology stack. See [skill provenance and licensing](.agents/skills/SOURCES.md) for external source information.
- Prefer approved skills for applicable work. Apply technology-specific guidance only when it fits the selected stack.
- Before adopting skills beyond the approved baseline or replacing an approved skill, evaluate relevance, exact source and name, compatibility, quality, security, license, provenance, and maintainability; obtain explicit human approval. Review bundled scripts before execution.
- Use the bibliographic knowledge base to inform competency selection and methodological development. If existing skills do not adequately support the approved methodology, prefer a project-owned methodological skill, subject to explicit human approval.
- Preserve installation metadata and dependency traceability.

## Custom Agent Definitions

- `.codex/agents/` contains the approved specialized agent definitions. [`.codex/agents/README.md`](.codex/agents/README.md) is the authoritative reference for their responsibilities and delegation guidance.
- Consult the reference guide when assigning eligible steps of a specification whose execution the user has requested.
- Delegate independent activities concurrently when appropriate. The parent Codex agent retains responsibility for coordination, dependencies, handoffs, integration, and final consolidation.
- Agent roles establish responsibilities, not mandatory workflows or technology choices. Agents use relevant approved skills according to the assigned activity and selected technology stack.
- Derive detailed procedures from the selected specification, applicable skills, and explicit user instructions.

## Methodological Principles and Rules

- [docs/methodology-principles.md](docs/methodology-principles.md) is the authoritative source for the approved methodological principles. [docs/methodology-rules.md](docs/methodology-rules.md) is the authoritative source for the mandatory normative rules.
- Agents MUST consult and comply with applicable principles and rules when proposing, planning, executing, reviewing, or validating software development activities.
- Spec-Anchored development is the approved specification authority model. SPEC and CONTRACT are complementary, explicitly coupled, versioned artifacts. Authorized implementation and completion MUST comply with both approved artifacts and applicable methodological rules; neither artifact independently authorizes implementation.
- Unresolved contradictions between approved artifacts or normative documents MUST be escalated to the human decision authority.
- Changes to approved methodological principles or rules MUST receive explicit human authorization.

## Product Initialization — Roadmap First

- For a request to develop a new software product, application, system, or project, the parent agent MUST first consult the [Product Roadmap](docs/development/product-roadmap.md). If it is uninitialized, guide the user through macro-level discovery and use the Roadmap as the first product planning artifact.
- Keep product intent, context, vision, objectives, expected value, stakeholders, global constraints, high-level features, priorities, dependencies, and proposed increments concise in the Roadmap. Use provided information and authorized context. Mark confirmed information, assumptions, and open questions distinctly. Ask only relevant questions. Do not invent product requirements or business decisions. Do not create separate intent, vision, context, or discovery documents when the Roadmap can hold that information.
- Keep the Roadmap strategic. Record detailed requirements, user stories, acceptance criteria, obligations, technical designs, implementation tasks, and test cases in applicable feature artifacts. Link material shared decisions to the [Feature Development Decision Log](docs/development/decision-log.md).
- Present the initial Roadmap for human review and validation. It need not be exhaustive or final. Treat it as a living planning artifact that may evolve through authorized feature discovery and controlled changes to direction, priorities, capabilities, and increments. Roadmap validation establishes product direction and does not authorize implementation.
- After the user selects a feature for elaboration, identify its Feature ID, objective, known dependencies, and relevant global constraints. Consult the [development control guide](docs/development/README.md), applicable principles and rules, and the selected feature record. Use the [Feature Lifecycle template](docs/development/feature-lifecycle-template.md) for records under `docs/development/features/`. Elaborate the selected feature and relevant dependencies only. Develop its SPEC and CONTRACT jointly, obtain the applicable human approval, and confirm execution authorization before implementation. Unselected features may remain PLANNED without individual lifecycle records or detailed specifications.
- For existing product work, consult the current Roadmap and selected or active Feature Lifecycle, then continue from the recorded state and next eligible authorized activity. When adding a feature, register or reconcile it with the Roadmap before feature-level elaboration.
- Maintain status and evidence from actual results. The Feature Lifecycle is authoritative for detailed execution status, and the Roadmap must remain consistent with it. Apply proportional rigor and justify conditional exclusions. Record normative changes, human acceptance, and deployment authorization only on the corresponding authorized human decisions. Update the [methodology log](docs/methodology-log.md) only on explicit human instruction.
- Apply the [approved agent definitions](.codex/agents/README.md) and [project skills](.agents/skills/) relevant to the work.

## Adaptive Feature Execution

- Consult governing instructions, the Product Roadmap, the selected Feature Lifecycle, applicable SPEC and CONTRACT versions, and relevant shared decisions. Retrieve additional context and approved skills as needed.
- Recommend the least burdensome execution profile that addresses risk, complexity, uncertainty, dependencies, impact, reversibility, and applicable obligations. Record the profile and delegated autonomy in the Feature Lifecycle. Adapt them when the context changes.
- Elaborate SPEC and CONTRACT jointly. Identify human approval and execution authorization before implementation. A single explicit human decision may cover both.
- Execute and verify within the authorized scope, correct defects, and update operational records from actual results. Escalate material changes, unresolved ambiguity, significant risks, consequential shared decisions, unavailable permissions, and decisions reserved for humans.
- Consolidate proportionate evidence for human acceptance. Release only with applicable deployment authorization. See the [development control guide](docs/development/README.md) for profiles, autonomy, evidence, and operating guidance.
