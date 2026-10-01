# Judge verdict — C15
- judge: judge-cognitive-content
- verdict: FAIL
- reason: The basis names the situation and re-lists the source's four enumerated "potential tasks" plus a bare "route by layer" label, but supplies no criterion for choosing among those duties, no precedence when they conflict, and no trade-off — content a reader of the cited paragraph could restate without exercising judgment.
- evidence used: PM §6.2.5 (pm.txt lines 9814–9866) and K §1 (SOURCES.md lines 16–58) — the only sources read; the work report and the row artifact were not treated as evidence.
- basis: The workspace's declared ontology domain brain (MOBMAS §6.2.5 ontology-management role, read against the knowledge-base source note in K §1), which is the governing mental model for this cue.

## What I checked

The cue — "Another agent asks to obtain, access or update an ontology" — is a near-verbatim compression of PM line 9817 ("Other agents in the system which wish to obtain, access or update ontologies have to communicate with the Ontology Manager"). That part is a restatement of a declared fact about the domain, not a decision.

"What the expert does" — "The manager's situation. Route by layer, then to one of four candidate duties" — has two components, and I tested each:

1. **"one of four candidate duties"** restates the source's bullet list (PM 9833–9839: answer ontology-related queries / distribute copies / control updates / inform holders of changes), and the K §1 note lists the identical four as items 1–4. The number four is inherited from the enumeration, not derived. Nothing in the item discriminates among the four: no stated condition under which a manager routes an access request to the distribution duty rather than the reasoning or update-control duty, and no statement of what happens when two duties both apply to the same request. Anyone holding the cited paragraph could produce this sentence verbatim.

2. **"Route by layer"** gestures at the one genuine trade-off in the passage — the split between low-level maintenance served by the ontology servers and higher-level services (authorisation, complex query processing) that the manager layer adds (PM 9846–9849) — but the item states the routing as a bare verb. It gives no rule for deciding which layer owns a given request, and it drops the two competing designs the passage weighs against each other (specialised manager with authorisation and workload relief vs. direct agent access with simplicity, PM 9842–9865). A trade-off named but not resolved is not yet a judgment.

Aggravating: K §1 line 57 records that the source step was never settled — chapter 7.2.3 requires "Refine step 'Identify Ontology Management Role'". The item presents the four as a fixed candidate set with no trace of that open refinement, so what survives is the stable-looking part of the source and the unsettled part is silently dropped. That is the signature of restatement, not of a decision recorded under uncertainty.

No precedence reasoning, no conflict resolution, no criteria: FAIL. The basis is a restated fact.
