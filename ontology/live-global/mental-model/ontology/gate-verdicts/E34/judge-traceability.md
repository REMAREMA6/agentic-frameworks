# Judge verdict — E34
- judge: judge-traceability
- verdict: PASS
- reason: Both quoted phrases in the extracted item are verbatim in the cited fence — the BSDM/stability passage at p96.txt lines 840-842 and the UK-aerospace bottom-up cost passage at lines 819-820 — and the item's two glosses (reuse across organisations; building twice = rework) rest on lines 840-842 and 811-812 / 815-817.
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 757-843 (the fence, the only evidence read); the extracted item as given in extraction-log.md; the citation label "P96 §5.2.1, 'Deciding what to do next'". No other file, line range, artifact, or judge verdict was read or cited.
- basis: P96 fence, lines 757-843 (Uschold & Gruninger, "Ontologies: principles, methods and applications", section headed "Deciding what to do next" at line 757).

## Quote-to-line check (every quoted phrase)

1. "A major benefit of BSDM is stability; currently IBM are developing a significant business based on production of generic BSDM models which can serve as the basis for a number of companies in the same industry… Models which were not stable would be of limited use."
   -> Fence 840-842, verbatim: "A major benefit of BSDM is stability; currently IBM are developing a significant business based / on production of generic BSDM models which can serve as the basis for a number of companies in / the same industry (e.g. insurance). Models which were not stable would be of limited use."
   The only elision is "(e.g. insurance)", which the item marks with an ellipsis. MATCH.

2. "a major UK aerospace company took over two years to produce a soon to be out of date model."
   -> Fence 819-820, verbatim: "Using a bottom-up approach, a major UK aerospace company took over two years / to produce a soon to be out of date model." MATCH. The item's attribution of this cost to the bottom-up approach is the source's own attribution ("Using a bottom-up approach"), not an addition. MATCH.

## Glosses checked against the fence

3. "reuse across organisations, which is unavailable to an unstable model"
   -> Fence 840-842: generic BSDM models "can serve as the basis for a number of companies in the same industry" and "Models which were not stable would be of limited use." SUPPORTED.

4. "Stability is what makes a model worth building twice" (the item's own bolded framing, not a quotation)
   -> Fence 811-812: middle-out "results in stable models ... This reduces inaccuracies which in turn leads to less re-work and overall effort"; fence 815-817: higher-level categories "naturally arise and thus are more likely to be stable. This, in turn, leads to less re-work / and less overall effort." The re-work/second-build payoff is the source's own stated benefit. SUPPORTED.

No claim in the extracted item rests on a line absent from the fence.

## Discrepancy noted (does not affect this verdict)

The citation label reads "P96 §5.2.1", but the fence's heading at line 757 is "5.2.7 Deciding what to do next" — the section TITLE matches the label, the section NUMBER does not. This is a label/ordinal mismatch, not a quote failure: every quoted phrase resolves to a specific line inside the cited range 757-843. Recorded for the label's owner; out of scope for a traceability verdict.
