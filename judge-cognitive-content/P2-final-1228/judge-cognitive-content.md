# Judge verdict — P2-final-1228

- judge: judge-cognitive-content
- verdict: PASS
- reason: 48 of 60 items carry decision content the quote does not assert (criterion, weighed tradeoff, boundary, situation cue, or action rule); 12 are restatement, in three nameable shapes — 6 placeholder/label glosses, 4 prescriptive sentences re-voiced with nothing added, 2 definitional/technique entries re-voiced — so no failure mode is systemic across the log.
- evidence used: `/tmp/opencode/gate-cognitive.md` (60 items, read in full: cited line ranges, the source lines as they read, the quote carried in the log, and the `what`/`why` pair for each); `openspec-architect/mental-models/architect/extraction-log-v3.md` (context only); `judge-cognitive-content/P2-extraction-log-v3/judge-cognitive-content.md` (the earlier round on 43 items, so my bar is drawn on the same line and the 8 removals were not re-litigated); `judge-cognitive-content/README.md` (kit, for artifact shape).
- basis: the 60 `what`/`why` pairs supplied in the packet, judged against the caller's COGNITION vs RESTATEMENT distinction. I judged only cognitive content — not prose quality, not whether the advice is sound, not whether the quote is long enough.

## Brain precedence consulted

Read `judge-cognitive-content-brain-precedence` in full before judging. The workspace being checked
(`/home/lordwhitefire/agentic-frameworks/openspec-architect/mental-models/architect/`) declares no
`.opencode/domain-brain.json` — the only such file in the repository is under
`video-editing-methodology-framework/live-global/`, which is not this workspace. So there is no
second model in play and no clash to resolve; absent material is not invented. I own no model of
my own and judged only against the criterion set handed to me.

## How I judged (the rule I held myself to)

