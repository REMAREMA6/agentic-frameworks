# Judge verdict — cognitive-content — product-manager mental-model.md

- judge: judge-cognitive-content
- verdict: **PASS** (with 8 restatements and 5 borderlines named below)
- reason: every cognitively load-bearing item — all 12 Cognitive Demands rows and all 10 integrated-narrative paragraphs, plus 3 of the 6 usage rules — carries a criterion that settles a call, a strategy, a trade-off rule, a watched failure mode, or a named boundary; the restatement is confined to build metadata, the persona/editorial paragraphs, one usage bullet and the coverage-note framing.
- evidence used: the artifact `/home/lordwhitefire/agentic-frameworks/product-management/mental-models/product-manager/mental-model.md` (213 lines, read in full including the two truncated lines L37 and L42); the resolution path `/home/lordwhitefire/agentic-frameworks/product-management/mental-models/product-manager/extraction-log.md` (§0 source key, §1–§18 traced evidence); the domain corpus `/home/lordwhitefire/agentic-frameworks/product-management/intent/knowledge-base/` spot-checked at `circles/01` L11-23, `circles/03` L13-17/L33/L37-40/L48, `shape-up` L33/L41/L113, `svpg/05` L44/L50-51.
- basis: the workspace's declared domain corpus — the product-management knowledge base (22 knowledge files + `sources.md`), cited in the artifact header as **Corpus** — judged as the mental model this artifact must embody. No separate domain-brain file is declared in `product-management/`; the knowledge base is the authority.

---

## Counts

| Bucket | Count | Share of 44 items |
|---|---|---|
| REAL COGNITION | 25 | 57% |
| BORDERLINE (judgment present but thin / about the artifact rather than the work) | 5 | 11% |
| RESTATED FACT | 8 | 18% |
| LEGITIMATE GAP STATEMENT (honest description of corpus limits — legitimate content, not padding, not cognition) | 6 | 14% |
| **Total items judged** | **44** | |

Load-bearing subset: **22 of 22** (12/12 table rows + 10/10 narrative paragraphs) are real cognition. **0 of 22** are descriptions of the method's steps.

---

## A. Header block — 4 items

| # | Line | Item | Class | Reason |
|---|---|---|---|---|
| 1 | L3 | `**Phase:** P4 Represent` | **RESTATED FACT** | Build-stage metadata. States where the artifact sits in a pipeline; nothing about the work. |
| 2 | L4 | `**Inputs:**` sibling-artifact list | **RESTATED FACT** | An inventory of the document's own contents. |
| 3 | L5 | `**Corpus:**` 22/23 files, fetch date, citation-key resolution | **RESTATED FACT** | A count, a date and a navigational pointer. No decision attached. |
| 4 | L6 | `**Scope:**` | BORDERLINE | Names the decision agenda (what problem, which customer, what to cut, when finished, accountability) but settles no call; it is a restatement of the 12 table row headings in prose. |

## B. "The expert's task" — 3 paragraphs

| # | Line | Item | Class | Reason |
|---|---|---|---|---|
| 5 | L10–14 | Persona + "three altitudes … moves between them deliberately" | **RESTATED FACT** | Describes the corpus's structure and who the persona is. "Moves between them deliberately" asserts the fact of switching altitudes without giving a rule for *when* to switch or how to judge the switch — the one place where a real judgement (altitude selection) was available. |
| 6 | L16–20 | "The decisions this person repeatedly makes: …" (11 questions) | **RESTATED FACT** | An enumeration of the method's questions — a table of contents for the 12 rows. It poses each call but attaches no criterion to any of them; every criterion lives in the table below. |
| 7 | L22–25 | Corpus's own account of why the method exists + why the model carries purpose | **RESTATED FACT** | Restates `circles/01` L7/L11-23 and then states the **artifact's own editorial choice** (why this document carries purpose alongside step). Build rationale, not practitioner guidance. The practitioner-facing version of the same idea is delivered properly at L46–54 (item 20). |

## C. Cognitive Demands table — 12 rows: **12 REAL / 0 restated**

Each row was checked for whether it carries a criterion that settles a call (not merely a description of the step). All 12 pass; none is a step recap.

