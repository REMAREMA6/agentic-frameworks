# Judge verdict — P2-extraction-log-v3

- judge: judge-cognitive-content
- verdict: PASS
- reason: 35 of 43 items carry a real decision rule, criterion with a boundary, named sacrifice, cue-that-changes-action, or limit on the architect's authority; 8 are restatement (4 of them pattern-catalogue / enumerated-property reference content, 1 textbook fact, 3 bare-purpose glosses) — 18.6% is not a substantial share.
- evidence used: `/tmp/opencode/gate_packet.md` (43 items, read in full); the underlying `extraction-log-v3.md` (spot-checked entries to confirm the packet's `what`/`why` are verbatim, and the log's own schema: `why` = "why it matters to the architect", i.e. the *extractor's* gloss, not the source's stated rationale); source spot-check of `05-designing-data-intensive-applications.txt` L10793-L10798, L11244-L11252, L11410-L11420, L11825-L11842 to see what the four truncated quotes actually continue with; `gate-results.md` and `build-report-v2.md` (context only — the prior gate wrote stub batches; whether work traces to a source line is not my question).
- basis: the 43 `what`/`why` pairs supplied in the packet, judged against the caller's COGNITION vs RESTATEMENT distinctions.

## Brain precedence consulted

Read `judge-cognitive-content-brain-precedence` in full before judging. The workspace being checked
(`/home/lordwhitefire/agentic-frameworks/openspec-architect/mental-models/architect/`) declares no
`.opencode/domain-brain.json` — the only such file in the repository is under
`video-editing-methodology-framework/live-global/`, which is not this workspace. So there is no
second model in play here and no clash to resolve; absent material is not invented. I own no model
of my own and judged only against the criterion set handed to me.

## How I judged (the rule I held myself to)

An item is COGNITION only if its `what`/`why` adds at least one thing the quote does not already
assert: a criterion **with a boundary** ("a majority of your changes"), a decision rule naming
**which side wins** or **when** ("whose convenience wins"), a named **consequence or sacrifice**,
a cue whose observation **changes what the architect does next**, a **check the architect runs**,
or a **limit on what is possible / on the architect's authority**. An item is RESTATEMENT when the
`what` is the quote's noun-phrases rearranged and the `why` is either a bare purpose label
("strategy for X", "establishes X as a means to Y") or the quote's own assertion in different
words. "thin" means it passes but only just — the rule is present and the reasoning is genuinely
not in the quote, but there is no second supporting move.

## Per-item table — all 43, no sampling

