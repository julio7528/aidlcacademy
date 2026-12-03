# Methodological Principles

## Purpose and scope

This document defines the approved principles that guide the integration of classical Software Engineering, the AI-Driven Development Life Cycle (AI-DLC), Spec-Driven Development (SDD), and contract-based verification. It establishes the reasons for the methodology's central positions; the companion [Methodological Rules](methodology-rules.md) document states the normative behaviors that operationalize them.

The principles apply across the software lifecycle and to work performed by people, agents, and their supporting tools. They establish methodological direction, not a specific template, file schema, lifecycle-state model, approval workflow, or implementation technology. Those mechanisms remain for separately authorized methodological work.

## Theoretical foundations

Classical Software Engineering contributes lifecycle, requirements, process, quality, and professional-responsibility foundations. AI-DLC contributes an AI-orchestrated lifecycle with persistent artifacts, iterative work, and human validation. SDD publications contribute approaches for keeping specifications authoritative, coordinating human-agent work, and connecting implementation to validation. Contract-based verification contributes the idea that obligations and acceptance conditions should be stated so that conformance can be assessed with evidence.

The three SDD publications adopted by this project are [REF-001](references/bibliography.md#ref-001--alenezi-2026), [REF-003](references/bibliography.md#ref-003--díaz-et-al-2026), and [REF-008](references/bibliography.md#ref-008--piskala-2026). They remain identified as arXiv preprints or a technical-report preprint, as recorded in the bibliography. REF-003 explicitly describes its framework as conceptual and the evidence base for agentic SDD as immature; its projected benefits are not presented as empirically established. Their adoption as project-level theoretical and methodological references does not present their proposals as peer-reviewed work or universal scientific consensus.

The source review found no unavailable publications. The bibliography's existing limitations remain applicable: the local REF-002 PDF has 100 physical pages although its supplied citation says 117, and the local REF-004 copy contains Unit 1 although the supplied record describes Units 1–7. REF-001's arXiv posting date and manuscript date are distinct (18 and 21 July 2026). REF-006's local ISBN differs from the publisher catalog identifier noted in the bibliography; the reviewer did not independently verify that catalog record. REF-010 establishes no exact publication year, so its supplied approximate date remains unchanged. REF-005 was inspected only through its table of contents for this review, so it is used as contextual support rather than as evidence for a specific normative claim. These discrepancies and limits do not silently alter the approved citations or principles.

The principles below distinguish concepts described by their sources from this methodology's adaptations. Bibliographic evidence informs the foundation but does not itself authorize methodological decisions. The explicit separation and coupling of SPEC and CONTRACT, and the selection of Spec-Anchored development as this project's standard, are approved project decisions.

## Relationship among principles, rules, artifacts, and lifecycle

- Principles explain why the methodology adopts a position. This document is their authoritative source.
- Rules define the behaviors required to apply those positions. [Methodological Rules](methodology-rules.md) is their authoritative source; each rule maps to one or more stable principle identifiers.
- **SPEC** defines intent, scope, requirements, expected behavior, and constraints.
- **CONTRACT** operationalizes the approved requirements through obligations, applicable measurable targets, acceptance conditions, verification methods, and evidence requirements.
- SPEC and CONTRACT are complementary, explicitly linked, versioned artifacts. Neither independently authorizes implementation. Authorized implementation is covered by approved versions of both, and completion requires conformity with both and the applicable acceptance process.
- AI-DLC provides the lifecycle context in which intent is elaborated, work is organized, implementation is performed, and results are validated. It does not displace the authority of SPEC, CONTRACT, or human decisions.
- Future specifications, contracts, skills, and execution procedures operationalize these definitions; they do not redefine them.

## Specification Authority Model

**Spec-Anchored development is the approved standard.** Specifications remain authoritative throughout the software lifecycle and evolve with the software. SPEC and CONTRACT remain explicitly linked and aligned, and implementation conforms to their approved versions. Implementation changes that affect approved requirements or obligations are reflected through authorized changes to the corresponding artifacts. Implementation evidence is traceable to the applicable SPEC and CONTRACT versions.

SPEC states the intended outcomes, scope, requirements, expected behavior, and constraints. CONTRACT translates applicable requirements into obligations, measurable targets, acceptance conditions, verification methods, and required evidence. The artifacts are developed, reviewed, approved, versioned, and maintained as a complementary normative unit. They must not become contradictory or competing sources of requirements.

Neither artifact independently authorizes implementation. The required human authority and applicable authorization boundaries still apply. Successful completion requires simultaneous conformity with both approved artifacts and the applicable acceptance process. Specs and contracts are living artifacts, not disposable prompts used only to start implementation.

This model adopts the Spec-Anchored level described in the SDD literature as a useful project-level distinction. **Spec-as-Source is not currently required**; it may be evaluated through future methodological research and would require its own human-approved decision.

## Approved methodological principles

### P01 — Human Authority

**Definition.** Humans retain authority over consequential decisions, approved requirements, methodological changes, risk acceptance, and final acceptance. Agents may exercise delegated autonomy within explicitly authorized boundaries and must escalate decisions that exceed those boundaries.

**Methodological rationale.** AI-DLC describes human validation within an AI-orchestrated lifecycle, while agentic SDD work emphasizes human-agent collaboration and oversight. This methodology applies those concepts by reserving consequential approval and acceptance decisions to humans and bounding agent autonomy.

**Practical implications.** Delegation states the scope an agent may act within. Agents can elaborate or execute authorized work but do not silently change approved requirements, accept material risk, or claim final human acceptance. Decisions outside delegated authority are escalated.

**Bibliographic foundations.** Source-supported concepts include human validation and oversight in AI-DLC ([REF-009](references/bibliography.md#ref-009--raja-2025)); human-agent commitments, accountability, and graduated autonomy in the conceptual SDD framework ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026), §§4.1–4.2); and human oversight in the proposed SDD governance model ([REF-001](references/bibliography.md#ref-001--alenezi-2026), §§5–6). **Methodological adaptation:** assigning humans continuing authority over consequential decisions, changes, risk acceptance, and final acceptance, with explicit escalation boundaries. These sources motivate oversight but do not establish this project's authority boundary as universal.

### P02 — Specification First

**Definition.** Implementation must be covered by an approved specification that defines the intended outcomes, scope, requirements, behavior, and constraints. Specifications remain authoritative and evolve alongside the software throughout its lifecycle.

**Methodological rationale.** SDD treats specifications as authoritative inputs for planning, implementation, or verification. Keeping an approved specification current gives people and agents a shared account of intended behavior as the software changes.

**Practical implications.** Before implementation, the applicable approved specification is identifiable and sufficiently clear for the intended work. Specification changes follow authorized change decisions and remain connected to the resulting implementation and verification evidence.

**Bibliographic foundations.** Source-supported concepts include maintaining a specification alongside code throughout the lifecycle and synchronizing changes ([REF-008](references/bibliography.md#ref-008--piskala-2026), §§II–III); treating specifications as authoritative human-agent commitments ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026), §§4.1–4.2); classical requirements and lifecycle foundations ([REF-002](references/bibliography.md#ref-002--cortés-2015)); and iterative modeling artifacts ([REF-010](references/bibliography.md#ref-010--santana-undated)). **Methodological adaptation:** requiring an approved specification to cover implementation throughout the lifecycle, with intended outcomes, scope, requirements, behavior, and constraints made explicit.

### P03 — Contract First

**Definition.** Implementation must be covered by approved contractual obligations established before execution. Contracts define applicable measurable targets, acceptance conditions, quality requirements, verification methods, and required evidence.

**Methodological rationale.** Specification governance and contract-oriented approaches connect intended behavior to quality expectations and verifiable outcomes. This methodology makes that connection explicit by defining an approved CONTRACT before the implementation it governs.

**Practical implications.** Applicable obligations and acceptance conditions are available before dependent implementation proceeds. Targets are measurable where measurement is appropriate; verification methods and evidence are selected to demonstrate the obligations rather than merely describe the implementation.

**Bibliographic foundations.** Source-supported concepts include the proposed specification-governance model's contract obligations, acceptance criteria, measurable quality thresholds, and verification ([REF-001](references/bibliography.md#ref-001--alenezi-2026), §§5–6); specification-first development and validation against a specification ([REF-008](references/bibliography.md#ref-008--piskala-2026)); AI-DLC human validation ([REF-009](references/bibliography.md#ref-009--raja-2025)); and product goals, user needs, metrics, and constraints ([REF-006](references/bibliography.md#ref-006--nika-2025)). **Methodological adaptation:** requiring a distinct, approved CONTRACT to operationalize applicable requirements before execution. The sources do not by themselves establish a separate contract artifact.

### P04 — Coupled Artifacts

**Definition.** SPEC and CONTRACT must be developed, reviewed, approved, versioned, and maintained as complementary and explicitly linked artifacts. Together, they form a coherent normative unit without contradictory or competing sources of requirements.

**Methodological rationale.** SDD sources describe authoritative specifications and, in some cases, specifications as contracts. This methodology adopts a more explicit artifact boundary so that intent and scope can be distinguished from the obligations and evidence used to assess conformance, while keeping them aligned.

**Practical implications.** SPEC and CONTRACT each remain identifiable as versioned artifacts, and their explicit association preserves which approved pair applies. Changes that affect either artifact are reviewed for alignment with the other. Implementation authority comes from the approved pair, not from an isolated artifact or an unapproved implementation prompt. This principle does not prescribe a versioning scheme.

**Bibliographic foundations.** Source-supported concepts include specifications as the authoritative contract substrate for human-agent work ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026), §§4.1–4.2), specification authority and rigor levels ([REF-008](references/bibliography.md#ref-008--piskala-2026), §§II–III), a proposed specification governance model with contracts and quality thresholds ([REF-001](references/bibliography.md#ref-001--alenezi-2026), §§5–6), and interconnected, evolving modeling artifacts ([REF-010](references/bibliography.md#ref-010--santana-undated)). **Original methodological contribution:** the explicit separation of SPEC and CONTRACT as distinct, complementary, versioned artifacts and their required coupling as a coherent normative unit are decisions of this project, not universal requirements of the cited literature.

### P05 — Traceability

**Definition.** Maintain bidirectional traceability between human intent, objectives, requirements, contractual obligations, implementation artifacts, verification activities, evidence, and acceptance decisions.

**Methodological rationale.** Traceability makes it possible to follow how intent is represented in requirements and obligations, how implementation addresses them, and what evidence supports acceptance. Bidirectional links also help assess the effect of a change and reveal requirements without implementation or verification coverage.

**Practical implications.** Applicable artifacts and evidence can be followed both from the originating intent to acceptance and from an implementation or verification result back to its requirement and obligation. Missing or broken links are made visible for resolution.

**Bibliographic foundations.** Source-supported concepts include traceability between modeling decisions and artifacts ([REF-010](references/bibliography.md#ref-010--santana-undated)); traceable specifications and evidence-backed acceptance in the conceptual agentic SDD framework ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026)); the proposed governance model's traceability spine ([REF-001](references/bibliography.md#ref-001--alenezi-2026), §§5–6); and linked lifecycle artifacts in AI-DLC ([REF-009](references/bibliography.md#ref-009--raja-2025)). **Methodological adaptation:** requiring bidirectional links across the full chain from human intent through acceptance evidence.

### P06 — Evidence-Based Completion

**Definition.** Completion must be supported by relevant, verifiable, and sufficient evidence. Agent declarations alone do not establish successful completion. Verification must consider requirement coverage, contractual obligations, applicable quality attributes, and unresolved risks.

**Methodological rationale.** A specification-governed lifecycle needs observable grounds for deciding whether implementation meets its approved requirements and quality expectations. Evidence permits the completion decision to be reviewed independently of an agent's statement that work is done.

**Practical implications.** Verification results are linked to the requirements or obligations they address. Reports distinguish checked behavior from assumptions and unverified claims, and identify applicable quality concerns and unresolved risks before acceptance.

**Bibliographic foundations.** Source-supported concepts include quality planning and assurance in classical Software Engineering ([REF-002](references/bibliography.md#ref-002--cortés-2015)); introductory quality and professional-responsibility concepts, with an illustrative component-test and user-validation exercise, in the locally available Unit 1 ([REF-004](references/bibliography.md#ref-004--domínguez-2010)); evidence-backed acceptance in the conceptual SDD framework ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026), §5.9); and proposed evidence-based evaluation and deterministic verification ([REF-001](references/bibliography.md#ref-001--alenezi-2026), §§5–6). **Methodological adaptation:** defining completion as requiring relevant, verifiable, sufficient evidence across both approved artifacts and applicable risks; agent declarations alone are not evidence of successful completion.

### P07 — Controlled Evolution

**Definition.** Specifications, contracts, and related artifacts may evolve through authorized changes that preserve historical traceability, rationale, version alignment, and impact analysis. Acceptance criteria must not be weakened without authorization to accommodate implementation failures.

**Methodological rationale.** Living specifications must evolve when intent or constraints legitimately change, while stable history and impact analysis preserve the meaning of prior decisions. Separating authorized change from implementation-driven weakening protects the integrity of acceptance.

**Practical implications.** Changes record their rationale and consider affected specifications, contracts, obligations, implementation, and evidence. Previously approved acceptance conditions remain in force unless a human-authorized change explicitly revises them.

**Bibliographic foundations.** Source-supported concepts include maintaining and synchronizing specifications with code ([REF-008](references/bibliography.md#ref-008--piskala-2026), §II); specification drift and continuous synchronization in the conceptual SDD framework ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026)); and iterative modeling that allows requirements and solutions to be refined through feedback ([REF-010](references/bibliography.md#ref-010--santana-undated)). [REF-005](references/bibliography.md#ref-005--dwivedi-2024) is included among the approved references, but only its table of contents was inspected for this review; no specific claim about authorized specification evolution is based on it. **Methodological adaptation:** requiring authorized changes to preserve rationale, history, version alignment, and impact analysis, and forbidding unauthorized relaxation of acceptance criteria to mask implementation failure.

### P08 — Independent Verification

**Definition.** Verification should combine appropriate automated checks and independent review. The degree of independence and verification rigor must be proportional to the complexity, criticality, and risk of the work. Independent agent opinions alone do not constitute sufficient evidence of correctness.

**Methodological rationale.** Automated checks can provide repeatable evidence for applicable properties, while independent review can examine assumptions, omissions, and context. Combining them proportionately reduces reliance on a single method or the same agent that produced the work.

**Practical implications.** Select automated checks and review appropriate to the work's risk. Where consequences are greater or evidence is less decisive, increase independence or rigor. Treat agent review as a contribution to verification, not as proof by itself.

**Bibliographic foundations.** Source-supported concepts include software quality planning and assurance ([REF-002](references/bibliography.md#ref-002--cortés-2015)); introductory quality and professional responsibility, plus an illustrative component-test and user-validation exercise in the locally available Unit 1 ([REF-004](references/bibliography.md#ref-004--domínguez-2010)); human review of agent output against evidence in the conceptual SDD framework ([REF-003](references/bibliography.md#ref-003--díaz-et-al-2026)); and deterministic validation and human oversight in the proposed SDD governance model ([REF-001](references/bibliography.md#ref-001--alenezi-2026)). REF-004 does not establish a formal independent-review model. **Methodological adaptation:** combining automation with independent review at a rigor level proportional to risk, while explicitly rejecting independent agent opinions as sufficient evidence on their own. The sources motivate verification but do not prescribe the project's independence or proportionality requirements.

### P09 — Proportional Rigor

**Definition.** The level of methodological formalization, documentation, approval, traceability, and verification must be proportional to the complexity, criticality, uncertainty, and risks of the work. Proportionality must reduce unnecessary overhead without eliminating essential safeguards or approved obligations.

**Methodological rationale.** Specification approaches describe differing levels of rigor, and governance should account for the work's context. Proportionality directs effort toward material uncertainty and consequences while preserving obligations that have already been approved.

**Practical implications.** The scope of documentation, review, traceability, and verification is justified by relevant complexity and risk. A lighter approach does not waive an approved requirement, obligation, or essential safeguard.

**Bibliographic foundations.** Source-supported concepts include a specification-rigor spectrum ([REF-008](references/bibliography.md#ref-008--piskala-2026), §II), specification-governance tiers ([REF-001](references/bibliography.md#ref-001--alenezi-2026), §5), and classical process choices such as rigor, formality, and incremental development ([REF-002](references/bibliography.md#ref-002--cortés-2015)). **Methodological adaptation:** applying proportionality across formalization, documentation, approval, traceability, and verification, while preserving approved obligations and safeguards.

### P10 — Intent and Value Alignment

**Definition.** Development must remain aligned with the original human intent, stakeholder needs, and expected value. Conformance to SPEC and CONTRACT must be complemented by validation that the resulting software addresses the intended problem. Distinguish verification of specified requirements from validation of stakeholder needs.

**Methodological rationale.** A solution can satisfy written requirements and still fail to address the problem that motivated them. Verification determines whether specified requirements were met; validation considers whether the result serves stakeholder needs and intended value.

**Practical implications.** Work retains a connection to its originating intent and stakeholder needs. Acceptance considers both evidence of conformance and the human assessment that the result addresses the intended problem; those assessments remain distinguishable.

**Bibliographic foundations.** Source-supported concepts include intent elaboration and human validation in AI-DLC ([REF-009](references/bibliography.md#ref-009--raja-2025)), user needs, product value, and outcome metrics in AI product management ([REF-006](references/bibliography.md#ref-006--nika-2025)), and requirements and validation criteria in classical Software Engineering ([REF-002](references/bibliography.md#ref-002--cortés-2015)). **Methodological adaptation:** requiring conformance verification to be complemented by validation against original intent and stakeholder needs, and explicitly distinguishing the two judgments.

### P11 — Incremental Delivery

**Definition.** Development should proceed through cohesive, reviewable, verifiable, and integrable increments when justified by the scope and complexity of the work. Intermediate results should support feedback, risk reduction, and progressive refinement.

**Methodological rationale.** Iterative lifecycle approaches and incremental modeling make it possible to learn from intermediate results and refine work as understanding develops. In AI-DLC and agentic development, cohesive increments also make delegated work easier to inspect and integrate.

**Practical implications.** Choose increments when they improve feedback, integration, or risk management for the work at hand. Each selected increment has a reviewable result and can be related to applicable requirements and verification; decomposition is contextual rather than unconditional.

**Bibliographic foundations.** Source-supported concepts include iterative work decomposed into Units and tasks in AI-DLC ([REF-009](references/bibliography.md#ref-009--raja-2025)), specification-guided development across differing rigor levels ([REF-008](references/bibliography.md#ref-008--piskala-2026)), and iterative and incremental modeling with feedback and progressive refinement ([REF-010](references/bibliography.md#ref-010--santana-undated)). **Methodological adaptation:** recommending cohesive, reviewable, verifiable, integrable increments where scope and complexity justify them, with feedback and risk reduction as intended benefits.

### P12 — Quality by Design

**Definition.** Applicable quality attributes, security, maintainability, reliability, performance, accessibility, and other relevant non-functional concerns must be considered from the specification and design stages rather than exclusively after implementation.

**Methodological rationale.** Quality concerns influence requirements and design choices and can be costly or difficult to address only after implementation. Treating relevant qualities early connects them to the specification, design, and verification evidence.

**Practical implications.** Applicable non-functional concerns are considered while requirements and design are formed. Where relevant, they are expressed as requirements or contractual obligations with suitable verification conditions and evidence, rather than being deferred automatically to a post-implementation phase.

**Bibliographic foundations.** Source-supported concepts include quality thresholds mapped to software quality characteristics in the proposed specification-governance model ([REF-001](references/bibliography.md#ref-001--alenezi-2026)); introductory quality concepts in the locally available Unit 1 ([REF-004](references/bibliography.md#ref-004--domínguez-2010)); and supplementary quality and modeling discussion ([REF-007](references/bibliography.md#ref-007--pereira-2011)). REF-007 is not treated as a broad source for non-functional requirements or independent verification. [REF-005](references/bibliography.md#ref-005--dwivedi-2024)'s table of contents includes testing, quality assurance, and quality/review tools; the chapters were not reviewed for this task. **Methodological adaptation:** considering the listed quality attributes and concerns from specification and design, and making applicable concerns verifiable through the coupled artifacts.
