# Judge verdict — S31
- judge: judge-traceability
- verdict: PASS
- reason: The strategy statement traces verbatim to pm.txt lines 9846-9849 — "low-level, simple reasoning and/or maintenance activities of ontologies can be provided by the underlying ontology servers" (9846-9847) and "a higher-level layer of services ... (e.g. authorisation or complex ontology-related query processing)" (9848-9849); the "Applies when: C15" field is an internal cue-id cross-reference within the same model file, not a substantive claim drawn from the source pointer, and "C15" does not appear anywhere in the fenced range.
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9814-9866 (PM §6.2.5 "Whether the system warrants an ontology manager") — read only; the extracted item row S31 was treated as the claim under review, not as evidence. No other file, artifact, or judge verdict was consulted.
- basis: PM §6.2.5, the ontology-manager layer division between the underlying ontology servers and the higher-level Ontology Manager services, as stated at lines 9842-9849 of the fenced source pointer.

## Quote-to-line check

| Quoted phrase in the item | Line(s) in fence | Verdict |
|---|---|---|
| "low-level simple reasoning and maintenance ... to the underlying store" | 9846-9847: "low-level, simple reasoning and/or maintenance activities of ontologies can be provided by the underlying ontology servers" | supported |
| "authorisation ... to the manager" | 9848-9849: "a higher-level layer of services that may be performed on the ontologies (e.g. authorisation or complex ontology-related query processing)"; reinforced by 9844-9845 "helps to ensure security by checking whether a particular agent is authorised to obtain a requested ontology" | supported |
| "complex ontology-related query processing" | 9848-9849, same sentence, verbatim | supported |
| "the manager" as the higher layer's provider | 9848-9849: "What an Ontology Manager agent offers is a higher-level layer of services" | supported |
| "Route a request by layer" (the routing framing) | 9846-9849, read as one sentence across the contrast between the underlying servers and the manager's higher-level layer | supported (paraphrase of the source contrast, not an added claim) |
| "Applies when: C15" | no occurrence of "C15" in 9814-9866 | not a source-pointer claim — internal cue id within cue-strategy-model.md; not verifiable inside the fence, and nothing in the strategy text rests on it |

## Notes on scope of this verdict

- Every substantive assertion in the extracted item rests on a specific line of the cited source pointer; no claim departs from it and no claim was attributed to a line that does not say it.
- The only element I could not trace to a line in the fence is the internal cue reference "C15", which points inside the model file rather than at PM §6.2.5. I record it as unverified here; I make no finding about whether C15 is a legitimate cue, which is outside this question.
- I make no judgement on whether the work is true, important, relevant, or real cognition, and no holistic rating.
