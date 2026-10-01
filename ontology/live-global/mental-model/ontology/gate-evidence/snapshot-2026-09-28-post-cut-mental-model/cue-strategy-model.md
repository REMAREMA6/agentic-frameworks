# Cue/Strategy Model — ontology-manager

- Subject: `ontology-manager`
- Source: see `source-map.md` (four documents; two primary PDFs additionally consulted for passages the extracts leave open or elide).
- Phase: P3 Analyze
- Build date: 2026-09-27
- Derived from: `extraction-log.md` E1–E64
- **Gate status: RUN (2026-09-27, gate-only pass; four items dropped on repair, six re-gated and still flagged).** All cues C1–C20 and strategies S1–S35 were gated by all three judges — 165/165 verdicts recorded under `gate-verdicts/C*/` and `gate-verdicts/S*/`. The Architect's repair brief touched ten of the flagged items: **C12, C14, S7, S26 were dropped** on narrowing (what remained was a restated fact), and **C9, S6, S9, S10, S11, S16 were narrowed then re-gated** — 18/18 repair verdicts under `gate-verdicts/REPAIR/`. All six cleared traceability and domain-relevance on re-gate but **failed cognitive-content**: taking away the unsourced clause also removed the cognition, leaving a restatement. No second repair was made, so all six remain unadmitted. **51 active items: 36 all-three-PASS (admitted); 15 flagged** — C7, C15, C19, C9 (cognitive-content FAIL); S6, S9, S10, S11, S16, S24, S27, S29, S31, S32 (cognitive-content FAIL); S35 (domain-relevance FAIL — the only domain failure in the whole run). See `build-report.md`, "Gate results" and "Repair pass".

## Cues (things the expert notices and treats as signals)

| ID | Cue | What it signals | Source | Extracted from |
|---|---|---|---|---|
| C1 | A word is in common use in the domain, but has no agreed single sense. | The ubiquitous words are precisely the ones most likely to fail the agreement half of the admission test. Popularity is not evidence. | U98 §2 (§1.5.1) | E11, E12 |
| C2 | One term resolves to several closely related but different concepts. | Ambiguity attaches to the **word**, not the concept. The word is in the way of a shared understanding, and must be set aside before the concepts can be sorted. | P96 §5.2.2 | E20, E24 |
| C3 | A proposed "concept" is really a **role** (buyer, seller) rather than a primary concept. | Treat it as primary and the model will deny that one entity can hold two roles — the documented cause of a bank lending to a company already in debt to it. | P96 §5.2.1 | E33 |
| C4 | Work areas have semantic overlap with one another. | These areas go first; mistakes there propagate. Order is set by re-work exposure, not by apparent importance. | U96 §2 (§5.1); P96 §5.2.1 | E31 |
| C5 | A candidate is a **generalisation** or a **specialisation** of another concept, not a basic one. | Not a starting point. "Dog" is basic, "mammal" a generalisation, "cocker spaniel" a specialisation — and what is basic is broadly the same for most people. | P96 §5.2.1; U98 §4 | E30 |
| C6 | A variable or parameter datatype appears in a plan template or reflexive rule specification that no application ontology defines. | The ontology has a hole. This is the cue that makes the behaviour model a source of candidates. | PM §6.4.4.3; K §1 | E54 |
| C7 | A concept is used in one agent's states and actions but is missing from that agent's Belief Conceptualisation. | In scope for the ontology, wrongly placed for this agent. Membership and holding are separate faults. | PM §6.4.4.4 | E16 |
| C8 | The project uses an ordinary word that is **not** in the ontology. | Not a violation. The word may be used, but its local sense must be tied to the shared terms. Exclusion is not prohibition. | U98 §2 (§1.5.1) | E13 |
| C9 | Content offered as ontology is really an **operation or method**. | Out of scope on the source's own account: the ontology captures the structure of concepts, not their behaviour. | PM §6.2.4 | E48 |
| C10 | A proposed relation is not specialisation, aggregation/composition or association, or carries no cardinality. | Not yet a candidate. The source's vocabulary for relations is a small named set, each relationship annotated with cardinality indicators. | PM §6.2.4 | E49 |
| C11 | The question is about a **mapping between ontologies**, not a relation between concepts. | A different question with a different representation — mappings are marked with a semantic correspondence keyword and drawn as UML dependency, not association. | M §4 (ch. 7); PM §6.2.4; M §6 (item 14) | E52 |
| C13 | Two candidate axiomatisations both represent the question and characterise its solutions. | Equivalent with respect to the question — that ground of comparison is exhausted. Change the grounds. | U96 §7 (§6.7) | E42 |
| C15 | Another agent asks to obtain, access or update an ontology. | The manager's situation. Route by layer, then to one of four candidate duties. | PM §6.2.5; K §1 | E57, E59 |
| C16 | The system contains a **non-agent software resource**. | Triggers the whole Resource Application ontology question — first whether it is needed at all, then who must hold it. | M §3 (§6.2.4); PM §6.2.4 | E15 |
| C17 | A draft definition is circular, or leans on the dictionary sense of its term. | Fails the standard: circularity is "essential" to avoid if later formalised, and every definition is judged in company, requiring dictionary preconceptions to be suspended. | P96 §5.2.2; U98 §4 | E27, E28 |
| C18 | Functionality, agent goals, plans, reflexive rules, actions or exchanged messages name something with no home in the ontology. | Expect to be told what is missing by the work being done elsewhere. Development is a source of ontology. | M §5 (ch. 7) | E56 |
| C19 | How much formality this situation actually needs. | The method is a fit decision on a continuum — highly informal, semi-informal, semi-formal, rigorously formal — not a ranking. Pick the point that fits and say why. | U96 §1 (§5); P96 §2.4.1 | E47 |
| C20 | A citation is being used to support a claim about **our** system. | Check whose position is being claimed. Adapted is not identical, and **the relation question is the standing example of the opposite error**: MOBMAS's endorsement of relations was read as *not* ours when the source and our ruling in fact agree (D5, closed 2026-09-28). A citation is not endorsement by default, **and not a bar to endorsement either** — it has to be read, in the sense that bears on the claim. | K §4 (D5); K, adaptation note | E50, E63 |

