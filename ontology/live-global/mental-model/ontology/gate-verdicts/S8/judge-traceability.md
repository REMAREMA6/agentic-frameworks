# Judge verdict — S8
- judge: judge-traceability
- verdict: PASS
- reason: Both halves of the strategy trace to a single specific source line — pm.txt 9459-9463 ("Resource Application ontologies are only necessary for heterogeneous MASs that contain non-agent software resources apart from agents. In these systems, only agents that directly interface with the resources will need to hold knowledge of the Resource Application ontologies"), reproduced verbatim at mobmas-tran-2005-ontology-model.md lines 67-71.
- evidence used: the two fence files/ranges only (mobmas-tran-2005-ontology-model.md lines 49-71; /tmp/opencode/mma-gate/pm.txt lines 9406-9760)
- basis: MOBMAS (Tran 2005) §6.2.4 — the only permitted fence; the extracted item was checked against the cited source pointer, not against any other file, artifact or judge verdict.

## Quote-to-line check (each quoted phrase)

1. "is it needed at all (heterogeneity with non-agent resources)"
   - pm.txt 9459-9460: "Resource Application ontologies are only necessary for heterogeneous MASs that / contain non-agent software resources apart from agents."
   - M 67-68: same sentence, verbatim.
   - TRACEABLE. The "only necessary" condition is the source's own necessity gate.

2. "and only then who must hold it (agents that directly interface)"
   - pm.txt 9460-9462: "In these systems, only agents / that directly interface with the resources will need to hold knowledge of the Resource / Application ontologies"
   - M 68-70: same, verbatim.
   - TRACEABLE. The extract's sequencing ("and only then") is licensed by the source's own "In these systems" conditional scoping the second clause to the systems admitted by the first.

3. Framing word "Two gates" and the noun "resource ontology"
   - Not a quotation; the extractor's label for the two conditional clauses of the one cited sentence. The two gates are the two clauses of pm.txt 9459-9463, and the paragraph's subject term is "Resource Application ontologies" (pm.txt 9459; M 63-64, 67). A singular generic "resource ontology" is a compression of that defined term, not a claim the source contradicts.
   - SUPPORTED AS PARAPHRASE of the cited lines; no separate source line is asserted for the word "gates".

4. "Applies when: C16."
   - C16 is a sibling row id in the same cue table, not a proposition about the source. It rests on NO line in either fence, and I cannot verify its content here (the fence excludes the table's other rows). It is an internal cross-reference, not a source-derived claim, and it carries no factual assertion that the source fails to support — but it is unverified within this fence and is recorded as such.

## What the cited lines do not say
- Nothing in the fence attributes the two-gate rule to C16; the C16 link is a table-internal relationship, not a source citation.
- The fence contains no line stating these are "two gates" as such; that is the extractor's reading of the two clauses, which is a faithful reading and not an addition of content.

## Fence compliance
Only pm.txt 9406-9760 and mobmas-tran-2005-ontology-model.md 49-71 were read (plus the 22 lines preceding the second pointer's start in the extract, needed to see the §3 heading and citation context at line 51; no claim relies on them). No other file, artifact, or judge verdict was consulted.

## Verdict reasoning
The substantive claim of S8 — a necessity condition (heterogeneous MASs containing non-agent software resources) and a holder condition (only agents that directly interface with the resources) — is stated in one contiguous passage present verbatim in BOTH cited pointers, with matching section provenance (§6.2.4 / Step 4 Develop Ontology Model). Nothing in the item goes beyond that passage. The only unverifiable element is the C16 cross-reference, which is not a claim about the source.
