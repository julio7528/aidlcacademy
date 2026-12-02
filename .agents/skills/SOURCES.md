# External skill provenance

Physical copies were selected at the commits below. Review changes and licenses before updating; never execute bundled scripts without prior review. All copies remain subject to project instructions, including technology fit and access restrictions. Source guidance that assumes a specific issue tracker, mandatory delegation, or execution of unreviewed scripts does not override those instructions.

| Skills | Source and commit | License |
| --- | --- | --- |
| frontend-design, webapp-testing | https://github.com/anthropics/skills/tree/6e83444ffacecd38b93d1be8381967de84a427f6/skills | Apache-2.0; license included in each skill |
| vercel-react-best-practices, web-design-guidelines | https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills | MIT, as stated by the upstream repository; React skill declares MIT in its metadata |
| supabase-postgres-best-practices | https://github.com/supabase/agent-skills/tree/c9be0e931b7930f7d02126d04774d904c381e7d7/skills | MIT; license included |
| tdd, code-review, diagnosing-bugs, writing-for-agents, codebase-design | https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills | MIT; upstream license included in each skill |

`doc-coauthoring` is a project-authored workflow inspired by the scope of https://github.com/anthropics/skills/tree/6e83444ffacecd38b93d1be8381967de84a427f6/skills/doc-coauthoring. The upstream folder does not state an explicit license, so its text was not copied. The project-authored skill has no external runtime dependencies.

`webapp-testing` refers to Python Playwright and provides a server helper; availability must be checked and its script reviewed before execution. `diagnosing-bugs` includes a shell template; review and adapt it before execution. `web-design-guidelines` includes a snapshot of upstream guidelines and instructions for updating it; updates require review. `code-review` assumes a tracker and parallel subagents, neither of which is required by this project.
