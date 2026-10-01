# Judge verdict — C9 (judge-traceability)

- judge: judge-traceability
- verdict: FAIL
- reason: Only the "What the expert does" line traces — pm.txt 9705-9707 ("Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour"); the Cue's claim that content offered as ontology "is really an operation, method or trigger" rests on no line in the fence — "trigger" occurs nowhere in pm.txt 9406-9760, and the cited line says such content is NOT modelled, not that it is what is offered.
- evidence used: the fenced source pointer /tmp/opencode/mma-gate/pm.txt lines 9406-9760 (PM §6.2.4 "What should an ontology contain"), read in full; the extracted item as presented (Cue + What the expert does). No other file, artifact or judge verdict was read.
- basis: the cited source pointer itself (PM §6.2.4, lines 9406-9760) — traceable only to a specific line of that fence.

## Quote-to-line check

1. "the ontology captures the structure of concepts, not their behaviour" — TRACES.
   - pm.txt 9706-9707: "Operations/methods of classes are / not modelled because ontologies only capture the structure of concepts, not their / behaviour (Bergenti and Poggi 2002)."
   - The paraphrase "Out of scope on the source's own account" is a faithful rendering of "are not modelled because".

2. "operation, method" — PARTIAL.
   - pm.txt 9705: "Operations/methods of classes are not modelled". The pair is present, but only as what is excluded from the ontology, not as what is "offered as ontology".

3. "trigger" — NOT TRACED. No occurrence of "trigger" anywhere in pm.txt 9406-9760. This third term is not in the fence.

4. "Content offered as ontology is really an operation, method or trigger" (the Cue, whole claim) — NOT TRACED. No line in the fence asserts this. The fence's line 9705-9707 asserts the complementary statement: operations/methods are out of scope for an ontology. The words "really" and "offered as ontology" appear nowhere in the fence.

## Note

The second half of the item is a sound trace. The Cue, however, inverts the sense of the cited line (out of scope -> "is really") and adds an uncited third term ("trigger"). Under the traceability rule — a claim that rests on no line in the cited source is a FAIL — the item as written does not trace to a specific line of PM §6.2.4.
