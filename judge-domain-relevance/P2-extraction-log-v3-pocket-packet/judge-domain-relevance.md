# Judge verdict — P2-extraction-log-v3-pocket-packet
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 25 of the 31 pocket items are off-task — 16 in book 01 ch.21 (the whole of the diagramming/presenting chapter: representation fidelity and notation standards, diagram-tool features, presentation craft and slide mechanics, the tablet-over-whiteboard preference, and the chapter's persuasion payoff), plus the sunk-attachment mechanism E0256 that I had predicted would survive; 3 in ch.23 (argument sequencing in negotiation, the 4 C's communication package, and the pragmatism balance as a legitimacy mechanism); and 6 in book 06 (budgeted model upkeep, the three validation-event items, expectation management, and stakeholder engagement as a relationship). The 6 that hold are the design-constraint and environment items: E0255, E0325, E0326, E0328, E0548, E0670.
- evidence used: the declaration handed to me — a mental model of how an architect reasons while designing a software system (what an expert notices, weighs, decides, refuses), for the Architect agent, with the owner's explicit out-of-scope list (the writing task: task files/specs/markdown; OpenSpec itself; the agent's configuration; other agents and handovers; process and workflow rules) and the caller's restatement of my own tests (substitution test, design-fact test, the tells: the object is the representation / the announcement / the session / the meeting / the iteration plan / the people, and the record-versus-decision line set by E0395 holding on coupling and E0208-E0209 falling on discoverability and record-keeping); the work record — /tmp/opencode/pocket_packet.md, 31 items in three pockets, every item checked against its own entry in openspec-architect/mental-models/architect/extraction-log-v3.md and against the cited line ranges in openspec-architect/mental-models/architect/sources-text/01-fundamentals-of-software-architecture-1e-full.txt (L10680-L11080, L11995-L12300) and 06-software-systems-architecture-2005.txt (L7100-L7141, L7840-L7900, L13970-L14065, L19320-L19360); and my four prior verdicts in this workspace (P2-extraction-log-v3, -category-sweep, -cluster-packet, -final-call), re-tested rather than inherited, including the 49-item OFF-TASK list and the three pocket predictions this packet was built to test.
- basis: declared scope = architect cognition for software system design; declared reason = use by the Architect agent deciding within a system design

## Counts

| pocket | items | RELEVANT | OFF-TASK | IRRELEVANT |
|---|---|---|---|---|
| Pocket 1 — book 01 ch.21 Diagramming and Presenting | 17 | 1 | 16 | 0 |
| Pocket 2 — book 01 ch.23 leftovers | 6 | 3 | 3 | 0 |
| Pocket 3 — book 06 documenting/reviewing + expectation | 8 | 2 | 6 | 0 |
| **overall** | **31** | **6** | **25** | **0** |

- RELEVANT (6): E0255, E0325, E0326, E0328, E0548, E0670
- OFF-TASK (25): E0253 E0254 E0256 E0257 E0258 E0259 E0260 E0261 E0262 E0263 E0264 E0265 E0266 E0267 E0268 E0269 / E0316 E0324 E0327 / E0532 E0545 E0546 E0547 E0662 E0897
- IRRELEVANT: 0 — every item fell on one side of the architect-reasoning axis.
- overall: **FAIL**

## Per-item rows

### Pocket 1 — book 01 ch.21 Diagramming and Presenting Architecture

