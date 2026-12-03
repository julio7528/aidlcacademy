# Custom Agent Definitions

These roles are used only for steps in a specification whose execution the user has requested. The parent Codex agent assigns eligible steps and coordinates dependencies and handoffs.

| Agent | Responsibility |
| --- | --- |
| frontend | User interface implementation, interaction behavior, accessibility, usability, and presentation-layer quality. |
| backend | Application services, business logic, interfaces, integrations, and server-side functionality. |
| database | Data modeling, persistence, SQL, migrations, integrity, and database performance. |
| qa | Independent quality assessment, specification compliance, defect investigation, and artifact review. |
| testing | Test planning, implementation, execution, verification, and failure investigation. |
| documentation | Human-facing and agent-facing technical documentation, specifications, and engineering records. |
| architecture | Architectural analysis, component boundaries, interfaces, design alternatives, and technical trade-offs. |

Detailed behavior and output come from the user request and selected specification. These roles use the normal Codex harness and inherit the parent model, reasoning, permissions, tools, and skills. No technology stack, API, provider, or persistence choice is established by these roles.
