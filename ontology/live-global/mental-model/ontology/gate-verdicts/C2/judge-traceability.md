# Gate verdict — C2 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Both the cue and the expert action trace to specific lines in the cited fence: p96.txt L850-851 ("some highly ambiguous terms are identified as corresponding with several closely related, but different concepts. In this situation, the term itself gets in the way of a shared understanding") and p96.txt L853-855 ("a term has many possibly meanings ... 1. Suspend use of the term; it is too ambiguous. 2. Clarify the ideas by carefully defining each concept").

## Quote-to-line check

| Quoted phrase | Fence line | Verdict |
| --- | --- | --- |
| "One term resolves to several closely related but different concepts" | L850-851 — "some highly ambiguous terms are identified as corresponding with several closely related, but different concepts" | traced (semantic restatement of the same case; no claim added) |
| "Ambiguity attaches to the **word**, not the concept" | L851 — "the term itself gets in the way of a shared understanding" (the fence attributes the obstruction to the term, not to the concepts); cf. L853 "a term has many possibly meanings" | traced (fence locates the fault in the term, not in the concepts) |
| "The word is in the way of a shared understanding" | L851 — near-verbatim: "the term itself gets in the way of a shared understanding" | traced (verbatim) |
| "must be set aside before the concepts can be sorted" | L854-855 — "1. Suspend use of the term; it is too ambiguous. 2. Clarify the ideas by carefully defining each concept" (ordered: suspend term, then separate the concepts) | traced |

- Fence read: /tmp/opencode/mma-gate/p96.txt lines 844-901 only. No other file, line range, artifact, or verdict was read or cited.
- No claim in the item rests on a line absent from the fence.
- basis: cited source pointer P96 §5.2.2 "Reaching agreement" (Ontologies: principles, methods and applications, p.109) — traceability only; no judgment made on the item's truth, relevance, or quality.
