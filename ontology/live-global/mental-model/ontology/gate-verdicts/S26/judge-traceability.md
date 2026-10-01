# Judge verdict — S26
- judge: judge-traceability
- verdict: FAIL
- reason: The strategy phrase traces to lines 91 and 95-98, but the item's second claim, "Applies when: C6, C18", has no line in the cited range 91-104 — no C6 and no C18 appear anywhere in the fence, so half the item cites no line at all.
- evidence used: /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md lines 91-104 (read directly; nothing else read)
- basis: Mobmas & Tran 2005, chapter 7, as recorded in the cited extract — section 5 "Development also runs the other way — it finds concepts the system lacks" and its "Chapter 7, AOSE comparison" block

## Quote-to-line check

**Strategy** — "Treat what the other models name as an expected source of missing concepts."
TRACEABLE. Line 91 (section heading): "Development also runs the other way — it finds concepts the system lacks". Lines 95-98: "the investigation of system's functionality, agent goals, plans, reflexive rules, actions and exchanged messages helps to identify and validate the concepts to be included in ontologies." The source does say that what the other models name is where missing concepts are to be expected. This line does say it.

**Applies when** — "C6, C18."
NOT TRACEABLE. The fence (91-104) contains no C-numbered concept of any kind. Lines 93 and 100 are the only in-fence labels and both are chapter locators ("Chapter 7, AOSE comparison", "Chapter 7, item 3"), not concept ids. The nearest concept numbering in the file — the model-kind list at lines 85-89 ("Ontology Model Kind", "Agent Class Model Kind", "Resource Model Kind", "Agent Behaviour Model Kind", "Agent Interaction Model Kind") — sits above the fence and carries no C-ids; the "two refinements" section header at line 106 also sits outside the fence. C6 and C18 therefore cannot be located in, or derived from, the cited pointer, and no line in 91-104 names them or their applicability conditions.

## Ruling

An item passes traceability when every claim in it resolves to a specific line of the cited source. The strategy resolves; the applicability condition does not — it is asserted with no line behind it in the fence. Per the rule that a claim resting on no line in the fence is a failure, this is a FAIL. The strategy half should be retained on a repaired citation that actually names C6 and C18; the fix belongs in the source pointer, not in the extraction.
