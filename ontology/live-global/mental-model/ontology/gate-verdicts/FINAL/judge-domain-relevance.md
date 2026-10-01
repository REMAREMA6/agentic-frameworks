# Judge verdict — FINAL gate, ontology-manager mental model

- judge: judge-domain-relevance
- verdict: PASS
- basis: the Ontology Manager's declared task — (a) ontology content: which concepts, terms,
  definitions and relations belong; scope, adequacy, completeness; reviewing and revising
  definitions; and (b) ontology management in a MAS: warranted role, its duties, which layer
  serves what, inheritance, per-project roles. Judged against that only; workspace, tooling,
  extract/log/report activity was excluded from the standard and was not treated as the task.

## Question answered
Is the assembled artifact about the expert's actual task? Judged as a whole — Cognitive Demands
Table, Integrated narrative, "How this model may and may not be used", and Coverage note.

## What the artifact contains, mapped to the declared task

Every one of the eleven cognitive demands is ontology work or ontology-management-in-a-MAS work.
No demand, decision, strategy or judgment criterion in the artifact belongs to another role
(architect, builder, analyst) or to workspace/tooling/log/report activity.

Content half (which concepts/terms/definitions/relations belong; scope; adequacy; completeness;
review) — all eleven rows except row 9, each traceable to source:
- row 1, "what justifies this object existing at all" (artifact L20): object admitted only when a
  competency question requires it, tested both ways; extension answerable by existing ontologies
  refused. Source: p96.txt L1100-1106 ("the evaluation must determine whether the proposed
  extension is required or whether the competency questions can already be answered by existing
  ontologies"; "for every object, attribute, relation, and axiom … there should first be an
  informal competency question which requires the objects or constraints defined with the object").
- row 2, "is this concept in scope?" (L21): include/exclude/borderline against an agreed
  requirements document, notes kept, synonyms grouped. Source: p96.txt L737-740; U98 extract
  L36-43 (grouping into work areas, priorities, duplicates removed) and L54-60 (importance AND
  common agreement; "no sufficiently widely recognised or acceptable meaning … does not mean they
  cannot be used in the project").
- row 3, "is this word ambiguous enough to set aside?" (L22): the five-step strip incl. neutral
  labels x1/x2/x3. Source: p96.txt L850-863 verbatim ("Suspend use of the term … meaningless
  labels such as x1, x2, x3"), and L849 ("recorded in notes against the definition").
- row 4, "structure or behaviour?" (L23): a hard scope line. Source: pm.txt L9705-9707
  ("Operations/methods of classes are not modelled because ontologies only capture the structure
  of concepts, not their behaviour").
- row 5, "does this relation belong?" (L24, L50): named relation kinds with cardinality, concept
  relation vs. ontology mapping, and the recorded divergence rather than a silent answer. Source:
  pm.txt L9710-9719 (Specialisation, Aggregation, Composition), L9731 ("cardinality indicators"),
  mobmas extract L57 ("define all the concepts and relations that the agents need to know and
  share"), L76-79 (Ontology Model captures "the semantic mappings between these ontologies"),
  SOURCES.md L125-130 (D5, deliberate unresolved divergence).
- row 6, "where do we start" (L25, L42-44): overlap-first ordering, middle-out, both alternatives
  priced, role-versus-primary-concept test, meta-ontology deferred then settled. Source: p96.txt
  L770-772 (most semantic overlap first, "mistakes lead … to re-work"), L789-798 (bottom-up vs
  top-down costs), L818-832 (two-year UK aerospace model, buyer/seller roles, banks lending to
  debtors), L840-842 (stability), L759-769 (do not commit during capture; must be determined before
  coding; constrained by representation language).
- row 7, "adequate?" (L26, L46): two-part adequacy, stratified questions with rationale or
  decomposition, completeness = determined. Source: p96.txt L1095-1097 ("represent these questions …
  characterise the answers"), L1107-1144 (stratified, not all lookups, rationale/decomposition,
  "constraints on what the ontology can be, rather than determining a particular design"), and
  extract L196-197 ("All models of T_ontology ∪ T_ground agree on the extension of some
  predicate P").
- row 8, the two-way cross-check (L27): framed as verification the ontology's own owner must do —
  "and vice versa". Source: pm.txt L15036-15041 ("requires the developer to validate the
  formulated messages against the ontologies in the Ontology Model and vice versa"); mobmas
  extract L102-104; SOURCES.md L47-51 (§6.4.4.3, by hand, iterative, no automated validator). The
  artifact binds it to D1 and D7, i.e. it is carried as the ontology manager's own completeness
  duty, not as behaviour design — so it stays in the expert's task.
- row 10, "how is the definition itself made?" (L29): normative, necessary-and-sufficient,
  non-circular, two audiences. Source: U98 extract L96-102 (normative role, suspend dictionary
  sense); p96.txt L879-893 (definition guidelines) and L894-901 (informal text version plus
  meta-ontology-precision version beside the code).
- row 11, method framing (L30, L54): formality continuum. Source: p96.txt L224-233 ("Four
  somewhat arbitrary points along what might be thought of as a continuum") and extract L31-36
  ("one approach which worked well in our particular circumstances"). This is a choice about which
  formalism applies to the ontology being built, not a claim about the framework's own process.

Management half (warranted role, duties, layer, inheritance, per-project roles) — row 9 (L28,
L52), verified clause by clause against pm.txt §6.2.5:
- warranted: pm.txt L9842-9845 — "helps to relieve the workload from other agents by taking care of
  all ontology-related reasoning and mapping activities" and "helps to ensure security by checking
  whether a particular agent is authorised" — the artifact's "two named reasons" (L28, L52). ✓
- layer: pm.txt L9846-9849 — servers provide "low-level, simple reasoning and/or maintenance"; the
  manager offers "a higher-level layer of services (e.g. authorisation or complex ontology-related
  query processing)". ✓
- duties: pm.txt L9832-9839 — "Potential tasks", listed as bullets with "and/or" on the
  notification item — the artifact's "candidate list, not a specification … notification duty
  optional in form" (L28). ✓
- inheritance vs. owed role: pm.txt L9852-9857 — provided by the implementation framework, fine-tune
  rather than build, "However, the Role Model of the target MAS needs to be updated to add an
  'Ontology Manager' role"; reinforced at pm.txt L14173-14176 (ch. 7.2.3 item 15). The artifact's
  "inheriting the class is not the same as omitting the role" (L52) is exactly this. ✓
- real alternative: pm.txt L9860-9865 — direct access, "advantage … simplicity", drawbacks
  unauthorised access/change and every agent doing the reasoning. ✓
- per-project roles / no fixed roster: SOURCES.md L55 ("MOBMAS supplies **no** fixed four-role
  roster") and L121 (D1) — the artifact's S34 "no fixed roster to appeal to" (L28). ✓

The two undecided questions the artifact deliberately carries (relations, L48-50; manager's missing
authorisation procedure and failure behaviour, L52) are the Ontology Manager's own open questions —
they are the expert's task, not a diversion from it. The Coverage note (L63-65) names the same
domain gaps (relation answer, borderline branch, authorisation procedure, contested-term
arbitration, completeness-theorem and characterisation-theorem content), i.e. it measures coverage
of the expert's task.

## The one thing I checked that could have been off-task, and my finding
Artifact lines 4-8, 61 and 65 point at `source-map.md`, `build-report.md` and `extraction-log.md`
(build provenance, gate status, gap IDs). These are pointer references, not content: they introduce
no cognitive demand, no decision, no strategy and no judgment criterion, and they displace no domain
material — the rows, narrative and usage limits around them are all ontology reasoning. Likewise the
"no automated validator is assumed" bullet (L60) is a methodological limit on the expert's own work
(SOURCES.md L51), not a demand for a tool. I therefore do not treat them as off-task content.

## Evidence used
- The artifact in full: mental-model.md L1-65.
- SOURCES.md L47-55, L77-79, L115-130, L151-162.
- extracts/uschold-gruninger-1996-method.md L27-42, L70-82, L121-168, L182-201.
- extracts/uschold-king-moralee-zorgios-1998-enterprise.md L31-60, L62-90, L92-110, L114-131.
- extracts/mobmas-tran-2005-ontology-model.md L25-32, L49-66, L73-104, L106-123.
- p96.txt (text layer) L221-233, L737-744, L757-772, L780-842, L844-901, L902-910, L1095-1144,
  L1157-1165.
- pm.txt (text layer) L9700-9731, L9814-9857, L9860-9877, L14173-14176, L15030-15041.
No other file in the ontology-manager directory, no gate verdict, no framework artifact was read or
used.