| id | verdict | one-line reason |
|---|---|---|
| E0253 | OFF-TASK | The chapter's payoff function: technical brilliance is inert unless it is funded and built, so presentation is a load-bearing skill. The object is persuasion and the architect's return; substitute managers, developers and the funding conversation and nothing about the system is left (the E0270 shape). |
| E0254 | OFF-TASK | Representational consistency — always show a part's place in the whole before changing views — with the stated benefit that viewers stop being confused about scope. Object: the representation and the viewer's confusion. |
| E0255 | RELEVANT | Narrowest keep of the run. The criterion as extracted is that early representations are provisional because the design is not yet settled, so the architect must not convert a sketch into an investment that is later defended — a design-status judgment (the E0101/E0102 family). Its tool-preference clause ("learn your tool deeply") is the off-task half and is not counted in its favour. |
| E0256 | OFF-TASK | Attachment is proportional to production time, therefore use low-tech artifacts early so they can be discarded. Remove the artifact and what remains is a bias claim about a person and a claim about tool fidelity; the design enters only as the thing that "emerges". Same split as E0867 vs E0868, applied inside one paragraph. |
| E0257 | OFF-TASK | Tablet-under-projector beats whiteboard: unlimited canvas, non-destructive what-ifs, already-digitised output, fancy tool only after the team has iterated enough. Object: the medium and the capture step; nothing about the system survives removing the tablet. |
| E0258 | OFF-TASK | Layers are a baseline tool feature serving readability and incremental-build staging. Object: a drawing-tool capability and the staging of a presentation. |
| E0259 | OFF-TASK | UML failed as a committee compromise and only class and sequence diagrams survive. Object: the notation standard's adoption history and its remaining diagram types. |
| E0260 | OFF-TASK | C4 fits monoliths and fights microservices; ArchiMate for the enterprise. Notation fitness as a tool-selection warning, and the same object as E0302 (stencil library), which I already held off-task. My prediction that it would survive was wrong — the system is the *subject* of the sentence, not the object of the judgment. |
| E0261 | OFF-TASK | Keep line weights and arrowhead semantics consistent; solid/dotted carry sync vs async. Object: drawing convention; remove the diagram and the convention has no referent. |
| E0262 | OFF-TASK | Add a key whenever shapes could be misread; a misleading diagram is worse than none. Object: the legend and the picture. |
| E0263 | OFF-TASK | Document versus presentation is who controls pace, so time manipulation is the core presentational skill. Object: the medium and the presenter. |
| E0264 | OFF-TASK | Transitions and animations hide slide boundaries and mark topic change; do not pad content to fill a slide. Object: slide mechanics. |
| E0265 | OFF-TASK | Bullet-Riddled Corpse diagnosed channel-theoretically — text overloads the verbal channel and starves the visual one. Object: how information is distributed across two presentational channels. |
| E0266 | OFF-TASK | The mechanics of an incremental build: a borderless white covering box and a build-out, to hold suspense. Object: what to click, in what order. |
| E0267 | OFF-TASK | Infodeck versus presentation differ on comprehensiveness and time elements, selected by delivery mode. Object: the artifact/medium choice, and stopping a live presentation in favour of email. |
| E0268 | OFF-TASK | Comprehensive slides make the live presentation redundant — email the deck. Object: the channel. |
| E0269 | OFF-TASK | Invisibility: a blank black slide switches off the visual channel so attention collapses onto the speaker. Object: a one-click presentational technique, closed by the chapter's persuasion appeal. |

### Pocket 2 — book 01 ch.23 leftovers

| id | verdict | one-line reason |
|---|---|---|
| E0316 | OFF-TASK | Save cost and time arguments for last because opening with them puts the negotiation on the wrong foot. Object: the order of rhetorical arguments in an exchange; the E0312/E0321 shape. |
| E0324 | OFF-TASK | The 4 C's (communication, collaboration, clarity, conciseness) packaged as the antidote to accidental complexity — the source states the payoff as becoming the team's go-to person and earning respect. Object: the architect's interpersonal qualities as a named checklist; remove the team and it is empty. |
| E0325 | RELEVANT | Pragmatism defined as explicitly accounting for budget, time, team skill set, trade-offs and technical limitations when creating a solution while still applying imagination. Object: the constraint set weighed in choosing a design — the tradeoff discipline itself. |
| E0326 | RELEVANT | The team's existing skill set and skill level is a first-class constraint on any architectural solution, named alongside cost, time and technical limits. Object: a precondition on the solution's admissibility (the E0103/E0184 family), not on the team. Had it said "train the team", it would fall. |
| E0327 | OFF-TASK | The pragmatic/visionary balance is presented as an excellent way of gaining respect — stakeholders appreciate it, developers appreciate it. The design content is already carried by E0325 and E0326; what is left is the architect's legitimacy with people. |
| E0328 | RELEVANT | For elasticity, first identify and isolate the actual limiting factor (database, invoked service, external source) before designing — explicitly to avoid jumping to an elaborate pattern like a data mesh that may not address the real limit. Object: the system's bottleneck. (Unpredicted neighbour; held.) |

