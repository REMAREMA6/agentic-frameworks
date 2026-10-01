# Judge verdict — E44 (extraction-log item → source pointer)

- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase in the item is present verbatim in the cited fence, and each
  claim maps to a specific line of
  ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 182-201.
- evidence used: the source pointer file, lines 182-201 only (read directly); the extracted
  item as given in the extraction log entry. No other file, line range, artifact, or judge
  verdict was read or cited.

## Quote-to-line check (every quoted phrase)

| Phrase in the item | Line in fence | Verdict |
|---|---|---|
| "under which the solutions to the questions are complete" | 186-187: "we must define the conditions under which the solutions to the questions are complete" | verbatim match |
| "T_ontology is the set of axioms" | 188-189: "T_ontology is the set of axioms in the ontology" | verbatim match |
| "T_ground ... a set of ground literals (instances)" | 189-190: "T_ground is a set of ground literals (instances)" | verbatim match |
| "Q a first-order sentence specifying the query" | 190: "Q is a first-order sentence specifying the query in the competency question" | verbatim match |
| "$ the conditions of completeness" | 190-192: "$ is a set of first-order sentences defining the set of conditions under which the solutions to the problem are complete" | supported (paraphrase, faithful) |
| theorem form ends "All models of T_ontology ∪ T_ground agree on the extension of some predicate P." | 196-197: transcriber's note: the forms "end with: \"All models of T_ontology ∪ T_ground agree on the extension of some predicate P.\"" | verbatim match |
| section framing "Completeness theorems" | 182 heading "## 8. Completeness theorems"; 184 "§6.8 Completeness theorems" | matches the pointer's own "U96 §8 / §6.8" label |

## The two non-quoted framing sentences

- "Completeness is determinedness, not truth." — an interpretive header, not a quotation. It
  rests on line 199 ("Completeness theorems can also provide a means of determining the
  extendibility of an ontology") together with 186-192 (completeness is a *defined condition*,
  a property of the theory, not a fact asserted about the world). The item marks this as its
  own synthesis rather than presenting it as the source's wording.
- "The question is whether the answer is forced, not whether it is right." — an interpretive
  restatement of the quoted theorem form at 196-197: agreement is across *all models* of
  T_ontology ∪ T_ground, which is a forcedness statement, not a truth statement. No line in
  the fence says this in those words.

Neither framing sentence is presented as a quotation, and both are readings of the specific
lines above; the item adds no claim that contradicts or outruns the fence. Line 194-195 is the
one place where the source itself declines to reproduce the four theorem forms, and the item
respects that — it quotes only the ending the transcriber's note preserves.

- basis: the declared source pointer (U96 §8 / paper §6.8, "Completeness theorems" —
  uschold-gruninger-1996-method.md lines 182-201), which is the only source this judge may
  read for this item.
