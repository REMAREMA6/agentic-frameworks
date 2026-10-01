# Judge verdict — CD9
- judge: judge-traceability
- verdict: PASS
- reason: Every claim in the demand cell traces to a specific line in the cited pointers — PM §6.2.5 lines 9832 ("Potential tasks ... are:"), 9837 ("and/or" before the inform duty), 9842-9845 (the two named reasons: relief of reasoning/mapping workload; authorisation check), 9846-9850 (store does low-level simple reasoning/maintenance; manager the higher layer of "authorisation or complex ontology-related query processing"), 9852-9857 (framework-provided, fine-tuned not built from scratch, "However, the Role Model of the target MAS needs to be updated to add an 'Ontology Manager' role"), 9860-9865 (direct access: "advantage ... is its simplicity", drawbacks "any agent can access or change the ontologies" and agents "have to perform all the reasoning and mapping activities"); corroborated by M 113-117 (ch. 7.2.3 item 15), M 121-122 (direct access as an alternative), K 31-35 (four tasks), K 55 and K D1 121 (no fixed role roster), K D6 126 (OM need not be designed from scratch).
- evidence used: the cited source pointers only — /tmp/opencode/mma-gate/pm.txt 9814-9866 (PM §6.2.5); /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md 106-123 (M §6); /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/SOURCES.md 16-58 (K §1) and 115-130 (K §4, D1 121, D6 126).
- basis: MOBMAS (Tran 2005) via the workspace knowledge-base extracts and SOURCES.md discrepancies — the workspace's declared source of record for the Ontology Manager claim.

## Claim-by-claim quote-to-line check

| Claim in the demand cell | Line that says it | Verdict |
|---|---|---|
| Two named reasons: relieves other agents of ontology reasoning and mapping; enforces authorisation | pm.txt 9842-9845: "helps to relieve the workload from other agents by taking care of all ontology-related reasoning and mapping activities. It also helps to ensure security by checking whether a particular agent is authorised to obtain a requested ontology or to update an ontology." | traced (two reasons, both named) |
| Layer boundary: store does low-level simple reasoning and maintenance | pm.txt 9846-9847: "low-level, simple reasoning and/or maintenance activities of ontologies can be provided by the underlying ontology servers" | traced |
| ...manager does authorisation and complex query processing | pm.txt 9848-9849: "a higher-level layer of services ... (e.g. authorisation or complex ontology-related query processing)" | traced |
| Four duties are a candidate list, not a specification | pm.txt 9832: "Potential tasks of the 'Ontology Manager' agent are:" (never "must" / "the tasks are"); K 31-35 lists exactly four; K 55 / D1 121 record that MOBMAS supplies no fixed roster | traced |
| Notification duty is optional in form | pm.txt 9836-9839: the "and/or" precedes item 4, "to inform other agents (which are holding copies of ontologies) of changes" | traced — the source's own "and/or" makes it conditional |
| Normally inherited and fine-tuned rather than built | pm.txt 9852-9855: "application-independent component that is generally provided by the implementation framework ... does not have to design one from scratch, but can fine-tune the provided specification"; M 113-117 (ch. 7.2.3 item 15); K D6 126 | traced |
| ...but the Role Model is still owed its role | pm.txt 9856-9857: "However, the Role Model of the target MAS needs to be updated to add an 'Ontology Manager' role." | traced |
| A real alternative exists: direct access is simpler | pm.txt 9860-9862: "the developer can let the agents to have direct access ... The advantage of this design is its simplicity"; M 121-122 confirms §6.2.5 presents it as an alternative | traced |
| ...at the price of unauthorised access and change | pm.txt 9863: "its drawbacks are that any agent can access or change the ontologies (unless the ontologies are set to 'read only' mode)" | traced |
| ...and duplicated effort | pm.txt 9864-9865: "the agents have to perform all the reasoning and mapping activities on the ontologies to satisfy their ontology-related queries" | traced |

No claim rests on no line. The cell asserts nothing that any fence line contradicts.

## Note on the D1 citation (not a failure)

`K §4 (D1, D6)` — D6 (line 126) is load-bearing and exact. D1 (line 121, "MOBMAS publishes a four-role model" corrected to "no fixed role roster") supports no standalone assertion in the cell; it is an over-citation whose only role is to guard the "four duties are a candidate list, not a specification" claim against being read as a fixed roster (K 55). It adds no unsupported claim, so it is a surplus pointer, not a mis-citation.

Fence respected: no other file, line, artifact or judge verdict was read; the artifact under review was not treated as evidence.