### Pocket 3 — book 06 documenting/reviewing + expectation management

| id | verdict | one-line reason |
|---|---|---|
| E0532 | OFF-TASK | Models must be updated regularly with budgeted routine maintenance, or they stop reflecting reality and "die". The stated harm is the document's obsolescence and upkeep effort — record-keeping mechanics, the E0209 side of the line, not E0395's coupling. |
| E0545 | OFF-TASK | Presenting a candidate architecture does not validate it unless the presentation is structured to make the audience reason about implications. Object: the audience's engagement and the false sense of security it produces. |
| E0546 | OFF-TASK | Presentations give only shallow analysis, so pair them with more rigorous techniques. Object: the depth of the medium and the shape of the technique portfolio — a validation-event judgment, not a judgment applied to a design option (contrast E0322, which is). |
| E0547 | OFF-TASK | Give every attendee a role in the formal review and separate presenter from moderator. Object: the meeting and its roles; tell confirmed. |
| E0548 | RELEVANT | Analysing each scenario in turn exposes unmet needs and conflicts between scenarios that are individually satisfiable but not together. Object: the architecture's satisfiability against the requirements set. (Unpredicted neighbour; held.) |
| E0897 | OFF-TASK | Communicate clearly what will be delivered and when, and obtain agreement to compromises. Object: the announcement and the agreement against a plan; the compromises' substance sits elsewhere in the chapter (E0898, E0900). |
| E0662 | OFF-TASK | Engage early with the operational groups and stress the value of their contribution. Remove the people and nothing remains — the residue test that keeps E0670 in and puts this out. The operational-requirements rationale is real but is the rationale, not the criterion (the E0279/E0280 pattern). **My prediction that it would survive was wrong.** |
| E0670 | RELEVANT | Involve people who know the target production environment early and get their advice on how it works and the level of integration needed. Remove the experts and the residue is a fact about the system: the existing production environment and its integration needs are a design constraint discovered late otherwise. Deployment-environment family (E0869, E0872, E0665). |

## The line, stated once and applied

**The design-fact test.** Remove the means — the tool, the medium, the medium's audience, the meeting, the channel, the people. If what remains is a fact about the system, a quality attribute, a tradeoff, or whether an option satisfies a requirement, it is RELEVANT. If what remains is a rule about the representation, the exchange, or the artifact's upkeep, it is OFF-TASK.

**Two splits that carry the whole packet.**

1. **E0255 vs E0256** — one paragraph, two objects. E0255's criterion is the provisional status of an early representation (the design is unsettled, so do not harden it into an investment you will defend): a fact about where the design stands. E0256's criterion is the proportionality of a *person's* attachment to production effort, with tool fidelity as the remedy: a fact about the architect and the artifact. Same split as E0867 (build determinism) against E0868 (payback), applied inside a single pair of sentences.
2. **E0662 vs E0670** — the same remedy ("engage early with operations people") applied to two objects. E0670's object is the *production environment*: remove the experts and the environment's integration requirements remain as a constraint the design must satisfy. E0662's object is the *relationship and the recognition of value*; remove the group and the sentence is empty. This is the residue test, and it is what makes the difference.

**Three neighbours of chapter 21 that must not be dragged in with it.** E0260 is a tool-selection warning about notation standards, the same object as E0302 (stencil library), which is already in the drop list. E0259 is a notation's adoption history. E0254/E0261/E0262 are drawing conventions. Chapter 21 as a whole contains exactly one design fact — E0255 — and it is the chapter's diagram-tool advice, not its persuasion or slide material.

## Did my predictions hold?

Reported plainly, including where I was wrong.

