# Judge verdict — REJUDGE-2026-09-28 traceability

- judge: judge-traceability
- verdict: PASS
- reason: All 50 load-bearing claims in `mental-model.md` (63-line version as it now stands) land on a named, real line/range in a cited source; the three explicit line-number citations (pm.txt 9440-9456, pm.txt 9441-9442/9451-9452/9454-9455, pm.txt 9754-9756) and the p96.txt 902-904 citation all resolve and say what the model says they say.
- evidence used: the artifact (`ontology/mental-models/ontology-manager/mental-model.md`); the four declared fences — `gate-evidence/pm.txt`, `gate-evidence/p96.txt`, `ontology/intent/knowledge-base/SOURCES.md`, `ontology/mental-models/ontology-manager/source-map.md`; the three extracts routed by `source-map.md:13-16` (`uschold-gruninger-1996-method.md`, `uschold-king-moralee-zorgios-1998-enterprise.md`, `mobmas-tran-2005-ontology-model.md`), opened only to confirm the section mappings `source-map.md` declares.
- basis: the declared source basis of the ontology-manager model — MOBMAS (Tran 2005) via pm.txt, the 1996/1998 Uschold lineage via p96.txt and the extracts, and the knowledge-base index K = SOURCES.md, with `source-map.md` as the fence map.

## HEADLINE CLAIM (checked hard) — pm.txt 9440-9456: VERIFIED, all three cases present

The claim (mental-model.md:23 and :49) is that MOBMAS says "concepts and relations" in all three
of its cases, so the endorsement is consistent rather than a slip.

All three cases exist inside the cited range and each says it:

1. MAS Application case — cited pm.txt 9441-9442. Source reads: "they define all the concepts
   and relations that the agents need to know and share about the MAS application". ✓
2. Resource case A, processing application system — cited pm.txt 9451-9452. Source reads: "the
   corresponding Resource Application ontology captures all the concepts and relations that
   conceptualise the domains and tasks/services of the resource". ✓
3. Resource case B, information source — cited pm.txt 9454-9455. Source reads: "the corresponding
   Resource Application Ontology captures all the concepts and relations that conceptualise the
   information stored inside the resource". ✓

Structure confirmed: 9440 and 9448 are the two category bullets ("MAS Application ontologies" /
"Resource Application ontologies") and 9450 / 9453 are the two Resource sub-bullets, so 9440-9456
is exactly the span covering the MAS case plus both Resource cases. The model's finer-grained
per-case line numbers are each correct against the source. Corroborated by
`mobmas-tran-2005-ontology-model.md:56-65`, which carries case 1 verbatim and marks the two
Resource cases as elided in the extract — which is why the model cites pm.txt directly rather than
M §3 alone, and `source-map.md:74` records that gap as closed from the PDF.

## §6.2.4.2 OCL claim — pm.txt 9754-9756: VERIFIED

The claim (mental-model.md:23, :49) is that §6.2.4.2 adds OCL constraints.

Section attribution confirmed: pm.txt:9690 is the heading "6.2.4.2. Language for Ontology Model
Kind", and 9754-9756 falls inside it (the section runs to the 6.14/6.15 figures at 9759). Source
reads at 9754-9756: "If there are axioms, rules or other assertions that specify constraints on
ontological classes, attributes and relationships, these can be modelled by OCL. OCL constraints
are represented as notes in Ontology Diagrams." ✓

## p96.txt 902-904 (the overturn clause): VERIFIED

Cited at mental-model.md:24 for S18 ("review critically, keep overturns as history"). Source reads:
902 "5.3 Review" / 903-904 "Critically review definitions, revising as appropriate; where important
decisions were made overturning previous decisions, keep track of the changes as a set of historical
notes." ✓

## Explicit line-number claims: 3 checked, 3 resolve, 0 failures

There are no other line-number citations in the artifact. The model cites by section for everything
else, so each section citation was opened and confirmed to carry the claimed content.

- pm.txt 9440-9456 → resolves, carries all three cases (above)
- pm.txt 9441-9442 / 9451-9452 / 9454-9455 → resolve, each carries its case (above)
- pm.txt 9754-9756 → resolves, inside §6.2.4.2, carries the OCL sentence (above)
- p96.txt 902-904 → resolves, carries the overturn clause (above)

