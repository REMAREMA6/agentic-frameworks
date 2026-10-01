# Judge verdict — E64
- judge: judge-traceability
- verdict: PASS
- reason: every phrase of the item traces to p96.txt lines 461-463 within the fence — the verbatim sentence "The term procedure, used by one tool is translated into the term, method used by the other via the ontology, whose term for the same underlying concept is process" is at 462-463; the lead claim ("translation layer between tools that use different words for one thing") restates 461-462 "the use of an ontology as an inter-lingua to integrate different software tools"; the closing gloss ("a shared word for one concept") restates 463 "whose term for the same underlying concept is process"
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 455-465 (the fence; the Figure 3 caption occupies 461-463, line 464-465 are blank/continuation)
- basis: P96 §3.3.1 + Fig. 3, the procedure->method->process inter-lingua example, cited at 461-465

## Quote-to-line check
| Phrase in item | Line | Verdict |
|---|---|---|
| "ontology's job ... being a translation layer between tools" | 461-462 "use of an ontology as an inter-lingua to integrate different software tools" | traced |
| "that use different words for one thing" | 462-463 "procedure ... translated into ... method ... the same underlying concept" | traced |
| "The term procedure, used by one tool is translated into the term, method used by the other via the ontology, whose term for the same underlying concept is process" | 462-463 | verbatim (caption carries no terminal period; item adds one) |
| "a shared word for one concept across tools that disagree about the word" | 463 "whose term for the same underlying concept is process" | traced (restatement; introduces no claim absent from 461-463) |

No claim in the item rests on a line outside the fence. No other file, line range, or verdict was read or cited.