Same line the earlier round drew, so the two verdicts can be compared. An item is **COGNITION** only
if its `what`/`why` adds at least one thing the quote does not already assert: a criterion **with a
boundary**, a decision rule naming **which side wins** or **when**, a named **consequence or
sacrifice**, a **cue whose observation changes what the architect does**, a **check the architect
runs**, or a **limit on what is possible**. An item is **RESTATEMENT** when the `what` is the
quote's noun-phrases rearranged and the `why` is either a bare purpose label ("strategy for X",
"applicable to software systems architecture design") or the quote's own assertion in different
words. Content that appears in the shown source lines but is cut off from the carried quote counts
as surfaced (the log's quotes are sometimes truncated mid-sentence); content plainly visible in the
shown source lines and merely compressed does not.

**thin COGNITION** = passes, but on one move only — the rule is present and real, with no second
supporting move. These are the ones most worth a second look. All thin items count as PASS.

Discriminator used in the borderline band: a `why` that states the consequence **in the form the
architect would use it** ("so the blast radius of a domain change is the messaging fabric",
"counts against the option's feasibility", "lets you pick the cheaper of two fixes") is cognition; a
`why` that only re-labels the quote in evaluation language ("It is a named tradeoff, not a blanket
recommendation") is restatement.

## Per-item table — all 60, no sampling

| # | id | Verdict | One-line reason, citing the deciding words |
|---|---|---|---|
| 1 | E1088 | PASS | Adds the trigger the quote lacks — "became unsafe once weaker guarantees become normal" — turning the ACID anecdote into architectural debt with a condition. |
| 2 | E0508 | **FAIL** | `what` is the quote rearranged ("driven by system functionality… defer physical concerns such as location and ownership") and `why`'s "avoiding premature physical commitment" is "be concerned less with physical considerations" re-voiced. No criterion added. |
| 3 | E0449 | PASS (thin) | One move: keys the rule to a situation — "When several models must serve different audiences" — with the purpose "resolve inconsistencies". `why` itself ("rule for keeping multiple audience-specific views consistent") is the quote's own words. |
| 4 | E1173 | PASS | Surfaces the reason the truncated quote hides ("hides engine implementation details so the database can improve performance without changing queries") and generalizes it to a selection criterion: "preserve freedom to optimize the implementation". |
| 5 | E0968 | PASS | `what` carries the mechanism ("order is fixed at delivery time and no message may later be inserted into an earlier position") and `why` adds the selection cue not in quote or source: "preferable when decisions must be immediate". |
| 6 | E0825 | PASS (thin) | Rule for acting plus a named consequence the source never states: "prevents premature breadth from producing shallow, unreviewable models across every view". |
| 7 | E0284 | PASS | "with conversion pushed outward" is the consequence the one-sentence source leaves implicit, and `why` names a winner — "fixing whose convenience wins". |
| 8 | E0788 | PASS (thin) | Generalizes past flexibility to any attribute — "one quality attribute consumes the whole architecture" — which makes it a check on over-optimization rather than a note on flexibility. |
| 9 | E0027 | **FAIL** | Label gloss: `what` "modularization to reduce change propagation", `why` "Actionable strategy for improving evolvability via boundary control". It also drops the source's sharpest guideline — "Maximize the connascence within encapsulation boundaries" — so nothing survives that a reword would not give. |
| 10 | E0072 | PASS | `what` distills the rule to the discriminating variable ("validate narrowly, tolerate broadly") and `why` names what the architect actually decides: "validation scope, not schema scope". |
| 11 | E0107 | **FAIL** | Source is a pattern catalogue entry; `what` re-voices it ("resiliency is obtained without spending responsiveness" = "resilient in terms of error handling without an impact to responsiveness") and "routes a consumer's error out… to a workflow delegate" restates the pattern's own "leverages delegation… through the use of a workflow delegate". `why` names no criterion. |
| 12 | E1016 | PASS (thin) | `why` names the decisions the principle governs — "influences scheduling, replication, and placement decisions" — a consequence the quote (RAM/CPU, network load) does not state. |
| 13 | E0081 | PASS | Sharpens the anecdote into a hard boundary — "no amount of technical decoupling saves a fossilized schema" — and names its force: "Bounds the reach of technical-architecture work with an explicit veto condition". |
| 14 | E0734 | PASS | Converts an observation into an adoption gate: "cross-component software compatibility a gating condition for adopting a high-availability platform". |
| 15 | E0887 | PASS | Both sides weighed ("more precise… but incurs significant bookkeeping" / "faster but over-aborts") and `why` names the tuning axis and where the cost lands: "on both precision and throughput". |
| 16 | E0242 | **FAIL** | `what` compresses the quote's own list — "cadence is set by change frequency, refactoring and incremental development… triggers are a major feature or an iteration boundary" — and `why` ("rather than a gate passed once") is the quote's "not a one-time process" re-voiced. Nothing added. |
| 17 | E0525 | **FAIL** | Verbatim re-voicing: `what` = "all systems are linked once via a specialized adapter to one central integration hub" with the quote's own condition ("where interface requirements are complex"), and `why` repeats that condition again. Adds no criterion. |
| 18 | E1033 | PASS | Adds the contrast ("rather than durable replication of all intermediates") and a precondition the source never states: "requires deterministic operators and lineage tracking". |
| 19 | E1153 | PASS | Weighed tradeoff with the selection axis named — "ties the automation-of-scaling decision to load predictability and operational maturity". |
| 20 | E1002 | PASS | Surfaces the condition that rules the option back in — "may be acceptable if you cope without linearizability and learn to work with branching/merging histories" — which the bare quote ("not every system necessarily requires consensus") does not carry. |
| 21 | E0115 | PASS (thin) | `why` states the consequence in use form — "the style does not give domain isolation, so the blast radius of a domain change is the messaging fabric itself" — turning a taxonomy statement into a style-selection cue. |
| 22 | E0966 | PASS | Weighed both ways ("more scalable than a single leader counter, but none of them produce sequence numbers consistent with causality") and `why` names the price and its timing: "must be understood before choosing a distributed ID scheme". |
| 23 | E0195 | PASS | Names the standard and makes it a decision rule — "not optimality but the least worst set of trade-offs, with a foundation for future expansion as the tie-breaker" — and reframes the question in `why`. |
| 24 | E0302 | PASS | Records the trade's two sides and puts them to use: "defended by cost and challenged by operational demand". |
| 25 | E0611 | PASS (thin) | Adds the verify step cut off from the quote ("analyze each threat… to establish whether the system's security neutralizes that threat") and frames it as a check on claims: "proving (or disproving) that the security design actually blocks the attacks it claims to". |
| 26 | E0189 | PASS | `why` supplies the design consequence the description lacks — "a place to put device-specific adaptation so the core stays generic, rather than pushing device concerns into the domain components". |
| 27 | E0036 | **FAIL** | Label gloss: `what` "boundary definition includes operational dependencies", `why` "Broadens 'what must change together' to ops dependencies" — a two-clause sentence carrying no criterion, consequence, or rule a reword would not supply. |
| 28 | E0995 | PASS | Surfaces the edge case the truncated quote hides ("one consistently unreliable link can even cause leadership to bounce or never progress") and names the asymmetry: "safety-preserving degradation can still be an availability/throughput disaster". |
| 29 | E0723 | **FAIL** | `what` is the technique description re-voiced ("automatically disable faulty features and serve partial functionality until repair" = the quote almost word for word), and `why` only attaches the category label "graceful degradation". No rule, boundary, or check. |
| 30 | E0851 | **FAIL** | Placeholder: `what` "STRATEGY statement traceable to the quoted text", `why` "Provides architect reasoning applicable to software systems architecture design". Asserts nothing at all about the quoted strategy. |
| 31 | E1179 | PASS | `what` carries the mechanism behind the disqualifier ("each key must be looked up individually") and `why` states the boundary: "hard disqualifiers… key count vs RAM, and any range-query requirement". |
| 32 | E0002 | **FAIL** | Label gloss: `what` "incremental change + feedback loops + CD" is the quote's three nouns in a row; `why` "prescriptive how-to with enabling condition stated" is a bare purpose label. No criterion, no consequence. |
| 33 | E0128 | PASS (thin) | One move: `why` moves the argument onto the data — "so the architect argues about the data rather than about a preferred caching technology". The axis and the resolver are already in the quote. |
| 34 | E0986 | PASS | Turns the four properties into something run: "A specification checklist for 'is this really consensus', plus the cheapest non-fault-tolerant shortcut" — and `what` keeps the trivial-solution exclusion. |
| 35 | E0300 | PASS (thin) | `why` adds a consequence the quote does not state — "a deliberate composition step rather than an accidental merge of unfamiliar structures". |
| 36 | E0055 | PASS (thin) | One move: names the deceptive short-term appearance — "Diagnoses the deceptive short-term safety of additive changes" — against the long-term cost in `what` ("accumulate fossil layers"). |
| 37 | E0017 | **FAIL** | Label gloss: `what` "outcome-oriented governance", `why` "judgment directing measurement focus". Both restate "focus on the outcomes… rather than implementation details"; no criterion or consequence added. |
| 38 | E0492 | PASS (thin) | Adds the mechanism and the timing — "Converts an abstract structure into a checkable narrative", revealing weaknesses "early"; the defect list itself is the quote's. |
| 39 | E0181 | PASS | Adds a sequencing rule absent from the quote — "a disqualification test to run **before any benefit comparison**" — and its cost: a mismatched style "will consume the schedule rather than deliver". |
| 40 | E0955 | PASS | A selection rule keyed to a condition — "pick the cheaper of two fixes based on whether you own the other channel" — surfacing the alternative fix the truncated quote omits. |
| 41 | E0233 | PASS (thin) | `why` supplies the rationale the rule lacks — "converts unfamiliarity itself into maximum risk" — and removes "the temptation to guess a likelihood". |
| 42 | E0800 | PASS | Names the decision term the quote implies but never states: a skills cost that "counts against the option's feasibility", "alongside license and runtime costs". |
| 43 | E0975 | PASS | `why` gives the item its reusable use — "where a protocol becomes irreversible and hence where durability must be forced" — which the bare quote ("two crucial 'points of no return'") does not. |
| 44 | E0212 | PASS (thin) | One move: `why` names the consequence that decides it — the document read "as a discussion rather than a decision". The affirmative-voice rule itself is the quote. |
| 45 | E0278 | PASS | Draws the licence boundary the quote implies: "Frees the architect to add or merge circles without licence to relax the one rule that matters" — what may vary versus what may not. |
| 46 | E0491 | PASS (thin) | Converts the check into a criterion — "the criterion for judging whether the decomposition is complete" — and adds "duplicated" to the quote's "missing or incomplete". |
| 47 | E0536 | PASS (thin) | One move: the contrast — "a system-level architectural commitment rather than per-element behaviour" — which sets the level at which the fix has to be made. |
| 48 | E0430 | **FAIL** | `what` restates the quote's causal chain word for word ("the rationale is lost and the architecture drifts from the style's structure") and `why` relabels it ("links documentation discipline directly to long-term architectural integrity"). No added rule. |
| 49 | E0177 | PASS (thin) | `why` adds the boundary and the distinction — trend-awareness as "a means to a deliberate exception rather than an end in itself", separating "informed non-conformance" from "inattention". |
| 50 | E0331 | PASS | `why` names a failure mode absent from the source — "silently becoming a distributed monolith with hidden inter-plug-in coupling" — which is what the rule buys. |
| 51 | E0337 | PASS (thin) | One move: `why` turns the test into a measurement — "measure where change actually lands". The fit condition is the quote's. |
| 52 | E0306 | PASS | `why` states a weighing requirement — "requiring the operational and cost side of the decision to be weighed too" — beyond the quote's shrug about superpowers. |
| 53 | E0052 | PASS (thin) | One move: `why` makes the enumeration a timed check — "to assess **before** structural change". The list itself is the quote's. |
| 54 | E0104 | PASS | `why` states two actions — "size the mediator as a scaling component in its own right, and… plan a hybrid fallback" — where the quote only reports the bottleneck. |
| 55 | E0478 | PASS | A weighed tradeoff with the sacrifice named: "buys buildability, supportability and enhancability at the cost of performance and scalability". |
| 56 | E1028 | PASS (thin) | Converts a narrative into a preference with an axis — "Prefer a shared, schema-flexible storage layer… rather than monolithic DB" — the one move not in the source's telling. |
| 57 | E0777 | PASS (thin) | `why` adds the necessity and the mechanisms — "necessary rather than optional", naming SCM, automated build/test and CI — which the source lines do not contain. |
| 58 | E1181 | PASS | Names the differentiator the comparison implies — "Concurrency-control complexity is a differentiator between storage designs, affecting both implementation and failure modes". |
| 59 | E0855 | **FAIL** | Placeholder, identical to E0851: `what` "STRATEGY statement traceable to the quoted text", `why` "Provides architect reasoning applicable to software systems architecture design". No content about the quoted strategy at all. |
| 60 | E1003 | PASS (thin) | `why` adds the qualifier the quote leaves out — "even when it cannot be applied literally" — which is what licenses the architect to study it. |

## Counts

- items judged: **60**
- **PASS: 48** (28 solid cognition, 20 thin cognition)
- **FAIL: 12**
- **proportion of restatements: 20.0%** (12 of 60)

By type, the 12 restatements sit in: Strategy 3 (E0027, E0002, E0525), Heuristic 3 (E0508, E0242,
E0723), JudgmentCriterion 2 (E0036, E0017), Pattern 2 (E0107, E0855), Strategy-placeholder 1
(E0851), Cue 1 (E0430). Every Tradeoff item in the sample (E1173, E0887, E1153, E0966, E0306,
E0104, E0478, E1181) recorded both sides of its trade, which is why none of them failed.

## The 12 FAIL items, and why each is a restatement

**Shape A — placeholder or label gloss (6).** The `what`/`why` assert nothing the reader does not
already have; two are literally unfilled placeholders.
- **E0851** — "STRATEGY statement traceable to the quoted text" / "Provides architect reasoning applicable to software systems architecture design". Nothing is said about "set of interrelated views".
- **E0855** — the same two placeholder strings, on "be clear in your own mind what sorts of concerns the view is addressing".
- **E0027** — "modularization to reduce change propagation" / "Actionable strategy for improving evolvability via boundary control". Three guidelines were reduced to one noun phrase, and the counterintuitive one ("Maximize the connascence within encapsulation boundaries") was dropped.
- **E0036** — "boundary definition includes operational dependencies" / "Broadens 'what must change together' to ops dependencies". Says the source enlarges a boundary; does not say what the boundary now is or what follows.
- **E0002** — "incremental change + feedback loops + CD" / "prescriptive how-to with enabling condition stated". The quote's three nouns in a row.
- **E0017** — "outcome-oriented governance" / "judgment directing measurement focus". Restates "focus on the outcomes… rather than implementation details" without the condition that would make it a rule.

**Shape B — prescriptive sentence re-voiced, nothing added (4).** Here the source really does contain a
rule, so the item is not wrong; it simply adds no criterion, consequence, cue or boundary beyond the
words already carried in the quote.
- **E0508** — "driven by system functionality and defer physical concerns such as location and ownership" is the quote; "avoiding premature physical commitment" is "be concerned less with physical considerations" with a new noun.
- **E0242** — cadence, its drivers, and both triggers are all in the quote; "rather than a gate passed once" is "not a one-time process".
- **E0525** — the structure and the selection condition are both reproduced verbatim; `why` repeats the condition a second time instead of adding a consequence.
- **E0430** — the undocument-then-drift chain is the quote's, and "long-term architectural integrity" is "the architecture will diverge" renamed.

**Shape C — definitional or technique entry re-voiced (2).**
- **E0107** — a Pattern entry whose source defines the pattern; `what` is that definition rearranged and `why` names no criterion. ("acknowledged weak point of event-driven architecture" is asserted, not derived from the cited lines, and rules nothing out.)
- **E0723** — a technique described rather than weighed; `what` repeats the description and `why` only attaches the category label "graceful degradation".

## Reading of the whole

The sample is mostly clean, and the residue is in three shapes an editor can fix mechanically:
placeholders left unfilled (E0851, E0855), `what`/`why` reduced to labels (E0027, E0036, E0002,
E0017), and faithful extractions compressed until the rule itself vanished (E0508, E0242, E0525,
E0430, E0107, E0723). That is 20% of the sample, spread across 7 of the 8 types rather than
concentrated in one, which is why I record an overall PASS with the restatements named: no single
failure mode is systemic enough to condemn the log, but the placeholder shape (E0851, E0855) is a
mechanical defect rather than a judgement call, and should be caught by any check.

Thin passes (20 of the 48) are the ones to re-read if the owner wants a tighter bar: E0449, E0825,
E0788, E1016, E0115, E0611, E0128, E0300, E0055, E0492, E0233, E0212, E0491, E0536, E0177, E0337,
E0052, E1028, E0777, E1003. Each passes on one move only, and several sit close to the line.
