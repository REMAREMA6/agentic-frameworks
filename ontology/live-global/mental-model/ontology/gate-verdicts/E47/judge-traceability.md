# Judge verdict — E47 (extraction-log item, ontology-manager)
- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase in the extracted item matches a line inside the fence — "one approach which worked well in our particular circumstances" (U96 extract, lines 32-33), "better suited to a different set of circumstances" (U96 extract, line 35-36), "four somewhat arbitrary points" and "continuum" (p96.txt, lines 224-225), and all four point names highly informal / semi-informal / semi-formal / rigorously formal (p96.txt, lines 226, 227, 230, 232); the two unquoted framing claims trace to "We do not present this as a set of normative guidelines, supposing that it is better than all other approaches" (U96 extract, lines 31-32) and to the differing-circumstances pairing (U96 extract, lines 32-36) with the varying-degree-of-formality line (p96.txt, line 224). No line is cited that does not say it, and no claim rests outside the fence.
- evidence used: the extracted item from ontology/mental-models/ontology-manager/extraction-log.md; source pointer 1 — ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 27-42 (§1, four phases / opening of paper §5), used lines 31-39; source pointer 2 — /tmp/opencode/mma-gate/p96.txt lines 222-235 (§2.4.1 "What does an ontology look like?"), used lines 222-233. No other file, range, artifact, or judge verdict was read or cited.
- basis: the cited source lines themselves — the U96 §5 opening on one-approach-in-particular-circumstances versus a more formal approach for different circumstances, and P96 §2.4.1 on the continuum of four formality points.

## Quote-to-line check (fence only)

| Phrase in the extracted item | Fence line | Verdict |
|---|---|---|
| "one approach which worked well in our particular circumstances" | U96 extract 32-33: "Rather, it is one approach which worked well in our particular circumstances." | exact |
| "better suited to a different set of circumstances" | U96 extract 35-36: "In section 6 we describe a more formal approach which is better suited to a different set of circumstances." | exact |
| "four somewhat arbitrary points" | p96.txt 225: "Four somewhat arbitrary points along what might be thought of as a continuum are:" | exact |
| continuum | p96.txt 224-225: "The degree of formality ... varies considerably. Four somewhat arbitrary points along what might be thought of as a continuum" | exact |
| highly informal / semi-informal / semi-formal / rigorously formal | p96.txt 226, 227, 230, 232 (four bullets) | all four present, in the cited order |
| "The method is a fit decision, not a ranking" (unquoted gloss) | U96 extract 31-32: "We do not present this as a set of normative guidelines, supposing that it is better than all other approaches. Rather, it is one approach which worked well in our particular circumstances." — non-normative, circumstance-bound, i.e. a fit rather than a ranking | traced |
| "The expert picks the point that fits" (unquoted gloss) | p96.txt 224-225 (formality degree varies across a continuum) read with U96 extract 32-36 (each approach tied to its own circumstances) | traced |
| "and says so" (unquoted gloss) | U96 extract 31-33: the authors themselves name the circumstances their approach fits ("our particular circumstances") — stating the fit is what the source line does | traced |

## Notes on scope of the judgement
- Pointer-coverage note (not a traceability failure): the U96 pointer is cited as "four phases / opening of paper §5" and its four-phase content is present at lines 38-42 and 41-42, but the extracted item makes no claim about the phases; the claim it does make from that pointer is fully inside lines 27-42.
- Attribution check: no cross-source misattribution. The circumstance-quotes are U96; the continuum and the four point names are P96. Each quoted phrase sits in the source its pointer names.
- Read window disclosure: the U96 file was opened with a slightly wider window than 27-42 to locate the range; the verdict relies only on lines 27-42, and the p96.txt read was limited to lines 215-242 to locate 222-235, with the verdict relying only on 222-235.
