# Judge verdict — S11 (judge-cognitive-content)

- judge: judge-cognitive-content
- verdict: FAIL
- question: is the FOR THE JUDGE basis real expert cognition (a decision, a judgment, a strategy), or a restated fact?
- source pointer (fence): /tmp/opencode/mma-gate/p96.txt lines 844-901
- item under review: repaired row S11 of ontology/mental-models/ontology-manager/cue-strategy-model.md

## reason
The item is a restatement, not cognition. Its two halves map one-to-one onto a single
sentence already in the fence (p96.txt L848-849): "there were several cases where commonly
used terms had significantly different informal usage, but no useful different definitions
could be agreed. This was recorded in notes against the definition." The Trigger ("No useful
different definitions could be agreed") is that sentence's condition verbatim in substance;
the Strategy ("note it against the definition") is that sentence's outcome verbatim in
substance. Anyone reading L848-849 could produce both halves without exercising judgment.

What the fence actually contains, and what the item does not reproduce, is decision content.
The fence presents two distinct resolution routes and, in doing so, draws a precedence the
item silently erases:
(a) L848-849 — terms with significantly different informal usage where distinct definitions
    cannot be agreed: record the divergence in notes against the definition;
(b) L850-863 — a term with many possible meanings, where "the term itself gets in the way of
    a shared understanding": suspend the term, separate the concepts with few technical terms,
    relabel neutrally (xl, x2, x3), select the ontology-worthy concept, then choose a term
    avoiding the ambiguous original.
The item gives no criterion for which route applies, no ordering between them, no trade-off,
and no handling beyond the act of writing a note. "Where divergence cannot be resolved" is
not a judgment the expert makes explicit anywhere in the fence — it compresses two distinct
source conditions (irreconcilable divergent usage vs. a term too ambiguous to keep) into one
loose phrase, so the item would license recording in notes a case the fence routes to
suspension. That collapse is a loss of the source's own precedence rule, not the addition of
one. Nothing in the item is supplied cognition the source does not state.

- evidence used: p96.txt L844-901 only (specifically L845-851, L852-863, L879-893);
  the item under review as quoted in the task prompt; no other file, no other item,
  no other judge's verdict was read.
- basis: the fenced range /tmp/opencode/mma-gate/p96.txt lines 844-901 (P96 §5.2.2
  "Reaching agreement", "Handling ambiguous terms", "Guidelines"), judged as the only
  admissible evidence. Nothing outside the fence was consulted: no other source line, no
  workspace domain brain, no framework brain, no cue-strategy-model.md, no
  judge-traceability.md.
