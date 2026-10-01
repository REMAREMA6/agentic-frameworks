# Judge verdict — S11
- judge: judge-traceability
- verdict: FAIL
- reason: Only the core phrase "note it against the definition" traces to P96 line 849 ("This was recorded in notes against the definition"); the operative clauses "move on" and "Do not argue it to a false conclusion" and the applied-when token "C1" rest on no line in the fence (lines 844-901).
- evidence used: the decision-document row S11 of ontology/mental-models/ontology-manager/cue-strategy-model.md (item under review, not evidence); P96 §5.2.2 "Reaching agreement", /tmp/opencode/mma-gate/p96.txt lines 844-901 (the only evidence read); no other file, line, artifact or judge verdict consulted.
- basis: P96 §5.2.2 "Reaching agreement" (/tmp/opencode/mma-gate/p96.txt:844-901), cited as the source pointer.

## Quote-to-line check (every quoted phrase, against the fence only)

TRACED:
- "note it against the definition" -> line 849: "no useful different definitions could be agreed. This was recorded in notes against the definition." The source states the recording action; it does not frame it as a strategy for unresolved divergence.
- "no achievable agreement" (loose paraphrase) -> lines 846-849: variation in effort, and cases where "no useful different definitions could be agreed".

UNTRACED (no supporting line in the fence):
- "move on" - the fence gives no instruction to abandon or defer a disagreement. Its only onward steps, 852-863 (Handling ambiguous terms: suspend the term, clarify the ideas, label x1/x2/x3, pick the important concept, choose a term) and 879-893 (Guidelines), are additional constructive actions, not "move on".
- "Do not argue it to a false conclusion" - the fence nowhere mentions arguing, dispute escalation, or false conclusions. This prohibition is a normative addition with no cited line.
- "C1" - the token does not appear anywhere in lines 844-901. The applied-when condition points outside the fence to a cue id the source pointer does not define, so the condition is unverifiable from the cited evidence.
- The strategy's conditional framing "Where divergence cannot be resolved" - the fence describes variation in effort (845) and unagreed definitions (848-849); it does not state a resolution attempt that has failed, nor scope a rule to that case.

## Reasoning
A row passes traceability only if the work is directly supported by the specific lines cited. Here the row's load-bearing instruction - the bolded "note it against the definition" together with "and move on. Do not argue it to a false conclusion." - is only one-third sourced. The noun phrase "note it against the definition" is a real quote of line 849, but the fence nowhere licenses the two behaviours that give the row its normative force (abandoning the item; refusing to argue to a false conclusion), and the applied-when condition "C1 with no achievable agreement" names a cue id absent from the fence. The row therefore departs from the cited basis by adding unsupported prescription, and its scope condition is untraceable. Partial traceability of one quoted phrase does not make the row traceable; FAIL.
