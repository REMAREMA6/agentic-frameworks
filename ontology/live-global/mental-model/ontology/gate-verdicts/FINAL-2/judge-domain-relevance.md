# Judge verdict — FINAL-2 judge-domain-relevance (ontology-manager/mental-model.md)

- judge: judge-domain-relevance
- verdict: PASS
- question: is the work about the decision's declared task?

The declared task of this expert, as stated to me: a practitioner who builds and governs a
formal conceptual model — deciding what belongs in the ontology (concepts, terms, definitions,
relations), whether it is adequate and complete, where the structure/behaviour boundary lies, what
justifies an object's existence, whether a MAS warrants an Ontology Manager and what its duties and
service routing are, and how a role is inherited and justified. Not method selection, not project
management, not tool choice, not general software engineering.

I judged the file as it now stands, from scratch. I did not read the superseded `FINAL/` pass, any
sibling artifact, or any other judge's verdict. The header's own account of that pass is treated
only as text inside the artifact, not as a verdict I am bound by. I do not agree that the earlier
PASS settles anything here; I reached my own conclusion on the current text, and I reached PASS
independently — including on the rewritten relation row and the rewritten integrated narrative, which
I read as the hardest material in the file.

## Row-by-row assessment

**Row 1 — "What justifies this object existing at all."** The expert's own adjudication, and the
narrative's governing move. Admitting an object only on a traceable demand from a competency
question, running the test in both directions so an unanswered question is a hole and an undemanded
object is surplus, and refusing a well-made extension that existing ontologies already answer: these
are the ontology engineer's admission decisions, not method or project decisions. Grounded in the
fences (U96 §5/§6 motivating scenarios and competency questions; P96 §6.5.2 "intuitively required to
answer the question"; P96 §6.4 "required or the competency questions can already be answered"). In
remit.

**Row 2 — "Is this concept in scope?"** The expert's own adjudication. The three-valued
include/exclude/borderline call made against an agreed requirements document, the generality filter
(only application-specific concepts for a software system), importance scored on an axis separate
from admissibility, and the conjunctive test of importance AND capacity for common agreement — with
the important consequence that the ubiquitous words are the ones excluded, and that exclusion is not
prohibition. That last distinction (a word may still be used in the project provided its local sense
is tied to the shared terms, U98 §1.5.1) is squarely a governance-of-the-vocabulary call. The
"not-keeping" discipline (record the call, keep the overturn) is the record of the expert's own
ontological decisions. In remit.
*Observation, not a relevance failure:* one cue here is cited to "PM §6.4.4.4.4", a section number
that does not exist in the fenced thesis text (the deepest verified numbering there is 6.4.4.4). The
content it is attached to — holding a scope call and checking it — remains the expert's business, so
this is a citation problem for the traceability judge, not a domain problem, and I express no view on
it beyond that.

**Row 3 — "Is this word ambiguous enough to set aside?"** The expert's own adjudication, and the
most concretely actionable row in the file: suspend the word, define each candidate concept in
already-agreed vocabulary, label neutrally x1/x2/x3 so the decision is made about concepts rather
than about a word everyone has an opinion on, then choose which earns a place and under what name;
where agreement cannot be reached, record the divergence and continue. This is verbatim the
five-step procedure at P96 §5.2.2 plus the recorded-notes practice, and it is the expert's own term
decision. In remit.

**Row 4 — "Is this content structure or behaviour?"** The expert's own adjudication; this is one of
the boundaries named in the declared task, and the fence states it plainly (operations/methods are
not modelled because ontologies capture structure, not behaviour). In remit. (This row is the one the
file's own header records as flagged by other judges; that is not my question.)

**Row 5 — "Does this relation belong? — the live question" (the rewritten row).** The expert's own
adjudication, and the rewrite is the most domain-faithful thing in the artifact. Deciding whether a
relation is admitted is named in the declared task outright. The row runs what the sources settle
first — one of the small named kinds carrying cardinality, needed-and-shared by the agents, relation
between concepts versus mapping between ontologies — and then refuses to convert MOBMAS's "concepts
and relations" into an answer for this system, because this system is concepts-only by a deliberate,
recorded, unresolved divergence. The expert's move is to run the tests, state the result, and
surface the divergence; the trap named in both directions (admitting on the strength of the
source's endorsement, or refusing silently on the strength of our own convention) is exactly the
kind of adjudication a governance role exists to make. All of it is grounded in the fences
(pm.txt 9710-9733 named kinds and cardinality; 9440-9442 needed-and-shared; 9744-9750 mapping
notation; M §3 "concepts and relations"; K §4 D5 and the misreading warning).
*Nearest approach to drift, and why it stays in:* the concept-versus-mapping discriminator is drawn
from a passage that is about UML notation. It survives relevance because the test it generates asks
what kind of ontological content is at stake — a relation inside the ontology, or a correspondence
to another ontology — and not which notation to use. Had the row said "model relations as UML
associations" or "pick a tool", it would be out of remit. It does not say that.

**Row 6 — "Where do we start, and how do we not pay for it twice?"** In remit, but this is the row a
reader should watch, so I say why it holds. Ordering work areas by semantic overlap, going
middle-out, pricing bottom-up against top-down, and steering for stability are all judgments about
the model's own semantics and its rework cost — not about schedule, resources, people or
deliverables. The re-work argument is an argument about inconsistency and lost commonality in the
concept web (the buyer/seller and the role-versus-primary-concept test), which is ontology
engineering. Deferring the meta-ontology but settling it before coding is also the expert's timing
decision. Nothing here is project management.
*Nearest approach to drift:* "the representation language constrains it" is the closest the document
comes to tooling. It stays in remit because it is stated as a constraint on when the meta-ontology
must be committed, not as a tool recommendation.

**Row 7 — "Are we done — is this ontology adequate?"** The expert's own adjudication, named in the
declared task (adequate and complete). Two-part adequacy (represent the question, characterise the
answer), stratified question sets rather than all-lookups, completeness as *determined* rather than
*true*, extension must preserve the completeness theorems, and the closing discipline that a question
set constrains rather than determines. In remit.

**Row 8 — "What is the cross-check, and who runs it?"** In remit as a constraint on the expert's own
adequacy judgment, and this is where I would most expect drift, so I set out the test I applied. The
row is partly a description of a MOBMAS process step (verify the behaviour model against the
ontology model, reciprocally and iteratively, at design time, by a person, at numbered steps) and
partly the load-bearing use constraint that no step may assume an automated validator, because the
fence is explicit that none exists. Read as process narration, "who runs it" would be the developer's
business, not the ontology engineer's. But the row decides nothing of its own — it is marked
cross-cutting and feeds the two decisions that are the expert's (in-scope admission, and adequacy).
Its actionable form for a practitioner in this role is negative and specific: do not look for, cite,
or depend on an automated validator when checking whether the ontology is complete. That is a
constraint on this role's own completeness claims. In remit, with the qualification noted.

**Row 9 — "What is an Ontology Manager for, and what should it do with this request?"** The
expert's own adjudication, named almost verbatim in the declared task (whether a MAS warrants a
manager; the manager's duties and service routing; how a role is inherited and justified). The two
warranting reasons, the layer boundary that routes a request (the store does low-level simple
reasoning and maintenance; the manager does authorisation and complex query processing), the four
duties treated as a candidate list rather than a specification, inheritance-and-fine-tune while the
Role Model is still owed the role, the honest weighing of direct access, and the absence of a fixed
roster to appeal to — all grounded in the fences (pm.txt 9814-9865; M §6 item 15; K §1, K §4 D1/D6).
The row also states what it does not contain: no authorisation procedure and no behaviour for an
unanswerable query. Declaring the edge of one's own authority is part of the adjudication. In remit.

**Row 10 — "How is the definition itself made?"** The expert's own adjudication (definitions are
named in the declared task). Normative rather than descriptive, judged in company with its siblings
so the dictionary sense is suspended, drafted necessary-and-sufficient as far as natural language
allows, non-circular, related-terms indicated, clarifications as separate notes, examples given, and
written twice where it also feeds code. In remit. (The "two audiences" clause is the closest to
documentation practice; it is still about how a definition is made, and it is the expert's call.)

**Row 11 — "What kind of method is this, and whose claim is it?"** Mixed, and I want to be plain
about the mixed part. The "adapted, not is" half and the provenance criterion are the expert's own:
this project's concepts-only divergence is recorded deliberately unresolved, and the whole point of
that record is that a later reader — the Ontology Manager among them — must not read the source's
endorsement as endorsement of ours. The "competency questions constrain, they do not determine" half
is an ontology-evaluation judgment, already carried by row 7. The "situated choice, not a norm" half
governs how the expert may present the method, which is a constraint on the role rather than a
decision belonging to it. The one strand that edges toward the excluded territory is "pick the
formality point that fits and say why": choosing a point on the formality continuum looks like method
selection. It stays in remit because the same decision is already carried where it belongs, as D6
(commit to a meta-ontology yet?), and because the continuum here is the *representation* formality of
the ontology being governed, not the project's development methodology. The row is explicitly marked
as framing the others and decides nothing on its own account. In remit, with this strand named.

**Integrated narrative.** Every move in it is the expert's reasoning, in the expert's order:
convert an object question into a demand question; generality filter and the structure/behaviour
scope line; not-keeping against an agreed requirements document; conjunctive admission and the
exclusion-is-not-prohibition consequence; the ambiguous-word procedure with the neutral label called
out as the craft; re-work as the ordering cost with the bottom-up two-year and top-down
role-as-primary failure modes; the meta-ontology deferral and its edge; equivalence ends the argument
on fit and the grounds must change; two-part adequacy and determined-not-true completeness; the
refusal of a single right answer. Then the two paragraphs I checked hardest, because they are the
rewritten material: the relation paragraph and the manager paragraph. Both are the expert's own
unresolved-question handling — run the settled tests, state the result, surface the divergence, name
the two-sided misreading; and warrant the manager by named reasons, route by the layer boundary,
inherit but still owe the Role Model, weigh direct access honestly, and name what the material does
not supply. Neither paragraph drifts into method selection, tooling, literature procedure or design.
In remit.

**Use constraints.** "Adapted, not identical" — the expert's own provenance discipline about the role
it holds. In remit. "The four-stage naming is not settled" — this is the weakest claim on the role, and
I checked it: it is a constraint on how the expert may attribute a process description to a source
before repeating it, which is the same provenance discipline as the row above it, and the actionable
form ("neither quartet may be presented as settled") is a rule about claims, not about methods. In
remit, marginally. "No automated validator is assumed" — in remit, as in row 8. "This model has been
gated" — not the expert's adjudication: it is an audit note on the document. I record it as the one
use constraint that is process metadata.

**Coverage note.** In remit, and useful: it tells the practitioner which questions this model will
not settle for them (the relation answer, the borderline branch, the manager's authorisation
procedure and failure behaviour, arbitration of a contested term, the formal machinery) so that no
one mistakes a stopped line for a settled one. That is a governance statement about the authority of
the model the role is expected to work from.

**Header block and the Repairs log (lines 1-8, 63-85).** Not the expert's adjudication either — this
is build provenance: what the gate did, what was narrowed, which sibling verdict files to read. I am
not going to pretend otherwise, and it is roughly a quarter of the file by line count. It does not
sink the verdict, for three reasons I checked: it is confined to the header, a status bullet and a
clearly demarcated log; it displaces none of the eleven demands and no move of the narrative; and its
substance is itself a provenance question inside this domain — the log's escalations concern the
claim that MOBMAS says "concepts and relations" in all three of its cases, and J2's necessity-not-
quality criterion, i.e. exactly the kind of unsourced-claim-about-the-ontology-lineage that this role
is the one to catch. A mental-model artifact that records its own verification status is ordinary
bookkeeping for this pipeline, not scope creep into another task.

**Drift sweep.** I looked specifically for the four failure modes named to me. Method selection:
found only in the formality-point strand of row 11, which is in remit as the meta-ontology decision.
Literature procedure: found only in the "not present a question as the spec of one right answer" and
"adapted, not is" material, which is claim discipline inside the domain, not a protocol for reading
papers. Tooling: found only the UML-sourced relation-versus-mapping discriminator and the
representation-language constraint, both of which generate judgments about ontological content rather
than tool recommendations; the "no automated validator" constraint is the negative of tooling.
Generic software design: nothing — no interfaces, no components, no decomposition of a system, no
estimation. Actionability: every row ends in something a practitioner in this role can do or refuse
to do (admit, refuse, suspend, label neutrally, record, surface, route, decline to invent).

## Where I would push back, plainly

- The document is longer than the expert's task requires. A quarter of it is gate and repair
  bookkeeping, and the eleven demands are unevenly sized (row 4 is two clauses; row 3 is a
  five-step procedure). Nothing in the excess contradicts the declared task, so it is not a
  relevance failure — but a reader wanting the role's reasoning has to push past the process log to
  reach it.
- Row 8's "who runs it" and row 11's "pick the formality point" are the two places where a future
  revision could drift into a neighbouring role's business. Both are currently held in remit by the
  argument I have given; neither is held there by a large margin.
- I do not treat the relation row's second half — the surfaced divergence — as scope creep. It is
  the expert's own adjudication of a question the material leaves open, and the row refuses to invent
  an answer to it. Refusing to invent is in remit.

## Verdict

PASS. Every one of the eleven demand rows, every move of the integrated narrative, and the
provenance and validator constraints are the Ontology Manager's own adjudication of what belongs in
the ontology and of what the manager role is owed. The two places that come nearest to a
neighbouring discipline — a UML-sourced mapping discriminator and a formality-point choice — are
used to make judgments about ontological content, not to recommend a method or a tool. The one
non-domain content in the file is the build and gate provenance in the header and the repairs log,
which is audit trail on the document, is quarantined from the model's substance, and in the log's
case is itself about a provenance claim on the ontology lineage.

- evidence used: the artifact under review
  (`ontology/mental-models/ontology-manager/mental-model.md`, read whole, 89 lines, as it now
  stands); U96 = `extracts/uschold-gruninger-1996-method.md` (whole) and the corresponding
  `p96.txt` passages (§2.4.1 formality continuum, §5/§5.1 scoping, §5.2.1 ordering and
  top-down/bottom-up/middle-out, §5.2.2 the five-step ambiguous-term procedure and the definition
  guidelines, §5.3 review, §5.4 meta-ontology, §6.3 scenarios, §6.4 competency questions and
  stratification, §6.5.2 terminology, §6.7 equivalence, §6.8 completeness theorems); U98 =
  `extracts/uschold-king-moralee-zorgios-1998-enterprise.md` (whole: §1.5.1 scope and importance plus
  common agreement, §1.5.2 terms and judgement-not-correctness, §1.5.3 normative definitions); M =
  `extracts/mobmas-tran-2005-ontology-model.md` (whole: §6.2.4, the two-case relations clause, chapter
  7, item 15 on inheriting the manager class); `pm.txt` at the fenced regions governing rows 4, 5, 8
  and 9 — 9400-9530 (§6.2.4 and the MAS/resource clause), 9660-9810 (§6.2.4.1.c, §6.2.4.2 including
  the structure-not-behaviour line and the named kinds with cardinality, and the mapping notation),
  9810-9910 (§6.2.5 in full: the manager, its four tasks, the layer boundary, inheritance, direct
  access), 11725-11795 (§6.4.4.3 reciprocity and directed order, §6.4.4.4) — plus a numbering check
  over the whole of `pm.txt` for the section cited as §6.4.4.4.4; K = `SOURCES.md` (whole: §1 the
  Ontology Manager and the no-validator statement, §2 the adaptation note, §4 D1-D6 including D5
  and the misreading warning, §6 the 1995 gap).
- basis: the six fenced sources, and the expert's declared task as stated to me for this role
  (what belongs in the ontology: concepts, terms, definitions, relations; adequacy and
  completeness; the structure/behaviour boundary; what justifies an object's existence; whether a
  MAS warrants an Ontology Manager and its duties and service routing; how a role is inherited and
  justified — and explicitly not method selection, project management, tool choice or general
  software engineering). The superseded `FINAL/` holistic pass, all sibling artifacts, and all other
  judges' verdicts were not read and were not treated as binding. Nothing outside the fence was
  consulted. I make no finding on traceability or on cognitive content — those are other judges'
  questions — and I give no overall or holistic rating; this verdict answers only whether the work is
  the expert's own task.