| # | Line | Row | Class | The decision/judgment actually present |
|---|---|---|---|---|
| 8 | L31 | What problem am I actually asked to solve? | REAL | Criterion that settles the call: a clarifying question counts only if its answer **changes what you do**; the theatrical-acronym tell of a weak answer. Strategy with a bound: **one** question, not a checklist of five. Trade-off rule: when facts will not come, state assumptions rather than stall. Sequencing rule: fix the goal first because the goal picks the metric. |
| 9 | L32 | Which customer, and why that one? | REAL | Falsifiability test: a demographic-only cohort with no behaviour attached "settles nothing"; the strong cohort carries context and friction. Boundary/step rule: two-sided markets add a step — state which side, and show you have considered the side you are not designing for. |
| 10 | L33 | Need or feature want? | REAL | Settling test: more than one way to address it, or it is a solution in disguise; reframe with "Why?" until there is. Conflict-navigation rule: **suspend** the loaded word rather than resolve it by dominance — neutral x1/x2/x3 labels so the term cannot settle the argument by itself. |
| 11 | L34 | Evidence or prior belief? | REAL | Strategy plus a two-sided bound: three to four stories is the window — under it you overreact, over it you paralyse. Watched failure mode: talking to users, prototyping and testing do nothing **unless you adjust course**. Excludes priors (biases and half-truths) and demotes sales calls/tickets/analytics to interview inspiration, not tree input. |
| 12 | L35 | What cuts, and on what basis? | REAL | Trade-off rule with a stated reason: **effort is excluded from opportunity assessment** and belongs to solution evaluation, because an opportunity assumed too hard may have a dead-simple solution. Criterion: stack-ordered **with no ties** — two "first priorities" means nothing is important. Three-way judgement: where a score and my judgement disagree, revisit the estimate, accept the gut may be wrong, or override with the justification written down. "A score is a hypothesis, not a mandate"; trivial impact is sprint planning, not roadmap. |
| 13 | L36 | Are my solutions actually different? | REAL | Criterion that kills a common failure: differentiation, not volume — eight items varying one dimension is one idea. Conflict navigated at two moments: **one solution in flight** keeps the loop moving, yet one-at-a-time **sets you up for confirmation bias**, so test *sets* against the same opportunity. Count moved from ten-plus to two or three, with the reason given. |
| 14 | L37 | Is this worth doing at all? | REAL | A moved centre of gravity with its history: feasibility was a genuine gate and is now the floor, not the ceiling — so a trade-off argued purely on engineering complexity is the tell of a weak answer. Settling questions (viable = pay at scale, reaching past marketing; lovable = fits where users already work). Ownership split of the four risks. AI branch: does the tool **reduce** decisions or add them (cognitive offloading). |
| 15 | L38 | Which outcome am I actually driving? | REAL | Scope judgement: business outcomes a team cannot reliably influence, traction metrics too narrow, therefore product outcome. Conflict navigated: business value leads because it earns the right to serve the customer over time, and the business/customer tension is resolved by starting from the business need. Rule with a condition: a new tree when the **direction** changes, not when the number does. "Desirable now is not enough — must be viable over time." |
| 16 | L39 | Can this be shipped, and in what shape? | REAL | Order-of-operations judgement: appetite first and let design fall out of it, the reverse of estimating. Trade-off rule: fixed time forces the trade-offs, variable scope lets the team make them. Boundary: huge scope narrows the problem or breaks off a meaningful six-week piece. "Good" is relative to the constraints. Mode selection + the five betting questions. Soft no, no backlog. |
| 17 | L40 | Is the shaping sound enough to hand over? | REAL | Two-sided abstraction rule with reasons on both sides: wireframes **over-specify** and hide difficulty behind a "just so" interface; bare words **under-specify** and leave nothing marking what is out of scope. Rabbit holes — places the team could get stuck — handled by declare/cut/specify and put before technical experts. "You do not hand a team a project with holes." |
| 18 | L41 | When is it good enough? | REAL | Stopping rule: compare to **baseline, not to the ideal** — "never good enough" is not a stopping rule. Ordered scope-hammering procedure; tilde the nice-to-haves. Judgement with an explicit bar for the rare case: extend only if the remainder is true must-haves that survived hammering **and** is all downhill — and hitting a cool-down is **evidence the shaping was wrong**, not that the schedule slipped. Cutting scope is not lowering quality. A metric must separate "it worked" from "people tried it once". Unmoved hill-chart dot = a raised hand. |
| 19 | L42 | What am I trading away, and does the team have the standing to do it? | REAL | Criterion that settles the call on empowerment: the team is able to decide the best way to solve the problems it was assigned — and the tell of its absence (being told rather than deciding). Counter-pattern with its long-run consequence: handoff produces mercenaries; the receiving end self-selects to those willing to work that way and is then complained about for lacking initiative. "Empowerment takes stronger leaders, not fewer." Trade-off named: the trio can flex, but you are trading inclusivity for speed. Close with one recommendation, trade-off named, metric that separates worked from tried, linked back to the goal. |

