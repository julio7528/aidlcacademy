---
name: security-threat-modeling
description: Analyze security threats, trust boundaries, risks, controls, and verification evidence for a system or proposed change.
---

# Security threat modeling

- Define scope, assumptions, assets, actors, entry points, data flows, storage, and trust boundaries with the available architecture and stakeholders.
- Identify plausible threat scenarios for each important boundary and asset, including actor, attack path, and potential impact. Distinguish observed facts from hypotheses.
- Assess likelihood and impact using the project's approved risk criteria; otherwise state a provisional rationale and uncertainty. Identify existing and proposed controls, owners, residual risks, and verification evidence or gaps.
- Prioritize follow-up by risk and revisit the model when the system or threats change. Present unresolved risks and trade-offs to the accountable human; do not claim assurance or accept risk on their behalf. Respect approved specifications and authorization boundaries.

## Basis and limits

[Bibliography](../../../docs/references/bibliography.md): REF-009 includes risk descriptions and human validation; REF-010 discusses architecture and project risks; REF-001 discusses security failures and specification governance. REF-001 is a conceptual arXiv preprint whose evidence includes limited case studies; its model is not established consensus. The threat-modeling procedure above is a project adaptation; these sources do not establish it as a complete security method. Report assumptions, limitations, open questions, and evidence; seek specialist review when warranted.
