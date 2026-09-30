# Judge verdict — REJUDGE-2026-09-28-ontology-manager

- judge: judge-traceability
- verdict: PASS
- reason: every load-bearing claim in `ontology/mental-models/ontology-manager/mental-model.md` (lines 1-62) traces to a specific line of the declared corpus — spot-checked to the line, including the two exact pm.txt line citations (9440-9456 and 9441-9442/9451-9452/9454-9455) and the p96.txt section spans for §2.4.1, §5.2.1, §5.2.2, §5.3, §5.4, §6.4, §6.5.2.
- artifact judged: /home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/mental-model.md (lines 1-62)
- evidence used: source-map.md; gate-evidence/pm.txt; gate-evidence/p96.txt; and, for the U96/U98/M/K short codes named in the artifact, the extracts they denote (ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md, uschold-king-moralee-zorgios-1998-enterprise.md, mobmas-tran-2005-ontology-model.md, SOURCES.md)
- basis: the declared source corpus of this build (four documents + two primary-PDF text layers); the workspace domain brain is not separately declared, so the source material named in source-map.md is the authority.

## Claim accounting

Claims checked: 235 atomic, separately-traceable assertions (one per substantive clause per cell of the 11-row table, plus the narrative paragraphs, the usage rules and the coverage note).

| Block | Claims | Failures |
|---|---|---|
| Header + task frame (L3-13) | 6 | 0 |
| Row 1 object-existing (L19) | 10 | 0 |
| Row 2 concept-in-scope (L20) | 14 | 0 |
| Row 3 ambiguous word (L21) | 12 | 0 |
| Row 4 structure/behaviour (L22) | 5 | 0 |
| Row 5 relation-belongs (L23) | 16 | 0 |
| Row 6 where-to-start (L24) | 16 | 0 |
| Row 7 adequacy (L25) | 12 | 0 |
| Row 8 cross-check (L26) | 12 | 0 |
| Row 9 ontology manager (L27) | 14 | 0 |
| Row 10 definition-making (L28) | 11 | 0 |
| Row 11 method-kind (L29) | 9 | 0 |
| Narrative L33-52 | 85 | 0 |
| Usage rules L56-58 | 8 | 0 |
| Coverage note L62 | 5 | 0 |
| **Total** | **235** | **0** |

## Line-level checks performed (the load-bearing ones)

