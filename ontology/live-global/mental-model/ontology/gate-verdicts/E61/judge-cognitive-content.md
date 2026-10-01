# Judge verdict — E61
- judge: judge-cognitive-content
- verdict: FAIL
- reason: The basis transcribes two architecture options and their attribute lists — direct access is "simple" with two named costs, exclusive control is the default — essentially the wording of PM §6.2.5 itself; it states no criterion for choosing between the options, no condition under which departing from the default is correct, and no resolution of the governance-vs-simplicity conflict, so the trade-off is enumerated, not judged.
- evidence used: the extracted item from ontology/mental-models/ontology-manager/extraction-log.md; /tmp/opencode/mma-gate/pm.txt lines 9860-9866 (direct access: advantage + two drawbacks); /tmp/opencode/mma-gate/pm.txt lines 9815-9819 (exclusive Ontology Manager control, the FIPA-recommended default); ontology/intent/knowledge-base/SOURCES.md lines 16-58 (K §1)
- basis: MOBMAS (Tran 2005) §6.2.5 "Identify Ontology-Management Role" as the governing domain brain, via the workspace knowledge base K §1 — judged for expert decision content, not citation fidelity

## What I checked
- Whether the item goes beyond the cited lines. At 9860-9865 the source already says the advantage is simplicity and names both drawbacks; at 9815-9818 the source already states the exclusively-controlled Ontology Manager arrangement. The item's added words are a two-word gloss ("The default is…") and a count ("two named drawbacks") — structuring, not judgment.
- Whether a trade-off shape alone is expert cognition. Here the trade-off is present only as raw material: the item names both options and what each costs, but supplies no applicability condition, no preference rule, no "when to choose this over that". A reader with no MOBMAS expertise who read only the two cited ranges could produce this item word for word.
- Whether the cited knowledge-base range supplies decision criteria. SOURCES.md §1 contributes citation authority and chapter-numbering discipline (that the thesis, not the article, is the citable source, and that MOBMAS ch. 7.2.3 flags "Refine step 'Identify Ontology Management Role'"). It is a sourcing record; it carries no selection criteria, so it cannot supply the missing judgment.

## What would have made this a PASS
A stated decision and its conditions: when direct access is the right call (e.g. small, static, read-only ontologies with no cross-agent consistency requirement), when the Ontology Manager is non-optional (e.g. authorized distribution, controlled updates, change notification to holders of copies), how the read-only escape hatch bounds the first drawback, and how the duplicated reasoning/mapping cost is weighed against the role-model cost of adding an Ontology Manager role.

Note: this verdict speaks only to the cognitive content of the basis — not to whether the item is relevant, correctly cited, or faithful to the source.
