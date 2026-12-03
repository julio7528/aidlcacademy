# Methodological Rules

## Purpose and authority

This document is the authoritative source of the methodology's normative rules. The rules operationalize the approved principles in [Methodological Principles](methodology-principles.md): the principles explain why the methodology adopts a position; these rules define the behavior required in authorized development activities. Each rule maps to the principle identifiers that support it.

The rules apply to authorized development activities in the context of the approved Spec-Anchored model. The [official bibliography](references/bibliography.md) informs methodological decisions; it does not independently authorize changes to approved principles or rules. Future specifications, contracts, skills, and execution procedures operationalize these definitions rather than redefine them.

## Normative terminology

- **MUST** and **MUST NOT** express mandatory requirements and prohibitions.
- **SHOULD** and **SHOULD NOT** express recommendations that permit a justified exception.
- **MAY** identifies permitted behavior.

The rules below preserve the approved strength and conditions of each requirement. In particular, risk-based and feasibility-based conditions remain part of the rule they qualify.

## Normative rules

### R01 — Approved SPEC and CONTRACT

**Normative statement:** Every implementation MUST be covered by an approved SPEC and CONTRACT.

**Related principles:** P01 — Human Authority; P02 — Specification First; P03 — Contract First; P04 — Coupled Artifacts.

**Rationale:** Approved specifications and contractual obligations establish the authority and acceptance basis for implementation.

**Compliance check:** Confirm that the implementation is within the scope of approved SPEC and CONTRACT versions and that both cover the work.

### R02 — Joint development and review

**Normative statement:** SPEC and CONTRACT MUST be developed and reviewed jointly.

**Related principles:** P04 — Coupled Artifacts.

**Rationale:** Joint consideration helps keep the statement of intent and its operational obligations aligned.

**Compliance check:** Review evidence shows both associated artifacts were considered together during development and review.

### R03 — SPEC identity and version

**Normative statement:** Every SPEC MUST have a unique identifier and version.

**Related principles:** P05 — Traceability; P07 — Controlled Evolution.

**Rationale:** Stable identity and version information make requirements and decisions traceable as the specification evolves.

**Compliance check:** Confirm that each applicable SPEC identifies itself uniquely and states its version.

### R04 — CONTRACT association

**Normative statement:** Every CONTRACT MUST explicitly reference its associated SPEC and applicable version.

**Related principles:** P04 — Coupled Artifacts; P05 — Traceability.

**Rationale:** An explicit association identifies which approved requirements the contractual obligations operationalize.

**Compliance check:** Confirm that the CONTRACT names the associated SPEC and its applicable version, and that the reference resolves to that SPEC.

### R05 — Verification criteria for mandatory requirements

**Normative statement:** Every mandatory requirement MUST have corresponding verification criteria.

**Related principles:** P03 — Contract First; P05 — Traceability.

**Rationale:** Verification criteria make it possible to determine whether mandatory requirements have been met.

**Compliance check:** Trace each mandatory requirement to criteria that describe how its satisfaction can be assessed.

### R06 — Justification for contractual obligations

**Normative statement:** Every contractual obligation MUST have a traceable justification in the associated SPEC.

**Related principles:** P04 — Coupled Artifacts; P05 — Traceability.

**Rationale:** Traceable justification keeps obligations grounded in approved intent and requirements.

**Compliance check:** Trace each obligation to its justification in the associated SPEC; identify any obligation without a corresponding basis.

### R07 — Resolve material contradictions and ambiguities

**Normative statement:** Material contradictions and ambiguities MUST be resolved before dependent execution proceeds.

**Related principles:** P01 — Human Authority; P04 — Coupled Artifacts.

**Rationale:** Dependent work cannot reliably conform to normative artifacts whose relevant meaning conflicts or remains materially unclear.

**Compliance check:** Review the applicable artifacts for material conflicts or ambiguities and confirm that dependent execution has a resolved basis.

### R08 — Authorized agent scope

**Normative statement:** Agents MUST operate within their authorized scope and delegated autonomy.

**Related principles:** P01 — Human Authority.

**Rationale:** Delegated autonomy does not transfer human authority over decisions outside the delegation's boundaries.

**Compliance check:** Compare the agent's assigned activity and decisions with the authorized scope and delegated boundaries; identify and escalate any overreach.

### R09 — Human authorization for material changes

**Normative statement:** Changes to approved requirements, scope, or contractual obligations MUST receive human authorization.

**Related principles:** P01 — Human Authority; P07 — Controlled Evolution.

**Rationale:** Changes to approved commitments require the decision authority identified by the methodology.

**Compliance check:** Confirm that each such change has human authorization before it is treated as approved or relied upon.

### R10 — Change impact consideration

**Normative statement:** Changes MUST consider their impact on related artifacts, obligations, and verification evidence.

**Related principles:** P05 — Traceability; P07 — Controlled Evolution.

**Rationale:** A change to one artifact can affect the meaning, applicability, or sufficiency of linked artifacts and evidence.

