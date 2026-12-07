# Cybersecurity Kit — P3 Decision Model

- Phase: P3 — Analyze
- Input: P2 Extraction Log, EX-001–EX-040
- Evidence scope: selected pages from five partially inspected PDFs
- Status: ACCEPTED — independent P3 gate PASS (run 47876527768)
- Boundary: source-grounded decision points and conditional branches, not one universal workflow.

## 1. Organizational and problem-framing decisions

### D-01 — Is authority, scope and constituency clear?
**Cues:** unclear governing body, audience, binding relationship, legal authority or permitted investigation scope.

**Decision:** establish authority and scope before enforcing policy or conducting case-based forensic acquisition. If unclear, do not assume a policy binds a party or an investigative action is authorized.

**Evidence:** EX-010, EX-034; Policy Guidebook PDF pp. 22, 25; Digital Forensics PDF pp. 78, 128–140. P2 lines 312–321, 662–671.

### D-02 — What outcome, asset or business process must be protected?
**Cues:** generic “be secure” goal; unclear critical assets; policy disconnected from business processes.

**Decision:** derive goals from mission, critical assets, business processes and organizational risk. If the goal remains vague, do not select controls or metrics as though it were defined.

**Evidence:** EX-015; Policy Guidebook PDF pp. 92–94. P2 lines 367–376.

### D-03 — What threat or security property is relevant?
**Cues:** no threat model, survivability concern or explicit cryptographic property/adversary model.

**Decision:** identify threats from organizational goals. For cryptographic components, state whether confidentiality, integrity, authentication or key establishment is required and define adversary capabilities and success conditions.

**If unspecified:** the construction cannot be meaningfully evaluated against the intended security goal.

**Evidence:** EX-022, EX-035–EX-037; NSM PDF pp. 76–77; Applied Cryptography PDF pp. 1–3, 18–19, 29–34. P2 lines 493–503, 725–757.

## 2. Priority and operational visibility decisions

### D-04 — Which threat receives priority?
**Cues:** competing threats and limited collection/response capacity.

**Decision:** use impact and probability as a local threat-ranking aid with consistent stakeholder ratings. If ratings are subjective or contested, document the basis and revisit the ranking; do not present it as an objective security score.

**Evidence:** EX-012, EX-023; Policy Guidebook PDF pp. 63–68; NSM PDF pp. 78–79. P2 lines 334–343, 504–514, 840–841.

### D-05 — Is prevention alone an adequate posture?
**Cue:** assumption that preventive controls will always stop compromise.

**Decision:** the NSM source argues for detection, analysis and escalation capability because prevention eventually fails. If compromise occurs, evaluate detection/investigation/escalation effectiveness; compromise alone does not automatically prove the NSM program failed.

**Evidence:** EX-018–EX-020; NSM PDF pp. 37–60. P2 lines 449–481.

### D-06 — Which evidence sources can reveal the priority threat?
**Cues:** available tools/logs drive collection; selected feed cannot show relevant activity.

**Decision:** map the priority threat to network paths, hosts, applications, infrastructure and process context where evidence may be visible. If evidence is not visible, revise collection or sensor design rather than treating absence from the current feed as proof of absence.

**Evidence:** EX-003, EX-006, EX-019, EX-024; Black Hat Python PDF pp. 58–60, 161, 164–166; NSM PDF pp. 50–52, 79, 83–89. P2 lines 177–185, 210–218, 460–470, 515–525.

### D-07 — How much collection is sustainable?
**Cues:** ideal collection exceeds storage, processing or staffing capacity.

**Decision:** define minimum and ideal collection levels; compare investigative value with operational cost; document sacrifices. If investigations repeatedly need missing data, revisit the plan using feedback.

**Evidence:** EX-019, EX-024, EX-025; NSM PDF pp. 50–52, 79–89, 80–82. P2 lines 460–470, 515–535.

## 3. Technical method decisions

### D-08 — Which transport and inspection method fits the task?
**Cues:** TCP stream vs UDP datagrams; IP-level vs Ethernet-frame evidence requirement.

**Decision:** match transport behavior and inspection depth to the service and evidence required. If Ethernet-layer details are required, the sampled IP-level example is insufficient.

**Evidence:** EX-002–EX-003; Black Hat Python PDF pp. 32–33, 58–60. P2 lines 166–185.

### D-09 — Does the environment satisfy tool prerequisites?
**Cues:** OS, privilege, interface, runtime or version assumptions differ; profile-dependent plugin/mapping errors appear.

**Decision:** check compatibility and privileges before use. Treat profile-dependent errors as a prerequisite to investigate, not as valid interpretation of evidence.

**Evidence:** EX-003, EX-004, EX-007, EX-008; Black Hat Python PDF pp. 25, 58–60, 70–71, 174. P2 lines 177–196, 221–240.

