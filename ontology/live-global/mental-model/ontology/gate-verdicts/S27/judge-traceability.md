# Judge verdict — S27

- judge: judge-traceability
- verdict: PASS
- reason: The strategy's substantive distinction traces to a specific line inside the fence — pm.txt line 9706-9707: "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour (Bergenti and Poggi 2002)" (§6.2.4.2, within the cited 9406-9760 range), which is the only line in the fence stating the structure/behaviour separation the item extracts.
- quote-to-line check:
  - "structure from behaviour" → line 9706-9707, verbatim "capture the structure of concepts, not their behaviour". Traceable.
  - "before adjudicating anything" → no line in the fence mentions adjudication, adjudication order, or any "before" sequencing. This is internal framing of the cue strategy, not a claim attributed to the pointer; it is not the traced part of the item.
  - "Applies when: C9" → no "C9" occurs anywhere in the fence. C9 is a cue label of the cue-strategy model (the row's own condition index), not a claim drawn from the pointer; it carries no source attribution and does not need a source line.
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9406-9760 only (PM §6.2.4 "Step 4 – Develop Ontology Model" and its subsections 6.2.4.1, 6.2.4.1.a-c, 6.2.4.2).
- basis: PM §6.2.4 as cited — the fence range. No other file, artifact, or judge verdict was read; the artifact under review was not used as evidence.
- note (not part of the verdict): the pointer's caption "What should an ontology contain" does not literally appear in the fence — the section is headed "6.2.4. Step 4 – Develop Ontology Model". The cited line range is correct and contains the traced line, so this label mismatch does not affect the verdict.