## Section-level claims sampled against the fences (all resolve, none contradict)

- pm.txt 9406-9409 — M §1: "This model kind is subject to ongoing refinement and verification
  throughout the development process of MOBMAS" — the quote at mental-model.md:13 is verbatim. ✓
- pm.txt 9412-9423 — M §2: four ontology types by level of generality; "only Application ontologies
  need to be defined and used" for software. Backs the generality filter (mental-model.md:20, :35). ✓
- pm.txt 9705-9707 — "Operations/methods of classes are not modelled because ontologies only
  capture the structure of concepts, not their behaviour" — J9 / D4 (mental-model.md:22, :35). ✓
- pm.txt 9710-9728 — Specialisation / Aggregation (with Composition) / Association; pm.txt 9731-9733
  — "Each relationship between concepts should be annotated with 'cardinality indicators'". Backs
  S28 and the "small named kinds ... carrying cardinality" claim (mental-model.md:23, :49). ✓
- pm.txt 9611 (§6.2.4.1.b "Specify ontological mappings") and 9745-9752 — backs "a relation between
  concepts or a mapping between ontologies ... a different question with a different
  representation". ✓
- pm.txt 11731-11779 (§6.4.4.3) — bidirectional check ("In the other way around, MAS Application
  ontologies ... can be used to verify Agent Plan Templates"), the directed order ("use the
  developed ontologies as inputs ... and examine the states and actions' parameters"), and
  "reciprocally and iteratively" — mental-model.md:26, S24/S25. ✓
- pm.txt 11783-11795 (§6.4.4.4) — "the developer should check each agent class' Belief Conceptualisation
  to confirm that it contains all those ontologies" — S9 per-agent holding check. ✓
- pm.txt 9814-9868 (§6.2.5) — two named reasons (relieve workload / ensure security by checking
  authorisation), the layer boundary ("low-level, simple reasoning ... provided by the underlying
  ontology servers" vs "a higher-level layer of services ... authorisation or complex
  ontology-related query processing"), the four duties under "Potential tasks ... and/or"
  (candidate list, notification optional in form), inheritance + fine-tuning + "the Role Model ...
  needs to be updated to add an 'Ontology Manager' role", and the direct-access alternative
  ("The advantage of this design is its simplicity" vs any agent accessing/changing) — mental-model.md:27, :51. ✓
- p96.txt 757-842 (§5.2.1 block) — re-work/overlap ordering, middle-out, bottom-up's four costs,
  top-down's "arbitrary high-level categories" and "missing the commonality inherent in the complex
  web of inter-connected concepts", the two-year out-of-date bottom-up case, the buyer/seller and
  legal-entity failure, and "Models which were not stable would be of limited use" — mental-model.md:24, :41. ✓
- p96.txt 758-769 — meta-ontology deferral and "must be determined before coding begins". ✓
- p96.txt 844-893 (§5.2.2) — the five-step ambiguous-term strip verbatim (suspend; define with few
  technical terms / agreed terms + dictionary, thesauri, glossaries; meaningless labels x1/x2/x3;
  determine which if any, usually one; choose a term avoiding the original), "the term itself gets
  in the way of a shared understanding", "recorded in notes against the definition",
  "avoid circularity", "necessary and sufficient as far as this is possible in natural language", and
  the two-layer wording decision — mental-model.md:21, :28, :39. ✓
- p96.txt 895-900 — kept informal for non-technical readers + technically precise meta-ontology
  primitives beside the code. ✓
- p96.txt 907-910 (§5.4) — "The main terms defined in the Enterprise Meta-Ontology were Entity,
  Relationship, Role, State of Affairs and Actor" — five main terms, Relationship among them
  (mental-model.md:49). ✓
- p96.txt 1061-1089 (§6.3) — "These solutions provide an informal intended semantics for the objects
  and relations that will later be included in the ontology", and the scenario-as-rationale-where-
  proposals-differ point — S1/S4. ✓
- p96.txt 1091-1144 (§6.4) — represent/characterise; "must determine whether the proposed extension
  is required or whether the competency questions can already be answered by existing ontologies";
  "for every object, attribute, relation, and axiom ... there should first be an informal competency
  question which requires" (the reverse direction); stratified-not-all-lookups; rationale and/or
  decomposition; "serve as constraints on what the ontology can be, rather than determining"; "There
  is no single ontology associated with a set of competency questions" — mental-model.md:19, :25, :45. ✓
- p96.txt 1157-1168 (§6.5.2) — "for every informal competency question, there must be objects,
  attributes, or relations ... which are intuitively required to answer the question" — backs the
  demand test cited at mental-model.md:19. ✓
- p96.txt 221-233 (§2.4.1) — "Four somewhat arbitrary points along what might be thought of as a
  continuum" — S35 / J-formality (mental-model.md:29, :53). ✓
- SOURCES.md:51 — "The check runs both ways ... A person does it, at numbered steps, at design time.
  There is no automated validator in MOBMAS." — J12, and the model's "no step here may assume one"
  (mental-model.md:26, :59). ✓
- SOURCES.md:55 — "Roles are elicited per project, not fixed ... MOBMAS supplies no fixed four-role
  roster" — S34. ✓
- SOURCES.md:118 (D2), :121 (D4), :227-243 (§6 the 1995 gap) — the four-stage-naming claim at
  mental-model.md:58, including that the 1995 quartet is corroborated-not-verified and the brief's
  1996 quartet does not match the 1996 paper. ✓
- SOURCES.md:125 + :133 — D5 "RESOLVED — relations and constraints are in scope" and the heading
  "D5 — closed 2026-09-28" — backs "(D5, closed 2026-09-28)" and "superseded, not deleted" at
  mental-model.md:23, :49. ✓
- SOURCES.md:77-80 — adaptation note ("Our specs should say we adapted the role, not that we are
  it") — mental-model.md:57. ✓
- source-map.md:4 — "four documents ... Two primary PDFs were additionally consulted" — the model's
  own header line 4. ✓
- The three extracts' section mappings (U96 §1-§8, U98 §2/§3/§4 = §1.5.1/§1.5.2/§1.5.3, M §1-§6)
  are the mappings source-map.md:14-16 declares, and each opened section carries the content the
  model attributes to it (U96 extract:31-39 situated choice + the four phases; :61-63 the three-valued
  call against a requirements document with notes kept; :173-174 equivalence ends the comparison;
  :199-201 extension must preserve the completeness theorems; U98 extract:54-56 the two-part
  admission criterion; :57-60 exclusion-is-not-prohibition; :66-68 + :81-90 one precise meaning,
  common usage vs ambiguity, no absolutely correct choices; :96-102 normative, interdependent,
  suspend the dictionary sense; M extract:29-31 the "ongoing refinement" quote; :37-47 the taxonomy;
  :56-65 the relations clause; :77-98 mappings, five of nine kinds, development finding missing
  concepts; item 15 at the end of §6 for the platform-provided OM).

## Findings

- Unresolvable line numbers: none.
- Line numbers resolving to text that does not say what is claimed: none.
- Out-of-fence observation, NOT counted as a traceability failure and NOT the basis of this
  verdict: mental-model.md:63 (Coverage note) describes X8 as "carried as reasoning plus a mandated
  surfacing step, not as an answer", which matches the stale prose at `extraction-log.md:165`
  ("the sources support the reasoning but not the answer for this system") but not the current X8
  row at `extraction-log.md:141`, which reads "**The material does settle it, and the owner did not
  have to.** D3 models the reasoning and **decides**: relations and constraints in scope". This is
  a claim about the build's own gap ledger rather than about the four declared fences, and the
  artifact's own lines 47 and 49 already carry the settled position, so it does not make the
  relation claim itself untraceable. It is reported here by line number for the accuracy judge: the
  coverage note's X8 sentence appears to have been left behind by the D5 closure. Every other X-ref
  in that note resolves: X4, X6, X7, X3, X11 all exist in `extraction-log.md:137-144`, and the
  X1-X12 range plus `build-report.md` "Gaps" (line 368) resolve as named.

## Count

- Load-bearing claims checked: 50
- Passed: 50
- Failed: 0
- Verdict: PASS
