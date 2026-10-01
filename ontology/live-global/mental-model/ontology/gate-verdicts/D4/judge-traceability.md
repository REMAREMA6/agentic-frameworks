# Judge verdict — D4 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: The decision point's governing rule is a verbatim quote of one specific line — PM §6.2.4, lines 9705-9707: "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour (Bergenti and Poggi 2002)." — which is the source's own stated reason for exclusion, so "structure vs behaviour" and the outcome "not the ontology" both trace to that line.
- evidence used: the fenced source pointer only — /tmp/opencode/mma-gate/pm.txt lines 9406-9760 (PM §6.2.4), read in full (355 lines). No other file, artifact or verdict consulted.
- basis: PM §6.2.4.2 "Language for Ontology Model Kind" (fence lines 299-302 / absolute 9704-9707), read as the authority for what the Ontology Model Kind does and does not capture.

## Quote-to-line check (every quoted phrase)

1. Basis, sentence 1 — "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour."
   TRACED, verbatim. Source lines 9705-9707; the item's quotation matches the source word-for-word, minus only the trailing citation "(Bergenti and Poggi 2002)" and the preceding sentence break.

2. Basis, sentence 2 — "Operations, methods and triggers are modelled elsewhere."
   NOT TRACED — rests on no line in the fence. Checks run: "elsewhere" -> 0 hits in 9406-9760; "trigger" -> 0 hits in 9406-9760. The source names only "Operations/methods of classes"; it never says they are modelled elsewhere, and never names a "behaviour model". This clause is the logical complement of line 9707 ("not modelled" in the ontology), plus an unstated extension from operations/methods to triggers. It is a correct corollary of the cited line, but it is a derived inference wearing quotation marks, not a source line. Disclosed here rather than scored as a failure, because the decision point's substance is already carried by the verbatim line 1.

3. Trigger — "content offered as ontology that is really an operation, a method or a trigger."
   NOT a quotation; it is the decision point's own framing, paraphrasing line 9705 ("Operations/methods of classes"). The words "operation" and "method" trace to 9705; the word "trigger" traces to nothing in the fence.

4. Outcome — "to the behaviour model, not the ontology."
   The "not the ontology" half TRACES to line 9707 ("are not modelled", in an Ontology Model whose notation is UML/OCL). The "to the behaviour model" half does not name anything in the fence; "behaviour" occurs only at 9707 (excluded) and at 9525 (line 126: role-tasks "provide an overview of the MAS' purpose, scope and behaviour") — a different sense, about role-tasks, not a behaviour model.

5. Outcome, second sentence — "This decision is settled by the source and should be applied without further deliberation."
   A model-authored meta-claim, not a source claim. Supported only in that the source states the exclusion normatively and unqualifiedly (line 9705, "are not modelled because..."), so nothing further needs deliberating. Traces to the cited line as the reason, not as a quotation.

6. Note — "this is the first gate inside D3; it is listed separately because the downstream agent is asked it as its own question."
   Framework-internal bookkeeping about the decision model's own gate ordering. It makes no claim about PM §6.2.4 and therefore has nothing to trace; it is not a source claim and is not judged here.

## Scope of the verdict

Traceability only: the item traces to a specific line (9705-9707) for its rule, its structure-vs-behaviour framing, and its "not the ontology" outcome. No judgement is offered on whether the rule is correct, important, or well-applied, and no holistic rating is given.

Recommended correction for the model (not applied by this judge): strike the quotation marks from clause 2, or drop "triggers" and "modelled elsewhere" and write only what line 9707 supports — operations/methods of classes are not modelled in the ontology because ontologies capture structure, not behaviour.
