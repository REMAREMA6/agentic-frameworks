# Judge verdict — comm-batch6-cog

- judge: judge-cognitive-content
- verdict: FAIL
- reason: 4 of 54 items are restated facts (a definition, a one-sided benefit/consequence, or an unevidenced characterization) with no rule, stance, trade-off, or decision attached: E-012, E-020, E-045, E-054.
- evidence used: the basis (54 items in /tmp/opencode/judge_inputs/comm-batch6-54items.md, each with id, declared type, source pointer, extractor judgment, verbatim quote); the declaration fields (batch scope: documentation/architecture practice, 54 items); no separate work report was supplied.
- basis: as supplied by the caller; each item judged on the content of its quote, not its declared type.

## Standard applied

PASS if the quote contains at least one of: (a) a prescription/rule/recommendation (should, need to, must, don't, recommend, makes sense to, consider, ensure); (b) an explicit weighing or contrast of alternatives, or a cost-versus-benefit trade-off; (c) an evaluative determination about a practice (wasteful, risky, negative, impossible, good practice) backed by reasoning; (d) a stated position/stance. FAIL if it only defines or aliases a term, describes structure/properties, or states a one-sided benefit or bare consequence with no position, prescription, or comparison.

## Per-item verdicts

- E-001 — PASS: contrast of alternatives drawn to a conclusion ("This is not true of documentation in Word, Notion, or another proprietary format").
- E-002 — PASS: explicit trade-off weighing ("You need to weigh all the trade-offs when selecting your tools").
- E-003 — PASS: rule plus counter-consideration ("A standard such as UML or ArchiMate may end up reducing access").
- E-004 — PASS: preference among named alternatives with consequence ("Using standards that are simple ... will increase your pool of maintainers").
- E-005 — PASS: decision guidance by contrast (HTML/CSS vs Markdown/Asciidoc).
- E-006 — PASS: prescription ("Move knowledge from email to a location it will be safe, searchable, secure, and accessible").
- E-007 — PASS: prescription with rationale (automatic notification "prompts the team to check for downstream effects").
- E-008 — PASS: prescription with reason ("It makes sense to use a template ... Even someone new to a project has somewhere to start").
- E-009 — PASS: applies a named rule to a new domain ("This is another coding principle that should be applied to knowledge management and documentation").
- E-010 — PASS: rule ("don't decide and document what you think you will need in the future but only what you know you need now").
- E-011 — PASS: reasoned causal chain ending in a judgment ("That is a lot of wasted effort that becomes costly").
- E-012 — FAIL: one-sided benefit statement; no rule, position, or comparison. Offending text: "When only what is important now (or before now) is included in the documentation, you have less to search through to find what you need". Restatable without exercising judgment; the just-in-time stance it serves is not taken in the quote.
- E-013 — PASS: explicit cost-versus-value weighing reaching a determination ("its maintenance costs much more than it delivers, the net overall value of the documentation will be negative").
- E-014 — PASS: prescription for a constrained situation ("Defer as much as you can").
- E-015 — PASS: prescription with reasons (retire artifacts; "saves time ... prevents readers from consuming out-of-date information").
- E-016 — PASS: strategy for a conflict case (convince by doing; artifact "very obviously marked as a draft").
- E-017 — PASS: prescription ("Create a place to record information that could be relevant in the future").
- E-018 — PASS: stance with enumerated reasons ("Deferring architecture decisions for as long as possible is good practice for a few reasons").
- E-019 — PASS: position backed by comparison ("Refactoring to add something is easier than rewriting to remove or make a change").
- E-020 — FAIL: definition-dominant restatement; no rule, weighing, or decision. Offending text: "An architecture decision record (ADR) is a record of an architectural decision and the reasoning behind it that can be used in the decision-making process itself." The tail ("ADRs are key to communicating architectural decisions ... without documenting these decisions, they ... are easily lost and forgotten") is a generic importance claim and generic observation of loss; it prescribes nothing (contrast E-022) and weighs nothing.
- E-021 — PASS: reasoned risk judgment with causal chain ("the change may cause huge problems ... until a lot of time and money have been wasted").
- E-022 — PASS: prescriptive decision rule (when to write an ADR; "you should create your own ADR and reference the original ADR").
- E-023 — PASS: prescription attached to description ("Adjust the style of your ADR template to the storage method you are using").
- E-024 — PASS: rule with rationale (title/filename "should start with an identifier and then the decision made").
- E-025 — PASS: rule with reason (ADR "should be immutable ... except for the status because maintaining a history ... is important").
- E-026 — PASS: explicit recommendation weighing alternatives ("I recommend using Decided instead of Accepted and Rejected statuses").
- E-027 — PASS: prescriptions with design rationale ("the Context section should answer ... You should include any assumptions, constraints, or decision drivers").
- E-028 — PASS: stance with reason ("this is important so the reader understands how the options were analyzed").
- E-029 — PASS: prescriptions incl. a trade-off rule ("All trade-offs should be stated and considered, whether they apply to your evaluation criteria or not").
- E-030 — PASS: stance grounded in trade-off philosophy ("There are no silver bullets ... Trade-offs will always be necessary").
- E-031 — PASS: rules with reasoning ("You do not have to follow all the advice ... but you should have reasons").
- E-032 — PASS: prescription with rationale ("Don't just state costs ... include the figures you entered into the calculation").
- E-033 — PASS: trade-off named and mitigations prescribed ("The trade-off to showing your work is that your ADR can become long and noisy. Mitigate this by ...").
- E-034 — PASS: scaling rule ("The amount of detail included in your ADR should match the ramifications of the decision").
- E-035 — PASS: prescription ("You should reference ADRs from your code and other documentation, including diagrams").
- E-036 — PASS: stance with counter-consideration ("beware of adding too much red tape to the process or it will be circumnavigated").
- E-037 — PASS: position on a decision with reason ("The storage location of your ADRs is important because all stakeholders need to have access").
- E-038 — PASS: prescriptive rules incl. a sub-decision ("I recommend adding a further D for decisions ... Keeping ADRs separate means they are easier to find and access").
- E-039 — PASS: prescription ("The storage location and mechanism ... must fit within the workflow").
- E-040 — PASS: rules with escalation ("these links should never be broken. Ensure that you have a process ... Better still, use a tool").
- E-041 — PASS: decision rule ("Store ADRs against the product, not a project").
- E-042 — PASS: prescription with rationale ("create ADRs using the systems and applications your colleagues are already using").
- E-043 — PASS: stance with reasons ("Decision making should be an agile process ... decisions cannot be put off forever").
- E-044 — PASS: rule with supporting rationale ("create an ADR or proposal with no more than three options ... research shows people are less likely to decide").
- E-045 — FAIL: definition/alias plus one-sided benefit claims; no rule, weighing, or decision. Offending text: "Architecture characteristics, also known as system quality attributes or quality characteristics, are the priorities for your system or product." and "Taking the time to pull these characteristics out of your analysis can enable you to design your architecture to meet your stakeholders' priorities. Recording them so they can be used effectively will put you on the road to actually meeting these priorities" (benefit statements only: no prescription, no alternatives, no trade-off).
- E-046 — PASS: guidance plus stance ("The documented requirements are a good place to start drawing out the architectural characteristics"; characteristics "become a compass ... cornerstone of decision making").
- E-047 — PASS: position/stance ("Defining one ultimate list ... is impossible ... it depends. But ... you can create a good enough list that fits your company and/or product").
- E-048 — PASS: rule with rationale ("recommend choosing no more than seven architecture characteristics ... your design cannot meet every single ... so you need to prioritize").
- E-049 — PASS: rule about scope ("These do not need to be counted toward your seven, but you can include them ... if you think they are critical enough").
- E-050 — PASS: stance/decision guidance ("Consider defining architecture characteristics to be an agile process"; security "may need to be bumped from the implicit characteristics into the top seven").
- E-051 — PASS: prescription ("you should revisit the architectural characteristics ... Defined business milestones could trigger this review, or a review ... every x months").
- E-052 — PASS: prescription ("you should use them to develop and back up the rest of your design").
- E-053 — PASS: prescriptive recording list ("To record effective architecture characteristics, try the following: Indicate which area(s) ... Record the source(s) ... Give each characteristic an identity ...").
- E-054 — FAIL: bare, unevidenced characterization of a technique; no rule, decision, reasoning, or trade-off. Offending text: "An ADR is an effective structure for recording your decisions about architecture characteristics."

## Result

FAIL — 4/54 restated facts: E-012, E-020, E-045, E-054.
