# Judge verdict — C3
- judge: judge-domain-relevance
- verdict: PASS
- reason: The item is a content-level ontology question — whether a proposed concept is actually a role (buyer/seller) rather than a primary concept, and the adequacy consequence of getting it wrong (the model denies one legal entity holding two roles, as in a bank lending to a company already in debt to it). Deciding which concepts/terms belong, at what level, and reviewing/revising them is exactly the Ontology Manager's declared responsibility; no workspace, tooling, extract, log or report work is being passed off as ontology content.
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 757-843 (P96 §5.2.1/5.2.7 "Deciding what to do next" — middle-out terms guidance and the buyer/seller-are-secondary-concepts worked example, lines 821-832); the extracted cue row C3 from ontology/mental-models/ontology-manager/cue-strategy-model.md
- basis: Ontology Manager mental model — ontology content ownership (which concepts, terms, definitions and relations belong; adequacy, completeness, level/scope; reviewing and revising definitions)