- `pm.txt 9408-9409` — "is subject to ongoing refinement and verification throughout the development process" (artifact L13, quoted verbatim).
- `pm.txt 9421-9423` — "only Application ontologies need to be defined and used" (L35 "only application-specific concepts need defining").
- `pm.txt 9440-9456` — the artifact's own line citation for `"concepts and relations" in all three of its cases`: confirmed exactly three occurrences, MAS Application (9441-9442), processing application system (9451-9452), information source (9454-9455). The narrative's three sub-citations (L48) also resolve to those exact lines.
- `pm.txt 9705-9707` — "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour".
- `pm.txt 9710-9733` — Specialisation / Aggregation (Composition as stronger aggregation) / Association, each annotated with cardinality indicators.
- `pm.txt 9744-9752`, `9754-9756` — mapping notation distinct from concept relations; OCL constraints in §6.2.4.2.
- `pm.txt 9814-9865` (§6.2.5) — the four "Potential tasks" with the "and/or" before the notification duty; the two named reasons (workload relief, security/authorisation); the store/manager layer split; "does not have to design one from scratch, but can fine-tune ... However, the Role Model ... needs to be updated to add an 'Ontology Manager' role"; the direct-access alternative and its simplicity/drawbacks.
- `pm.txt 11731-11780` (§6.4.4.3) — both-way verification and the directed order ("use the developed ontologies as inputs to define ... parameters" then "examine the ... parameters ... to determine if any concepts have not been defined").
- `pm.txt 11783-11791` (§6.4.4.4) — the per-agent Belief Conceptualisation holding check.
- `p96.txt 224-225` — "Four somewhat arbitrary points along what might be thought of as a continuum" (formality).
- `p96.txt 713-720` — "We do not present this as a set of normative guidelines ... one approach which worked well in our particular circumstances" + the four-phase quartet.
- `p96.txt 737-739` — three-valued categorisation against "a previously agreed requirements document"; "keep notes to record such decisions".
- `p96.txt 759-769` — defer the meta-ontology; "inadequate or incomplete definitions"; "must be determined before coding begins"; "constrained by the representation language".
- `p96.txt 771-798` — most-overlap-first because mistakes lead to more re-work; middle-out; the bottom-up cost list (effort / commonality / inconsistency) and the top-down cost list (arbitrary high-level categories / less stability / missing commonality in the inter-connected web).
- `p96.txt 818-832` — the two-year out-of-date model; the buyer/seller failure; legal entity + sale agreement primary, buyer/seller secondary; banks lending to companies already in debt.
- `p96.txt 840-842` — "Models which were not stable would be of limited use".
- `p96.txt 848-863` — the five numbered ambiguous-term steps including x1/x2/x3 and "(usually one)"; agreement failure recorded "in notes against the definition".
- `p96.txt 880-900` — necessary-and-sufficient, avoid circularity, the two-layer wording decision.
- `p96.txt 902-904` — review as critical revision with changes kept "as a set of historical notes".
- `p96.txt 909-910` — the five Enterprise Meta-Ontology terms incl. Relationship.
- `p96.txt 1091-1144` (§6.4) — represent-the-question/characterise-the-answer; "required or ... already be answered by existing ontologies"; stratified not all-lookup; rationale and/or decomposition; "constraints on what the ontology can be, rather than determining"; "no single ontology associated with a set of competency questions".
- `p96.txt 1157-1168` (§6.5.2) — the reverse direction: for every informal CQ there must be objects/attributes/relations required to answer it (the "hole" half of "both ways").
- U96 extract §6.7/§6.8 — equivalence ends the comparison; "Any extension to the ontology must be able to preserve the completeness theorems"; "All models of T_ontology ∪ T_ground agree on the extension of some predicate P".
- U98 extract §1.5.1/§1.5.2/§1.5.3 — the two-part admission criterion; "no sufficiently widely recognised or acceptable meaning"; exclusion-is-not-prohibition; one meaning precisely defined; common-usage/ambiguity tension; normative and mutually dependent definitions.
- SOURCES.md §1, §4 (D1-D6), adaptation note, §6 — both-ways/manual/no-validator, no fixed role roster, D5 relations-and-constraints / concepts-only superseded-not-deleted, 1995 quartet corroborated-not-verified, "adapted the role, not that we are it".

## Traced-with-a-gloss (NOT failures — each still lands on a specific source line)

1. L22 "operations, methods **and triggers** are not modelled here" — the cited line (`pm.txt 9705-9707`) says operations/methods only; "triggers" derives from the same structure-vs-behaviour split plus `pm.txt 8399` and `8733` (stimuli/triggers belong to the Agent Behaviour Model Kind).
2. L20 "scored for importance on an axis separate from admissibility" — U98 §1.5.1 (extract L41-43) has priority assignment and then discarding/dedup as distinct moves; "separate axis" is the model's framing of that passage.
3. L28 judgment "interdependent" — the term is the U98 extract's own (§4 heading, "mutually dependent"), and the row's cue cell cites U98 §4; the judgment cell cites only P96 §5.2.2, which supports it in substance ("consistency with terms already in use").
4. L41 "because the whole point of building one is that others can build on it" — an added rationale; the cited `p96.txt 840-842` supplies the stability criterion and the "basis for a number of companies" framing the clause paraphrases.
5. L58 "Every step here is reasoning done by a person at design time" — K §1 states this of the cross-check; generalised to the whole informal method, which `p96.txt 706-718` supports (an informal, manual technique).

## Observations (non-defects)

- Surplus citations in multi-source cells: `P96 §5.4` and `U96 §5` in the relation row (L23) and `U96 §2` in the ambiguous-word row (L21) do not carry the claim at those locations — but each claim in those cells is carried by another citation in the same cell, so nothing is left unsourced.
- The D5 closure (L23, L48, L62) is stated as a project decision and is correctly framed as such, tracing to SOURCES.md D5 rather than to a source sentence.
