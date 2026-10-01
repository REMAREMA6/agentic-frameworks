# Source Map — ontology-manager

- Subject: `ontology-manager`
- Source: four documents, listed under "Sources" below (three verbatim extracts + the knowledge-base index). Two primary PDFs were additionally consulted to close passages the extracts left open or elide; every PDF-derived pointer cites the PDF's own section number.
- Phase: P1 Understand
- Build date: 2026-09-27
- **Gate status: NOT APPLICABLE — context, not admission-set items.** The gate run of 2026-09-27 gated the 154 admission-set items (E1–E64, C1–C20, S1–S35, D1–D10, J1–J14, and the 11 cognitive demands) and did **not** gate M1–M15, which are source-cited context rather than expert cognition. The prior `NOT RUN` header was accurate when written; it is replaced here because the gate never applied to these entries, not because it passed. See `build-report.md`, "Gate results".

## Sources (with what each is authoritative for)

| Ref | Document | Authority in this build |
|---|---|---|
| **K** | `ontology/intent/knowledge-base/SOURCES.md` | The index. Constrains what may be claimed: discrepancy table §4 (D1–D6), exclusions §5, the 1995 gap §6. Also records verbatim material already verified from the MOBMAS PDF (§6.2.5 Ontology Manager; §6.4.4.3 drift control). |
| **U96** | `ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md` | Uschold & Grüninger (1996), KER 11(2):93–136 — the method paper. Informal method (§5) and formal method (§6). |
| **U98** | `ontology/intent/knowledge-base/extracts/uschold-king-moralee-zorgios-1998-enterprise.md` | Uschold, King, Moralee & Zorgios (1998), KER 13(1):31–89 — the applied case study. §1.5.1 scope, §1.5.2 choosing terms, §1.5.3 definitions. |
| **M** | `ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md` | Tran (2005) MOBMAS thesis — the Ontology Model Kind, the four-type taxonomy, MAS vs Resource Application ontologies, the "concepts and relations" clause, ch. 7.2.3 item 15. |

