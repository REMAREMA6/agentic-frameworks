# Judge verdict — J9 (domain relevance)
- judge: judge-domain-relevance
- verdict: PASS
- reason: The criterion "ontologies only capture the structure of concepts, not their behaviour" is a scope line over ontology content itself — it decides whether an operation/method/trigger offered as ontology content belongs in the ontology — which is exactly the Ontology Manager's remit (which concepts, terms, definitions and relations belong; scope and adequacy of the content), and not workspace, tooling, extract, log or report activity.
- evidence used: the extracted criterion (J9, from ontology/mental-models/ontology-manager/judgment-criteria-model.md); the fenced source range /tmp/opencode/mma-gate/pm.txt lines 9704-9707 (PM §6.2.4.2), which states that operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour, and that relations between concepts are what is represented.
- basis: the Ontology Manager's declared domain brain responsibility (ontology content — membership, scope, adequacy, definitions), judged against the fenced source; the artifact under review was not used as evidence.
