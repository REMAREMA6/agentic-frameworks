# Judge verdict — C18
- judge: judge-traceability
- verdict: PASS
- reason: Both quoted phrases trace to specific lines in the fence — the enumerated cue list ("functionality, agent goals, plans, reflexive rules, actions and exchanged messages") to lines 95-98, and "Development is a source of ontology" to line 91 ("Development also runs the other way — it finds concepts the system lacks") together with line 95 ("how the MAS development process can assist in the engineering of ontology").
- evidence used: the decision/extract source pointer only — /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md lines 91-104, cited as M §5, ch. 7
- basis: the cited source pointer (M §5, ch. 7 AOSE comparison) as declared in the ontology-manager cue-strategy-model row C18

## Quote-to-line check (fence = lines 91-104 only)

| Quoted phrase in the item | Line(s) in fence | Verdict |
|---|---|---|
| "Functionality, agent goals, plans, reflexive rules, actions or exchanged messages" | 96-98: "the investigation of system's functionality, agent goals, plans, reflexive rules, actions and exchanged messages helps to identify and validate the concepts to be included in ontologies" | supported — all six nouns present, in order; the item's "or" for the last pair is a trivial connective swap, not a new claim |
| "name something with no home in the ontology" | 91 ("finds concepts the system lacks") + 98 ("the concepts to be included in ontologies") | supported as a paraphrase — "concepts to be included in ontologies" are exactly concepts with no home in the ontology, and the section heading states the lacks direction outright |
| "Expect to be told what is missing by the work being done elsewhere" | 95-98: "In addition, MOBMAS also addresses how the MAS development process can assist in the engineering of ontology" — "in addition" marks the reverse direction from ontology-assists-development, so the gap-revealing work is done in the development process, i.e. elsewhere | supported — the descriptive content (development work reveals the missing concepts) is on the line; only the normative "expect to be told" framing is the row's own conversion of a descriptive statement into an expectation, and it rests on that line rather than on nothing |
| "Development is a source of ontology" | 91 heading + 95 ("can assist in the engineering of ontology") | supported |
| citation "M §5, ch. 7" | 91 ("## 5. Development also runs the other way …") + 93 ("**Chapter 7, AOSE comparison**") | pointer resolves correctly to the cited range |

## Notes
- Corroborating line in range: 100-104 (ch. 7 item 3) has the developer "validate the formulated messages against the ontologies in the Ontology Model and vice versa" — the "and vice versa" reinforces the reverse direction, though the item does not rely on it.
- No phrase in the item rests on a line absent from the fence. Nothing was read outside the fenced range.
