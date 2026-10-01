# Judge verdict — S2
- judge: judge-traceability
- verdict: PASS
- reason: Every clause of the item traces to a specific line inside the fence — "no object without a demand" to uschold-gruninger-1996-method.md:155-158 ("for every object, attribute, relation, and axiom ... there should first be an informal competency question which requires the objects or constraints defined with the object") and p96.txt:1163-1165 ("for every informal competency question, there must be objects, attributes, or relations ... intuitively required to answer the question"); "no question without a covering object" to p96.txt:1163-1165 and uschold-gruninger-1996-method.md:144-146 ("An ontology must be able to represent these questions using its terminology"); the word "demand" to uschold-gruninger-1996-method.md:142 ("a set of queries will arise which place demands on an underlying ontology"); "Any object" to uschold-gruninger-1996-method.md:156 ("for every object, attribute, relation, and axiom"); "any question" to p96.txt:1163 ("for every informal competency question").
- evidence used: /home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/cue-strategy-model.md row S2 (the item under review, not evidence); /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 138-167 (U96 §6 / §6.4); /tmp/opencode/mma-gate/p96.txt lines 1157-1169 (P96 §6.5.2). No other file, line, artifact, or verdict was read.
- basis: the cited pointers themselves — U96 §6.4 informal competency questions (anti-triviality rule) and P96 §6.5.2 specification of formal terminology — read as the declared source of the two-way requirement between competency questions and ontology objects/terminology.

## Quote-to-line check (fence only)

| Item clause | Source line(s) | Verbatim support | Traceable |
|---|---|---|---|
| "Test the object against a question" (object -> question) | uschold-gruninger-1996-method.md:155-158 | "for every object, attribute, relation, and axiom in the prior ontology or proposed extension to the ontology, there should first be an informal competency question which requires the objects or constraints defined with the object" | yes |
| "the question against the objects" (question -> object) | p96.txt:1163-1165 | "for every informal competency question, there must be objects, attributes, or relations in the proposed ontology or proposed extension to an ontology, which are intuitively required to answer the question" | yes |
| "No object without a demand" | uschold-gruninger-1996-method.md:155-158; :142 | "there should first be an informal competency question which requires the objects" / "a set of queries will arise which place demands on an underlying ontology" | yes |
| "no question without a covering object" | p96.txt:1163-1165; uschold-gruninger-1996-method.md:144-146 | "there must be objects, attributes, or relations ... required to answer the question" / "An ontology must be able to represent these questions using its terminology" | yes |
| "demand" as the term of art | uschold-gruninger-1996-method.md:142 | "place demands on an underlying ontology" | yes |
| "Any object" (applies when) | uschold-gruninger-1996-method.md:156 | "for every object, attribute, relation, and axiom" | yes |
| "any question" (applies when) | p96.txt:1163 | "for every informal competency question" | yes |

## Notes on fidelity
- The strategy sentence is a compression, not a verbatim quotation; the sources state the two directions in two different places (U96 states the object->question direction, P96 states the question->object direction). The item's "and" correctly joins those two, so the bidirectional form is the conjunction of the two cited lines rather than an invented rule.
- The "applies when" universal quantifiers restate the "for every ..." of U96:156 and P96:1163; the item does not widen the sources (no claim is made about attributes, relations, or axioms beyond the object/question pair).
- Nothing in the item rests on a line outside the two fenced ranges. No clause was untraceable.