**Compliance check:** Examine the change rationale or review for its treatment of affected artifacts, obligations, and evidence, including impacts identified for follow-up.

### R11 — Verifiable increments when justified

**Normative statement:** Work MUST be decomposed into verifiable increments when its scope, complexity, or risk justifies decomposition.

**Related principles:** P09 — Proportional Rigor; P11 — Incremental Delivery.

**Rationale:** Appropriate decomposition supports review, verification, integration, feedback, and risk reduction without imposing unnecessary overhead.

**Compliance check:** Assess whether scope, complexity, or risk justifies decomposition and, where it does, confirm that the resulting increments can be verified.

### R12 — Evidence-to-obligation traceability

**Normative statement:** Verification evidence MUST be associated with the obligation it is intended to demonstrate.

**Related principles:** P05 — Traceability; P06 — Evidence-Based Completion.

**Rationale:** Evidence is meaningful for acceptance only when its relationship to the obligation being evaluated is clear.

**Compliance check:** Trace each item of verification evidence to the contractual obligation it addresses and identify unsupported obligations.

### R13 — Applicable automated checks

**Normative statement:** Verification MUST include automated checks whenever technically feasible and applicable.

**Related principles:** P06 — Evidence-Based Completion; P08 — Independent Verification.

**Rationale:** Applicable automation can provide repeatable evidence while complementing other suitable verification.

**Compliance check:** Confirm that technically feasible and applicable automated checks are included in verification, or identify why automation is infeasible or inapplicable for the work.

### R14 — Risk-proportionate independent review

**Normative statement:** Independent reviews MUST be performed according to the criticality and risks of the work.

**Related principles:** P08 — Independent Verification; P09 — Proportional Rigor.

**Rationale:** Review independence and rigor should address the consequences and risks of the work without treating independent opinions alone as proof of correctness.

**Compliance check:** Assess the work's criticality and risks, then confirm that independent review is commensurate with them and that its findings are considered alongside other evidence.

### R15 — Risk-proportionate rigor

**Normative statement:** Artifact formalization and verification rigor MUST be proportional to the applicable risks.

**Related principles:** P09 — Proportional Rigor.

**Rationale:** Proportional rigor focuses effort on meaningful risks while retaining essential safeguards and approved obligations.

**Compliance check:** Review the selected level of artifact formalization and verification against the applicable risks and explain material mismatches.

### R16 — Non-functional requirements and risks before implementation

**Normative statement:** Applicable non-functional requirements and relevant risks MUST be considered before implementation.

**Related principles:** P12 — Quality by Design.

**Rationale:** Early consideration allows relevant quality attributes and risks to shape requirements and design.

**Compliance check:** Confirm that applicable non-functional requirements and relevant risks were considered before implementation began.

### R17 — Conformity with both approved artifacts

**Normative statement:** Completion MUST require simultaneous conformity with the approved SPEC and CONTRACT.

**Related principles:** P04 — Coupled Artifacts; P06 — Evidence-Based Completion.

**Rationale:** The SPEC and CONTRACT are complementary and jointly establish the normative basis for completion.

**Compliance check:** Evaluate completion against both applicable approved artifacts; evidence of conformity to only one is insufficient.

### R18 — Acceptance and human authority

**Normative statement:** Acceptance MUST consider the original intent, available evidence, and human decision authority.

**Related principles:** P01 — Human Authority; P10 — Intent and Value Alignment.

**Rationale:** Acceptance combines evidence about conformance with human judgment about whether the intended problem and value have been addressed.

**Compliance check:** Confirm that the acceptance decision considers the original intent and available evidence and is made by the authorized human decision authority.

### R19 — No concealment or unauthorized weakening

**Normative statement:** Verification failures MUST NOT be concealed or resolved through unauthorized reductions in approved requirements or acceptance conditions.

**Related principles:** P01 — Human Authority; P06 — Evidence-Based Completion; P07 — Controlled Evolution.

**Rationale:** Transparent failures preserve trustworthy evidence and prevent implementation problems from silently changing approved commitments.

**Compliance check:** Review failures and subsequent changes for disclosure and authorization; confirm that approved requirements and acceptance conditions were not weakened without authorization.

### R20 — Specification consistency during evolution

**Normative statement:** Specifications MUST remain consistent with the software throughout its evolution.

**Related principles:** P02 — Specification First; P07 — Controlled Evolution.

**Rationale:** Maintained specifications provide an authoritative, current account of intended software behavior and constraints.

**Compliance check:** Compare relevant specifications with the evolving software and confirm that approved changes are reflected in the specifications, or identify inconsistencies for resolution.

## Relationship to the principles

The stable principle identifiers listed with each rule refer to [Methodological Principles](methodology-principles.md). That document explains the rationale and methodological foundations; this document remains authoritative for the normative statements above. Consult the [bibliographic knowledge base](references/bibliography.md) for source-supported concepts and their stated limitations.