### Pocket 1 (book 01 ch.21) — predicted 14 off-task, 3 survivors
- **Predicted off-task that actually held (14 of 14):** E0253 E0254 E0257 E0258 E0259 E0261 E0262 E0263 E0264 E0265 E0266 E0267 E0268 E0269.
- **Predicted survivors that actually held (1 of 3):** E0255.
- **Predicted survivors that fell (2):** **E0256** and **E0260**. I predicted roughly 20-25 items off-task across the three pockets and got 25; I also predicted three survivors and got one. Both misses are the same kind of error: I credited items as design facts when the system was the *subject* of the sentence rather than the *object* of the judgment. E0260 is the clearest — "C4 fits monoliths, less well microservices" is a true fact about the system, but the architect's judgment is about which notation to standardise on, exactly as in E0302, which I had already dropped. E0256 is the sunk-attachment mechanism, whose remedy is an artifact's fidelity.
- **Net:** 16 off-task, 1 relevant. Two more off-task than predicted.

### Pocket 2 (book 01 ch.23 leftovers) — predicted 3 off-task, 2 survivors
- **Predicted off-task that held (3 of 3):** E0316 E0324 E0327.
- **Predicted survivors that held (2 of 2):** E0325 E0326.
- **Unpredicted neighbour:** E0328 — held (relevant).
- **Net:** 3 off-task, 3 relevant. Prediction exact.

### Pocket 3 (book 06 documenting/reviewing + expectation) — predicted 5 off-task, 2 survivors
- **Predicted off-task that held (5 of 5):** E0532 E0545 E0546 E0547 E0897.
- **Predicted survivors that held (1 of 2):** E0670.
- **Predicted survivor that fell (1):** **E0662**. My stated reason for expecting it to hold was that its neighbours "turn on the production environment, which the test admits". That was wrong: E0662 turns on the engagement and the recognition of value; only E0670 turns on the environment. The distinction I drew in advance ("the object is the design/environment, not the people") was not the test I then applied — the residue test was, and E0662 is empty without the group.
- **Unpredicted neighbour:** E0548 — held (relevant).
- **Net:** 6 off-task, 2 relevant.

**Summary of prediction accuracy: 22 of 22 predicted off-task items held; 4 of 7 predicted survivors held (E0255, E0325, E0326, E0670); three predicted survivors fell (E0256, E0260, E0662).** The systematic lesson: my predictions were reliable about the *bulk* (the presentation, notation and negotiation material) and unreliable at the person-or-system seam, where I credited the presence of a system fact in the rationale and mistook it for the criterion. The volume prediction of "roughly 20-25 further off-task" was right — 25.

## THE FINAL CATEGORY CLOSURE

**Arithmetic.** Prior runs: 49 off-task (category sweep 9 ∪ cluster packet 37 = 39 unique, less the E0884 reversal; final-call added 11 new). This run adds **25 new**; none collides with the earlier 49. **49 + 25 = 74 off-task items.**

### A. Architect-as-team-controller, and ownership of team effectiveness (20)
E0270 E0271 E0272 E0273 E0274 E0275 E0278 E0279 E0280 E0281 E0282 E0283 E0284 E0285 E0286 E0287 E0288 E0289 E0290 E0311
*Tell: the variables are control, involvement, guidance, mentoring, span of control.*

### B. Team sizing and team-health monitoring (6)
E0291 E0292 E0293 E0294 E0295 E0296
*Tell: how large to make the team, the named size pathologies, and the routine that watches for them.*

### C. Checklist as a management technique (8)
E0297 E0298 E0299 E0300 E0301 E0303 E0304 E0305
*Tell: the artifact being designed or governed is the checklist.*

### D. Notation and stencil consistency (1)
E0302
*Tell: the object is the representation.*

### E. Backlog and iteration planning (1)
E0246
*Tell: the object is the iteration plan.*

### F. Session and facilitation mechanics (1)
E0241
*Tell: the object is the meeting.*

### G. Decision-communication mechanics (3)
E0208 E0209 E0210
*Tell: the object is the announcement, not the decision or the system.*

### H. Persuading, disagreeing, and navigating the exchange (6)
E0312 E0319 E0320 E0321 E0329 E0330
*Tell: the criterion is reception, tone, or who decides alone.*

