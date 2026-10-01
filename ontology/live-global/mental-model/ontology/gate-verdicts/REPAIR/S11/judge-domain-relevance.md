# Judge verdict — S11 (judge-domain-relevance)

- judge: judge-domain-relevance
- verdict: PASS
- question: is the work about the decision's declared task?
- source pointer (fence): /tmp/opencode/mma-gate/p96.txt lines 844-901
- item under review: repaired row S11 of ontology/mental-models/ontology-manager/cue-strategy-model.md

## reason
The strategy "Where divergence cannot be resolved, note it against the definition" and its trigger
"No useful different definitions could be agreed" govern exactly one of the Ontology Manager's
own declared tasks: what a term means and how its definition is recorded in the formal conceptual
model. Deciding the definition of a concept, resolving (or recording the failure to resolve)
competing informal usages of a term, and deciding what is attached to that definition as notes are
the ontology engineer's remit in the Uschold & King / MOBMAS lineage — not method choice, project
management, tool selection, or general software engineering. The fence supports this directly and on
its own: p96.txt line 849 states that where terms had significantly different informal usage "no
useful different definitions could be agreed. This was recorded in notes against the definition", and
the Guidelines block at lines 890-892 repeats the practice as standing doctrine — "Provide
clarification or additional information essential to understanding the definition as separate notes
following the definition". The surrounding fence (lines 844-863, 879-893) is entirely about
producing natural-language definitions, relating them to similar terms, and suspending or
disambiguating over-used terms, so the item's action is drawn from definitional governance, not
from an adjacent discipline. The one caveat noted and set aside: the item is a procedural cue about
how to *record* unresolved definitional divergence, but the recorded object is the definition itself
and the judgement being exercised is a judgement about terms and definitions, which is the declared
task. Relevance therefore holds.

- evidence used: the fenced range /tmp/opencode/mma-gate/p96.txt lines 844-901 only — principally
  line 849 (divergent informal usage, no useful different definitions agreed, recorded in notes
  against the definition), the ambiguous-term handling procedure at lines 852-863, and the
  definition guidelines at lines 879-893 (necessary-and-sufficient natural language definitions,
  notes following the definition). The item row itself as given in the prompt (Strategy, Trigger,
  Source P96 §5.2.2) — not the containing artifact.
- basis: the fence, and the statement that anything outside it was not consulted — the containing
  artifact cue-strategy-model.md, all other rows and items, all other files, and all other judges'
  verdicts were not read.
