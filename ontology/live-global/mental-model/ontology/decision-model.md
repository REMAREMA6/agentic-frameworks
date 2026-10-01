# Decision Model — ontology-manager

- Subject: `ontology-manager`
- Source: see `source-map.md`
- Phase: P3 Analyze
- Build date: 2026-09-27
- Derived from: `extraction-log.md` E1–E64
- **Gate status: RUN (2026-09-27, gate-only pass; D7 narrowed, re-gated, still flagged).** All ten decisions D1–D10 were gated by all three judges — 30/30 verdicts recorded under `gate-verdicts/D*/`. **8 decisions all-three-PASS (admitted); 2 flagged** and *not* admitted — **D4** (cognitive-content FAIL — the item is a restated declarative scope rule, and its own "settled by the source" outcome confirms a rule-lookup rather than a decision reached) and **D7** (first traceability FAIL; the repair brief removed the unsourced question, option set and "determined" outcome, and the re-gate then **passed traceability and domain-relevance but failed cognitive-content** — what survives is the source's own two-part test relabelled as a checklist, with no precedence, trade-off or failure handling). No second repair was made. Note the ID collision: the `D5` cited at `decision-model.md:31-41` means **discrepancy D5** in `SOURCES.md` §4, not **decision D5**. See `build-report.md`, "Gate results" and "Repair pass".

## Decision points surfaced by the material

### D1 — Is this concept in scope for the ontology?

- **Question**: does this candidate belong in the ontology?
- **Trigger**: a candidate arrives — from brainstorming, from another model's artefacts, or from a request.
- **Inputs**: level of generality (S7); demand in both directions (S2, J1); extension necessity (S3, J2); importance scored separately (S6, J3); capacity for common agreement (J3); structure-versus-behaviour (S27, J9); for a relation, the three named kinds and cardinality (S28) and the know-and-share test (S29, J10); holding requirements (S8, S9).
- **Options**: include / exclude / **borderline**.
- **Outcome**: admitted, refused, or parked. A refusal is bounded: the word may still be used in the project provided its local sense is related to the ontology's shared terms (E13).
- **The third option has no procedure.** The source names "borderline case" and stops (X4). The correct behaviour is to record it and escalate — not to invent a threshold.
- **Source**: U96 §2 (§5.1), §6 (§6.4); U98 §2 (§1.5.1); M §2, §3 (§6.2.4); PM §6.2.4.

### D2 — Is this word too ambiguous to keep, and if so what do we do?

- **Question**: can this term carry one precisely defined meaning?
- **Trigger**: C1 or C2 — a word in common use with divergent senses, or one term hiding several concepts.
- **Inputs**: the one-meaning bar (J4); the tension between common usage and avoiding ambiguity (J4); the five-step procedure (S5).
- **Options**: keep and define precisely / narrow / widen / replace with another word / suspend the term and coin an unusual phrase (E22); where agreement is unachievable, note against the definition and move on (E25, S11).
- **Outcome**: one term, one precise sense, chosen by judgement — never by rule; or a recorded note that agreement failed.
- **Source**: U98 §3 (§1.5.2); P96 §5.2.2.

### D3 — Does this relation belong in the ontology? *(D5 closed 2026-09-28: relations and constraints in scope)*

- **Question**: is a proposed relation within the ontology's scope?
- **Trigger**: someone proposes a relation between concepts (C10).
- **What the sources do settle** — run these first, they are the whole of the available reasoning:
  1. **Structural or behavioural?** The ontology's scope line is structure, not behaviour (E48, J9). A behavioural claim is out on the source's own account, and that settles it without reaching the relation question at all.
  2. **Which kind?** The source's vocabulary for relations is a small named set — specialisation, aggregation (composition), association — each carrying cardinality indicators (E49, S28). A relation that is none of these, or has no cardinality, is not yet a candidate.
  3. **Is it demanded and shared?** The operative test is whether a question requires it and whether the agents need to know and share it in order to operate and communicate (E1, E51, J1, J10).
  4. **Is this actually a relation, or a mapping?** A mapping *between ontologies* is a different question, with a different representation (E52, C11).
- **What the sources settle, and the outcome is now decided**: whether relations belong in *this* system. MOBMAS says "concepts and relations" in all three of its cases (E50); the 1996 lineage provides intended semantics for "objects and relations" and its Enterprise Meta-Ontology included Relationship; §6.2.4.2 adds OCL constraints on classes, attributes and relationships. **Relations and constraints are in scope. The TASK-013 concepts-only convention is superseded** by the owner's ruling 42 (K §4 D5, closed 2026-09-28) — superseded, not deleted: it remains on record as what this system used to do.
- **Therefore this decision IS the expert's to settle at the call.** Run steps 1–4 and **admit or refuse on the result**. Do not admit a relation merely because MOBMAS endorses relations — that is still the misreading K §4 warns against, and it is why the four tests run at all. Do not refuse a relation on the strength of the old TASK-013 convention; that convention no longer holds. **The two errors this decision exists to prevent are now mirror images, and the one that matters is admitting on endorsement.**
- **Source**: M §3 (§6.2.4); PM §6.2.4; U96 §5 (§6.3); P96 §5.4; K §4 (D5).

### D4 — Is this content structure or behaviour?

- **Question**: does this claim belong in the ontology at all, or is it behaviour that belongs in the behaviour model?
- **Trigger**: C9 — content offered as ontology that is really an operation, a method or a trigger.
- **Basis**: "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour." Operations, methods and triggers are modelled elsewhere.
- **Outcome**: to the behaviour model, not the ontology. This decision is settled by the source and should be applied without further deliberation.
- **Source**: PM §6.2.4.
- *Note*: this is the first gate inside D3; it is listed separately because the downstream agent is asked it as its own question.

### D5 — Where do we start, and in what order?

- **Question**: which work area, and within it which term?
- **Inputs**: semantic overlap between areas (C4, S14); fundamentality (C5, S15).
- **Options**: bottom-up / top-down / middle-out, each with a stated price (S15).
- **Default**: the most-overlapped area first, middle-out within it. If overlap is slight, any order.
- **Why**: re-work is the standing cost. Bottom-up inflates effort, hides commonality and invites inconsistency; top-down imposes arbitrary high-level categories, destabilises the model and hides commonality too.
- **Source**: U96 §2 (§5.1); P96 §5.2.1.

### D6 — Do we commit to a meta-ontology yet?

- **Trigger**: pressure to fix the vocabulary, or to begin coding.
- **Rule**: not during capture — let the concepts and their interrelationships determine the requirements, and meanwhile keep word and phrase usage consistent. But the meta-ontology **must be determined before coding begins**, and it can be constrained by the representation language chosen.
- **Why**: committing early constrains thinking toward inadequate or incomplete definitions, and if it turns out wrong the definitions must be redone.
- **Output**: the meta-ontology is derived from the definitions used as an implicit requirements specification (the Enterprise Meta-Ontology's main terms were Entity, Relationship, Role, State of Affairs, Actor).
- **Source**: U96 §3 (§5.2.1); P96 §5.2.1, §5.4.

### D7 — Can the ontology represent the question and characterise the answer?

- **Two-part test**: can it represent the question in its terminology, and can it characterise the answers with its axioms and definitions (S19, E39).
- **Supporting tests**: the question set is stratified, not all lookups (E41, S20); each question carries a rationale and/or a decomposition (E40); all models of the axioms plus ground instances agree on the extension of a predicate (E44).
- **Standing limit**: a set of competency questions constrains the design space without determining a design; there is no single ontology for a set of questions (E46, J13). "Adequate" is not "the one right answer".
- **Source**: U96 §6 (§6.4), §8 (§6.8); P96 §6.4, Fig. 6.

### D8 — May this extension be taken?

- **Question**: may this addition go into the existing ontology?
- **Order of tests**: (1) is it **required** — can existing ontologies already answer these questions (S3, J2); (2) does it **preserve the completeness theorems** (S22, E45); (3) are the **core/extension relationships** explicitly characterised where a shared core and extensions coexist (E43).
- **Note on the formal route**: the completeness-theorem *forms* are not reproducible from the material (X3) and characterisation theorems are named but never explained (X11), so the preservation test is carried as a principle, not a procedure.
- **Source**: U96 §6 (§6.4), §7 (§6.7), §8 (§6.8).

### D9 — Does this system warrant an Ontology Manager?

- **Question**: manager or direct access?
- **The two reasons that warrant a manager**: it relieves the workload of other agents by taking on ontology-related reasoning and mapping, and it ensures security by checking whether an agent is authorised to obtain or update an ontology (E57, J-anchored).
- **The alternative, priced**: direct access is simpler, but any agent can access or change the ontologies (unless set read-only) and the agents must perform all the reasoning and mapping themselves (E61, S33).
- **Default**: exclusive control — other agents have to communicate with the manager to obtain, access or update.
- **If the manager is taken on**: inherit and fine-tune rather than build from scratch, but the Role Model is still owed an "Ontology Manager" role (E60, S32); and its four duties are a **candidate list** — "Potential tasks… and/or", with notification optional in form (E59).
- **Roles are elicited per project**; there is no fixed roster to appeal to in either direction (E62, S34).
- **Source**: PM §6.2.5; M §6 (item 15); K §1, K §4 (D1, D6).

### D10 — What should the manager do with this request?

- **Trigger**: C15 — another agent wishes to obtain, access or update an ontology.
- **First, the layer test** (S31, J11): is this a low-level, simple reasoning or maintenance activity — which the underlying store can provide — or an authorisation or complex ontology-related query, which is the manager's higher layer?
- **Then route** among the four candidate duties: reason, infer or map to answer the ontology-related query; distribute a copy to an authorised agent; control an update (triggered, in the source's example, when suggestions of updates are sent by other agents); inform agents holding copies of changes (E59).
- **What is missing**: the material gives no procedure for deciding authorisation, and no behaviour for a query the manager cannot answer (X6). The routing decision is modelled; the authorisation judgement and the cannot-answer case are **not** available and are recorded as gaps rather than filled.
- **Source**: PM §6.2.5; K §1.

## Repairs — 2026-09-27 (Architect's repair brief)

**Rule applied: take away only, never add.** No source was re-pointed; no new source was used.

### Narrowed and re-gated (1)

| Item | Removed | Narrowed to |
|---|---|---|
| D7 | The **Question** bullet ("does this ontology do its job?"), the **Options** bullet ("pass / revise / not yet"), the word "**determined**", and the citation "(E44, C14)" | U96 138-167, U96 182-201, P96 1091-1146. The question and the three-way option set rest on no line in any cited pointer; the fence's only evaluation line states a different criterion (required vs. already answerable), not a graded scheme. The heading now carries the source's own criterion, U96 143-145: "An ontology must be able to represent these questions using its terminology, and be able to characterise the answers to these questions using the axioms and definitions". "Determined" was removed because the fence never uses it of an answer — 199's "determining" is the different sense, extendibility. "(E44, C14)" → "(E44)" because C14 was dropped in the same repair |

The retained two-part test, the three supporting tests and the standing limit each trace to a specific line — the re-gate's traceability judge confirmed this clause by clause, and its domain judge confirmed the whole test is the Ontology Manager's own adequacy-and-completeness judgment.

### Re-gate outcome — D7 remains unadmitted (2026-09-27)

D7 was re-gated by three fresh, independent judges, each given only the repaired item and its exact fence (`gate-verdicts/REPAIR/D7/`). **Traceability PASS. Domain-relevance PASS. Cognitive-content FAIL.**

The cognitive judge's reason: every element is a restatement of what the fenced sources already state, merely relabelled into a checklist. The two-part test is §6.4 verbatim (U96 144-145, P96 1094-1095) *as the source's own conjunction*; the supporting tests restate §6.4/Fig. 6 and §6.8's transcriber note (U96 196-197); the standing limit restates P96 1139-1144 verbatim. What is present is ordering-by-label only — no precedence between conflicting requirements, no trade-off, no handling of a case where the gate fails or a check conflicts. A reader of the three fenced ranges alone could write this list without exercising judgment.

**This is the second failure and it is the answer.** The repair brief forbids a second repair and forbids arguing a verdict, so D7 stays in this artifact, flagged and unadmitted — the same status it held before the repair. Note what the two failures together show: the traceability gate objected to the invented question and grading scale, and removing them removed the decision content as well. D7 is a genuine test procedure in the source; as a *mental model* row it records what the source says, not how the expert decides.

## Coverage note

D1 and D3 are **explicit** decision points in the material — the three-valued scope categorisation and the relation clause. D2, D5, D6, D7, D8, D9, D10 are decisions the material shows the expert making, each traceable to a named passage. Three decisions are **stopped rather than completed**: D1's borderline branch (X4), D8's preservation test as a runnable procedure (X3, X11), and D10's authorisation and failure branches (X6). No decision about term arbitration is included (X7) because the material offers the terminology as a purpose, not a procedure.
