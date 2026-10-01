# Judge verdict — CD4 (cognitive demand row 4, judge-traceability)

- judge: judge-traceability
- verdict: FAIL
- reason: The demand cell's closing claim "operations, methods and triggers are not modelled here" traces only in part — lines 9705-9706 say "Operations/methods of classes are not modelled", and lines 9706-9707 say "ontologies only capture the structure of concepts, not their behaviour", but the word "triggers" appears nowhere in /tmp/opencode/mma-gate/pm.txt lines 9704-9707, so the enumeration the row asserts is an extension the cited passage does not make.
- evidence used: the fenced source pointer /tmp/opencode/mma-gate/pm.txt lines 9704-9707 only (PM §6.2.4.2, MOBMAS/UML-OCL ontology modelling, Bergenti and Poggi 2002 cited at 9707); the extracted demand cell text as given. The artifact under review, other files, and other judge verdicts were not read.

## Quote-to-line check of each claim in the demand cell

| Claim | Line(s) in fence | Traceable? |
|---|---|---|
| "Is this content structure or behaviour?" (the structure-vs-behaviour distinction) | 9706-9707: "because ontologies only capture the structure of concepts, not their behaviour" | Yes — the distinction is stated in the cited lines. |
| "the ontology captures the structure of concepts, not their behaviour" | 9706-9707: "ontologies only capture the structure of concepts, not their behaviour" | Yes — near-verbatim. |
| "settled by the source" (the source settles the scope, not local preference) | 9705-9707: "are not modelled because ontologies only capture the structure of concepts, not their behaviour" | Yes — the passage gives the reason as a property of ontologies, and closes with an attribution (Bergenti and Poggi 2002). |
| "hard scope line, applied first" (ordering / precedence of this rule) | none | Not a source claim in the fence — it is framework framing, not evidence; noted, not the basis of the FAIL. |
| "operations ... are not modelled here" | 9705-9706: "Operations/methods of classes are not modelled" | Yes. |
| "methods ... are not modelled here" | 9705-9706: "Operations/methods of classes are not modelled" | Yes. |
| "triggers are not modelled here" | none — the word "trigger" does not occur in lines 9704-9707 | No. No line in the fence supports it. |
| "not modelled here" (localising "here" to this ontology/modelling practice rather than all of UML) | 9705-9707: the not-modelled statement is made in the course of adopting UML/OCL for the Ontology Model Kind, and its stated reason is general to ontologies | Yes — the "here" is bounded by the passage's own context. |

## Finding

Supportable by the cited lines: the structure-not-behaviour scope line and the exclusion of operations and methods.
Beyond the cited passage: "triggers". The passage enumerates exactly "Operations/methods of classes"; "triggers" is a distinct UML element the source never mentions in the fenced range. Because one asserted element of the row's own enumerated claim rests on no line in the fence, the row as written cannot be traced to its cited source pointer, and the verdict is FAIL on traceability only — no judgement is made here about whether the claim is true, important, or relevant, which are other judges' questions.
