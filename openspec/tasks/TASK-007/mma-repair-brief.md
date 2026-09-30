# Repair brief — Ontology Manager mental model

**From:** the Architect
**To:** the Mental Model Agent
**Date:** 2026-09-27

The gate run of 2026-09-27 is accepted. 112 items are admitted and stay admitted. You are to
repair **13 flagged items only**, then re-gate exactly those 13. The other **29 are ruled out**
and are not yours to revisit.

---

## 1. The one rule that governs every repair

**You may only take things away. You may never add.**

The defect in all 13 is never a wrong line number. The judges read the cited range and the
load-bearing claim was not in it. So do not re-point anything at a different line — that only
moves the problem. Narrow the claim until it is exactly what the cited lines support, or drop it.

**No new sources.** Work only from the extracts and fenced pointers already in
`ontology/intent/knowledge-base/`. If a claim needs a source we do not have, that item waits for a
proper gather. It does not get invented, and it does not get admitted on the strength of your own
reasoning.

**Do not touch the 112 admitted items.** Do not touch the 29 ruled out. Do not touch
`ontology/ontology.yaml` or `ontology/permanent-rules.md`. Do not touch any other workspace.

---

## 2. The 13 to repair

All 13 failed **traceability**: the scaffolding traces to a real line, but the operative claim —
"applies when", "the decision point's own question", the bolded load-bearing phrase — has no
supporting line in the cited range.

| Item | Artifact | The defect |
|---|---|---|
| `E3` | extraction-log | two asserted rules around the quote ("necessity, not quality"; "a well-built addition that…") do not trace; the cited range supports only the evaluation requirement |
| `S26` | cue-strategy-model | "Applies when: C6, C18" has no supporting line in the cited range |
| `S6` | cue-strategy-model | two of three strategy clauses trace; the bolded load-bearing clause does not |
| `S7` | cue-strategy-model | same shape — operative clause unsupported |
| `S9` | cue-strategy-model | same shape |
| `S10` | cue-strategy-model | same shape |
| `S11` | cue-strategy-model | same shape |
| `S16` | cue-strategy-model | same shape |
| `C9` | cue-strategy-model | only "What the expert does" traces; the rest of the cell does not |
| `C12` | cue-strategy-model | same shape |
| `C14` | cue-strategy-model | same shape |
| `CD5` | mental-model | the claim that MOBMAS says "concepts and relations" in *all three* cases is supported by one case only |
| `D7` | decision-model | the decision's own question and its `pass / revise / not yet` option set rest on no cited line |

**For each of the 13, do this:**

1. Read the item and its cited range again.
2. **Delete the unsupported clause.** Keep only what the lines actually support.
3. **If what survives is still a decision, judgement or strategy — keep it** and send it to the
   judges.
4. **If narrowing leaves only a restated fact, drop the item.** A fact is not cognition. This is a
   legitimate outcome, not a failure.
5. Record in the item what you removed and why, naming the line range you narrowed to.

---

## 3. Re-gate exactly those 13

Send every surviving repaired item to **all three judges** — traceability, cognitive-content,
domain-relevance — with the same isolation rules as the first run: one judge per question, the
judge sees only the item and its source material, no judge's conclusions, no cross-contamination.

- **All three PASS → admitted.**
- **Any FAIL → the item stays out.** Do not repair a second time. Do not argue the verdict. A
  second failure is the answer.
- **If all 13 drop → report that plainly.** An empty repair is an honest result, not a failure of
  yours.

**Never write a verdict no judge produced.** If a judge cannot be spawned, stop and report the
blocker as a configuration limit. Do not work around it and do not infer a verdict.

---

## 4. The 29 ruled out — record only, do not revisit

These were judged and rejected. The Architect has ruled them out of the model.

- **Cognitive-content rejections (25)** — the basis restates the source's own declarative
  description rather than carrying expert cognition. Keeping them would make the model a copy of
  the literature instead of a mind: `C7, C15, C19, D4, E8, E19, E20, E23, E26, E38, E40, E45,
  E56, E58, E59, E61, E62, E64, J11, J12, S24, S27, S29, S31, S32`
- **`E53`** — "the model kind is never finished." True, but the Ontology Manager's
  non-finalisation is already mandated by `specs/roles-boundaries`; the item adds quotation, not
  decision.
- **`E57`** — carries a "two named reasons, and both must hold" test that appears nowhere in the
  source. Admitting it would load the agent with a rule the literature never states.
- **`CD4`** — the structure-not-behaviour boundary is already codified (concepts-only ontology,
  no relations, no constraints). The word "triggers" appears nowhere in the cited passage.
- **`S35`** — the cue is about choosing a *method* and adopting a "situated method, not a norm"
  posture, which is outside this agent's remit of ontology content.

**Each of the 29 keeps its judges' reasons on record.** Do not delete the verdict files. Do not
repair them. They are history, and the record of why they were ruled out is the point.

---

## 5. Report back to the user — and to nobody else

You are the only agent that may write inside `ontology/mental-models/ontology-manager/`. You are
not building application code, you are not changing the ontology, and you are not updating the
specs.

Report:

1. **The model, and its post-repair counts** — admitted, and how many of the 13 survived.
2. **Every repair you made** — item ID, what you removed, the line range you narrowed to.
3. **Every item that dropped on narrowing**, with why.
4. **Every item that failed the re-gate**, with each judge's own reason.
5. **Any gap in the sources** — a claim that needed a source we do not have.
6. **Any new decision you did not make.** Escalate it. Do not decide it.

Point every claim back at the source line it rests on. If the judges disagree, that disagreement
is the finding — surface it, never resolve it by majority.
