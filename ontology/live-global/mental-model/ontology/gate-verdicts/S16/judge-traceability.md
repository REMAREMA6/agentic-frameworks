# Judge verdict — S16 (judge-traceability)

- judge: judge-traceability
- verdict: FAIL
- reason: Only the "role versus primary concept" distinction traces to specific lines (825-828); the operative gate "before admitting it" and the applicability condition "C3" rest on no line in the fenced range 757-843.

## Fence
/tmp/opencode/mma-gate/p96.txt lines 757-843, cited as P96 §5.2.1 "Deciding what to do next".
(Note: line 757 reads "5.2.7 Deciding what to do next" — the section title matches the pointer, the
section number does not.)

## Quote-to-line check, component by component

1. "role versus primary concept" — TRACES.
   - L825-826: "The root of the problem is the failure to recognise that the primary concepts are
     the legal entities and the relationships between them (i.e. sale agreement). Buyer and seller
     are secondary concepts; they are roles defined in terms of the sale agreement."
   - L827-828: "The IT systems based on viewing roles as primary typically can not recognise that
     multiple roles may correspond to the same underlying legal entity."
   - Also L764: "use words and phrases in a consistent manner where appropriate (e.g. role, entity,
     relationship, type, instance)."
   The role/primary opposition is stated; the fence names "role" as secondary and defined in terms
   of the primary. This component is supported.

2. "before admitting it" (the test-as-gate framing) — DOES NOT TRACE. No line in 757-843 speaks of
   admitting, accepting or admitting a candidate concept, or of testing a concept before admitting
   it. The fence frames the failure retrospectively and diagnostically, not as a pre-admission test:
   - L821-822: "Many organisations use top-down analysis, which typically leads to a failure to
     recognise that the same entity can be both a buyer and a seller..."
   - L825: "The root of the problem is the failure to recognise..."
   The nearest supporting lines are about ordering and rework, not admission:
   - L771-772: "Start with work areas that have the most semantic overlap with other work areas.
     These are the most important to get right in the first place, because mistakes lead to more
     re-work."
   - L794-796: "starting at the top can result in choosing and imposing arbitrary high-level
     categories."
   - L759-761: "Initially, do not commit to any particular meta-ontology. Doing so may constrain
     thinking and potentially lead to inadequate or incomplete definitions."
   "Getting it right in the first place" (772) and "do not commit" (759) are adjacent, not the same
   claim: the extraction converts a diagnosis plus a rework warning into a pre-admission gate the
   source never states.

3. "C3" (applies when) — DOES NOT TRACE. The token "C3" appears nowhere in lines 757-843, and no
   line in the range defines, numbers or enumerates conditions. The fence offers no referent for
   this code, so the condition that determines when the strategy fires cannot be traced to the
   cited pointer at all.

## Why FAIL rather than PASS
Traceability requires the item to rest on specific cited lines. The distinguishing content of the
cue (role vs primary concept) does rest on L825-828, but the item's operative form — "test a
candidate ... before admitting it", firing under "C3" — is not stated anywhere in the fence. Two of
the item's three load-bearing elements are unsupported by the cited range, so the item as written
cannot be traced to a specific line of its source pointer.

## What would make it traceable
- Keep the cue's content and re-ground its wording on L825-828 / L764 (roles are secondary and
  defined in terms of the primary concepts), and ground the ordering/rework rationale in L771-772
  and L794-796 — then state the gate as the source states it, not as an admission test.
- Either cite the range that actually defines "C3", or drop the condition code from this row.

## Evidence used
- The fenced source range only: /tmp/opencode/mma-gate/p96.txt lines 757-843.
- The extracted item as presented in this prompt (row S16).
- Not read: the artifact under review, the decision document/record, the work log or report, and
  the other judges' verdicts in this directory — all outside the fence.
