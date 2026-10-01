# Judge verdict — E46
- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase in the extracted item maps to a specific line inside the fence: the design-space/constraint claim to p96.txt:1139-1142 ("the mechanism for characterising the ontology design search space. The questions serve as constraints on what the ontology can be, rather than determining a particular design with its corresponding ontological commitments."), "There is no single ontology associated with a set of competency questions." to p96.txt:1142-1143, and "Instead, the competency questions are used to evaluate the ontological commitments that have been made" to p96.txt:1143-1144 (quote truncates only the trailing purpose clause "to see whether the ontology meets the requirements"). The closing sentence "The expert never reports a competency question as the specification of one right answer" is not a quotation but a restatement of the same cited line's sense (1140-1142: constraints on what the ontology can be, not determining a particular design; no single ontology associated with a set of CQs) — supported, not a departure. Section pointer "P96 §6.4, Informal competency questions" is confirmed by p96.txt:1091.
- evidence used: source pointer fence /tmp/opencode/mma-gate/p96.txt lines 1091-1146 (read only that range; lines 1091, 1139-1144 cited line by line); the extracted item as given in the prompt. No other file, artifact, or judge verdict was read or cited.
- basis: the cited source itself — P96 §6.4 "Informal competency questions" (Uschold & Gruninger), the sole source pointer this item is judged against.

## Quote-to-line check
| Quoted phrase in item | Fence line(s) | Match |
|---|---|---|
| "Competency questions constrain the design space; they do not determine a design." | 1139-1142 | paraphrase of 1139-1141 ("specify the requirements ... mechanism for characterising the ontology design search space ... rather than determining a particular design") |
| "The questions serve as constraints on what the ontology can be, rather than determining a particular design with its corresponding ontological commitments." | 1140-1142 | verbatim |
| "There is no single ontology associated with a set of competency questions." | 1142-1143 | verbatim |
| "Instead, the competency questions are used to evaluate the ontological commitments that have been made." | 1143-1144 | verbatim up to "that have been made"; trailing clause "to see whether the ontology meets the requirements" omitted, which does not alter the claim |
| "The expert never reports a competency question as the specification of one right answer." | 1140-1143 | derived claim about the source, entailed by 1140-1142 (constraints, not determinants) + 1142-1143 (no single ontology per CQ set) |
| pointer "P96 §6.4, 'Informal competency questions'" | 1091 | confirmed verbatim |

No claim in the item rests on a line outside the fence.
