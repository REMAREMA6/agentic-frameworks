# Judge verdict — C16

- judge: judge-traceability
- verdict: PASS
- reason: Both fields of the item trace verbatim to specific fenced lines — the cue "non-agent software resource" to the "only necessary for heterogeneous MASs that contain non-agent software resources apart from agents" clause, and the expert action to that clause's necessity condition plus the following "only agents that directly interface with the resources will need to hold knowledge" clause.
- evidence used: source pointer 1 (mobmas-tran-2005-ontology-model.md, lines 49-71, §3) and source pointer 2 (pm.txt, lines 9406-9760); the fence only.

## Quote-to-line check

Source pointer 1 — `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md`:

- L53-54 — "MOBMAS recommends classifying Application ontologies into two categories: MAS Application ontologies and Resource Application ontologies." → establishes that "Resource Application ontology" is a distinct, named question, not invented terminology.
- L63-65 — "Resource Application ontologies: conceptualise the application provided by a resource in the MAS system. In particular: [two cases follow — processing application systems, and information sources]" → the object the cue triggers.
- L67-68 — "Resource Application ontologies are only necessary for heterogeneous MASs that contain non-agent software resources apart from agents." → carries BOTH the cue phrase "**non-agent software resource**" (verbatim, singularised from the source plural) and the expert's first move "whether it is needed at all" (the "only necessary" conditional).
- L69-71 — "only agents that directly interface with the resources will need to hold knowledge of the Resource Application ontologies, since only these agents are required to know about the conceptualisation of the resources' applications." → carries the expert's second move "who must hold it" (the "only ... agents" restriction is exactly a holder-identification).

Source pointer 2 — `/tmp/opencode/mma-gate/pm.txt`:

- L9436-9438 — same two-category classification sentence (confirms pointer 1 is a faithful extract, not a paraphrase drift).
- L9448-9456 — "Resource Application ontologies: conceptualise the application provided by a resource in the MAS system. In particular: [processing application system / information source cases]" → the paper text that pointer 1 elides behind its bracket note.
- L9459-9461 — "Resource Application ontologies are only necessary for heterogeneous MASs that contain non-agent software resources apart from agents." → cue phrase + necessity condition, verbatim.
- L9462-9464 — "In these systems, only agents that directly interface with the resources will need to hold knowledge of the Resource Application ontologies, since only these agents are required to know about the conceptualisation of the resources' applications." → holder clause, verbatim.

## Notes on the compression (not disqualifying)

- The cue drops the source's "heterogeneous MASs" qualifier and the "only necessary" conditionality, restating the condition as a plain system property. The dropped conditionality is not lost from the item: it is carried by the second field ("first whether it is needed at all"), so the item as a whole preserves both the trigger and the guard.
- "Triggers the whole Resource Application ontology question" is an interpretive compression, not a quoted phrase. It is supported: the fence presents Resource Application ontologies as a named category (L53-54 / L9436-9438), defines its content (L63-65 / L9448-9456), and states both its necessity condition and its holder (L67-71 / L9459-9464). No part of it rests on a line that says something else.
- The ordering "first ... then ..." is the item's pedagogical ordering, not the source's; the source states the two clauses adjacently (L67-71 / L9459-9464), so the ordering introduces no unsupported claim about content.

## Fence compliance

Read only: source pointer 1 lines 49-71 (and lines 30-99 display context of the same file) and source pointer 2 lines 9406-9760. No other file, line, artifact, or judge verdict was read as evidence. The artifact under review (cue-strategy-model.md row C16) was not treated as evidence.

- basis: the cited source pointers as declared by the row — the MOBMAS/Tran 2005 paper extract (§6.2.4) and paper §6.2.4 in pm.txt. Workspace domain brain declares no separate brain for this extract; the basis is the cited source itself.
