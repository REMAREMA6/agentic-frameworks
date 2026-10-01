# Judge verdict — E36

- judge: judge-traceability
- verdict: PASS
- reason: The quoted block is verbatim at p96.txt lines 767-769 — "Note that this guideline applies only to the informal capture phase. The meta-ontology must be" / "determined before coding begins; also, it can be constrained by the representation language" / "chosen." — inside the section headed "Deciding what to do next" (line 757), so the item's claim that deferral has a hard boundary rests on those specific lines; the framing sentence "Deferral is not indefinite." is carried by line 767 ("applies only to the informal capture phase") plus line 768 ("must be determined before coding begins").
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 757-843 (the fence, read only); the extracted item in ontology/mental-models/ontology-manager/extraction-log.md. No other file, range, artifact, or verdict was read.
- basis: The cited source pointer itself (P96, section "Deciding what to do next", p96.txt:757-843) — the single permitted source of truth for this check.

## Quote-to-line check (fence: p96.txt 757-843)
| Quoted phrase | Line(s) | Verdict |
|---|---|---|
| "Note that this guideline applies only to the informal capture phase." | 767 | exact match |
| "The meta-ontology must be determined before coding begins" | 767-768 (wrap) | exact match |
| "also, it can be constrained by the representation language chosen." | 768-769 (wrap) | exact match |
| "The deferral has a hard boundary." (bolded claim) | 767 + 768 | interpretive framing; the deferral in the preceding source text (759-763, "Initially, do not commit to any particular meta-ontology") is expressly bounded by "applies only to the informal capture phase" and "must be determined before coding begins" |
| "Deferral is not indefinite." | 767-768 | supported by the same boundary lines |

## Observation (not part of the verdict)
- The pointer labels the section "P96 §5.2.1"; the fence shows the section numbered **5.2.7** "Deciding what to do next" (line 757). The section title matches and the quoted text sits at 767-769 inside the cited range, so the citation resolves; the numeral in the label is simply off. Noted for the record only — it does not break traceability of the quoted content.
- No claim in the extracted item rests on any line outside 757-843.
