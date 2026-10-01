# Judge verdict — S16 (cue/strategy model)
- judge: judge-traceability
- verdict: PASS
- reason: Lines 825-826 of p96.txt state the primary-vs-role distinction and name buyer and seller as roles, so both the cue's test and the trigger's examples trace to a specific line in the permitted paragraph.
- evidence used: p96.txt lines 825-832 (the corrected paragraph fence), read in full; no other file, no sibling artifact, no other section, no other verdict.
- basis: /home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/gate-evidence/p96.txt, P96 §5.2.1, permitted paragraph lines 825-832.

## Fence compliance
- Permitted read: cited range plus the paragraph containing it. Old cited range was 757-843 (87 lines, over the 80-line cap); the sentence carrying lines 825-828 sits in the paragraph 825-832, so that paragraph was read and nothing beyond it. 8 lines read, 0 lines past 832. No widening was performed to find support.

## Trace
Cue: "Test a candidate for role versus primary concept."
- Line 825: "The root of the problem is the failure to recognise that the primary concepts are the legal entities and the relationships between them (i.e. sale agreement)." — supplies the two poles of the test.
- Line 827-828: "The IT systems based on viewing roles as primary typically can not recognise that multiple roles may correspond to the same underlying legal entity." — supplies the failure criterion the test detects, so the test is not invented; it is the paragraph's own stated failure mode.
- Together 825 + 827-828 license exactly a role-versus-primary-concept test.

Trigger: "A candidate is a role (buyer, seller) rather than a primary concept."
- Line 826, verbatim: "Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement." — names the same two examples as roles, and contrasts them with primary (825). The trigger is a direct restatement of 825-826, not a paraphrase beyond it.

## What the paragraph contains that settles it
1. Primary concepts are defined (825: legal entities and the relationships between them).
2. Buyer and seller are explicitly classified as secondary/role concepts (826).
3. The consequence of getting the classification wrong is stated (827-832), including the role-to-entity collapse that produces duplicate accounts and duplicate department lending.

## Strictness note
The paragraph contains no "test" imperative and no numbered procedure. The cue is therefore a classification criterion derived from the paragraph's stated distinction and failure mode, not a quoted instruction. It is derivable from 825-828 without reading past 832, and the derivation does not require any line outside the permitted paragraph. This is a direct trace to specific lines, not a widening.
