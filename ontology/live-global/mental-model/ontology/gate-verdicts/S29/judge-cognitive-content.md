# Judge verdict — S29 (cue-strategy-model row 29)

- judge: judge-cognitive-content
- verdict: FAIL
- reason: The basis is the source's *definitional* clause — MAS Application ontologies "define all the concepts and relations that the agents need to know and share" (PM §6.2.4 / M §3) — recast as a strategy; the operative decision content in the cited range (semantic vs syntactic mismatch, screening only role-tasks with semantic mismatch, common-ontology mapping favoured when >2) is neither cited nor used, and the precedence claim ("not a concept-kind list") and the scope ("any structural admission") have no counterpart in either pointer.

## What I checked

1. **Cited evidence M §3** (mobmas-tran-2005-ontology-model.md, lines 49-71): contains only the two-category classification and the definitional purpose clause. It states what a MAS Application ontology *is* and what it buys the agents (shared conceptual knowledge so they can operate and communicate). There is no admission procedure, no test to apply, no rejection criterion, no precedence ruling anywhere in this range.

2. **Cited evidence PM §6.2.4** (pm.txt, 9406-9760): read in full. The genuine decision material the range *does* contain —
   - the semantic-mismatch vs syntactic-mismatch split, and the branching that follows from it: "If the mismatch is syntactic, the MAS Application ontology can be derived solely from the Domain ontologies. However if the mismatch is semantic, the developer should build the MAS Application ontology by augmenting the Domain ontologies with those concepts obtained from Task ontologies." (9538-9548)
   - the narrowing rule "only role-tasks that require knowledge semantically mismatched from domain knowledge will need to be investigated" (9568-9571)
   - the mapping precedence "when there are more than two ontologies to be mapped amongst themselves, the second approach [against a common ontology] should be favoured over the first" (9649-9655)
   - the build-from-scratch trade-off (time-consuming but reusable vs time-saving but not reusable) (9587-9602)
   
   — is **not** the basis this item rests on. None of it is cited in the item.

## Why this is a restated fact

- **Source type is definitional, not decisional.** "the concepts and relations that the agents need to know and share" is a relative clause describing the *content* of a MAS Application ontology. Turned into "Test what the agents need to know and share", a fact about what a category contains becomes a rule for admitting things — the item supplies the judgment the source never exercises.
- **The precedence is imported, not grounded.** The source's own selection logic is explicitly *kind*-based and mismatch-based: Domain ontologies by default, Task ontologies only on a semantic mismatch, concepts labelled domain-specific / task-specific / application-specific (9563-9565). The source never ranks a need test above a concept-kind classification; "concept-kind list" is the item's own foil, with no antecedent in either pointer.
- **The scope is inflated.** "Any structural admission" generalises a clause that governs MAS Application ontology content to every structural admission. The cited range says nothing about admission generally.

The item would have had a basis available: the syntactic-vs-semantic mismatch branch is a real expert decision with a real rule for what to admit and what to skip. That is not the basis it used.

## Notes on what I did not judge

I do not address whether the item is relevant to the row's purpose, whether the citation is accurate, or whether the trace is faithful — those are other judges' questions. My question was only whether the basis is expert cognition or a restated fact.