| # | id | Verdict | Kind (if cognition) / one-line failure reason |
|---|---|---|---|
| 1 | E0015 | RESTATEMENT | Empty paraphrase. `why` is five words — "strategy for interaction effects." — a bare purpose label rewordable from "exercise a combination of architectural aspects". `what` ("atomic vs holistic") imports a contrast the quote never draws, and no rule says when holistic beats atomic. |
| 2 | E0063 | COGNITION | Cue + judgment with named consequence: shared tables rejected *because* a schema change ripples into coupled services, against convenience. |
| 3 | E0064 | COGNITION | Tradeoff with the sacrifice named: honouring no-shared-database buys independence and pays in interservice communication and performance. |
| 4 | E0072 | COGNITION | Criterion with two concrete consequences: evolvability is first-class, therefore use objective measures and avoid brittleness. |
| 5 | E0089 | thin COGNITION | Precedence rule (rationale outranks structure) plus a preservation rule (keep the why when documenting/defending). Real, but one move only, and the quote is a slogan. |
| 6 | E0093 | RESTATEMENT | Empty paraphrase of a definition. The quote *is* the definition of an architecture decision; `what` restates it with an "advice" contrast, and `why` ("write rules, not preferences") is the quote's "define the rules ... what is and isn't allowed" reworded. |
| 7 | E0110 | COGNITION | Tradeoff on one axis, plus the consequence the quote lacks: it is the axis the architect must defend to stakeholders who want both ends. |
| 8 | E0164 | thin COGNITION | Criterion (shape-match as pre-selection test) plus a decision rule the quote does not state — mismatch means the fit costs more than the style delivers. |
| 9 | E0203 | COGNITION | Heuristic bounded at both ends: last responsible moment, and both failure edges (holds up teams / becomes Analysis Paralysis). Lets the architect tell evidence-deferral from fear-deferral. |
| 10 | E0205 | COGNITION | Cue with a diagnostic signature: a decision keeps being re-litigated because no technical *and* business justification was recorded. The signature changes what the architect does. |
| 11 | E0249 | COGNITION | Names a check the architect runs — does the mitigation remove the risk or only relocate it — and applies it twice before adding caching. A habit of mind, not a technique. |
| 12 | E0276 | COGNITION | Limit on the architect's authority (components and their interactions, not class diagrams), plus the named failure mode and its cause (the pull of the developer's former role). |
| 13 | E0315 | thin COGNITION | Strategy with purpose: restate an over-specified characteristic in concrete units (86 s/day, not "three nines") before negotiating. Purpose is close to the quote's own "better way to have the conversation"; the tactic is the real content. |
| 14 | E0340 | RESTATEMENT | Taxonomy summary. The quote lists what hexagonal, DCI and BCE share; `what` restates it, and `why` ("judge layer count and boundaries against that purpose") is a platitude, not a rule about how many layers or where they break. |
| 15 | E0343 | thin COGNITION | The substitution test gains a condition the quote lacks — "without touching business rules" — which is the architecturally load-bearing half (technical swap vs rule-independence). |
| 16 | E0344 | thin COGNITION | Turns "enterprise-wide" into a placement question — would multiple applications use this rule? — i.e. a membership rule for entities, not a restatement of "entities encapsulate CBR". |
| 17 | E0352 | RESTATEMENT | Reference-manual pattern mechanics: which circle declares the interface and which implements it. `why` adds only "reusable shape for the most common inward-forbidden call" — no criterion, no consequence, no decision rule. |
| 18 | E0355 | COGNITION | A barred move with the reason the quote omits (it would force the inner circle to know an outer one) and the specific shortcut it blocks (reusing a query-result row type as an inter-layer contract). |
| 19 | E0356 | COGNITION | Precedence rule that settles recurring arguments: whose convenience wins at a boundary, with conversion pushed outward. |
| 20 | E0374 | COGNITION | Tradeoff with both sides and the sacrifice named — simplicity/cost bought, scalability/fault-tolerance/elasticity paid — plus the escalation that challenges it (operational demand). |
| 21 | E0381 | COGNITION | Criterion with a boundary ("a majority of your changes") keyed to the observed shape of change rather than to convention. |
| 22 | E0395 | COGNITION | Constraint with consequence: undocumented open/closed status decays into accidental coupling; the added demand is to record *why*, not just the status. |
| 23 | E0403 | RESTATEMENT | Pattern definition, verbatim. The quote defines microkernel by plug-in extensibility; `what` restates it and `why` ("test: can capability be added with no core impact") restates the definition's own property. Catalogue entry, not a mind. |
| 24 | E0406 | thin COGNITION | Partly taxonomy, but carries two decisions: the partitioning classification is keyed to *how plug-ins are used*, and the adoption path (embed inside an existing style rather than replace wholesale). The quote states only the granularity. |
| 25 | E0407 | thin COGNITION | Strategy plus rationale (start with the smallest core that works, because change will not have to touch it) — largely the quote's own justification, but it does state the starting decision. |
| 26 | E0443 | COGNITION | Cue chain that predicts: scaling a tier relocates the bottleneck (web, then app, then database), the database being hardest to scale. Tells the architect when horizontal scaling will stall. |
| 27 | E0454 | thin COGNITION | Weakest pass. The quote is a bare proposition; the inference drawn is that evolution and maintenance act on an architecture whether or not it is documented. That is a consequence, but it is almost contained in the quote's own clause. |
| 28 | E0456 | RESTATEMENT | Textbook fact. The quality triangle (cost/quality/time-to-market, two of three) is book content; `what` restates it and `why` ("grounds architectural trade-offs affecting maintainability/evolvability investment") is a vague application note with no criterion or rule. |
| 29 | E0641 | COGNITION | Rule (fewer, architecturally significant constraints), its enforcement cost (shoehorning or ignoring), and an explicit review step with a deletion test. Action plus why it works. |
| 30 | E0716 | COGNITION | The authentication decision with a risk-relative criterion — secure enough for *this system's* particular risks, not absolute — plus the SSO unifying layer for multiple logins. |
| 31 | E0791 | COGNITION | Reframes a binary into a spectrum of service classes, with the consequence that partial/degraded service becomes specifiable — which binary modelling hides. |
| 32 | E0809 | RESTATEMENT | Enumerated requirement list (OS, middleware, application enhancement, plus cluster-management software). `why` adds only "not just hardware procurement" — no criterion, no consequence, no design rule. Reference-manual content. |
| 33 | E0883 | COGNITION | Escalation threshold (past the test environment) with a matching rule (release managed as carefully as build and test) and the justification (worst case threatens critical operations). |
| 34 | E0910 | COGNITION | Heuristic with its exception stated: avoid transactions depending on widely distributed availability, but in service-based architectures that is not always possible, so resilience measures carry the remainder. |
| 35 | E0918 | COGNITION | Scope filter with a boundary (multiple stakeholders or far-reaching impact) and the exclusion it buys — the architect does not absorb design-level usability detail. |
| 36 | E0989 | COGNITION | Selection criterion not in the quote: choose the mechanism by latency *predictability and variance*, not by average throughput, especially for read-only queries on read-heavy loads. |
| 37 | E0995 | COGNITION | Strategy with a real rationale: the higher layer is worth having not because it is perfect but because it absorbs the tricky low-level faults, shrinking the fault set above it. |
| 38 | E1000 | COGNITION | Cue plus a cross-cutting coupling the quote does not draw: falsely declaring a node dead mid-action causes duplicate execution, so failure detection must be designed together with idempotency / at-most-once. |
| 39 | E1011 | COGNITION | Design rule stated as a principle: correct-in-the-common-case is not a design basis — assume occasional network faults and be prepared for incorrect clocks. |
| 40 | E1012 | COGNITION | Cue whose *shape* is the content: broken clocks fail silently, so dependence on synchronised clocks yields subtle data loss instead of a crash; failure-mode shape decides whether anything will ever alert you. |
| 41 | E1103 | COGNITION | A sanctioned escape from consensus, with the condition that licenses it — acceptable if the application tolerates conflicts and copes without linearizability, working with branching and merging histories. |
| 42 | E1164 | COGNITION | Names the sacrifice and keeps it separable: asynchronous processing yields no timeliness unless consumers explicitly wait, while integrity stays central — freshness and correctness become independent dials. |
| 43 | E1188 | RESTATEMENT | A fact about two named products (HDFS and S3 do not fully trust disks) plus a description of their background verification, with "provides a concrete, proven pattern" as the only gloss — an endorsement, not a rationale. No criterion, no consequence, no rule for the architect's own design. |