## D. Integrated narrative — 10 paragraphs: **10 REAL**

| # | Line | Paragraph | Class | The decision/judgment present |
|---|---|---|---|---|
| 20 | L46–54 | The method is a set of prevented failures | REAL | A strategy for using the method (read each step as the mistake it prevents) plus the consequence of failing to: do all seven steps without the purposes and you reproduce each step's failure. Also the reason the method exists — slow the rush past the problem, which yields needs half-met. |
| 21 | L56–61 | The weight sits early, and the reason is scoring | REAL | Attention-allocation judgement with reasons, overturning a named wrong intuition (that the creative part is the solution list). The minute counts are statistics **but attached to a decision** — where to spend the hour — and each carries its reason in the corpus ("this is where the answer lives"; "feasibility is not a differentiator; move briskly"). Thin but decision-bearing, not a bare count. |
| 22 | L63–72 | Need and cohort carry the discriminating work | REAL | Two settling tests delivered as tests: more-than-one-way / "Why?" reframing, and cohort falsifiability ("adults 25-35 who are busy" could describe anyone; context and friction names a situation that can be examined). |
| 23 | L74–82 | Evidence is earned | REAL | An exclusion rule with its reason (priors bring biases and half-truths; non-story inputs lack the context a story carries, so they are interview inspiration, not tree input) and a cadence rule with its reason (weekly input avoids a validation mindset and catches feedback early). Plus a named failure mode: most teams believe they do continuous discovery while working with a project mindset. |
| 24 | L84–93 | Outcome before need; product outcome is the right one | REAL | Scope judgement with both rejections (business too hard to influence, traction too narrow); a conflict-resolution rule (start from the business need, ask which customer needs would drive it); a conditioning rule (one outcome per team, split by segment or journey step, because a tree serves one trio charting one outcome). |
| 25 | L95–105 | Prioritisation splits in two | REAL | The split matters more than the framework, with the reason effort is excluded from opportunity assessment; criteria for rejecting instruments (checklists output good/bad, not sequence; single-criterion lenses each fail in a known way); "keep impact deliberately blunt because the alternative is a tangled mess of gut feeling"; "a score is a hypothesis — sort, then re-evaluate, and be willing to conclude the gut is wrong"; scores are living and deviation is legitimate **when the justification is written down**. |
| 26 | L107–119 | Evaluate has moved, and the move is the model | REAL | The historical move with its reason, plus the four risks with ownership assigned per role, plus the AI branch where the build question is gone and is replaced by use-or-task-load / editability / what-happens-when-wrong / cognitive offloading. |
| 27 | L121–133 | Shipping is a separate discipline | REAL | A strategic deferral with its reason (Shape Up targets the risk of not shipping; discovery is out of scope until shipping ability is regained), the appetite instrument with the estimate/appetite inversion, the two-sided abstraction rule, rabbit holes found **before** the team commits. |
| 28 | L135–144 | Knowing when to stop | REAL | A stopping rule with a baseline comparator, an ordered scope-hammering procedure, the bar for the rare extension and its diagnostic value, and a refusal to let quality become indefinite deferral (QA is a level-up not a gate; an unmoved dot is a raised hand). |
| 29 | L146–157 | Who is standing behind the decision | REAL | Empowerment as a testable condition rather than a mood; the handoff counter-pattern and its compounding consequence; "missionaries, not mercenaries"; hire for competence and character rather than cultural fit; the trio flex trade named as a trade to be made knowingly; the 2026 addition — a model output is not a result. |

