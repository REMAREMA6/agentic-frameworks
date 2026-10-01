# Judge verdict — C9 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- question: does the extracted item trace back to a specific line in its cited source pointer?
- source pointer (fence): /tmp/opencode/mma-gate/pm.txt lines 9406-9760
- item under review: repaired row C9 of ontology/mental-models/ontology-manager/cue-strategy-model.md

## reason
Both halves of the item trace to fence lines 9705-9707 (inside subsection 6.2.4.2 "Language for Ontology Model Kind", which falls under §6.2.4, the cited pointer): "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour (Bergenti and Poggi 2002)." The cue's "operation or method" names exactly the excluded item ("Operations/methods of classes are not modelled", line 9705), and the signal's quoted claim "the ontology captures the structure of concepts, not their behaviour" is verbatim the clause on lines 9706-9707, including the source's own on-the-spot justification (the "because" clause), so "out of scope on the source's own account" is carried by the same line rather than inferred. No part of the item rests on any line outside the fence.

- evidence used: fence lines 9406-9760 of /tmp/opencode/mma-gate/pm.txt only (support located at lines 9700-9707)
- basis: the fence at /tmp/opencode/mma-gate/pm.txt lines 9406-9760; nothing outside that range was consulted — the containing artifact, all other files, and all other judges' verdicts were not read.