## Strategies (how the expert works with the cues)

| ID | Strategy | Trigger | Source | Extracted from |
|---|---|---|---|---|
| S1 | Write the motivating scenario first, and read the **intended solutions** off it as the source of each object's meaning — before writing any definition. | Any new object or extension. | U96 §5 (§6.3) | E6 |
| S2 | Test the object against a question **and** the question against the objects. No object without a demand; no question without a covering object. | Any object; any question. | U96 §6 (§6.4); P96 §6.5.2 | E1, E2 |
| S3 | Before building anything, ask whether the extension is **required** at all. | Any proposed addition. | U96 §6 (§6.4) | E3 |
| S4 | When rival proposals carry different objects, go back to the scenario rather than splitting the difference. | Conflict between proposals. | U96 §5 (§6.3) | E4 |
| S5 | **Strip the ambiguous word.** Suspend the term; define each candidate concept using as few technical terms as possible or only agreed ones, consulting dictionaries, thesauri and glossaries; label them neutrally (x1, x2, x3) so they can be referred to neutrally; decide which, if any, is important enough (usually one); then choose a term for it, ideally avoiding the original ambiguous word. | C2 — a term hiding several concepts. | P96 §5.2.2 | E24 |
| S6 | Group potential synonyms together, drop near-synonymous duplicates, and score importance. | Scoping. | U96 §2 (§5.1); U98 §2 (§1.5.1) | E9, E10 |
| S8 | Two gates for a resource ontology: is it needed at all (heterogeneity with non-agent resources), and only then who must hold it (agents that directly interface). | C16. | M §3 (§6.2.4); PM §6.2.4 | E15 |
| S9 | Check each agent class' **Belief Conceptualisation**. | An agent's Plan Templates or Reflexive Rule Specifications mention entities/concepts. | PM §6.4.4.4 | E16 |
| S10 | Record the include / exclude / borderline call against the agreed requirements document, and keep notes to record such decisions for future reference. | Scoping. | U96 §2 (§5.1) | E7, E8 |
| S11 | Where divergence cannot be resolved, **note it against the definition**. | No useful different definitions could be agreed. | P96 §5.2.2 | E25 |
| S12 | Draft to the standard: as precise as possible, necessary-and-sufficient as far as natural language allows, non-circular, relationship to similar terms indicated, clarification carried as separate notes, examples given, existing vocabulary reused and new terms avoided. | Writing any definition. | P96 §5.2.2 | E28 |
| S13 | Write **two layers**: relatively informal definitions for non-technical readers, and equivalent but meta-ontology-precise definitions in the documentation accompanying the code. | Any definition that also feeds code. | P96 §5.2.2 | E29 |
| S14 | Order the work areas by semantic overlap, **most-overlapped first**; if there is little overlap, work in any order. | Planning the work. | U96 §2 (§5.1); P96 §5.2.1 | E31 |
| S15 | Go **middle-out** within a work area: fundamental terms first, then abstract, then specific — knowing the price of bottom-up (effort, lost commonality, inconsistency) and top-down (arbitrary imposed categories, instability, lost commonality). | Ordering within an area. | P96 §5.2.1 | E32 |
| S16 | Test a candidate for **role versus primary concept**. | A candidate is a role (buyer, seller) rather than a primary concept. | P96 §5.2.1 | E33 |
| S17 | **Defer the meta-ontology** during capture — let the concepts and their interrelationships determine its requirements, keep word usage consistent meanwhile — but settle it **before coding begins**, constrained by the representation language. | Pressure to fix the vocabulary early. | U96 §3 (§5.2.1); P96 §5.2.1 | E35, E36 |
| S18 | At review, revise critically and keep overturns of earlier decisions as a set of historical notes. | Review phase. | P96 §5.3; U96 §2 (§5.1) | E8, E37 |
| S19 | Judge adequacy in **two parts**: can the ontology represent the question, and can it characterise the answer? | Evaluating an ontology. | U96 §6 (§6.4) | E39 |
| S20 | Require a rationale and/or a decomposition on each question, and reject a question set that is nothing but simple lookups. | Writing or reviewing competency questions. | U96 §6 (§6.4); P96 §6.4 + Fig. 6 | E40, E41 |
| S21 | When two candidates come out equivalent with respect to the question, **change the comparison's grounds** rather than re-arguing fit. | C13. | U96 §7 (§6.7) | E42 |
| S22 | Test any extension against **preservation of the completeness theorems**. | Considering an extension. | U96 §8 (§6.8) | E45 |
| S23 | Never present a competency question as the specification of one right answer — questions constrain the design space; there is no single ontology for a set of questions. | Reporting any conclusion. | P96 §6.4; U98 §3 (§1.5.2) | E46, E23 |
| S24 | Cross-check in a **directed order**: use the ontologies as inputs to define states' and actions' parameters, **then** examine those parameters to find concepts the ontologies do not define. | Verifying against the behaviour model. | PM §6.4.4.3 | E54 |
| S25 | Do that cross-check **by hand, at design time, at numbered steps**, and expect to iterate reciprocally. | Whenever the check runs. | K §1; PM §6.4.4.3 | E55 |
| S27 | Separate **structure from behaviour** before adjudicating anything. | C9. | PM §6.2.4 | E48 |
| S28 | For a relation, require it to be pinned to one of the three named kinds and to carry cardinality indicators. | C10. | PM §6.2.4 | E49 |
| S29 | Test **what the agents need to know and share** — that, not a concept-kind list, is the operative admission test for anything structural. | Any structural admission. | M §3 (§6.2.4); PM §6.2.4 | E51 |
| S30 | At a relation question, **run the tests and admit or refuse on the result** — do not decide from the source's endorsement, and do not decide from our old convention. Relations and constraints are in scope (D5, closed 2026-09-28); the four tests are what decide any given one. | C10, C20 — the D5 case, now decided. | M §3; PM §6.2.4; K §4 (D5) | E50, E63 |
| S31 | **Route a request by layer**: low-level simple reasoning and maintenance to the underlying store; authorisation and complex ontology-related query processing to the manager. | C15. | PM §6.2.5 | E58 |
| S32 | **Inherit and fine-tune** the manager class rather than building one from scratch — but still owe the Role Model its "Ontology Manager" role. | Taking on the manager. | PM §6.2.5; M §6 (item 15) | E60 |
| S33 | When the architecture is open, weigh the **direct-access** option honestly: simplicity against unauthorised access and change, and duplicated reasoning and mapping effort. | Choosing the architecture. | PM §6.2.5 | E61 |
| S34 | Do not appeal to a fixed role roster — there is none to appeal to; roles are elicited per project. | Any argument that a role must exist because a standard says so. | K §1; K §4 (D1) | E62 |
| S35 | Pick the formality point that fits the circumstances, and say that the method is a situated choice rather than a norm. | Choosing a method. | U96 §1 (§5); P96 §2.4.1 | E47 |

