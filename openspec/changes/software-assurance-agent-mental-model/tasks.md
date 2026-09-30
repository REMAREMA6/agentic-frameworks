## 1. Knowledge base — expert field material (iron rule: KB first)

- [ ] 1.1 Gather the **expert assurance and test-engineering knowledge base**: how experienced assurance and test engineers judge evidence sufficiency, weigh risk, choose techniques, and decide a result is trustworthy. Practitioner papers, books, talks, and worked accounts.
- [ ] 1.2 **Do not** gather the system's own machinery as source material — not the controller design, the methodology or tool registry profiles, the schemas, or the audit tooling. If any of it is included, say so in the report; including it as mental-model source is the failure this task exists to avoid.
- [ ] 1.3 Place the knowledge base under the software-assurance workspace so the Mental Model Agent can read it.
- [ ] 1.4 Record what the material does **not** cover. Uncovered judgement areas are gaps to be named, not filled by invention.

## 2. Software-assurance mental model (built by the Mental Model Agent)

- [ ] 2.1 Run the Mental Model Agent on the software-assurance knowledge base (CTA framework — Understand, Extract, Analyze, Represent — with the three judge gates per phase).
- [ ] 2.2 Produce the four reasoning categories: **Priorities**, **Tradeoffs**, **Technique Choice**, **Validation Thinking** — the same shape the video framework uses.
- [ ] 2.3 Every pattern traces to the expert material it came from, with the source named.
- [ ] 2.4 The Build Report records gaps and judge disagreements with user sign-off, following the material-traceability iron rule.

## 3. Wire the Decision agent as the reader

- [ ] 3.1 Wire the **Decision agent** to consult the software-assurance mental model when the software-assurance agent needs a decision the machinery does not make.
- [ ] 3.2 Confirm the **software-assurance agent is barred from reading its own model** — it asks the Decision agent instead. This is the existing `roles-boundaries` rule; this task obeys it, it does not relax it.
- [ ] 3.3 Confirm deterministic machinery stays supreme: where the controller, registry, or gates have an answer, that answer governs and the mental model does not override it.
- [ ] 3.4 Confirm that after a Decision-agent consultation the agent still executes with **its own procedures**, unchanged.

## 4. Operational check

- [ ] 4.1 Take one real judgement the machinery does not decide — evidence sufficiency, or which methodology profile actually fits.
- [ ] 4.2 Route it: the agent asks the Decision agent, the Decision agent consults the mental model and returns a decision, the agent acts on it.
- [ ] 4.3 Verify no module and no `.saa/` data was modified by the check.
- [ ] 4.4 Verify the software-assurance agent did **not** open its own mental model at any point.

## 5. Validation

- [ ] 5.1 `openspec validate --all` passes.
- [ ] 5.2 Confirm no module changed: the controller, test-strategy, evidence-audit, visual-inspection, ask-when-uncertain, and mvp-e2e are byte-identical to their pre-task state.
- [ ] 5.3 Confirm the 11 verified `.saa/` tasks and existing `.saa/` data are untouched.

## Report

Write what the knowledge base actually contains, where each judgement pattern came from, which areas the material does not cover, how the Decision agent was wired, and what the sample judgement produced. Be plain about any judgement the model could not settle.