## Counts

- **COGNITION: 35 / 43 (81.4%)** — of which 8 are flagged **thin** (E0089, E0164, E0315, E0343, E0344, E0406, E0407, E0454) and 27 are solid.
- **RESTATEMENT: 8 / 43 (18.6%)** — E0015, E0093, E0340, E0352, E0403, E0456, E0809, E1188.
- Items judged individually: **43 of 43.** No sampling, no "etc", no grouped rows.

By kind among the 35 cognition items: judgment criteria with a boundary or selection rule 13 · cues
and diagnostic signals 7 · constraints and limits (including on the architect's own authority) 6 ·
named tradeoffs with the sacrifice 4 · strategies with a rationale 3 · decisions taken with a reason
2.

## The single most important pattern in the failures

**The `why` field is the extractor's gloss, not the expert's rationale — and where the quote is
itself a definition, a pattern description, or an enumerated property list, the gloss has nothing
left to add and so restates the quote's own nouns in purpose-language.** Four of the eight failures
are exactly this (E0403, E0352, E0809, E0340): the source sentence *is* a catalogue entry, and the
extraction produced "X is the shared mechanism", "names the single property to test for",
"requires enhancements to OS, middleware and application" — descriptions wearing the clothes of
findings. The tell is the *shape* of the `why`: a purpose-label that names no threshold, no losing
side, and no next action ("establishes X", "provides a ... pattern", "makes X a cross-view change").
E0015 is the extreme case — five words, "strategy for interaction effects", which the quote's "a
combination of architectural aspects" already says.

This is a *systematic* risk, not scattered noise: it will hit every item whose source sentence is
definitional, and definitional sentences are over-represented in pattern catalogues. The four
truncated DDIA quotes (E0989, E0995, E1000, E1012) are the opposite case and all pass — the quote
was cut mid-sentence and the reasoning had to be supplied, so the `why` necessarily carries content
the fragment does not.

## Honesty note on the margin

The verdict rests on the thin band. 27/43 (62.8%) is solid regardless of how a stricter reader
rules. If all 8 thin items are reclassified as restatement, restatement reaches 16/43 (37.2%) and
this verdict flips to FAIL. Of the thin band, **E0454** is the one I would expect a stricter judge
to fail (the inference is nearly contained in the quote's own clause), and **E0315** and **E0407**
the next two (the purpose is largely the quote's own justification restated). I record this so the
margin is auditable rather than asserted.