## E. "How this model may and may not be used" — 6 bullets

| # | Line | Bullet | Class | Reason |
|---|---|---|---|---|
| 30 | L161–164 | Use it to decide, not to display | **REAL** | A usage rule with a criterion: the model earns its place if it changes what you do at the next call; compress and reorder the step list, never announce it — announcing "now I'll move to the L step" marks someone who has read a checklist rather than practised. |
| 31 | L165–168 | The third-party guides are undated, not wrong | **REAL** | A genuine **precedence rule** for adjudicating source conflict: where they conflict, the more recent statement of the method's purpose wins, **not the majority**. This rule is what actually resolves two of the three live contradictions in the corpus. |
| 32 | L169–172 | The model carries the conflict explicitly | BORDERLINE | Honest disclosure of three corpus contradictions (one-question vs clarify-broadly; ten ideas vs two-or-three; feasibility-centred vs viable-centred), but stated as the **document's editorial policy** ("this model carries the conflict explicitly") and resolving none of them. The resolution for two of the three is at L165–168. Legitimate disclosure; thin as judgement. |
| 33 | L173–175 | Adapted from sources, not identical | **RESTATED FACT** | A provenance inventory (one blog breakdown, a book landing page, three third-party guides; books not in corpus) that duplicates the coverage note at L188–190, plus an authority disclaimer about the artifact rather than about the practitioner's work. The only judgement is the closing clause — where this model exceeds the corpus, that is a corpus limit — and it is thin. |
| 34 | L176–179 | Payloads and scaling | **REAL** | A boundary rule about scale with a concrete cut list: the basic truths hold at any size, specific practices are scale-dependent; at two or three people drop cycles, cool-downs, formal pitches and betting table, but **keep shape, bet and build**. This is a genuine "when not to do this" boundary. |
| 35 | L180–181 | Do not treat as authority on sources' full content | BORDERLINE | An epistemic boundary, but about the artifact's authority rather than about the work; the closing clause ("where it is thin, that is because the corpus is thin") is close to tautological. |

## F. Coverage note — 9 items

| # | Line | Item | Class | Reason |
|---|---|---|---|---|
| 36 | L185–186 | Section framing ("recorded as a practitioner … would know them. None has been filled by inference") | **RESTATED FACT** | Meta statement about how the section is written. Carries no practitioner decision. |
| 37 | L188–190 | Primary CIRCLES method not in corpus | LEGITIMATE GAP | Honest, checkable, cited. Description of corpus limits — but honest gap statements are legitimate content, not padding, and not counted as failures. |
| 38 | L191–193 | Four paid books cited, not ingested | LEGITIMATE GAP | Same. |
| 39 | L194–196 | `continuous-discovery/03` carries no substance | LEGITIMATE GAP | Same, and records a discipline (nothing taken from an empty file) — worth keeping. |
| 40 | L197–199 | Grey-literature review is abstract-level only | LEGITIMATE GAP | Same, and carries one usable constraint: technique names may not be quoted (`prio/04` L37). |
| 41 | L200–204 | Lifecycle-aware prioritisation has no method | BORDERLINE | Mostly the status of a doctoral paper (work in progress; contribution = problem framing + taxonomy). The judgement it does carry is real but thin: a named question the expert holds open **with its failure mode** ("the right functionality at the wrong time") and an explicit refusal to invent an answer. |
| 42 | L205–208 | The corpus disagrees with itself about which method governs which risk | BORDERLINE | An explicitly unresolved conflict, honestly labelled as arbitrated by no source. It names both positions and hands the reader an open choice (defer discovery to shipping, vs run it continuously) — genuine content — but supplies no criterion for deciding it. Honest, not padding; incomplete as judgement. |
| 43 | L209–211 | Nothing on pricing, metrics, go-to-market, post-launch | LEGITIMATE GAP | Honest, cited. |
| 44 | L212–213 | No material on legal, compliance, accessibility practice | LEGITIMATE GAP | Honest, cited, and notes the dangling reference (viability reaches into them). |

---

## Every RESTATED FACT item — consolidated (8 items)