## Repairs — 2026-09-27 (Architect's repair brief)

**Rule applied: take away only, never add.** No source was re-pointed; no new source was used. Each entry names what was removed and the line range the surviving text is narrowed to. Re-gate verdicts: `gate-verdicts/REPAIR/`.

### Narrowed and re-gated (6)

| Item | Removed | Narrowed to |
|---|---|---|
| C9 | "or trigger" from the cue | `PM §6.2.4` — "trigger" occurs nowhere in pm.txt 9406-9760. The surviving "operation or method" is pm.txt 9705-9706: "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour" |
| S6 | "**separately** from admissibility" | U96:64 ("group similar terms and potential synonyms together") + U98:41-43 ("terms were assigned priorities indicating the importance of including them in the ontology"; "duplicates (i.e. nearly synonymous terms) were removed"). The fence measures importance *by* inclusion, so the independence claim was its own invention |
| S9 | "holding", "separately from membership in the ontology", and the trigger "C7" | PM 11783-11792. The surviving clause is 11788 ("the developer should check each agent class' Belief Conceptualisation"); the surviving trigger is 11785-11787. "Holding" is on no fenced line, and 11788-11789 make the per-class check a check of ontology *membership* — the opposite of "separately from" |
| S10 | "at the time it is taken" | U96:61-63. The fence's only timing language is "for future reference" (62), which dates the *use* of the notes, not their writing; 61's "provisionally" cuts the other way |
| S11 | "and move on", "Do not argue it to a false conclusion", and the trigger "C1" | P96 844-901. Only "recorded in notes against the definition" (849) survives; the surviving trigger is 848-849 ("no useful different definitions could be agreed") |
| S16 | "before admitting it" and the trigger "C3" | P96 757-843. The role/primary distinction is 825-828; the surviving trigger is 825-826 |

