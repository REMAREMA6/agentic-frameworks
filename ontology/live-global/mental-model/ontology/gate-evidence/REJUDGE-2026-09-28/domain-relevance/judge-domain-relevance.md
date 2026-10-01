# Judge verdict — REJUDGE-2026-09-28 (domain-relevance)

- judge: judge-domain-relevance
- verdict: **FAIL**
- reason: the domain substance is clean — every substantive claim is about governing and building an ontology — but build-process bookkeeping survives in three places (L23, L47, L49), where the text reports a build decision's identity, its closure date, and the model artifact's own construction state instead of making a claim about the work.
- artifact judged: `ontology/mental-models/ontology-manager/mental-model.md` (63 lines, as it now stands)
- evidence used: the artifact itself (mental-model.md, lines 1-63); the declared task as stated in the artifact's own header (line 11) and in the rejudge brief; the sibling build artifacts read for context only (build-report.md, extraction-log.md, source-map.md — not used as the standard)
- basis: the declared domain brain — the ontology-manager mental model's own "The expert's task" header (line 11): an ontology engineer in the Uschold & King / MOBMAS lineage who admits concepts, defines terms, admits relations and constraints, orders the work, judges adequacy, and handles a request the ontology cannot answer. No other domain brain is declared for this workspace; the framework brain is not used as the standard.

## Scope of judgement

Claims judged: **25**, all inside the three named load-bearing regions.

| Region | Lines | Claims |
|---|---|---|
| Cognitive Demands Table rows | 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29 | 11 |
| Integrated narrative paragraphs | 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53 | 11 |
| "How this model may and may not be used" bullets | 57, 58, 59 | 3 |

One further section exists in the file but falls outside the three named regions: the **Coverage note, lines 61-63**. It is reported below as a secondary observation, not counted in the 25.

Result: 22 of 25 on-task, 3 of 25 off-task.

## FAIL lines

### L23 — table row "Does this relation belong?"
The row's domain argument is sound and on-task: the three tests (named relation kinds carrying cardinality; needed-and-shared by the agents; relation between concepts vs. mapping between ontologies), and the ruling that relations and constraints are in scope. The off-task content is the build artifact inside the same cell:

- "the **TASK-013** concepts-only convention is superseded (**D5, closed 2026-09-28**)" — a build task-registry id, a build decision id, and that decision's closure date.
- "J14 provenance (no longer spent on relations; still live elsewhere) — K §4 (D5)" — the same build decision id re-entering as a judgment-criteria entry.

Why off-task: an ontology engineer deciding whether a relation belongs is deciding from the relation and the tests. They have no TASK-013, no D5, and no closure date in their world; the supersession of a prior convention is a fact about *this build's* record, not about the ontology. A true claim about the wrong subject — the build, not the work.

### L47 — narrative paragraph 1 (transition into "Whether a relation belongs")
The whole paragraph is a statement about the state of **this model as an artifact**, not about the ontology work:

- "the expert's handling of it was **part of the model rather than an omission from it**" — a claim about how the mental model was built and what it omits.
- "**It is now settled**" — a build-state claim about a decision reaching closure.
- "what survives is the *shape* of the handling, not the doubt" — commentary on the model's own construction, addressed to a reader of the document.

Why off-task: an ontology engineer would never say this. There is no ontology work in "this question was carried as a reasoning step rather than an answer in the model, and it is now settled". The domain-shaped noun ("one question in this domain") does not make the claim about the domain; the claim is about the document's build history. This is the same class of residue as the gate/verdict bookkeeping the rejudge says was removed, in narrative form.

### L49 — narrative paragraph 2 ("Whether a relation belongs")
The domain argument here is strong: which named kinds, cardinality, needed-and-shared, relation-vs-mapping, and why MOBMAS's "concepts and relations" endorsement is consistent across all three cases. Two sentences off-task:

