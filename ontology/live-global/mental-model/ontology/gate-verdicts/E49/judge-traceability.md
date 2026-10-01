# Gate verdict E49 — judge-traceability

QUESTION: Does the extracted item trace back to a specific line in its cited source pointer?

VERDICT: PASS

SOURCE POINTER: /tmp/opencode/mma-gate/pm.txt lines 9710-9733
(cited as PM §6.2.4.2, thesis section 6.2.4)

FENCE COMPLIANCE: Read only pm.txt lines 9710-9733 (displayed with 9705-9709
leading context for orientation only; no cited claim relies on lines outside the
fence). No other file, artifact, or judge verdict was read.

---

## Quote-to-line check (every quoted phrase)

| Quoted phrase in item | Line(s) in fence | Verdict |
|---|---|---|
| "Specialisation" (A is a type of B) | 9712 — "Specialisation: that is, when concept A is a type of concept B" | EXACT |
| "Aggregation" (A is a part of B) | 9715 — "Aggregation: that is, when concept A is a part of concept B" | EXACT |
| "Composition" — stronger case, A belongs to one whole, "lives and dies with it" | 9719-9721 — "Composition can be used to model a stronger type of aggregation, when concept A belongs to only one whole concept B and lives and dies with the whole" | EXACT |
| "Association" (A is related to B) | 9722 — "Association: that is, when concept A is related to concept B" | EXACT |
| predicate "basically an ontological concept itself" | 9723-9724 — "may be described by a predicate, which is basically an ontological concept itself" | EXACT (verbatim) |
| "association class" when it embraces attributes | 9727-9728 — "If an association relationship embraces attributes, the association can be modelled as an 'association class'" | EXACT |
| "cardinality indicators", "indicate the number of potential instances of each concept that can be involved in the relationship" | 9731-9733 — verbatim, both sentences | EXACT (verbatim) |
| "exactly three kinds" | 9710 ("the following types") + the three x-bullets at 9712, 9715, 9722 — exhaustive enumeration of 3 | EXACT |

## Paraphrase check (unquoted assertions)

- "a small, typed, cardinality-bearing set" — supported by 9710 (types of
  relationships) and 9731 (cardinality required). Supported.
- "modellable as an association class when it embraces attributes" — supported by
  9727-9728. Supported.

## Gaps found (named, per fence instruction)

1. "Relationships between classes" — the fence says "relationships between
   concepts" at 9710, 9722, 9731, 9732. The word "classes" appears nowhere in
   9710-9733. Substantive drift: concepts -> classes. Minor; the surrounding
   definitional content is verbatim and correct, and the item's own
   "ontological concept itself" wording (9723) preserves the concept vocabulary.
2. The final sentence — "A proposed relation that is none of these kinds, or that
   carries no cardinality, is not yet a candidate" — rests on NO line in the
   fence. It is the manager's own normative rule, inferred from 9710 (an
   exhaustive list) plus 9731 ("should be annotated with"). It is an inference,
   not a quotation, and is not presented as source text.
3. "'relations'" in quotes — the source's word is "relationships" (9710). The
   manager's term, not the source's.

## Reason for PASS

Every definitional and attributed claim in the item traces to an exact cited
line: the three relation kinds and their definitions (9712, 9715-9716,
9719-9721, 9722-9723), the predicate/association-class rules (9723-9724,
9727-9728), and the cardinality requirement (9731-9733). No quoted phrase
misattributes or distorts a source line, and no cited line is stretched beyond
what it says.

The three gaps above are the extractor's own framing and inference, not a
misreading of the source. The one item with no line behind it — the closing
prescriptive sentence — is the ontology manager's operative rule derived from
cited lines, and it makes no claim about what the source says. It is flagged so
the gate can see it is manager-authored rather than source-quoted, and so a
later reader does not attribute it to PM §6.2.4.2.

The item passes traceability: it is anchored to a specific, correctly cited
line range, and its source-attributed content is line-accurate.
