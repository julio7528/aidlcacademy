# Project Infrastructure

- Project-specific resource locators are maintained in `project-links.local.yaml`; this file is excluded from Git by `.gitignore`.
- Do not read, disclose, or use values from that file unless the project administrator explicitly authorizes it. If a task requires a locator, ask the administrator to provide or authorize its use. Do not guess or reconstruct locators.
- When authorized, scope project operations to the Supabase project, GitHub repository, and Google Drive folder recorded in the local file. Google Drive is the primary and most up-to-date source of project files and takes precedence over GitHub.

## Approved MCP Integrations and Tools

### MCP integrations

- GitHub - project operations are limited to the authorized repository recorded in [project_resources.github.repository_url] `project-links.local.yaml`.
- Gmail
- Google Calendar
- Google Drive - project operations are limited to the authorized folder recorded in [project_resources.google_drive.folder_url] `project-links.local.yaml`; it is the primary project-file source and takes precedence over GitHub.
- Figma
- Supabase - operations are limited exclusively to the authorized project reference recorded in [project_resources.supabase.project_reference] `project-links.local.yaml`.
- ChatGPT Space
- ChatGPT Library
- Web Search
- Automations
- Plugin Creator
- Plugin Management

Ask the project administrator before accessing or using project-specific locators in `project-links.local.yaml`. Use corresponding MCP integrations whenever available after authorization.

### Native platform capabilities

- Codex resources for projects, conversations, and workspaces.

Use native Codex capabilities for these resources whenever available; they are platform capabilities, not separate MCP integrations.
## Bibliographic Knowledge Base

- `docs/references/bibliography.md` is the official bibliographic reference index.
- `docs/references/books/` contains the supporting publications.
- Consult relevant references when analyzing, proposing, evaluating, or making methodological decisions about Software Engineering, AI-DLC, SDD, software modeling, requirements engineering, architecture, quality, governance, or agentic software development.
- References should inform and enrich the methodology throughout its development.
- Distinguish source-supported concepts from project-specific proposals in methodological recommendations.
- Retrieve only relevant publication sections; do not load the entire collection into context indiscriminately.
- References support methodological decisions but do not independently authorize changes to approved project decisions.
## Methodology Log Policy

- `docs/methodology-log.md` must be updated only upon explicit human instruction and must never be updated automatically.
- The log must always be written in English and must document only the methodology applied, focusing on reusable processes, methodological decisions, principles, practices, techniques, procedures, and lessons learned.
- Do not include project-specific data, business requirements, infrastructure identifiers, credentials, domain-specific information, or project-specific implementation details.
- Keep all entries reusable across different software projects. When generalizing historical entries, preserve their sequence and methodological meaning.

## Project Skill Initialization and Reuse

- Initialize the project's skill environment as one of the earliest and most important activities when preparing a software development environment.
- Before substantive development, verify that the skills required for the selected work are available and appropriately configured.
- If the discovery capability is missing, install `find-skills` first from the project root:

  `npx skills add https://github.com/vercel-labs/skills --skill find-skills -a codex --copy`

- Store project-scoped skills in `.agents/skills/`; prefer physical copies and project-level installation.
- Prefer approved existing skills before creating new ones. Use `find-skills` to discover missing capabilities.
- Before adopting an external skill, evaluate its relevance, exact source and name, compatibility, quality, security, license, provenance, and maintainability. Do not execute unreviewed bundled scripts.
- Require explicit human approval before installing external skills beyond the approved baseline or replacing approved skills.
- Apply technology-specific skills only when they fit the selected project technology stack.
- Use the bibliographic knowledge base to guide competency selection and methodological development. When existing skills do not adequately support the approved methodology, prefer a project-owned methodological skill, subject to explicit human approval.
- Preserve installation metadata and dependency traceability.

## Custom Agent Definitions

- `.codex/agents/` is reserved for project-specific Codex agent definitions when needed; it currently has no definitions or reference guide.
- If specialized agents are defined later, document their responsibilities and delegation boundaries in `.codex/agents/README.md` and consult that guide when assigning eligible specification steps.
- Agents may work concurrently when their tasks are independent. Coordinate dependencies and shared-file modifications to avoid conflicts.
- Agent roles define responsibilities, not mandatory workflows or technology choices.
- Derive detailed execution procedures from selected specifications, relevant skills, and explicit human instructions.
- The parent Codex agent retains orchestration and consolidation responsibilities.



