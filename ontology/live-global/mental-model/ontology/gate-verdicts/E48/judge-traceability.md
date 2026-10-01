# Judge verdict — E48
- judge: judge-traceability
- verdict: PASS
- reason: The load-bearing quotation is verbatim at pm.txt lines 9705-9707 ("Operations/methods of classes are / not modelled because ontologies only capture the structure of concepts, not their / behaviour (Bergenti and Poggi 2002)"), which is inside the cited fence 9704-9707 and supports the item's framing line "The scope line is structure, not behaviour."
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9704-9707 only (fence); the extracted item text as presented; no other file, artifact, or verdict was read.
- basis: the cited source pointer itself — PM §6.2.4.2, thesis section 6.2.4 Step 4 "Develop Ontology Model" (MOBMAS Ontology Model Kind, UML class-diagram notation)

## Quote-to-line check (every quoted phrase)

| Quoted phrase in item | Line(s) in fence | Result |
|---|---|---|
| "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour." | 9705-9707 | EXACT, verbatim (spans the line break between 9705/9706 and 9706/9707) |
| "The scope line is structure, not behaviour." (heading, unquoted) | 9706-9707 | Supported — restates "ontologies only capture the structure of concepts, not their behaviour" |
| "A claim offered as ontology content that is really an operation, a method or a trigger is out of the ontology on the source's own account." | 9705 ("Operations/methods of classes are not modelled") + 9706-9707 (rationale) | TRACED as a restatement of the exclusion at 9705, with one wording note below |

## Note (does not change the verdict)

The token "trigger" does not appear in the fence; line 9705 names only "Operations/methods of classes". The third sentence generalises the source's stated exclusion into an extraction rule and extends the excluded category by one term. The extension is additive and does not contradict the cited line, and the underlying exclusion it rests on is present verbatim at 9705, so the item still traces to a specific line. Flagged only so the widening is visible to the acting agent.