- "(**D5, closed 2026-09-28**; the old convention stays on record as what this system used to do)" — build decision id plus closure date, plus a claim about the record of the record.
- "**The two errors are now mirror images**" — "now" is a build-relative timestamp; the mirror-image framing is a description of how the current build's state differs from the prior convention's state, not a standing fact about ontology practice.

Why off-task: same reason as L23 and L47. The error-pair is genuinely useful domain content, but it is anchored to a build event rather than to the tests, which is what would make it a claim about the work.

## Secondary observation (outside the named judged set)

### L61-63 — Coverage note
Not counted among the 25. Roughly half of it is build bookkeeping: "Twelve lines of work are **stopped, not filled** — see `extraction-log.md` X1-X12 and `build-report.md`, 'Gaps'", with X-numbers and a build-report cross-reference. The rest of the paragraph names real domain gaps (the borderline branch of the scope decision; the manager's missing authorisation procedure and missing failure behaviour; no arbitration procedure for a contested term; the unreproduced completeness-theorem and characterisation-theorem forms), which an ontology engineer would recognise. Judged on its own terms this section would also fail, on the bookkeeping scaffolding rather than on its domain content.

## What passed, and why (for the record)

- **No foreign-domain leakage.** Nothing from video editing, software testing, product management, or trading appears anywhere in the file. This was the specific thing I searched for and it is absent.
- **No generic-expert claims.** I tested each of the 25 for "would this fit any expert in any field". Every survivor is anchored in ontology-specific machinery: competency questions as the admission test and its refusal of unrequired extensions (L19); the three-valued include/exclude/borderline call against a requirements document, generality filter, and importance-plus-common-agreement conjunction (L20); suspension of an ambiguous word with neutral x1/x2/x3 labels and dictionary/thesaurus consultation (L21, L39); structure-not-behaviour as a hard scope line (L22); the three relation tests and the concept-relation vs. ontology-mapping distinction (L23); ordering by semantic overlap, middle-out, and the buyer/seller vs. legal-entity/agreement primary-secondary lesson (L24, L41); two-part adequacy — represent the question, characterise the answer — with completeness as a condition on the models (L25, L45); by-hand, numbered-step, design-time cross-check of ontology against behaviour model with no automated validator (L26, L59); the store/manager layer boundary and the two warranting reasons (L27, L51); normative definition, dictionary sense suspended, written twice for two audiences (L28); the formality continuum and situated-choice framing (L29, L53). None of these would be useless to an ontology engineer; none would be equally at home in an unrelated field.
- **L27 / L51 (the Ontology Manager row and narrative) are on-task, not project management and not helpful-assistant behaviour.** Both are about mediating access to a governed ontology inside a multi-agent system: relieving other agents of ontology reasoning and mapping, enforcing authorisation, the store-versus-manager layer split routing a request, four duties as a candidate list, inheritance plus an owed Role Model role, and direct access as the priced alternative. Request-handling is named in the declared task itself, and the closing sentence (L51) states plainly that the material supplies no authorisation procedure and no failure behaviour for an unanswered query — an admission about the ontology-governance job, not an offer to help.
- **L58 is borderline but passes.** It weighs which four-stage quartet (scoping / definitions / review / meta-ontology) is authoritative across the lineage. The evidentiary framing leans toward the source corpus rather than the work, but the stage set being weighed is the ontology method's own stage structure, and an ontology engineer in this lineage would recognise the question as theirs.

## Note for the acting agent

The FAIL is narrow and the fix is narrow. The domain body of this model is clean and recognisably about the declared task. What is left is build-record residue in three spots: drop the "TASK-013" and "(D5, closed 2026-09-28)" parentheticals from L23 and L49, keep the ruling they carry ("relations and constraints are in scope; the concepts-only convention is superseded") in plain domain terms, and either delete L47 or replace it with the domain content it gestures at — that a practitioner facing a question the sources do not settle suspends the ruling and surfaces the doubt. With those three edits I would expect a PASS on the next read.
