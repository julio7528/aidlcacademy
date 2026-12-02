# AI-DLC Academy

## Development Environment Initialization

Project-level skill setup is one of the earliest and most important preparation activities. Before substantive development, verify that the required skills are available and appropriately configured. Install the discovery capability first when it is missing:

```sh
npx skills add https://github.com/vercel-labs/skills --skill find-skills -a codex --copy
```

Keep skills in `.agents/skills/` and prefer project-scoped physical copies. The baseline evaluated for this setup is `frontend-design`, `vercel-react-best-practices`, `web-design-guidelines`, `supabase-postgres-best-practices`, `webapp-testing`, `tdd`, `code-review`, `diagnosing-bugs`, `doc-coauthoring`, `writing-for-agents`, and `codebase-design`. Verify each skill's source, license, contents, security, and compatibility before adoption; apply technology-specific skills only when they fit the selected stack. Reuse approved capabilities before proposing custom skills, and seek explicit human approval for additional skills or replacements.

`.codex/agents/` is reserved for optional specialized agent definitions; none are defined yet. If agents are added, document their responsibilities and delegation boundaries in `.codex/agents/README.md`. `.agents/skills/` holds reusable, project-scoped skills.

Project guidance: [AGENTS.md](AGENTS.md) | [Bibliographic references](docs/references/bibliography.md) | [Methodology log](docs/methodology-log.md).