### D-10 — Which process-monitoring mechanism fits the described environment?
**Cue:** injected API hooks may conflict with antivirus hooks or cause instability.

**Decision:** the sampled example uses WMI event callbacks as an alternative. If the environment differs, do not generalize the example; the sampled pages provide no comparative coverage/performance analysis.

**Evidence:** EX-005–EX-006; Black Hat Python PDF pp. 161, 164–166. P2 lines 199–218.

## 4. Case-based forensic decisions

### D-11 — What must be documented before interacting with the scene?
**Cue:** a scene may be disturbed or unavailable again.

**Decision:** secure and document device state, connections and observations before disturbance. If authority or scope is unclear, return to D-01.

**Evidence:** EX-028, EX-034; Digital Forensics PDF pp. 70–78, 128–140. P2 lines 596–605, 662–671.

### D-12 — What evidence should be collected first, and should acquisition be live or dead?
**Cues:** volatile evidence may disappear; live interaction may alter a system; powering off may lose volatile data or encrypted access.

**Decision:** weigh volatility, evidentiary value, alteration risk, tools, training and examiner competence. If neither approach dominates, preserve and document the trade-off; the sampled source reports no consensus.

**Evidence:** EX-029, EX-032; Digital Forensics PDF pp. 74, 81–84. P2 lines 607–616, 640–649.

### D-13 — Should the original be examined directly or a protected copy used?
**Cue:** risk of writing to or changing original evidence.

**Decision:** use write protection, forensic cloning and integrity checks where applicable; verify the acquired image and maintain custody.

**Evidence:** EX-030–EX-033; Digital Forensics PDF pp. 56–57, 77–87. P2 lines 618–660.

## 5. Assurance and reporting decisions

### D-14 — What would count as a valid result?
**Cues:** deployed control but unproven outcome; tool output without validation; cryptographic tests without a defined security claim.

**Decision:** choose assurance appropriate to the claim: policy outcome validation, NSM detection/analysis/escalation effectiveness, forensic tool QA/reproducibility, or cryptographic property/proof under assumptions. If assurance does not match the claim, do not treat it as proof.

**Evidence:** EX-012, EX-020, EX-027, EX-033, EX-035–EX-040. P2 lines 334–343, 471–481, 585–594, 651–660, 725–790.

### D-15 — What should be reported and fed back?
**Cues:** findings need to be understood by technical/nontechnical audiences; analysis exposes missing data or policy gaps.

**Decision:** document actions and findings reproducibly, escalate where evidence supports an incident, and use monitoring/analysis feedback to revise policy or collection. Preserve uncertainty rather than overstate conclusions.

**Evidence:** EX-011, EX-014, EX-019, EX-020, EX-033. P2 lines 323–332, 356–365, 460–481, 651–660.

## 6. Decision dependencies and non-equivalences

- D-01 frames authority/scope before policy enforcement and forensic acquisition; legal and organizational authority are not interchangeable.
- D-02 and D-03 frame the problem before D-04 prioritizes threats or D-06 selects evidence.
- D-04 is threat prioritization, not security-outcome measurement.
- D-05 describes a defensive posture; it does not remove prevention.
- D-06 and D-07 are linked: select evidence for visibility, then constrain collection by cost and capacity.
- D-08–D-10 are task-specific technical branches, not steps required for every security task.
- D-11–D-13 apply to case-based forensic work, not continuous NSM collection in general.
- D-14 is claim-dependent: cryptographic proof, forensic tool validation, detection effectiveness and policy outcome validation answer different questions.
- D-15 closes a feedback loop but does not imply one common reporting process.

## 7. Unresolved branches

1. No universal threat taxonomy or risk scale is supplied.
2. The sampled forensic source does not resolve live-vs-dead acquisition for every scene.
3. No current compatibility matrix for the older Python examples is supplied.
4. The cryptography draft does not establish a complete model for every property/protocol.
5. No source establishes the Cybersecurity Kit agent's own routing logic.
6. Five partially inspected sources cannot represent the full 651-entry catalogue.

## 8. Evidence index

| Records | Source | PDF page anchors | P2 log lines |
|---|---|---|---|
| EX-001–008 | Black Hat Python | pp. 19–20, 25, 32–33, 58–71, 161–175 | 155–240 |
| EX-009–017 | Policy Guidebook | pp. 19–109 | 301–398 |
| EX-018–025 | Applied NSM | pp. 37–89 | 449–535 |
| EX-026–034 | Digital Forensics | pp. 32–140 | 574–671 |
| EX-035–040 | Applied Cryptography | pp. 1–3, 18–19, 29–34, 67–68, 366–378, 809–816, 846 | 725–790 |

All decision points are groupings of cited P2 records; no uninspected section is used.
