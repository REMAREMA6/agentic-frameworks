# Judge verdict — CD5 (judge-domain-relevance)

- judge: judge-domain-relevance
- verdict: PASS
- question: is the work about the decision's declared task?
- source pointer (fence): the seven fenced files/ranges above
- item under review: repaired row CD5 (the relation demand cell) of ontology/mental-models/ontology-manager/mental-model.md

## reason
The item's live question — "does this relation belong?" — is a decision about
*whether a relation is admitted into the ontology at all*, and the item's payoff is
the expert *surfacing the adequacy divergence* (MOBMAS's "concepts and relations"
vs our deliberate, unresolved concepts-only convention) rather than resolving it
silently in either direction. That is precisely the declared task: "deciding what
belongs in the ontology: which concepts, terms and definitions, **which relations**,
**whether the ontology is adequate and complete**, where the boundary between
structure and behaviour lies". The three tests the expert runs are all ontological
admission criteria, not engineering, tooling, method-choice or project-management
activity: (a) is the candidate one of the small named kinds carrying cardinality
(pm 9710-9733: Specialisation / Aggregation / Composition / Association, each
relationship "annotated with cardinality indicators"; the 1996 meta-ontology's
terms include "Relationship", p96 907-911); (b) is it needed-and-shared by the
agents (pm 9440-9442 and mobmas extract 56-61: MAS Application ontologies "define
all the concepts **and relations** that the agents need to know and share");
(c) is it a relation between concepts or an ontological *mapping* between
ontologies (pm 9744-9752; mobmas extract 73-79, ch.7 "Develop Ontology Model" step
captures the semantic mappings) — the fence also holds the structure/behaviour
boundary the item's framing leans on (pm 9705-9707: "ontologies only capture the
structure of concepts, not their behaviour"). The divergence the item is built to
surface is the KB's own recorded D5, marked "**divergence, deliberate,
unresolved**" and flagged as the one that matters so that "a later reader does
not read MOBMAS's endorsement of relations as endorsement of *our* relations"
(SOURCES 125, 128-130) — i.e. the item exists to govern ontology completeness
claims, and the 1996 phases (scoping → producing definitions → review →
meta-ontology, p96 902-911) place that judgement inside the method's own review
step. The item is squarely the expert's own adjudication, so PASS. The "one
demand cell" framing is also correct for a cognitive-demands table: one cell, one
demand.

- evidence used: mobmas-tran-2005-ontology-model.md L49-71 (relations clause; ch.7 Ontology Model / mappings); pm.txt L9437-9448 (agents need to know and share concepts *and relations*); pm.txt L9710-9733 (Specialisation, Aggregation/Composition, Association, cardinality indicators; structure-not-behaviour at L9705-9707); pm.txt L9737-9750 (association class; mapping via dependency relationship with semantic correspondence); uschold-gruninger-1996-method.md L27-42 (four informal phases); p96.txt L907-911 (Mela-ontology terms: Entity, Relationship, Role, State of Affairs, Actor; formal stage); SOURCES.md L115-130 (D5 = "concepts and relations" vs our concepts-only after TASK-013, "divergence, deliberate, unresolved", "the one that matters"). Consulted only these fenced ranges; the artifact containing the item, any other file, and any other judge's verdict were not read.
- basis: the expert's declared task as stated in the review brief (which concepts/relations belong, ontology adequacy and completeness, structure-vs-behaviour boundary), read only through the fence above; nothing outside the fence was consulted.
