# Judge verdict — C15

- judge: judge-traceability
- verdict: PASS
- reason: The cue is verbatim at PM 9817-9818 and SOURCES.md:29; "four candidate duties" is at PM 9832-9839 ("Potential tasks of the 'Ontology Manager' agent are:" + four bullets) and SOURCES.md:31-35; "by layer" is at PM 9846-9849 (low-level/simple activities by the underlying ontology servers vs "a higher-level layer of services" by the Ontology Manager) — every phrase of the item traces to a specific line inside the declared fence.
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9814-9866; /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/SOURCES.md lines 16-58
- basis: PM §6.2.5 "Step 5 – Identify Ontology-Management Role" (Tran 2005 thesis, per SOURCES.md §1) — the Ontology Manager role, its four potential tasks, and the low-level/high-level layer split between ontology servers and the manager.

## Quote-to-line check (fence only)

**Cue — "Another agent asks to obtain, access or update an ontology."**
- PM 9817-9818: "Other agents in the system which wish to obtain, access or update ontologies have to communicate with the Ontology Manager (Figure 6.16)." — "obtain, access or update" matches token-for-token; the actor ("Other agents in the system") matches "Another agent". TRACED.
- SOURCES.md:29 quotes the same sentence as a blockquote under "Section 6.2.5, 'Step 5 – Identify Ontology-Management Role'". TRACED (secondary confirmation of PM 9817-9818).
- Note: "asks" is a compression of "wish to ... have to communicate with". The trigger condition itself is at PM 9817-9818; no line says the manager *answers* every such request, and the item does not claim that either.

**What the expert does — "The manager's situation."**
- Framing only; PM 9814-9818 places the request in the Ontology Manager's remit (agents "have to communicate with the Ontology Manager"). TRACED as framing, carrying no unsupported claim.

**What the expert does — "Route by layer"**
- PM 9846-9847: "low-level, simple reasoning and/or maintenance activities of ontologies can be provided by the underlying ontology servers (e.g. Ontolingua Server; Farquhar 1996)."
- PM 9848-9849: "What an Ontology Manager agent offers is a higher-level layer of services that may be performed on the ontologies (e.g. authorisation or complex ontology-related query processing)."
- These two lines establish exactly the layer split the phrase compresses (underlying server = low-level; manager = higher-level service layer), and PM 9816 makes the servers vs manager an architectural separation. TRACED.
- Caveat recorded: the verb "Route" is the item's own compression — no fenced line uses the word "route" or states a routing procedure. The underlying distinction it names is on the page; the action verb is inferred from it. This is an interpretation of a cited line, not a claim resting on no line.

**What the expert does — "then to one of four candidate duties"**
- PM 9832: "Potential tasks of the 'Ontology Manager' agent are:" — "candidate" matches "Potential"; "four" is countable in the four bullets that follow.
- The four bullets: 9833-9834 (reasoning/inferences/mapping to answer queries), 9835 (distribute copies to authorised agents), 9836-9837 (control the update of ontologies), 9838-9839 (inform agents holding copies of changes). TRACED — four duties, and 9842-9845 restates them as a workload/security rationale.
- SOURCES.md:31-35 independently enumerates the same four ("Its four tasks:" 1-4). TRACED.
- The word "then" asserts sequence (layer first, duty second). No fenced line prescribes an ordering between the layer split and the task list; the two are adjacent paragraphs (9846-9849 vs 9832-9839) in the source, and "then" reads as the item's sequencing of two cited elements rather than a rule stated in the source.

## Fence compliance
- Read only /tmp/opencode/mma-gate/pm.txt:9814-9866 and SOURCES.md:16-58. The artifact under review (cue-strategy-model.md) was not read as evidence. No other file, line, artifact, or judge verdict was consulted.

## Verdict rationale
Every load-bearing element of row C15 — the cue, the four candidate duties, and the layer distinction — is anchored to a specific line inside the declared source range, with the cue reproduced verbatim in both pointers. Two interpretive words ("Route", "then") compress cited content rather than assert anything the sources do not say. Traceable to a specific line: PASS.