### I. Release/lifecycle rigour and cost-only automation (2)
E0868 E0883
*Tell: the object is the process or the tooling investment.*

### J. Staffing capacity on a plan (1)
E0902
*Tell: the object is a staffing plan.*

### K. Presentation craft, media and slide mechanics (7) — new this run
E0263 E0264 E0265 E0266 E0267 E0268 E0269
*Tell: the object is the medium, the slide boundary, the animation, or the channel. This is the whole of book 01 ch.21's presenting half.*

### L. Representation fidelity, diagram tools and notation standards (7) — new this run
E0254 E0257 E0258 E0259 E0260 E0261 E0262
*Tell: the object is the drawing, the drawing tool, or the notation standard. Extends shape D — a build may merge D into L, giving 8.*

### M. Artifact attachment and disposability (1) — new this run
E0256
*Tell: the object is the artifact's production effort and the architect's sunk attachment to it.*

### N. Persuasion, legitimacy and communication-quality packaging (4) — new this run
E0253 E0316 E0324 E0327
*Tell: the architect's return depends on being funded, believed or respected, plus the packaged interpersonal qualities (the 4 C's) that buy that. E0324 may alternatively be filed with shape C.*

### O. Model currency and documentation upkeep (1) — new this run
E0532
*Tell: the artifact's obsolescence and the effort budgeted to prevent it.*

### P. Validation-event and review-meeting mechanics (3) — new this run
E0545 E0546 E0547
*Tell: the object is the validation event — the audience's engagement, the shallowness of the medium, the roles in the room.*

### Q. Expectation management against a plan (1) — new this run
E0897
*Tell: the object is the announcement and the stakeholder's agreement to a plan.*

### R. Stakeholder engagement as a relationship practice (1) — new this run
E0662
*Tell: the object is the people and the recognition of their contribution; no residue without them. May be folded into shape A.*

### FLAT DROP LIST (74)
E0208 E0209 E0210 E0241 E0246 E0253 E0254 E0256 E0257 E0258 E0259 E0260 E0261 E0262 E0263 E0264 E0265 E0266 E0267 E0268 E0269 E0270 E0271 E0272 E0273 E0274 E0275 E0278 E0279 E0280 E0281 E0282 E0283 E0284 E0285 E0286 E0287 E0288 E0289 E0290 E0291 E0292 E0293 E0294 E0295 E0296 E0297 E0298 E0299 E0300 E0301 E0302 E0303 E0304 E0305 E0311 E0312 E0316 E0319 E0320 E0321 E0324 E0327 E0329 E0330 E0532 E0545 E0546 E0547 E0662 E0868 E0883 E0897 E0902

*(If a build declines the E0884 reversal from an earlier run, add E0884 → 75. E0884 is not re-ruled here.)*

## Is the category closed across the 1,330-item log? — No

**Book 01 is now closed.** All 249 book-01 items are extracted, and every soft-skill chapter in it has been ruled across my runs: ch.20 risk (four packets), ch.21 diagramming/presenting (this packet, all 17 items E0253-E0269), ch.22 team control (cluster packet), ch.23 negotiation and leadership (final-call packet plus this packet's six leftovers), ch.24 career path (E0331-E0335). A tell-language scan of the 154 book-01 items my runs have not individually ruled — almost all of them in the technical chapters on characteristics, styles and patterns — returned six candidates, of which four (E0092, E0145, E0160, E0163) are plainly design content, and two are borderline rather than clear: **E0219** (three self-approval criteria — cost at hours × FTE rate, cross-team impact, security — any of which removes the decision from the architect's authority, with thresholds "agreed and documented for all architects"; I expect OFF-TASK on the governance-rule-set reading, but its criteria name impact and security, so it is a genuine coin-flip) and **E0332** (a personal technology radar classifying candidates into hold/assess/trial/adopt; I expect OFF-TASK as a classification instrument, the shape C/D family).

**Books 02, 03 and 05 hold almost nothing.** I sampled book 05 (354 items, none ruled by me) with the same tell scan and got eight hits, of which only E1107 ("a design that only its author understands is fragile") is even arguable, and it reads as design comprehensibility. Books 04 (86), 09 (21) and 10 (10) are small and technical on their face.