### Re-gate outcome — all six remain unadmitted (2026-09-27)

All six were re-gated by three fresh, independent judges, each given only the repaired item and its exact fence. **All six passed traceability and passed domain-relevance, and all six failed cognitive-content.** 18/18 verdicts in `gate-verdicts/REPAIR/{C9,S6,S9,S10,S11,S16}/`.

| Item | Re-gate | Why cognitive-content failed |
|---|---|---|
| C9 | trace PASS / cognitive **FAIL** / domain PASS | What remains is a declarative exclusion ("operations/methods are not modelled") with no judgment in it — a reader of the fence alone could write it |
| S6 | trace PASS / cognitive **FAIL** / domain PASS | Concatenates the two sources' instructions and adds no handling; the "separately from admissibility" independence the gate wanted was the only decision content, and it was what the traceability gate removed |
| S9 | trace PASS / cognitive **FAIL** / domain PASS | Restates the per-class check and its premise, but omits the standard it is measured against, the criterion, and what to do when the check fails |
| S10 | trace PASS / cognitive **FAIL** / domain PASS | The surviving text is the source's own two bullets; no added judgment and no sequence the sources do not already state |
| S11 | trace PASS / cognitive **FAIL** / domain PASS | A single recorded sentence (848-849) with no route choice and no precedence — nothing the expert weighs against anything |
| S16 | trace PASS / cognitive **FAIL** / domain PASS | Restates the source's role/primary dichotomy as an imperative; the only handling in the row was the "before admitting it" that traceability removed, so the trigger became circular |

**This is the second failure and it is the answer.** The repair brief forbids a second repair and forbids arguing a verdict, so all six stay as rows in this artifact, flagged and unadmitted — the same status they held before the repair. The underlying cognition is not lost from the model: it is carried by the admitted C5, S3, C18, S22 and decisions D1, D8, which the dropped items were already duplicating. The re-gate verdicts record, per item, exactly which clause held the decision content — that is the record an owner needs if a further pass is ever authorised.

### Dropped — narrowing left only a restated fact (4)

| Item | Why it dropped |
|---|---|
| C12 | Removing "Refuse the extension" and "not whether it is well made" — neither on any line of U96 138-167, whose only "well" (161) is about competency-question stratification — leaves the source's own declarative sentence. A fact, not cognition. The content survives in the admitted S3 and decision D8 |
| C14 | Removing "disagree" (the fence says models *agree*, 194-197), "not determined", and "not truth" ("truth" occurs nowhere in 182-201) leaves the theorem statement itself. The content survives in the admitted S22 and decision D8 |
| S7 | Removing "level of generality first" (the fence is M 41-48; the term first appears at 38, outside it) and the trigger "Any candidate" (the fence scopes itself to software system development) leaves one declarative scope sentence. The content survives in the admitted C5 and decision D1 |
| S26 | Removing "C6, C18" — neither appears in M 91-104 — leaves the source's declarative clause in the imperative mood, which its own cognitive-content verdict had already failed. The content survives in the admitted C18 |

## Coverage note

Only cues and strategies traceable to a source line are listed. The following lines of work are **stopped, not filled**: any procedure for a borderline case (X4); any maintenance or change-control cycle (X5); how the manager decides authorisation or behaves when it cannot answer (X6); any arbitration of disagreement about a term (X7); the four completeness-theorem forms (X3); a coverage test after consulting another corpus (X9); a rule for how many specific concepts to keep (X10); what a characterisation theorem is (X11); the content of the requirements document (X12). The relation question (X8) is modelled as reasoning plus a mandated surfacing step, **not** as an answer.
