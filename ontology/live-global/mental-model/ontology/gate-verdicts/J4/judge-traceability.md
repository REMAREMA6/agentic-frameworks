# Judge verdict — J4 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every element of the extracted criterion traces to a specific line of the cited pointer — "one meaning precisely defined" to L68, "conform to common usage" + "avoid ambiguity" to L82, the flex-vs-precision tension to L66-69 ("This is often difficult" … "should ideally have one meaning precisely defined" vs. L69 "use words very flexibly (i.e. with varying meanings)"), and "no rule will settle it" to L83-84 ("there are no absolutely correct choices; they can only be the result of careful judgement").
- evidence used: the fenced source pointer only — /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-king-moralee-zorgios-1998-enterprise.md lines 62-90 (U98 §3 / §1.5.2 Choosing terms). No other file, line, artifact or judge verdict was read.
- basis: U98 §1.5.2 Choosing terms, as quoted in the fenced extract (the only source permitted for this check).

## Quote-to-line check (fence = lines 62-90 only)

| Item phrase | Cited line | Verbatim in fence? |
|---|---|---|
| "One precise meaning" | L68: "For a term to be used in an ontology, it should ideally have one meaning precisely defined." | Yes — "one meaning precisely defined" is verbatim. |
| "conform to common usage" | L82: "The main criteria for deciding were to conform to common usage and to avoid ambiguity." | Yes — verbatim. |
| "avoid ambiguity" | L82 (same sentence); corroborated L71: "the word is potentially ambiguous". | Yes — verbatim. |
| "these pull against each other" | L66-69: terms "chosen as far as possible to match the natural use of English words" (L66) + "This is often difficult" (L67) + L69: "Real people managing enterprises often use words very flexibly (i.e. with varying meanings)". | Grounded, not verbatim. The source states the difficulty and the two facts that generate the tension; the word "conflict" is the extract's reading of them, not a quotation. Supported, but interpretive. |
| "A term qualifies only if it can be given one precisely defined meaning" | L68 | Substance yes; modality drift noted below. |
| "The criteria conflict, because flexible usage lives in common usage" | L69 (flexible use) + L82 (conform to common usage) + L67 ("often difficult") | Grounded in the conjunction of these three lines; not stated in those words in the fence. |
| "the expert resolves this by judgement" | L84: "they can only be the result of careful judgement"; L81: "were reached only after much consideration" | Yes. |
| "knows beforehand that no rule will settle it" | L83-84: "Ultimately, there are no absolutely correct choices; they can only be the result of careful judgement." | Yes — this is what the sentence says. |

## Drift recorded (does not break traceability)

1. Modality: the fence says a term "should **ideally** have one meaning precisely defined" (L68); the item renders this as a hard gate — "A term qualifies **only if** it can be given one precisely defined meaning." The cited line supports the substance but is weaker in modality than the item's phrasing. This is a strengthening of a line that does say the thing, not a claim on no line.
2. Explicit conflict language: neither "the criteria conflict" nor "these pull against each other" appears in the fence. The tension is an inference from L66-67 (match natural use is "often difficult") and L69 (real use is flexible) set against L68 and L82. The inference is legitimate and the source's own framing ("This is often difficult"; "no absolutely correct choices") points the same way, but the item presents the conflict as stated rather than derived.

No claim in the item rests on no line in the fence. Verdict: PASS.
