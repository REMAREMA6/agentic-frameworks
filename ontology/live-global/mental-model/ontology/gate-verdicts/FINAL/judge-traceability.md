# Judge verdict — FINAL judge-traceability (ontology-manager/mental-model.md)

- judge: judge-traceability
- verdict: PASS
- reason: every cognitive demand, cue, decision, judgment criterion, narrative move and
  "may/may not be used" claim in the artifact resolves to a specific line in the four fenced
  sources; the source-pointer convention (extract section + parenthesised paper section; P96/PM =
  the two primary text layers; M = MOBMAS extract; K = SOURCES.md) is applied consistently and
  the lines it names do say what the artifact says they say.

## Specific source lines checked (each claim → the line that carries it)

Notation decoded and confirmed against the sources: U96 = extracts/uschold-gruninger-1996-method.md
(its §N bracket the paper's own section in parentheses); P96 = p96.txt; U98 =
extracts/uschold-king-moralee-zorgios-1998-enterprise.md; M = extracts/mobmas-tran-2005-ontology-model.md
(§N in parentheses = thesis section); PM = pm.txt; K = SOURCES.md.

Governing move / row 1 ("what justifies this object existing at all"):
- p96.txt:1081-1084 — motivating scenario supplies "informal intended semantics for the objects
  and relations" → S1.
- p96.txt:1085-1088 — scenario gives the rationale "particularly in cases when there are different
  objects in different proposals" → S4.
- p96.txt:1100-1102 — "the evaluation must determine whether the proposed extension is required or
  whether the competency questions can already be answered by existing ontologies" → S3, J2.
- p96.txt:1103-1106 — "for every object… there should first be an informal competency question which
  requires the objects" → J1, one direction.
- p96.txt:1163-1165 (paper §6.5.2) — "for every informal competency question, there must be objects…
  required to answer the question" → J1, the other direction. The citation "P96 §6.5.2" resolves to a
  real section (p96.txt:1157) and does say this.
- p96.txt:1256-1258 — "Any extension to the ontology must be able to preserve the completeness
  theorems" → S22, D8.

Row 2 (in scope):
- p96.txt:737-739 — three-valued include/exclude/borderline "determined mainly by reference to a
  previously agreed requirements document" + "keep notes to record such decisions" → three-valued
  call, against a requirements document, S10.
- p96.txt:740 / U98 extract:41-43 — "group similar terms and potential synonyms"; "assigned
  priorities indicating the importance of including them… duplicates (i.e. nearly synonymous terms)
  were removed" → S6.
- pm.txt:9412-9423 (= M §2) — four types by level of generality; "In the context of software system
  development, only Application ontologies need to be defined and used" → S7, generality filter.
- pm.txt:9441-9445 (= M §3) — "define all the concepts and relations that the agents need to know and
  share… thereby being able to operate and communicate" → J10, S8/S9.
- pm.txt:11783-11791 (paper §6.4.4.4) — "the developer should check each agent class' Belief
  Conceptualisation" → S9, holding checked per agent. The pointer "PM §6.4.4.4" is real and says this.
- U98 extract:54-56 — "the judgement of what concepts are likely to be sufficiently important…
  and be capable of a common agreement on their meaning" → J3, conjunctive halves.
- U98 extract:56-60 — ubiquitous words excluded, "This does not mean they cannot be used in the
  project" → narrative ¶3, exclusion ≠ prohibition.

Row 3 (ambiguous word) / row 9 (definition) / row 11 (method kind):
- p96.txt:850-863 (paper §5.2.2) — the five steps verbatim: suspend the term; define using as few
  technical terms as possible or only agreed ones, consulting dictionary/thesauri/glossaries;
  meaningless labels x1, x2, x3 for neutral reference; determine which is important enough (usually
  one); choose a term ideally avoiding the original. → S5, D2, and narrative ¶4, all four clauses.
- p96.txt:845-849 — "some highly ambiguous terms… the term itself gets in the way of a shared
  understanding" / "This was recorded in notes against the definition" → S11 and narrative ¶4.
- p96.txt:880-893 — guidelines: necessary-and-sufficient as far as natural language allows, notes
  following the definition, avoid circularity, indicate relationship with similar terms, give
  examples → S12, J5.
- p96.txt:894-900 — "kept the text definitions relatively informal" + "more technically precise
  definitions cast using the primitives in the meta-ontology… directly accompanying the code" → S13.
- U98 extract:96-102 — definitions "have a normative role… define how a limited set of terms are to
  be used in relation to each other… suspend preconceptions based on the dictionary meaning" → row 9
  and J5 (interdependent).
- p96.txt:713-720 (paper §5) — "We do not present this as a set of normative guidelines… it is one
  approach which worked well in our particular circumstances" → S23, narrative ¶8.
- p96.txt:224-233 (paper §2.4.1) — "Four somewhat arbitrary points along what might be thought of as a
  continuum" → S35, formality continuum, narrative ¶8.
- p96.txt:1139-1144 (paper §6.4) — "The questions serve as constraints on what the ontology can be,
  rather than determining a particular design… There is no single ontology associated with a set of
  competency questions" → J13, S23.

Row 4 / row 5 (structure vs behaviour; relations):
- pm.txt:9704-9707 — "relations between concepts are represented as relationships between classes…
  Operations/methods of classes are not modelled because ontologies only capture the structure of
  concepts, not their behaviour" → S27, D4, J9 (and the narrative's second filter).
- pm.txt:9710-9728 — Specialisation / Aggregation (with Composition as a stronger aggregation) /
  Association → S28 "pin the relation to a named kind".
- pm.txt:9731-9733 — "Each relationship between concepts should be annotated with 'cardinality
  indicators'" → S28 "carrying cardinality".
- pm.txt:9611-9617, 9744-9752 and pm.txt:14169-14170 (ch. 7.2.3 item 14) — ontological mappings are
  a separate thing, drawn with the UML "dependency relationship", not "association" → row 5's
  relation-vs-mapping fork and the mapping-not-relation test.
- pm.txt:9441, 9451, 9454 — "all the concepts and relations" in each of the three MAS/Resource cases
  → the artifact's precise claim that MOBMAS says it "in all three of its cases".
- K:125 and K:128-130 (D5: "divergence, deliberate, unresolved" and "so a later reader does not read
  MOBMAS's endorsement of relations as endorsement of *our* relations") → row 5's mandated surfacing
  step, S30, J14, and narrative ¶6's "precisely the misreading that a reader is warned against".
- p96.txt:1081-1084 and p96.txt:908-910 (paper §5.4, Enterprise Meta-Ontology: Entity,
  Relationship, Role, State of Affairs, Actor) → narrative ¶6's "counted Relationship among its five
  main terms".

Row 6 (order of work / meta-ontology):
- p96.txt:771-778 — most semantic overlap first "because mistakes lead to more re-work"; middle-out,
  fundamental terms first → S14, S15.
- p96.txt:790-798 — bottom-up raises effort, hides commonality, risks inconsistency; top-down imposes
  "arbitrary high-level categories", less stability, and "missing the commonality inherent in the
  complex web of inter-connected concepts" → J6, J7, J8.
- p96.txt:818-832 — the two-year out-of-date model, the buyer/seller failure, banks lending to
  debtors, and "the primary concepts are the legal entities and the relationships between them…
  Buyer and seller are secondary concepts; they are roles" → S16 and narrative ¶5, clause by clause.
- p96.txt:840-842 — "Models which were not stable would be of limited use" → J7.
- p96.txt:759-769 — do not commit to a meta-ontology during capture; "if it ends up being wrong, many
  definitions may have to be re-done"; "The meta-ontology must be determined before coding begins;
  also, it can be constrained by the representation language" → S17, D6, narrative ¶6.
- p96.txt:902-904 — "Critically review definitions… keep track of the changes as a set of historical
  notes" → S18, narrative ¶2.

Row 7 (adequacy):
- p96.txt:1092-1097 — "An ontology must be able to represent these questions using its terminology,
  and be able to characterise the answers… using the axioms and definitions" → S19, two-part
  adequacy.
- p96.txt:1107-1138 — "stratified manner", "not a well-designed ontology if all competency questions
  have the form of simple lookup queries", and Figure 6's Rationale / Decomposition → S20.
- p96.txt:1232-1236 — "If two different axiomatisations can represent a competency question and
  characterise its solutions, then they are equivalent with respect to the question, and any
  comparison must use other criteria" → S21 (the cited "U96 §7 (§6.7)" resolves exactly here).
- p96.txt:1252-1255 — "All models of T_ontology ∪ T_ground agree on the extension of some predicate P"
  → the determined-not-true gloss, narrative ¶7.

Row 8 (cross-check):
- pm.txt:11731-11743 — the check runs both ways ("In the other way around, MAS Application ontologies
  … can be used to verify Agent Plan Templates and Reflexive Rule Specifications") → row 8's two
  directions.
- pm.txt:11774-11780 — "reciprocally and iteratively"; use the ontologies as inputs first, then
  examine the parameters for concepts not defined in the ontologies → S24, S26, "at design time,
  expect iteration".
- pm.txt:15030-15054 (= M §4, §5, chapter 7) — Ontology Model carries the semantic mappings; the
  development process "helps to identify and validate the concepts to be included in ontologies" →
  the other direction and "the ontology is one work product among several, cross-checked".
- K:47-51 — the §6.4.4.3 passage plus "A person does it, at numbered steps, at design time. There is
  no automated validator in MOBMAS." → S25, J12, and the "No automated validator is assumed" line.

Row 10 (Ontology Manager):
- pm.txt:9815-9818 and K:29-35 — the FIPA passage and the four tasks, introduced in the thesis as
  "Potential tasks of the 'Ontology Manager' agent are" (pm.txt:9832) → the artifact's "four duties are
  a candidate list, not a specification" is the source's own hedge, and "and/or" before the fourth
  (pm.txt:9837) is the source's own optionality → "the notification duty is optional in form".
- pm.txt:9842-9845 — "relieve the workload from other agents… helps to ensure security by checking
  whether a particular agent is authorised" → the two named reasons.
- pm.txt:9846-9849 — "low-level, simple reasoning and/or maintenance activities… can be provided by
  the underlying ontology servers… What an Ontology Manager agent offers is a higher-level layer of
  services… (e.g. authorisation or complex ontology-related query processing)" → J11, the layer test.
- pm.txt:9852-9857 — "provided by the implementation framework… does not have to design one from
  scratch, but can fine-tune… However, the Role Model of the target MAS needs to be updated to add an
  'Ontology Manager' role" → S32, both halves.
- pm.txt:9860-9865 — direct access: "The advantage of this design is its simplicity. However, its
  drawbacks are that any agent can access or change the ontologies… and the agents have to perform
  all the reasoning and mapping activities" → S33, narrative ¶7.
- pm.txt:14173-14176 (ch. 7.2.3 item 15 = M §6) — the built-in-platform refinement → S32, S34.
- K:55, 121 (D1: no fixed role roster) and K:126 (D6) → S34, J14.

Header / "may and may not be used" / coverage:
- U96 extract:29-42 and p96.txt:719-720 — the 1996 §5 quartet, primary-verified → the "may be
  attributed" ruling.
- K:122 (D2), K:124 (D4), K:151-162 (§6) — the 1995 quartet corroborated-not-verified and the brief's
  1996 quartet not matching → both rulings, and U98 extract:114-131 says the same.
- U98 extract:25-29 — §1.5 is an account of the process that defers detail to the 1995 paper and names
  no four stages → the artifact's ruling, correct.
- K:79 (adaptation note: "Our specs should say we adapted the role, not that we are it") and
  M extract:120-122 → the "Adapted, not identical" line.
- Coverage note: the four completeness-theorem forms are genuinely not reproduced in the extract
  (U96 extract:193-197 transcriber's note), characterisation theorems are named as step 6
  (p96.txt:1057, U96 extract:106); the borderline branch has no procedure in p96 (it appears only as
  "note it as a borderline case", p96.txt:737); the source supplies no authorisation procedure
  (pm.txt:9844-9845 states the check, not a procedure) and no behaviour for an unanswerable query;
  and no arbitration procedure for a contested term appears anywhere in p96.txt:844-863. The note's
  claims are borne out by the fenced sources even though its X-id pointers lead outside the fence.

## Soft spots recorded (none of them untraceable claims)
1. Line 58's "E63" is a pointer to an evidence item in a sibling artifact outside this fence, not a
   source line. The claim it carries is independently traceable to K:79, so nothing rests on it.
2. Row 11 attaches S23 to the cue bundle "U96 §1 (§5), P96 §2.4.1, K §4 (D5)"; S23 as worded
   ("never present a question as the spec of one right answer") is carried in the same row's
   Judgment column by P96 §6.4 (p96.txt:1139-1144) and U98 §3 (extract:81-84). Same row, one column
   over — the claim traces; the cue-column bundling is loose.
3. Row 7's cue bundle includes "P96 §6.4" where the equivalence statement actually sits at
   p96.txt:1232-1236 = paper §6.7. The row also cites "U96 §7 (§6.7)", which resolves to it. One
   pointer off within the bundle; the cited line exists and the cited-section list is right.
4. Narrative ¶2's word "trigger" has no counterpart in pm.txt:9705-9707, which names only
   "operations/methods". The underlying rule ("structure of concepts, not their behaviour") is
   quoted from that line correctly; the noun is the model's own extension and is not presented as a
   quotation.
5. The Coverage note's X1–X12 ids and the header's references to source-map.md / build-report.md /
   extraction-log.md lead outside this fence. Every substantive claim those pointers support was
   checked in the fenced sources directly (see above) and holds.

- evidence used: the artifact under review
  (ontology/mental-models/ontology-manager/mental-model.md, all 65 lines);
  ontology/intent/knowledge-base/SOURCES.md (cited at lines 29-35, 47-57, 79, 97-101, 109-111,
  122-131, 151-162); the three extracts
  (uschold-gruninger-1996-method.md §1-§8; uschold-king-moralee-zorgios-1998-enterprise.md §1-§4
  and "Provenance of the four-stage naming"; mobmas-tran-2005-ontology-model.md §1-§6);
  /tmp/opencode/mma-gate/p96.txt at lines 224-233, 713-720, 737-740, 759-769, 771-778, 790-798,
  818-842, 845-849, 850-863, 880-900, 902-904, 908-910, 1057, 1081-1088, 1092-1097, 1100-1106,
  1107-1138, 1139-1144, 1157, 1163-1165, 1232-1236, 1252-1258; /tmp/opencode/mma-gate/pm.txt at
  lines 9406-9423, 9440-9456, 9611-9617, 9700-9733, 9744-9752, 9814-9865, 11731-11791, 14169-14176,
  15030-15054. Nothing outside the evidence fence was read; no sibling artifact and no other judge
  verdict was consulted.
- basis: the four fenced sources as they are cited in the artifact's own pointer scheme — U96/P96
  (Uschold & Grüninger 1996), U98 (Uschold, King, Moralee & Zorgios 1998), M/PM (Tran 2005 MOBMAS
  thesis), K (SOURCES.md). The judge question answered here is only whether the assembled artifact
  traces to specific lines of that basis; no view is offered on whether the model is true, complete,
  important or good.