| Line | Item | Reason it is a restated fact |
|---|---|---|
| **L3** | `**Phase:** P4 Represent` | Build-stage metadata; describes where the document sits, not what to do. |
| **L4** | `**Inputs:**` sibling-artifact list | A description of the document's own contents. |
| **L5** | `**Corpus:**` 22/23 files, fetch date, citation key | A count, a date and a navigational pointer; no decision attached. |
| **L10–14** | Persona + "three altitudes … moves between them deliberately" | Describes the corpus's structure and the persona. The one real judgement available here (when to move between altitudes) is asserted as intent, not given as a rule. |
| **L16–20** | "The decisions this person repeatedly makes: …" (11 items) | An enumeration of the method's questions — a prose table of contents for the 12 rows. Poses each call, attaches no criterion to any of them. |
| **L22–25** | Corpus's own account of why the method exists + why the model carries purpose | Restates `circles/01` L7/L11-23, then states the artifact's own editorial choice. Build rationale; the practitioner-facing form of the idea is delivered at L46–54 instead. |
| **L173–175** | "Adapted from its sources, not identical to them" | Provenance inventory duplicating the coverage note at L188–190, plus an authority disclaimer about the artifact rather than about the work. |
| **L185–186** | Coverage-note framing sentence | Meta statement about how the section is written; no practitioner decision. |

## Descriptive material inside items I judged REAL — noted, not counted as failures

- **L31 (row 1), demand cell:** the first sentence restates `circles/01`'s claim about why the method works. Descriptive, but the row's cues/decisions/criteria are criterion-bearing, so the row stands.
- **L38 (row 8), criteria tail:** "Google Reader was beloved and shut down; Dark Sky was beloved and shuttered by Apple" — illustration, not a criterion. The criterion it supports ("desirable now is not enough — must be viable over time") is real.
- **L56–61 (narrative 2):** mostly minute counts. Counts **with** a decision attached (where the attention goes; don't spend it on List), so real — but the thinnest of the ten.
- **L100 (narrative 6):** "distrusts single-criterion lenses each for a known reason (`rice/02` L13-14)" points at reasons it does not state. The assertion is real; the reasons are undelivered in-text (`rice/02` L14 supplies them).
- **L129–132 (narrative 8):** the Dot Grid case is a worked illustration of the appetite rule already stated, not an independent criterion.
- **L153 (narrative 10):** "Leadership holds vision, strategy, principles, priorities and evangelism" — a description of what leadership comprises, embedded in a paragraph that is otherwise criterion-bearing.

## Verdict rationale

The artifact's cognitively load-bearing body is uniformly expert cognition: **22/22** across the Cognitive Demands table and the integrated narrative. Each of the 12 rows answers "what problem / which customer / need or want / evidence or belief / what cuts / are solutions different / worth doing / which outcome / can it ship / is shaping sound / when enough / what is traded away" with a settling criterion, not a step recap — falsifiability of a cohort, "more than one way to address it", the three-to-four-story window with both failure directions named, effort excluded from opportunity assessment with the reason given, fixed time versus variable scope with which side does what, the bar for the rare extension and its diagnostic value, and the empowerment litmus test. The trade-off rules are stated as rules (score versus judgement has three named exits; recency beats majority for adjudicating sources; one-at-a-time versus compare-sets is resolved by *when*). The usage section contributes one genuine precedence rule (L165–168) and one genuine scale boundary with a concrete cut list (L176–179).

The restatement is real but structurally peripheral — 8 items, none of them inside the table or the narrative: build metadata (L3–5), the persona and editorial paragraphs (L10–14, L16–20, L22–25), one usage bullet (L173–175), and the coverage-note framing (L185–186). The two sharpest of these are **L16–20**, an enumeration of the method's questions with no criteria, and **L10–14**, which raises altitude-switching as a deliberate move and then declines to say when — the clearest place where a judgement was available and a description was delivered.

The coverage-note bullets are **not padding**: each names a specific, checkable absence with a citation, one records the discipline of taking nothing from an empty file, one carries a usable constraint (technique names may not be quoted), and one states an unresolved conflict honestly rather than inventing an arbiter. They are descriptions of corpus limits — outside the cognition/restatement binary's "expert judgement" side — and are counted separately rather than charged as failures.

