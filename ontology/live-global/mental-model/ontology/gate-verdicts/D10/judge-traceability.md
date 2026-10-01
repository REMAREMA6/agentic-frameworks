# Judge verdict — D10 traceability

- judge: judge-traceability
- verdict: PASS
- reason: every quoted phrase in the D10 decision point maps to a specific line in PM §6.2.5 (pm.txt 9814–9866) and/or K §1 (SOURCES.md 16–58); the two "what is missing" claims are absence claims that hold across the whole cited range, checked line by line.
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9814–9866 (PM §6.2.5); /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/SOURCES.md lines 16–58 (K §1). Nothing else was read; the artifact under review was not used as evidence.
- basis: MOBMAS (Tran 2005) §6.2.5 as recorded in pm.txt 9814–9866, corroborated by the knowledge-base source record SOURCES.md §1 — the source text is the authority, SOURCES.md is the corroborating index.

## Quote-to-line check

1. Trigger — "another agent wishes to obtain, access or update an ontology."
   - pm.txt 9817–9818: "Other agents in the system which wish to obtain, access or update ontologies have to communicate with the Ontology Manager (Figure 6.16)." TRACEABLE.
   - SOURCES.md 29 quotes the same sentence verbatim. TRACEABLE.

2. "First, the layer test" — "low-level, simple reasoning or maintenance activity — which the underlying store can provide — or an authorisation or complex ontology-related query, which is the manager's higher layer."
   - pm.txt 9846–9847: "low-level, simple reasoning and/or maintenance activities of ontologies can be provided by the underlying ontology servers (e.g. Ontolingua Server; Farquhar 1996)."
   - pm.txt 9848–9849: "What an Ontology Manager agent offers is a higher-level layer of services that may be performed on the ontologies (e.g. authorisation or complex ontology-related query processing)."
   - Both halves of the dichotomy, including "underlying store" (ontology servers) and "higher layer" (higher-level layer of services), are on these lines. TRACEABLE.

3. "Then route among the four candidate duties"
   - pm.txt 9832 opens "Potential tasks of the 'Ontology Manager' agent are:" — supports the count "four" and the hedging "candidate".
   - (a) "reason, infer or map to answer the ontology-related query" → pm.txt 9833–9834: "to perform all necessary reasoning, inferences or ontology-mapping activities to answer ontology-related queries posed by other agents". TRACEABLE.
   - (b) "distribute a copy to an authorised agent" → pm.txt 9835: "to distribute copies of ontologies to authorised agents". TRACEABLE.
   - (c) "control an update (triggered, in the source's example, when suggestions of updates are sent by other agents)" → pm.txt 9836–9837: "to control the update of ontologies (e.g. when suggestions of updates are sent by other agents)". The artifact's hedge "in the source's example" correctly preserves the source's "e.g." and does not upgrade the example into a trigger rule. TRACEABLE.
   - (d) "inform agents holding copies of changes" → pm.txt 9838–9839: "to inform other agents (which are holding copies of ontologies) of changes in the ontologies". TRACEABLE.
   - Corroborated in summary at SOURCES.md 31–35 (same four tasks listed). TRACEABLE.

4. "What is missing" — two absence claims, verified across the full cited range 9814–9866:
   - "no procedure for deciding authorisation": the range names the authorisation function twice — pm.txt 9835 ("to authorised agents") and pm.txt 9844–9845 ("helps to ensure security by checking whether a particular agent is authorised to obtain a requested ontology or to update an ontology") — but at no point specifies how the check is made. Read in full, 9814–9866 contains no steps, criteria or method for that judgement. The artifact's wording is precise: it claims no *procedure*, not that the source is silent on authorisation. TRACEABLE.
   - "no behaviour for a query the manager cannot answer": 9814–9866 gives the routing duties and the tier split only; there is no failure, deferral, escalation or unanswerable-query path anywhere in the range. TRACEABLE.
   - "The routing decision is modelled; the authorisation judgement and the cannot-answer case are not available and are recorded as gaps rather than filled." The first clause is carried by 9832–9839 + 9846–9849. The second clause is a statement about the artifact's own handling, not a claim attributed to the source, so it requires no source line.

## Notes (non-blocking, no effect on verdict)

- The "First … Then …" ordering is the artifact's own structuring. The source states the tier split (9846–9849) in prose after the task list (9832–9839) and never sequences them as a procedure. Both constituents are individually traced above, so this is framing, not an unsourced claim.
- pm.txt 9852–9861 is inside the range and adds a variant (direct access without an Ontology Manager). The artifact does not use or contradict it; the claimed gap about authorisation procedure is unaffected, since the same paragraph's authorisation claim is made for the manager design too.
