# Judge verdict — S16 (judge-domain-relevance)

- judge: judge-domain-relevance
- verdict: PASS
- question: is the work about the decision's declared task?
- source pointer (fence): /tmp/opencode/mma-gate/p96.txt lines 757-843
- item under review: repaired row S16 of ontology/mental-models/ontology-manager/cue-strategy-model.md

## reason
The item's action — testing a candidate to decide whether it is a role or a primary concept, with "buyer, seller" as the trigger case — is squarely the Ontology Manager's declared task of deciding what belongs in the ontology: which concepts, terms and definitions it contains, and specifically how a role is inherited and justified. The fence supports this directly at lines 825-832: "The root of the problem is the failure to recognise that the primary concepts are the legal entities and the relationships between them (i.e. sale agreement). Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement... The idea of a role as a secondary notion is also discussed in Sowa (1995)." That is a governance-of-the-conceptual-model judgement (is this term primary or a role, and is it wrong to model it as primary), not method choice, project management, tool selection, or general software engineering. Lines 757-764 (consistent use of words like role, entity, relationship, type, instance) and 785-788 (the Enterprise Ontology's basic concepts, with "market" as a more abstract concept defined in terms of sales) place the same term- and concept-definition discipline around it. The item is on-task, so the verdict is PASS.

- evidence used: the fenced range p96.txt lines 757-843 only — in particular lines 757-764 (consistent terminology for role/entity/relationship/type/instance), 785-788 (primary vs abstract concepts in the Enterprise Ontology), and 821-832 (buyer/seller as roles, not primary concepts; Sowa 1995 on role as a secondary notion)
- basis: the declared task of the Ontology Manager as given in the review brief, tested only against the fence /tmp/opencode/mma-gate/p96.txt lines 757-843; no file outside that range was read — not the cue-strategy-model.md artifact, not any other file, and not any other judge's verdict
