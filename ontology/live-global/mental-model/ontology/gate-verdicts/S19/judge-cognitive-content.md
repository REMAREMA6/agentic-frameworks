# Judge verdict — S19

- judge: judge-cognitive-content
- verdict: PASS
- reason: The basis is a decision procedure, not a restatement: it splits ontology adequacy into two independent checks that probe different layers of the same artifact — the terminology layer (can the ontology *represent* the question in its own vocabulary) and the axiomatic layer (can it *characterise* the answer via its axioms and definitions) — and binds that test to a trigger ("Evaluating an ontology"), so the reader is told how to decide, with a necessary-condition structure, rather than told what an ontology is.
- evidence used: the extracted item (S19) from ontology/mental-models/ontology-manager/cue-strategy-model.md, judged against the sole permitted source pointer: ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 138–167 (U96 §6 / paper §6.4), specifically L144–145 ("must be able to represent these questions using its terminology, and be able to characterise the answers ... using the axioms and definitions"), L149–153 (the competency-question relationship is what provides "an initial evaluation" of the proposed ontology), and L160–163 (stratification: a well-designed ontology must go beyond simple lookup questions).

## What I checked, and why it is cognition

1. **Necessary-condition structure, not a description.** The item reads as a conjunction of two separately falsifiable tests. An ontology can pass the first and fail the second — a vocabulary can name every term a question needs while the axiomatisation is too weak to characterise the answer. The source names the two distinct mechanisms (terminology vs. axioms and definitions); the item preserves that separation as two things a judge must check independently. Collapsing them into "does the ontology cover the question?" is the naive reading, and the item does not collapse them.

2. **Bound to a judgment act, not to a state of the world.** "Applies when: Evaluating an ontology" matches the source's own use of the competency-question relation as "an initial evaluation" (L149–153). The item therefore prescribes when the reasoning is to be exercised, which is the mark of a strategy rather than a piece of information about ontology design.

3. **The strategy is load-bearing, not decorative.** Paired with the source's stratification remark (L160–163 — competency questions should be stratified; a set of simple lookup queries indicates poor design), the two-part test is the only instrument in the passage that can detect that failure: a lookup-only ontology is representable but not characterising. The split is doing the expert's work of telling a reviewer what a passing ontology must additionally do.

4. **Test against the FAIL bar.** FAIL would be a declarative fact any reader could state without exercising judgment — e.g. "competency questions are not expressed in the formal language of the ontology", or "competency questions are derived from the motivating scenario". Neither appears here. S19 instead states a rule for adjudicating adequacy, whose content is only recoverable by having worked the distinction between vocabulary coverage and axiomatic sufficiency.

## Limits of this verdict

Judged for cognitive content only. I make no finding on whether the item faithfully tracks the source, nor on its relevance to the row's task — those belong to the other judges. My reading is that the two-part framing is a genuine compression of a prescriptive rule into a runnable test, and that the two named checks are separable and jointly necessary, so the item is a judgment rather than a restatement.