PDFs consulted (permitted to verify load-bearing passages the extracts leave open or elide; cited by the PDF's own section number):

- `ontology/intent/knowledge-base/uschold-king/uschold-gruninger-1996-ker.pdf` — §2.4.1, §3.3.1 + Fig. 3, §5.1, §5.2.1, §5.2.2, §5.3, §5.4, §6.4 + Fig. 6, §6.5.2, §6.6.
- `ontology/intent/knowledge-base/mobmas/mobmas-tran-2005-thesis.pdf` — §6.2.4 (relation types, structure-not-behaviour, cardinality, mapping notation, Resource Application ontology cases), §6.2.5 (full Ontology Manager passage), §6.4.4.3 (both developer actions), §6.4.4.4 (Belief Conceptualisation check).

## The expert and their task (map frame — source-cited context, not a gated cognition item)

The expert is a practitioner who **builds and governs a formal conceptual model for a system**: an ontology engineer in the Uschold & King / MOBMAS lineage. The decisions the material shows this person making are: whether a concept is in scope; whether a word is ambiguous enough to suspend; whether a claim is structure or behaviour; whether a relation belongs; what justifies an object existing; and what an Ontology Manager is for and how it should answer.

Task frame, source-cited:

- The ontology's purpose is to let a system's parts share conceptual knowledge so they can operate and communicate (M §3, quoting MOBMAS §6.2.4: MAS Application ontologies equip agents with "(the same) conceptual knowledge of their application, thereby being able to operate and communicate with each other").
- In this lineage the ontology is one work product among others, produced inside a development methodology and cross-checked against the models that use it (M §4, §5; M §2 on only Application ontologies being needed for software).
- The work is judged as it is built and afterwards, and the artifact is never finished: the Ontology Model Kind "is subject to ongoing refinement and verification throughout the development process" (M §1, quoting MOBMAS §6.2.4).

## What the material covers

| Area | Where | Notes |
|---|---|---|
| The method as a situated choice, not a standard | U96 §1 (§5 opening) | The informal method is offered as "one approach which worked well in our particular circumstances"; §6 is "better suited to a different set of circumstances". |
| The informal method's own four phases | U96 §1, §2, §3 | scoping, producing definitions, review, development of a meta-ontology. All four have content in the material (U96 PDF §5.1–§5.4) — the extract only carries §5.1–§5.2.1. |
| Scoping: brainstorming, grouping, three-valued categorisation, cross-references | U96 §2 | |
| Producing definitions as "the main work" | U96 §3 | |
| The ambiguous-term procedure | U96 PDF §5.2.2 | Not in the extract. Five numbered steps, incl. the neutral-label technique. |
| The six definition guidelines and the two-layer wording decision | U96 PDF §5.2.2 | Not in the extract. |
| Middle-out, and the cost of bottom-up and top-down | U96 PDF §5.2.1 | Not in the extract. Includes the buyer/seller role failure case. |
| Deferring the meta-ontology, with a hard boundary before coding | U96 §3; U96 PDF §5.2.1 | |
| Review as critical revision with a change history | U96 PDF §5.3 | Not in the extract. |
| The formal six-step method, motivating scenarios, competency questions, completeness theorems | U96 §4–§8 | The four completeness-theorem forms are **not** reproducible from the text layer. |
| Competency questions constrain the design space; no single ontology answers a set of CQs | U96 PDF §6.4 | Not in the extract. |
| Applied scope decisions: priorities, discarding, dedup, the two-part admission criterion, exclusion-is-not-prohibition | U98 §2 | |
| Choosing terms: one meaning, the two criteria, four dispositions, no correct choices, proposal not decree | U98 §3 | |
| Definitions as normative, interdependent, requiring suspended dictionary preconceptions | U98 §4 | |
| Basic vs specific concepts | U98 §4; U96 PDF §5.2.1 | The 1998 extract truncates; the 1996 paper carries the fuller treatment. |
| MOBMAS's four-type taxonomy; only Application ontologies for software | M §2 | |
| MAS vs Resource Application ontologies, the "concepts and relations" clause, contingency and holding | M §3; M PDF §6.2.4 | |
| What the source means by "relations": three named types, cardinality, structure-not-behaviour | M PDF §6.2.4 | **Not in the extract.** Load-bearing for D5. |
| Mappings between ontologies as a distinct category | M §4; M PDF §6.2.4; M §6 item 14 | |
| The model kind is never finished; ontology integrated into five of nine model kinds | M §1, §4 | |
| Bidirectional cross-check with the behaviour model; the two developer actions; manual, no automated validator | K §1; M PDF §6.4.4.3 | |
| Development as a source of missing concepts | M §5 | |
| Per-agent holding check (Belief Conceptualisation) | M PDF §6.4.4.4 "Verify Agent Behaviour Model against Agent Class Model" — pm.txt 11783-11791: "the developer should check each agent class' Belief Conceptualisation to confirm that it contains all those ontologies" | Not in the extract; located in the text layer. **Checked 2026-09-28 and left as §6.4.4.4.** A gate pass proposed §6.4.1.1.a (pm.txt 10885) instead, and that change was briefly applied here and then reverted: §6.4.1.1.a *identifies* which ontologies a class commits to, §6.4.4.4 *verifies* each class's Belief Conceptualisation. S9 is a check, so §6.4.4.4 is the correct section. The model's own citation was right throughout. |
| The Ontology Manager: exclusive control, the duties, the reasons, the layer boundary, the direct-access alternative, inheritance | K §1; M PDF §6.2.5; M §6 item 15 | The extract carries only item 15; §6.2.5 itself is **not** in the extract and was verified in the PDF. |
| Roles elicited per project, no fixed roster | K §1; K §4 D1 | |
| Our adaptation is an adaptation, not an identity | K "Note on our own adaptation" | |

## What the material does **not** cover (each becomes a recorded gap, not an invention)

- The four completeness-theorem forms (glyph layer unreliable) — U96 §8 transcriber's note.
- Characterisation theorems: named as method step 6, no content anywhere in the material.
- Any procedure for the "borderline case" category — U96 §2 names the category and stops.
- Any ontology maintenance, versioning or change-control procedure — M §1 says "ongoing refinement", nothing says how.
- How the Ontology Manager decides authorisation, or what it does when it cannot answer.
- Any arbitration procedure for disagreement about a term.
- What the "previously agreed requirements document" (U96 §2) contains or how it is produced.
- The 1995 paper itself — not obtained; the 1995 four-stage names are corroborated, not verified (K §4 D4, §6).
- The Resource Application ontology "two cases" — elided in the extract, **closed** from the PDF (M PDF §6.2.4).
- The basic/specific concept treatment — truncated in the U98 extract, **closed** from the 1996 PDF (§5.2.1).

## Map entries (gated items — the decision surface the material actually shows)

| ID | Entry | Source |
|---|---|---|
| M1 | The expert's first move on any candidate object is to ask what **demand** it answers, not whether it seems plausible: the object is justified by the questions arising from the applications. | U96 §4 (§6.2) |
| M2 | Inclusion is a **three-valued** judgement taken early, against a requirements document, and written down. | U96 §2 (§5.1) |
| M3 | The expert's central word-level problem is a term that is common in the domain but has no agreed single sense; the material supplies an actual five-step procedure for it, not merely a caution. | U98 §3; U96 PDF §5.2.2 |
| M4 | The expert treats **ambiguity as a property of the word, not of the concept** — one word may hide several distinct concepts, and the word is suspended while the concepts are sorted out. | U96 PDF §5.2.2 |
| M5 | A proposal is rejected when the questions it answers **can already be answered by existing ontologies**. | U96 §6 (§6.4) |
| M6 | Sequencing is governed by **re-work**: the areas with the most semantic overlap go first, and work proceeds middle-out. | U96 §2, §3; U96 PDF §5.2.1 |
| M7 | "Basic" is a judgement the expert expects broadly shared, not a private or expert-relative one. | U96 PDF §5.2.1; U98 §4 |
| M8 | The expert accepts that there is **no correct answer** to a term choice and presents the terminology as a standard for comparison, not a decree. | U98 §3; U96 PDF §6.4 |
| M9 | The ontology's scope line is **structure, not behaviour** — operations and methods are not modelled because the ontology captures the structure of concepts. | M PDF §6.2.4 |
| M10 | What the source means by "relations" is a small named set — specialisation, aggregation/composition, association — each carrying cardinality indicators. | M PDF §6.2.4 |
| M11 | The relation/mapping question is **live and decided for this system**: MOBMAS says "concepts **and relations**" in all three of its cases, and §6.2.4.2 adds OCL constraints. Relations and constraints are in scope; the concepts-only convention is superseded (D5, closed 2026-09-28). | M §3; M PDF §6.2.4; K §4 D5 |
| M12 | In this lineage the ontology is a **live, cross-checked, standing state**: never finished, integrated into five of nine model kinds, checked both ways against the behaviour model by a person at design time, with no automated validator. | M §1, §4, §5; K §1; M PDF §6.4.4.3 |
| M13 | An Ontology Manager is warranted by two named reasons — workload relief and authorisation — and a real architecture alternative exists (direct access) with its own stated advantage and drawbacks. | M PDF §6.2.5; K §1 |
| M14 | The manager's duties are a **candidate list** ("Potential tasks… and/or"), routed across a layer boundary: low-level maintenance at the store, authorisation and complex queries at the manager. | M PDF §6.2.5 |
| M15 | The manager is normally **inherited and fine-tuned**, not built from scratch — but the Role Model is still owed an "Ontology Manager" role. | M PDF §6.2.5; M §6 item 15; K §4 D6 |

## Standing constraints this map places on every later phase

1. **No repo artifacts.** `ontology/ontology.yaml`, `ontology/permanent-rules.md`, `openspec/specs/ontology/spec.md` and the agent definition at `~/.config/opencode/agent/ontology-manager.md` are excluded as source material (K §5; task ruling 15). Not read, not quoted. If a needed thing lives only there, it is a gap.
2. **No four-stage cue on an unverified name.** The 1996 paper's own §5 quartet *is* primary-verified in U96 §1 and may be used as that paper's names. The 1995 quartet (identification/construction/evaluation/documentation) is corroborated only (K §4 D4, §6) and the brief's 1996 quartet (purpose/building/evaluating/documenting) is a secondary rendering that does not match the 1996 paper (K §4 D2). Neither may be presented as settled.
3. **D5 is modelled and now decided; the old convention is on record.** Relations and constraints are in scope (K §4 D5, closed 2026-09-28, by the owner's ruling 42). The TASK-013 concepts-only convention is **superseded, not deleted** — it remains readable as what this system used to do, so no later reader has to rediscover it.
4. **Citation hygiene.** Where our system diverges from a source, the model must say *adapted*, not *is* (K, "Note on our own adaptation"). **On relations this is now spent** — the source's position and ours coincide, which is why the D5 question closed. The rule stands for every other divergence. And the failure it was written to catch has a second form: **a citation that is present is not a citation that supports, and a citation that refutes is not support either** (`fence-rule.md`).