**Book 06 is where the category remains open, and I can name the ids rather than describe a pocket.** 524 items, of which my five runs have ruled about 25. I have never sampled its architecture-definition-process chapters, and they are structurally where the owner's excluded "process and workflow rules" territory lives. On a tell scan of the whole book these are the specific ids I would expect to fall next, with the reason each is a candidate:

| id | line | why I expect it off-task |
|---|---|---|
| E0661 | L13967 | An incident-identifier and resolution-status SLA for the accepting support organisation (status within 75% of target resolution time). Object: a support desk's process. The clearest one. |
| E0925 | L20515 | Retain enough time in an architectural role during construction to oversee, **mentor** and review. Object: the architect's time and their mentoring of people (shapes A/H). |
| E0926 | L20532 | Retain a role in production after delivery even when other work has absorbed your attention. Object: the architect's continuing role. |
| E0928 | L20594 | Be fully consulted and involved in decommissioning. Object: lifecycle involvement of the person, not the system — though the data-retention constraints in the same passage are in scope. |
| E0888 | L18932 | Perspective selection is explicitly "a time allocation decision made under scarcity". Object: the architect's effort budget (contrast its neighbour E0887, which is about relevance and magnitude). Borderline. |
| E0642 | L12231 | Counteract self-interest bias by stepping back to survey all development aspects and bring in specialists. Object: the person's attention — the same shape as E0256, which I have just dropped. |
| E0478 | L5092 | With a large stakeholder group the architect must actively manage it and balance and prioritise group needs. Object: the group's management. |
| E0482 | L5295 | Where real stakeholders do not yet exist, stand in proxies meeting the same criteria. Object: a workshop facilitation technique. |
| E0499 | L5821 | Excluding stakeholders from scenario identification is dangerous because they find scenarios faster than the architect can. Object: participation in an activity (shape F). |
| E0555 | L8316 | Review each part of the architecture as soon as it exists with the stakeholders most affected, rather than waiting for a final review. Object: the sequencing of review events. |
| E0557 | L8391 | Formal sign-off records agreement but not understanding and is weak evidence of stakeholder satisfaction. Object: sign-off as evidence of acceptance — the E0545 shape. Borderline, because "sign-off is not proof of correctness" has a design-relevant reading. |
| E0923 | L20442 | First-cut models are explicitly incomplete, their purpose being a reviewable starting position with stakeholders. Object: the artifact's purpose as a review prop. Borderline. |

**Plainly:** the category is **not closed**. It is closed for book 01 in its entirety, it is very unlikely to exist at meaningful density in books 02, 03 and 05, and it remains open in book 06's process chapters — where I would expect roughly 10 to 20 further off-task items out of the ~500 unruled, concentrated in the architecture-definition-process, role-of-the-architect, and stakeholder-participation material. Given that my last three predictions understated this category by 22 items in total, I would treat 20-30 as the honest upper expectation rather than 10-20, and I would not sign the category closed until book 06's ch.5-7 and ch.27-28 material is ruled.

## What the build should keep from this packet

Six items survive and each earns its place:

- **E0255** — early representations are provisional because the design is unsettled; do not harden a sketch into a defended investment. *The narrowest keep; flagged as the item that moves if the build wants a stricter line, and it moves alone — E0256 and E0260 already carry no design criterion.*
- **E0325 / E0326** — pragmatism as explicit accounting for budget, time, team skill, trade-offs and technical limits; team skill level as a first-class constraint on the solution. The tradeoff discipline, with the same refusal as E0327: the balance is the object, respect is the payoff.
- **E0328** — find and isolate the actual limiting factor before designing; do not reach for the elaborate pattern first. Diagnostic-before-solution, the E0318 family.
- **E0548** — scenarios individually satisfiable can conflict; analysing them in turn is what exposes it. Requirements-set versus architecture.
- **E0670** — the existing production environment and its integration needs must be understood early. The environment as the binding constraint, and the residue that keeps it in while E0662 falls.
