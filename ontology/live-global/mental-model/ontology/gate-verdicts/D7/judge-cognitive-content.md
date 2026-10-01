# Judge verdict — D7
- judge: judge-cognitive-content
- verdict: PASS
- reason: The basis is an evaluative decision procedure with real discriminating judgment — it splits adequacy into two conjuncts a non-expert would conflate (represent the question vs. characterise the answer), elevates "determined" from answerability to entailment as the acceptance bar, and bounds its own authority ("adequate is not the one right answer"), rather than restating a domain fact.
- evidence used: decision document artifact (ontology/mental-models/ontology-manager/decision-model.md, D7 "Is this ontology adequate?"); the three fenced source ranges (extracts/uschold-gruninger-1996-method.md 138-167 and 182-201; /tmp/opencode/mma-gate/p96.txt 1091-1146). No work report was supplied for this gate item.
- basis: workspace domain brain — the declared ontology manager decision model, D7, judged as the authority for this decision point.

## What I checked

The question is whether the D7 basis is expert cognition or a fact anyone could restate. I applied the discriminating test: could a non-expert reading the material produce this?

**The framing is a judgment, not a fact.** "Does this ontology do its job?" makes adequacy relative to a purpose (the motivating scenario / competency questions). A non-expert reduces this to "is the ontology good?" or "is the ontology complete?" — the item refuses both readings and the standing limit forecloses the third ("the one right answer").

**The two-part test does real work.** Splitting adequacy into (a) represent the question in the terminology and (b) characterise the answers with axioms and definitions separates two demands that are independent in practice — an ontology can carry rich terms with weak axioms, or strong axioms over a vocabulary that does not reach the question. A naive "can it answer the questions?" collapses exactly this distinction. That is judgment, not a fact about competency questions.

**The "determined" criterion is a strategic deployment of a formal result.** The source states the completeness theorem's shape declaratively ("All models of T_ontology ∪ T_ground agree on the extension of some predicate P"). The item instead promotes that shape to an acceptance filter: the answer must be *entailed*, not merely computable. Taking a formal tool and deploying it as an evaluative instrument an ontology can fail is a strategy step, not transcription.

**The supporting tests are diagnostic, not descriptive.** Stratification (catches an ontology whose questions are all lookups, i.e. no inferential structure) and rationale/decomposition (catches unmotivated terms) are checks a reader would not invent unaided; they discriminate between ontologies that look equivalent on a flat reading.

**The standing limit is precedence reasoning.** It names the failure mode of over-reading the decision rule and gives the reason it exists: competency questions constrain the design space without determining a design, so "pass" licenses adequacy and not superiority. This is judgment about how far one's own criterion may be pushed — not a restatable fact, and not reachable by copying.

## The counter-case I weighed

Three of the four supporting tests are close paraphrases of declarative sentences in the fenced source (stratification and rationale/decomposition from p96 1107-1138; the model-agreement clause from U96 194-197; the constraint-not-determination limit from p96 1139-1144). Judged in isolation, those are restated facts.

I do not think they govern the item, because the cognitive content is in the assembly rather than the ingredients: a purpose-relative question, a conjunctive two-part test, a discriminating sub-test hierarchy, a discrete outcome set (pass / revise / not yet), and a self-imposed limit. The supporting facts are the raw material; the decision procedure built on them — and the refusal to let it over-reach — is what a reader without judgment could not produce. The item would have failed had it stopped at "the questions should be stratified and the answer should be complete."
