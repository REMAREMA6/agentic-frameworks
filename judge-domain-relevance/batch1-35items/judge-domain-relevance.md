# Judge verdict — batch1-35items
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 16 of the 35 extracted judgments land somewhere other than a software system — the "riding the elevator" feedback-practice item (E-001), the architect's neutrality against vendors and the human decision-maker psychology (E-015, E-021, E-026, E-033), the enterprise/social-system items (E-016, E-018, E-019), the decision-evaluation procedure and the ops-review, five-whys and architecture-review rituals (E-020, E-022, E-032, E-034), and the scorecard/decision-model representations (E-024, E-025, E-027, E-028); the 19 that hold are the rate-of-change, structure and system-risk judgments (E-002–E-014, E-017, E-023, E-029, E-030, E-031, E-035).
- evidence used: the declaration handed to me — the owner's scope ruling of 2026-10-06 for this build ("software only: a judgment counts only if it lands on a **software system** — not on a social system, a person, a process, a representation, or an event"), recorded with its consequences in openspec-architect/mental-models/architect/13-architect-elevator/01-map.md (lines 140–160), together with the build's own scope test at lines 119–122 ("does the judgment land on the system, or on the person, the process, the representation, or the event? It survives if a fact about the system, a quality attribute, a tradeoff, or whether an option meets a requirement still stands once people, process, and means are removed"), the standing exclusions (Part IV organizations OUT, Part V transformation OUT, Part III communication OUT as craft, ch 2 and ch 5 out as being about the person), and the one in-scope carve-out for representations (ch 22/23 diagrams IN, because Hohpe's claim there is that the diagram *changes the design*); the instruction supplied by the caller ("report per item id; for each fail name whether it lands on a person, a process, a social system, or a representation instead"); the work record — /tmp/opencode/judge_inputs/batch1-35items.md (35 items, each with declared type, line range and verbatim quote), read together with its source artifact openspec-architect/mental-models/architect/13-architect-elevator/02-extract-chunk1.md and the cited lines of openspec-architect/intent/knowledge-base/13-the-software-architect-elevator-2020.txt, which I opened in context around every item (L1600–1799, L1995–2239, L2240–2419, L2470–2600, L2700–2929, L2930–3169) so each judgment was judged as it reads in its chapter and not from the quote alone.
- basis: declared scope = judgments that land on a software system, judged by whether a fact about the system, a quality attribute, a tradeoff, or whether an option meets a requirement survives the removal of people, process and means; declared reason = the item belongs to a knowledge base for a software architect's judgment while designing and evolving software systems.

## Counts

| outcome | items | ids |
|---|---|---|
| PASS — lands on a software system | 19 | E-002 E-003 E-004 E-005 E-006 E-007 E-008 E-009 E-010 E-011 E-012 E-013 E-014 E-017 E-023 E-029 E-030 E-031 E-035 |
| FAIL — lands elsewhere | 16 | E-001 E-015 E-016 E-018 E-019 E-020 E-021 E-022 E-024 E-025 E-026 E-027 E-028 E-032 E-033 E-034 |
| overall | **35** | **FAIL** |

Fails by landing-place: **social system 3** (E-016, E-018, E-019) · **person 4** (E-015, E-021, E-026, E-033) · **process 5** (E-001, E-020, E-022, E-032, E-034) · **representation 4** (E-024, E-025, E-027, E-028).

## Per-item rows

### Chapter 1 — The Architect Elevator

| id | verdict | one-line reason |
|---|---|---|
| E-001 | FAIL — **process** | The chapter is about the architect's *role*, and this item's object is the feedback practice: ride the elevator, observe consequences, keep a short learning loop. Its stated payoff is the "authority without responsibility" antipattern — an organizational role. A design appears only as what "turns out impractical"; remove the people and the loop and the judgment has no referent. |
| E-002 | PASS | Trace a business driver all the way to its design consequence — faster time-to-market → elastic cloud → horizontally scaling → stateless; analytics → Hadoop → local rather than shared storage. The object is system structure and what an option implies. |

### Chapter 3 — Architects Live in the First Derivative

| id | verdict | one-line reason |
|---|---|---|
| E-003 | PASS | Flexible vs complex, high-performing vs comprehensible, maintainable vs cheap-to-construct — quality-attribute trade-offs that belong to the system. |
| E-004 | PASS | Rate of change is the property that makes architecture valuable; a system that never changes needs none. The judgment is about a system property and what it forces architecturally. |
| E-005 | PASS | The forms of change that hit an IT system — requirements, traffic/data volume, runtime environment, context. A cue about what the system must absorb. |
| E-006 | PASS | Hardware and OS layers carry a vast installed base and many dependencies, so all-out replacement is ruinous: evolve, don't revolutionize. A fact about the layers a system is built on, and the stance taken toward them. |
| E-007 | PASS | A software system's first derivative is its build and deployment toolchain; every change passes through it; raising the change rate means tuning it. Object: the system's chokepoint. |
| E-008 | PASS | Interdependencies make small changes ripple; modular separation localizes them and decoupling is the biggest contributor to sustained delivery. Object: system structure. |
| E-009 | PASS | Friction in the pipeline — provisioning lead times, manual deployment steps — raises the cost and risk of every change, hence automate the build chain. Object: the system's change profile, even though some friction is produced by human steps. |
| E-010 | PASS | Poorly tested or poorly built systems take longer to change and break more; low automation plus that quality drives code rot. Object: the quality state of the code and its rot. The fear paragraph makes a person's attitude the mechanism, not the object. |
| E-011 | PASS | Measure test adequacy by whether the suite catches an arbitrary deletion, not by percentage of lines covered. Object: a property of the system's tests. The closing "the determining factor remains decidedly human" is the off-task tail and is not counted for it. |
| E-012 | PASS | A project left without a conscious architectural decision converges on the Big Ball of Mud; local cheap change is bought by withholding the common infrastructure that caps long-term growth. Object: system structure and a real trade-off. |
| E-013 | PASS | Two-speed architecture fails on its own terms: it assumes speed can be bought by compromising quality, and engagement stays coupled to record, so one field addition couples both release cycles. Object: a system-decomposition pattern. |
| E-014 | PASS | Separating rate of change along a different axis — accounting/payroll against core business systems — can work; each class of system takes a different architecture. Object: how the system landscape is partitioned. |

### Chapter 4 — Enterprise Architect or Architect in the Enterprise?

| id | verdict | one-line reason |
|---|---|---|
| E-015 | FAIL — **person** | Sits in "Rate of Change for Architects": keep current through a trusted network of experts, and hold your neutrality against vendors pitching at the IT budget. The object is the architect's stance and the vendor room; no system appears. |
| E-016 | FAIL — **social system** | Weill & Robertson's quadrants: match the IT standardization strategy to how alike the business units are. The conditioning object is the business operating model — a social system. Delete the business units and the rule has nothing to attach to; the IT strategy is the consequent, not the thing judged. |
| E-017 | PASS | Granularity has no safe extreme: a giant monolith is inflexible, a thousand tiny services are hard to manage and carry communication overhead. Object: system granularity and interdependency. The business-architecture analogy in the same sentence is the off-task twin of E-018. |
| E-018 | FAIL — **social system** | The enterprise half of the same sentence: centralizing simplifies *governance* but stifles *local flexibility*. Both ends of the trade-off are properties of the enterprise's governance and division autonomy, not of a software system. |
| E-019 | FAIL — **social system** | "Enterprises resemble a fractal structure," carried by the *Powers of 10* film. The subject is the enterprise across scales, and the warrant is an analogy — a representation. The pattern-of-reasoning payoff belongs to the organization, not to a system being designed. |

### Chapter 6 — Making Decisions

| id | verdict | one-line reason |
|---|---|---|
| E-020 | FAIL — **process** | "You can't judge a decision by its outcome alone" — the object is the act of judging a decision, argued entirely from a lottery ticket and a road crossing. No system, no quality attribute, no option. (Narrowest fail in the batch: it is architect reasoning, but it lands on the evaluation procedure itself.) |
| E-021 | FAIL — **person** | Humans are bad decision makers under small probabilities and grave outcomes, so a good architect should work at becoming a better one. The object is human cognition and the architect's own development. |
| E-022 | FAIL — **process** | The law of small numbers as told through weekly operations meetings that label a week "good" or "bad" by outage counts. The object is a reporting ritual and the events it tallies; the long-run incident trend is mentioned but is not what the judgment is about. |
| E-023 | PASS | Judge the experiment against its confidence interval; if the improvement sits inside it, extend the run instead of putting the change in. Object: whether a proposed change to the system is admitted on valid evidence. (The dashboard itself is not counted for it.) |
| E-024 | FAIL — **representation** | An 82.1-over-79.8 score cannot be shown significant, but numeric scores beat green/yellow/red tables. The object is the scorecard and the traffic-light table — artifacts of comparison. |
| E-025 | FAIL — **representation** | Score charts are reverse-engineered from a preferred outcome, or built to demand quirks only the incumbent has. The object is the comparison artifact and the buying ritual it serves. |
| E-026 | FAIL — **person** | Prospect theory and loss aversion: people refuse a positive expected-value bet and gamble to dodge a certain loss. Object: human bias, illustrated by a coin toss. (The refactoring-vs-short-term-velocity note is the system-facing tail and is not the judgment.) |
| E-027 | FAIL — **representation** | "All models are wrong, but some are useful — don't dismiss a model for simplifying." The object is the model as a representation. Compare the map's carve-out for diagrams, which passed only because Hohpe's claim there is that the diagram *changes the design*; here the claim is about a model's usefulness against instinct. |
| E-028 | FAIL — **representation** | Rerun the model at a 50% likelihood and see whether the decision changes. The object is sensitivity analysis of a decision model — a representation and a procedure — worked through a car purchase. |
| E-029 | PASS | Applied back to IT: cybersecurity risks and outages share small-probability/severe-impact shape, so separate likelihood from impact, baseline the probabilities, and be able to name a one-in-a-million catastrophic failure of *your systems*. Object: system risk. |
| E-030 | PASS | 99.9% uptime needs redundant hardware, failover machinery and doubled licensing against 3.65 hours of monthly downtime. A concrete topology choice weighed on both sides. |
| E-031 | PASS | The best decision is the one you never have to take — eliminate irreversibility in software designs and build in options. Object: how binding the design is. |

### Chapter 7 — Question Everything

| id | verdict | one-line reason |
|---|---|---|
| E-032 | FAIL — **process** | Five whys is a guideline, not a quota — stop when you reach the root cause. The object is an inquiry technique from the Toyota Production System, worked through a car that will not start. No software system. |
| E-033 | FAIL — **person** | Answers like "not enough monitoring" or "not enough budget" are excuse-ism, not root cause. The object is the conduct of the people being questioned. |
| E-034 | FAIL — **process** | Ask "why" in a review to surface assumptions, and require an architecture decision record from any team submitting a design. The object is the review ritual and the record it demands. The decisions and assumptions it would uncover are system-facing, but the judgment as extracted lands on how the review is run and what document is required. |
| E-035 | PASS | Unstated assumptions rot when the environment moves: elaborate GUI configuration tools rest on "writing code is slow and error-prone", which no longer holds — replace them with a few lines of code and a standard toolchain. Object: a design's premise and its replacement. The closing sentence about changing the organization's behaviour is the off-task tail. |

## Notes on where the line was drawn

- **Merge artefacts counted on the dominant object.** E-010 merges the "Poor quality" and "Fear" paragraphs; E-011 keeps the human-factor sentence; E-017 carries the enterprise analogy; E-035 carries the organizational sentence. Where the system half carries the judgment (E-010, E-011, E-017, E-035) the item passes and the off-task tail is named but not counted; where the social half is the whole judgment (E-018) it fails.
- **E-023 is the line call on chapter 6.** Its mechanism is an experiment and its artifact is a dashboard, but what it rules on is whether a change enters the system. Had it stopped at confidence-interval arithmetic it would have failed as process.
- **E-020 is the line call against chapter 6.** It is the same chapter and equally architect-facing in use, but it makes no claim about a system, a quality attribute, or an option; it lands on how a decision is judged.
- **Not judged here:** whether each quote is accurate at the lines it cites (traceability), and whether each judgment is real practitioner reasoning rather than restatement (cognitive content). Both are other judges' questions on this same batch.
