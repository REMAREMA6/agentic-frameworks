# Judge verdict — C9 (FENCE-RULE-2)

- judge: judge-domain-relevance
- verdict: PASS
- reason: The checked action is a scope-of-ontology boundary decision — "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour" — i.e. what goes into an ontology and what is correctly excluded from it, which is the expert's own task (deciding what goes into an ontology and whether the resulting ontology is adequate), not work about any other subject.
- evidence used: SOURCE POINTER only — /home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/gate-evidence/pm.txt, cited range 9705-9706 read together with its containing paragraph, lines 9700-9707 (MOBMAS ontology-model paragraph, citing Cranefield & Purvis 1999, Cranefield et al. 2001, Bergenti & Poggi 2002). No sibling artifact, no other section, no other verdict consulted.
- basis: The expert's declared domain — ontology building (what belongs in an ontology, what the concepts mean, adequacy of the resulting ontology). No workspace domain brain was consulted; the framework task statement governs.

## Reasoning

1. The item under test is cue C9: "Content offered as ontology is really an **operation or method**," with the rule that such content is out of scope because "the ontology captures the structure of concepts, not their behaviour."
2. The source paragraph read (9700-9707) states the same boundary from a modelling-notation standpoint: in MOBMAS's UML/OCL ontology models, concepts are UML classes/attributes, relations are class relationships, and "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour (Bergenti and Poggi 2002)."
3. That is a statement about the *admission boundary of ontology content* — behaviour is not ontology; structure is. Deciding what belongs in an ontology versus what is a method is the ontology-builder's task, expressed as a both an intake rule (C9: reject content offered as ontology that is really an operation/method) and a modelling-conformance rule (represent concepts and relations; do not model operations).
4. Nothing in the item drifts to an adjacent subject: it is not about a software implementation plan, not about a test methodology, not about a trading strategy, and not about general project planning. The subject matter is ontology content and its adequacy.
5. The evidence supports the rule's rationale directly and on the source's own account, so the item is on-task, not off-task.

No off-task action was found. Verdict: PASS.
