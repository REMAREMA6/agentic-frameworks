# Judge verdict — FINAL-2 judge-traceability (ontology-manager/mental-model.md)

- judge: judge-traceability
- verdict: PASS
- question: does the assembled artifact trace to specific lines of its cited sources?

Abbreviation key used throughout: **U96** = extract `uschold-gruninger-1996-method.md` (its §N = paper §);
**P96** = `p96.txt` (paper text layer); **U98** = extract `uschold-king-moralee-zorgios-1998-enterprise.md`;
**M** = extract `mobmas-tran-2005-ontology-model.md`; **PM** = `pm.txt` (thesis text layer); **K** = `SOURCES.md`.
All line numbers are line numbers in those six files as they now stand.

The two items the brief flags as rewritten — the relation demand row (CD5, line 24) and the integrated
narrative (lines 32–54) — were traced claim by claim from scratch. Both trace. I did not read, and do not
rely on, the superseded holistic pass.

## Claim-by-claim trace

### Pointer resolution (checked first, because a wrong pointer invalidates every claim beneath it)

Every inline section pointer in the artifact resolves to the section it names. Spot-verified anchors:

| Pointer as written | Resolves to | Correct? |
|---|---|---|
| U96 §1 (§5) | U96 27–42 — four informal phases, "not normative… one approach which worked well in our particular circumstances" | yes |
| U96 §2 (§5.1) | U96 44–68 — brainstorming + grouping, include/exclude/borderline, requirements document, keep notes, group synonyms | yes |
| U96 §3 | U96 70–81 — §5.2 / §5.2.1 "Initially, do not commit to any particular meta-ontology" | yes |
| U96 §5 (§6.3) | U96 121–136 — motivating scenarios, intended semantics for objects and relations, rationale for rival proposals | yes |
| U96 §6 (§6.4) | U96 138–167 — informal competency questions, demand, required-vs-already-answered, stratification, rationale/decomposition, Figure 6 | yes |
| U96 §7 (§6.7) | U96 169–180 — equivalence "any comparison must use other criteria"; core/extensions | yes |
| U96 §8 (§6.8) | U96 182–201 — completeness-theorem forms; "All models of T_ontology ∪ T_ground agree on the extension of some predicate P"; extension must preserve them | yes |
| P96 §2.4.1 | P96 221–233 — four "somewhat arbitrary points along… a continuum" | yes |
| P96 §5.2.1 | P96 757–843 — work areas, middle-out terms, top-down/bottom-up effects, buyer/seller, stability | yes |
| P96 §5.2.2 | P96 844–900 — reaching agreement, five-step strip, guidelines, two-layer wording | yes |
| P96 §5.3 / §5.4 | P96 902–904 (Review, keep overturns as history) / 907–910 (Meta-ontology, five main terms) | yes |
| P96 §6.4 | P96 1091–1144 | yes |
| P96 §6.5.2 | P96 1157–1168 — "for every informal competency question, there must be objects… required to answer the question" | yes |
| U98 §2 (§1.5.1) | U98 31–60 | yes |
| U98 §3 (§1.5.2) | U98 62–90 | yes |
| U98 §4 (§1.5.3) | U98 92–110 | yes |
| M §1–§6 | M 25–31 / 33–47 / 49–71 / 73–79 / 91–104 / 106–123 | yes |
| PM §6.2.4 | PM 9406–9481 (so the "need to know and share" line at 9441–9442 is inside it) | yes |
| PM §6.2.5 | PM 9814–9865 | yes |
| PM §6.4.4.3 | PM 11731–11780 ("Verify Agent Behaviour Model against Ontology Model") | yes — and distinct from 6.4.4.4 |
| PM §6.4.4.4 | PM 11783–11791 ("…against Agent Class Model", check *each agent class' Belief Conceptualisation*) | yes |
| K §1 / §4 / §6 | K 16–57 / 115–130 / 151–162; adaptation note K 77–79 | yes |

No pointer resolves to the wrong section. The U96 §N → paper § parentheticals (which the extract flags as
restored from a mis-sorting text layer) are internally consistent everywhere they appear.

### CD1 — "What justifies this object existing at all" (line 20)
- "admitted only when a competency question *requires* it" → P96 1103–1106 ("for every object, attribute,
  relation, and axiom… there should first be an informal competency question which requires the objects"),
  and P96 1092–1093 ("a set of queries will arise which place demands on an underlying ontology").
- "the test runs both ways… a question with no covering object is a hole just as an object with no demand
  is surplus" → the two directions are two separate sentences in the paper: question→object at P96
  1163–1165 (§6.5.2, which the row cites) and object→question at P96 1103–1106 (§6.4, cited as U96 §6).
  J1's pointer "U96 §6, P96 §6.5.2" names exactly these two. Traces.
- "An extension that existing ontologies can already answer is refused however well made it is" → P96
  1100–1102 ("the evaluation must determine whether the proposed extension is required or whether the
  competency questions can already be answered by existing ontologies"). The criterion J2 "necessity not
  quality" is the same line. Traces.
- S1 → P96 1081–1084 (solutions "provide an informal intended semantics for the objects and relations"),
  plus methodology step 1 at P96 1050. S3 → P96 1100–1102, 1105–1106. S4 → P96 1085–1088 ("particularly in
  cases when there are different objects in different proposals"). D8 → P96 1100–1102, 1237–1243
  (core/extensions), 1256–1258 (extension must preserve the completeness theorems).

### CD2 — "Is this concept in scope?" (line 21)
- "three-valued call… include, exclude, or borderline" → U96 61 / P96 737–738. "against a requirements
  document" → U96 62 / P96 738. Both in the cited U96 §2. Traces.
- "filtered first by level of generality… only application-specific concepts need defining" → M 37–47
  (PM 9412–9423, "In the context of software system development, only Application ontologies need to be
  defined and used"). S7's pointer M §2 is correct. Traces.
- "scored for importance on an axis separate from admissibility" → U98 41–42 (priorities indicating
  importance) read against U98 54–56 (the ultimate criterion). Two distinct steps in the source; the
  "separate axis" phrasing is the artifact's reading, but both halves are at the cited lines.
- "The admission test has two conjunctive halves: sufficient importance, and capacity for common
  agreement" → U98 54–56 verbatim ("sufficiently important… and be capable of a common agreement on their
  meaning"). J3 traces exactly.
- "The agreement half is what removes the ubiquitous words" / narrative "A word with no widely recognised
  or acceptable meaning is not in the ontology — but exclusion is not prohibition… tied to the shared
  terms" → U98 57–60. Traces, including the not-a-ban half.
- S6 → U96 64 ("group similar terms and potential synonyms") + U98 42–43 ("duplicates (i.e. nearly
  synonymous terms) were removed"). S9 "holding checked per agent" → PM 11788–11791 (§6.4.4.4, "the
  developer should check each agent class' Belief Conceptualisation"). S10 → U96 63 / P96 739 ("keep notes
  to record such decisions"). J10 "what agents need to know and share" → M 56–58 = PM 9441–9442. Traces.

### CD3 — "Is this word ambiguous enough to set aside?" (line 22)
- "suspends the word, defines each candidate concept in already-agreed vocabulary, labels them neutrally
  x1/x2/x3, decides which (if any) earns a place, chooses a fresh name" → P96 853–863, the numbered
  five-step list, including "meaningless labels such as x1, x2, x3" (858–859), "usually one" (860–861),
  "ideally avoiding the original ambiguous term" (862–863). S5 traces step for step.
- S11 "where agreement fails, note it against the definition and move on" → P96 848–849 ("This was
  recorded in notes against the definition"). Traces.
- "A word qualifies only if it can carry one precisely defined meaning" → U98 67–68. J4's second half
  "common usage vs ambiguity" → U98 81–83 ("conform to common usage and to avoid ambiguity"). Traces.
- Narrative "the word itself is in the way of a shared understanding" → P96 850–851, near-verbatim.
- Narrative "as few technical terms as possible or only those whose meaning is agreed, consulting
  dictionaries, thesauri and glossaries" → P96 855–857. Traces.

### CD4 — "Is this content structure or behaviour?" (line 23)
- "the ontology captures the structure of concepts, not their behaviour, so operations, methods… are not
  modelled" → PM 9705–9707 ("Operations/methods of classes are not modelled because ontologies only
  capture the structure of concepts, not their behaviour"). The cited section (PM §6.2.4) is correct.
  **But see Defect (b) for "triggers", and (a) for "applied first".** This is the row the artifact itself
  flags as failed and escalated; my residual findings confirm that flag rather than contradict it.

### CD5 — "Does this relation belong?" (line 24) — the rewritten row
- "one of the small named kinds (specialisation, aggregation/composition, association) carrying
  cardinality" → PM 9710–9733: Specialisation 9712, Aggregation 9715, Composition 9719–9721, Association
  9722–9728, and "Each relationship between concepts should be annotated with 'cardinality indicators'" at
  9731–9733 (the exact sentence the artifact quotes at line 79). Traces to PM §6.2.4 as cited.
- "is it needed-and-shared by the agents" → M 56–58 = PM 9441–9442 ("they define all the concepts and
  relations that the agents need to know and share"), plus the purpose clause at M 58–61 ("thereby being
  able to operate and communicate with each other"), which carries the narrative's "in order to operate and
  communicate". M §3 is the right pointer. Traces.
- "is this a relation between concepts or a mapping between ontologies… a different question with a
  different representation" → concept-relations are represented as relationships between classes, PM
  9702–9704; mappings get their own separately notated construct, PM 9744–9750 ("extending the
  'dependency relationship' of UML… marked with a keyword stating the semantic correspondence"). Both
  inside PM §6.2.4 as cited. Traces.
- "MOBMAS says 'concepts and relations'" → M 57 (one line) and K 125. The artifact's repair note is exactly
  right: in the thesis text layer the phrase occurs at PM 9441–9442 (MAS case, inside the fence) and
  again at PM 9451–9452 and PM 9454–9455 (the two Resource cases, past the fence that opens at 9448, and
  elided in the extract at M 64–65 by a transcriber's bracket). I verified both halves of that note.
- "this system is concepts-only by a deliberate decision recorded as unresolved" → K 125, whose status cell
  reads "**divergence, deliberate, unresolved**". Exact. Traces.
- "admitting on the strength of MOBMAS's endorsement is the exact misreading the knowledge base warns
  against" / J14 provenance → K 128–130 ("The KB records it so a later reader does not read MOBMAS's
  endorsement of relations as endorsement of *our* relations"). Exact. Traces.
- S30 "surface the divergence rather than resolving it" → K 117 ("Recorded, not fixed. The ontology is not
  touched by this task.") together with 128–130. Traces, if thinly: no line prescribes the *expert's
  procedure*, but the KB's own posture is the line.
- Narrative "the 1996 lineage supplies intended semantics for objects and relations" → P96 1082–1084
  (U96 129–130), cited as U96 §5. Traces.
- Narrative "its own Enterprise Meta-Ontology counted Relationship among its five main terms" → P96
  907–910 ("Entity, Relationship, Role, State of Affairs and Actor"). Traces.
- **Disclosed inference (not a defect of concealment):** "refusing by our own convention without saying so
  is the same error inverted" rests on no line — the artifact says so itself at line 80 ("the source does
  not state"), and at line 79 correctly notes K warns in one direction only. Recorded under (a) below.

### CD6 — "Where do we start…" (line 25) and CD8 — "What is the cross-check?" (line 27)
- overlap ordering, "mistakes there propagate" → U96 66–68 / P96 771–773 ("most semantic overlap… mistakes
  lead to more re-work"). Middle-out → P96 774–779. Bottom-up two years out of date → P96 819–820.
  Top-down arbitrary categories + instability + missing commonality in the web → P96 794–798. Buyer/seller
  and "banks lend money to companies already in debt" → P96 821–830. "a model that is not stable is of
  limited use" → P96 840–842. J6/J7/J8 all at P96 §5.2.1 as cited.
- meta-ontology deferral, "committing constrains thinking toward definitions that are inadequate or
  incomplete… must be redone" → P96 759–761; "settled before coding begins, constrained by the
  representation language" → P96 767–769. Pointer U96 §3 is correct (U96 77–81 carries the same sentence).
- S18 "review critically, keep overturns as history" → P96 902–904. Pointer P96 §5.3 is correct.
- **S16 is stronger than its line** (see (d)): P96 825–830 states the role/primary-concept point as the
  *root of a top-down failure*; the artifact recasts it as a pre-admission test ("test role versus primary
  concept before admitting"). The material is at the cited line; the operationalisation is not.
- CD8 "the two directions answer different questions" → PM 11740–11743 (both directions stated) with the
  two named contents at PM 11746–11752 (datatypes must have been defined → behaviour resting on undefined
  concepts) and PM 11778–11780 (undefined concepts → holes in the ontology). Traces.
- "directed: define the parameters from the ontologies first, *then* go looking for what the ontologies do
  not cover" → PM 11774–11780, an explicit two-bullet sequence in that order. This is the tightest trace in
  the artifact: the source's own bullet order is the claimed procedure.
- "by a person, by hand, at numbered steps, at design time… expected to iterate… no automated validator" →
  K 49–51 ("The check runs both ways… and **iteratively**. A person does it, at numbered steps, at design
  time. **There is no automated validator in MOBMAS.**") and PM 11774 ("reciprocally and iteratively").
- S26 "treat the other models as a source of missing concepts" → M 93–98 and M 100–104 ("validate the
  formulated messages against the ontologies in the Ontology Model and vice versa"). M §5 (ch. 7) is the
  right pointer. Traces.

### CD7 — "Are we done?" (line 26)
- "represent the question in its terminology and characterise the answer with its axioms" → P96 1094–1095,
  near-verbatim. Stratified, not all lookups → P96 1107–1110. "each question carrying a rationale and/or a
  decomposition" → P96 1136–1138. All inside P96 §6.4 as cited.
- "completeness means the answer is **determined** — all models agree on the extension of a predicate" →
  U96 196–197 / P96 1255 ("All models of T_ontology ∪ T_ground agree on the extension of some predicate
  P"). The definition traces; the trailing "not that it is true" is a clarifying contrast the paper never
  draws, but it adds no claim the line contradicts (see (d)).
- S21 equivalence ends the comparison → P96 1235–1236, carried in the extract at U96 173–174, so the row's
  "U96 §7" pointer is correct. S22 extension preserves the theorems → U96 199–201 / P96 1256–1258.
- J13 "constrains, it does not determine" → P96 1139–1142, near-verbatim ("serve as constraints on what the
  ontology can be, rather than determining a particular design"). Narrative's "there is no single ontology
  for a set of questions" → P96 1142–1143. Narrative's applied-case counterpart "no absolutely correct
  choices for terms, only the result of careful judgement" → U98 82–84. Traces.

### CD9 — "What is an Ontology Manager for?" (line 28)
- "two named reasons — relieves the other agents of ontology reasoning and mapping, and enforces
  authorisation" → PM 9842–9845, exactly two reasons in two clauses. Traces.
- "the store does low-level simple reasoning and maintenance; the manager does authorisation and complex
  query processing" → PM 9846–9849, near-verbatim. J11 "the layer test" is the same passage. Traces.
- "Its four duties are a candidate list, not a specification" → PM 9832 ("**Potential** tasks of the
  'Ontology Manager' agent are:"), and "the notification duty is optional in form" → the "and/or" at
  PM 9836–9837 governing the fourth. Traces, including the optionality.
- "normally inherited and fine-tuned rather than built — but the Role Model is still owed its role" → PM
  9852–9857 ("generally provided by the implementation framework… does not have to design one from
  scratch, but can fine-tune… **However, the Role Model of the target MAS needs to be updated to add an
  'Ontology Manager' role**"); M 112–117 (item 15) and K 126 (D6) are the same fact. Traces.
- "direct access is simpler, at the price of unauthorised access and change and duplicated effort" → PM
  9860–9865 ("The advantage of this design is its simplicity. However… any agent can access or change the
  ontologies… the agents have to perform all the reasoning and mapping activities"). Traces.
- S34 "no fixed roster to appeal to" → K 55 and K 121 (D1). Pointer "K §4 (D1, D6)" covers it. Traces.
- "no procedure for deciding authorisation or any behaviour for a query the manager cannot answer" → a
  negative claim, and it holds: PM 9814–9865 names authorisation only as a benefit (9844–9845) with no
  procedure, and contains no failure branch for an unanswered query; K 27–57 is the same. Verified rather
  than assumed.

### CD10 — "How is the definition itself made?" (line 29)
- "normative, not descriptive… settles how a limited set of terms may be used in relation to each other" →
  U98 96–98, near-verbatim. "judged only in company with its siblings, which means suspending the dictionary
  sense" → U98 99–102. Traces.
- J5 "necessary-and-sufficient, non-circular, interdependent" → P96 888–892 (circularity; "intended to be
  necessary and sufficient as far as this is possible in natural language"; clarification as separate notes),
  885–887 (relationship with similar terms), 893 (examples), 881 (as precise as possible); interdependence
  from U98 99–100. Traces.
- S13 "two layers, two audiences" → P96 894–900 ("Kept the text definitions relatively informal" /
  "Equivalent, but more technically precise definitions… used in documentation directly accompanying the
  code"). Narrative "written twice… beside the code" is the same passage. Traces.

### CD11 — "What kind of method is this?" (line 30)
- "not a norm… one that worked in the authors' particular circumstances" → P96 713–714 / U96 31–32, quoted
  almost exactly. Pointer U96 §1 (§5) is correct.
- "formality a continuum whose named points are admittedly arbitrary" → P96 224–225 ("Four somewhat
  arbitrary points along what might be thought of as a continuum"). Pointer P96 §2.4.1 is correct. S35
  "pick the point that fits and say why" → P96 717–718 ("a more formal approach which is better suited to a
  different set of circumstances"). Traces.
- "The terminology is offered as a standard for comparison and a starting point — not a decree, since
  social barriers make forced adoption infeasible" → U98 86–90, near-verbatim.
- J14 provenance / "adapted, not is" → K 77–79 ("Our specs should say we **adapted** the role, not that we
  are it"). Traces.

### "The expert's task" framing (lines 12–14)
- "the ontology lets the parts of a system share conceptual knowledge so that they can operate and
  communicate" → M 58–61. Exact.
- "one work product among several" → M 81–89 (five of nine model kinds); "cross-checked against the models
  that use it" → M 100–104. Both trace. "produced inside a development methodology" traces to M 29–31
  ("throughout the development process of MOBMAS") and K 53, but the row's pointer names M §2 (the
  four-type taxonomy), which does not carry it — a minor pointer imprecision, logged under (c).
- "is subject to ongoing refinement and verification throughout the development process" → M 29–31,
  quoted exactly. Traces.

### "How this model may and may not be used" (lines 58–61)
- "Adapted, not identical… a component inside the multi-agent system being built… the role was **adapted**,
  never that it is the source's" → K 77–79, essentially verbatim. Traces.
- "The 1996 paper's own §5 quartet… is primary-verified in the extract and may be attributed to that
  paper" → U96 38–42, corroborated at K 119–122. Traces.
- "The 1995 quartet… corroborated by two secondary sources but the 1995 paper was never obtained" → K 124
  (D4) and K 160–162. Traces.
- "the brief's 1996 quartet… is a secondary rendering that does not match the 1996 paper" → K 122 (D2) and
  U98 119–131. Traces.
- "The 1998 paper's §1.5 gives an ordered applied account but does not itself name four stages" → U98
  25–29, checked directly: §1.5 names no stages and defers detail to the 1995 paper. A negative claim, and
  it holds.
- "No automated validator is assumed… The source is explicit that MOBMAS has none" → K 51. Traces.

### Repairs section (lines 63–85) and Coverage note (line 89)
These carry their own falsifiable source claims, and I checked each rather than taking them on trust:
- "M 49-71, pm.txt 9437-9448, pm.txt 9710-9733, pm.txt 9737-9750, U96 27-42, p96.txt 907-911, K 115-130" —
  every one of these ranges is the passage it is said to be. Accurate.
- "'Concepts and relations' is supported at exactly one fenced line — pm.txt 9441-9442 (M 57), the MAS
  case" — exactly right: M 57 is the line, and M 57 = PM 9441–9442.
- "the two Resource cases are an extractor's elision at M 64-65, past the fence at pm.txt 9448" — exactly
  right: M 64–65 is the transcriber's "[two cases follow…]" bracket; the two real occurrences sit at PM
  9451–9452 and 9454–9455.
- "The structure/not-behaviour line (pm.txt 9704-9707) lies *before* this item's fence, which opens at
  9710" — exactly right (the sentence is 9705–9707).
- "the demand test lives in U96 138-167, not in the U96 27-42 this item cites" — exactly right: U96 138 is
  the §6.4 heading.
- Line 79's five quotations (cardinality indicators 9731–9733; needed-and-shared M 56–58; relation-vs-mapping
  9710–9711 against 9744–9749; "concepts and relations" M 57/K 125; "divergence, deliberate, unresolved"
  K 125; the misreading warning K 130) are all exact.
- Line 83's source-level claim — that D3's "all three of its cases" overstates the *fence* — checks out at
  source level: the thesis does say "concepts and relations" in three cases, but only one is inside M. The
  artifact's escalation is factually right, and it correctly says it is escalating rather than deciding.
- Coverage-note absences: borderline branch with no procedure (U96 61 names it, gives none); no arbitration
  procedure for a contested term (P96 848–849 records, does not arbitrate); no manager authorisation
  procedure or query-failure behaviour (PM 9814–9865, verified); completeness-theorem forms named but not
  reproduced (U96 186–197, P96 1245–1258). All verified.

## Defects

### (a) Rests on no line anywhere in the fenced sources

1. **CD4, "applied first"** (line 23): "A hard scope line, applied first…". PM 9705–9707 states the scope
   line; no line states its position in the method order, and the thesis's own order puts the language/
   notation choice (where the line sits) *after* §6.2.4.1. Worse, the artifact's own narrative (line 36)
   orders the scope line **second**, after level of generality — so this is an internal inconsistency as
   well as an unsourced qualifier. Single words; low materiality; but it is unsourced and it is the kind of
   thing a reader will act on.
2. **CD5, the symmetric trap** (line 24): "refusing by our own convention without saying so is the same
   error inverted". K 128–130 warns in one direction only; no line states the converse. **The artifact
   discloses this itself at line 80**, and I record it as a disclosed inference rather than a hidden claim
   — but it is still a clause resting on no line, and the row's J14 pointer does not reach it.
3. **Header clause, "produced inside a development methodology"** (line 14) — the substance is in the
   sources (M 29–31, K 53), so this is really a pointer problem; see (c).

No other demand row, narrative paragraph, or "may/may not" bullet contains a claim I could not land on a
line. That is three instances in an eleven-row artifact, two of them single words.

### (b) Supported in the sources, but outside the narrower range the artifact's own pointer names

1. **CD4, "triggers"** (lines 23 and 36): "operations, methods and triggers are not modelled here." The
   cited line — PM 9705–9707 — names **only** "Operations/methods of classes". The word "trigger" does
   not appear anywhere in PM 9406–9481 or anywhere in P96. It is not unsourced in principle: the thesis
   places triggers squarely in the behaviour model (PM 11690–11691 "Events and/or internal processing
   triggers"; PM 11727 "Internal processing triggers are stimuli generated from within the agent itself"),
   and the cited principle excludes behaviour. So this is a defensible application of the cited rule to a
   third instance, not a free-floating assertion — but the *line the artifact names* does not say it, and
   the artifact's own repair discipline elsewhere (take away only, never add; no source re-pointed) is not
   applied to this word.
2. **Narrative, the overturn clause** (line 36): "if a later review overturns it, the overturn is kept
   too" is sourced to P96 902–904 (§5.3 Review), which the artifact cites in **CD6's** cue cell (S18) but
   not in CD2, the row whose narrative paragraph carries the sentence. Cross-row; the line exists and is
   cited somewhere in the artifact. Minor.

### (c) Pointer resolves to the wrong section

1. **Line 14, "M §2"** for "produced inside a development methodology". M §2 (M 33–47) is the four-type
   taxonomy; the phrase traces to M §1 (M 29–31) and K 53. The other two pointers in that sentence (M §4
   for "one work product among several" → M 81–89; M §5 for "cross-checked" → M 100–104) are correct, so
   this is a single misplaced pointer, not a wrong section.
2. **CD11, S23's placement** (line 30): the cue "never present a question as the spec of one right
   answer" is supported at P96 1139–1144 (§6.4), but the *cue* cell cites P96 §2.4.1; §6.4 is named only
   in the *criteria* cell, for the identical content (J13). The claim therefore traces within the same
   row, one column over. Not a wrong section — a misfiled pointer.

Everything else I checked resolved exactly.

### (d) Claim stronger than the line it cites (neither (a) nor (b))

1. **CD6, S16** (line 25): "test role versus primary concept before admitting". P96 825–830 states the
   role/primary-concept point as *the root of a top-down failure* ("The root of the problem is the failure
   to recognise that the primary concepts are the legal entities… Buyer and seller are secondary concepts").
   The source never turns it into an admission-time test. The material is at the cited line; the
   operationalisation is the artifact's. This is the strongest single over-reading I found in the file.
2. **Narrative line 36, "rather than against preference"**: U96 62 / P96 738 says "determined **mainly** by
   reference to a previously agreed requirements document". "Mainly" is hardened into an exclusive. Small.
3. **CD7, "determined … not that it is true"**: the definition traces (U96 196–197); the contrast adds no
   claim the line contradicts. Noted for completeness, not counted as a defect.
4. **CD2, "on an axis separate from admissibility"**: interpretive, but both halves sit at the cited lines.
   Noted, not counted.

### Pointers that leave the source fence

The C1–C20, S1–S35, D1–D10, J1–J14, E3, E50, E63, X1–X12 and M1–M15 keys, and the paths
`source-map.md`, `extraction-log.md`, `build-report.md`, `decision-model.md:40`,
`judgment-criteria-model.md:15`, `gate-verdicts/**`, all resolve **outside** the six fenced sources — to
sibling artifacts and gate records I was instructed not to read, and which I did not read. I therefore
checked the substantive claim behind each D-key, J-key and S-key directly in the fenced sources, as
traced above. Two consequences worth stating plainly:
- The **C-key and S-key wording** (the short strategy phrases) lives in `cue-strategy-model.md` and could
  not be checked. What I verified is the *substance* each key names, not the key's own phrasing.
- The two escalations at lines 83 and 85 make **claims about sibling artifacts** ("D3 carries the identical
  claim… in all three of its cases"; "J2… claims this 'makes refusal the correct outcome for a well-made
  addition that duplicates coverage'"). Those two claims are unverifiable inside the fence. I checked the
  underlying source-level propositions instead, and both hold: the thesis really does say "concepts and
  relations" in three cases (one inside the fence), and U96 1100–1102 really does state a required-or-
  already-answered test without the "well-made" qualifier — which is the same observation the artifact
  itself records. The escalations are honest; they are unverifiable *as stated about those files*.
- The gate-status and repair-narrative claims in the header (lines 4–8) and Repairs section (63–85) are
  process records about judge verdicts, not source claims. I record that I did not read any other judge's
  verdict and take no position on them.

### Plain disagreement, stated as asked

I disagree with one thing and want it on the record: **the artifact's header (line 8) describes its own
gate outcome in terms that a reader cannot check from the file, and one of those claims is structurally
unverifiable as written** — it asserts the content of a holistic PASS over an earlier state of this same
file, from inside the file that state produced. Nothing in the traceability chain depends on it; every
substantive claim I traced stands or falls on the six sources. But a status line that reports its own
verdicts is a pointer into `gate-verdicts/`, and I decline to treat it as evidence of anything.

Second, and materially: **CD4 still carries unsourced words** ("triggers", "applied first") and **CD6's
S16 is an over-reading of a line that is present**. The artifact flags CD4; it does not flag S16. Neither
finding is a reason to fail the traceability question, and both are small. I record them because the
artifact is otherwise unusually disciplined about exactly this distinction — the Repairs section even
distinguishes "supported at one fenced line" from "past the fence" with correct line numbers twice — and
the two residuals are the only places where that discipline lapses.

## Verdict rationale

The two items the brief identifies as rewritten — the CD5 relation row and the integrated narrative —
trace completely, clause by clause, to specific lines of the six fenced sources, and every section pointer
in both resolves to the section it names. The artifact's own repair accounting is accurate where I
checked it against the sources: "concepts and relations" is indeed at exactly one fenced line, the two
Resource cases are indeed an extractor's elision past the fence, and the structure/not-behaviour line is
indeed before the fence that opens at 9710. The remaining defects are three small instances of a claim
resting on no line (two of them single words, one of them disclosed in the artifact itself), two instances
of a claim supported elsewhere but outside the row's own cited range, and two minor pointer
imprecisions. None of them is load-bearing; none conceals a source failure; none is a row or paragraph that
fails to trace. On the question I was asked — does the work trace to specific lines of its cited sources —
it does.

- evidence used: the artifact `ontology/mental-models/ontology-manager/mental-model.md` read whole (89
  lines); `extracts/uschold-gruninger-1996-method.md` (201 lines); `extracts/uschold-king-moralee-zorgios-1998-enterprise.md`
  (131 lines); `extracts/mobmas-tran-2005-ontology-model.md` (123 lines); `SOURCES.md` (167 lines);
  `p96.txt` (2343 lines, incl. the cited ranges 713–914, 1039–1258); `pm.txt` (23443 lines, incl. the cited
  ranges 9406–9481, 9814–9865, 11690–11791, and a repository-wide check for "trigger"). No sibling
  artifact was read: not `extraction-log.md`, `cue-strategy-model.md`, `decision-model.md`,
  `judgment-criteria-model.md`, `source-map.md`, `build-report.md`, or `gate-pointer-table.md`. No other
  judge's verdict was read — `gate-verdicts/FINAL-2/judge-cognitive-content.md` and
  `judge-domain-relevance.md` were observed to exist in the output directory and left unopened, and no
  prior holistic pass was read or relied on. The `gate-verdicts/CD*`, `S*`, `D*`, `E*` directories were
  listed (to confirm the target path existed) and not opened.
- basis: the six fenced sources named in the brief — U96, P96, U98, M, PM, K. The artifact is judged
  against those lines and against no other standard. Whether the model is true, complete, important, good
  or useful is not my question and is not addressed above.
