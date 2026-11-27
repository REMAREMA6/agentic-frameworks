# Judge verdict — posd-batch4-trace

- judge: judge-traceability
- verdict: FAIL
- reason: 43 of 49 items trace to their cited lines; six items FAIL because a clause of the extractor's judgment is drawn from a source line outside the cited range (the same trailing/leading-clause-outside-the-citation defect that failed E-013 in batch 1, E-003 in batch 2, and E-013 in batch 3):
  - **E-004** — cited line 1719. The closing clause "the one-comment-per-line style that mirrors each statement of the code, as in the ptr_copy research-paper sample, is rarely useful" is not on 1719; it is line 1735 ("there is one comment per line of code, which describes that line. Comments like this are rarely useful."), and the sample name `ptr_copy` is line 1720. 1719 only introduces "a code sample that appeared in a recent research paper" and never characterises it as one-comment-per-line or "rarely useful".
  - **E-010** — cited 1823-1827. The closing clause "describing the representation keeps the comment shorter and more useful than mirroring the code structure, and lets the reader infer the manipulation from what the variable means" is not in range; "The comment will be both shorter and more useful if it describes what the variable represents rather than mirroring the code structure" is line 1834, and "it's easy to infer that the variable must be set…" is line 1839.
  - **E-011** — cited line 1872. The closing comparative "than the detail-first habit of engineering" paraphrases line 1873 ("Engineers tend to be very detail-oriented…"), outside 1872, which stops at "you must think about the code in a different way". This is the same class of defect as the batch-3 Windows comparator.
  - **E-013** — cited line 1897. The leading clause "beyond abstractly describing what the code does, the first sentence explains in high-level terms why the code is executed" is lines 1895-1896 ("The second sentence provides an abstract description of what the code does. The first sentence is different: it explains (in high level terms) why the code is executed."), outside 1897.
  - **E-037** — cited 2295-2303. The closing clause "such as struct sock_base and struct inet_sock" is lines 2304-2306, outside the cited range, whose text stops mid-sentence at "such as".
  - **E-045** — cited 2365-2371. The closing clause "just name the variable block (unless the class contains multiple blocks of different types)" is lines 2372-2373, outside the cited range, whose text stops at "Just name the variable".
  Labels/paraphrases of a range's own subject (referents such as E-020's `isReady`, E-031's `block`, E-033's "block bug", E-035's `cursorVisible`/`blinkStatus`, E-046's "RuneCount version") and content-free glosses (E-001, E-008, E-005) PASS, because the concept is present in the cited lines and no competing outside line is being used as source content.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch4-49items.md; source /home/lordwhitefire/agentic-frameworks/openspec-architect/intent/knowledge-base/12-a-philosophy-of-software-design-2e-2021.txt (lines 1690–2432, read directly); precedent /tmp/opencode/judge-traceability/posd-batch3-trace/verdict.md and the posd-batch1/batch2 verdicts
- basis: the source file 12-a-philosophy-of-software-design-2e-2021.txt, per-item cited line ranges as declared in the work record (chunk 4: Chapter 13 "Comments Should Describe Things that Aren't Obvious from the Code" and Chapter 14 "Choosing Names").

## Per-item traceability (judgment supported by its quote / cited lines)

| id | cited lines | verdict | note |
|---|---|---|---|
| E-001 | 1697-1698 | PASS | quote = 1697-1698; "not optional decoration / mechanism" is a gloss on "The only way… is by supplementing the declarations with comments" |
| E-002 | 1701-1702 | PASS | conventions, Javadoc/Doxygen/godoc, similar language, consistency, write-comments, no-comments-at-all all in range |
| E-003 | 1713 | PASS | first-two-categories, class/class-variable/method, getters-and-setters, comment-everything all in 1713 |
| E-004 | 1719 | FAIL | closing clause "one-comment-per-line … rarely useful" is line 1735 (sample name 1720), outside cited 1719 |
| E-005 | 1749 | PASS | self-test question, never-seen-code, doesn't help, worthless is a label/gloss on line 1749 (no outside line used) |
| E-006 | 1765-1766 | PASS | red flag, already-obvious, not-helpful, same-words-as-name all in range |
| E-007 | 1772-1774 | PASS | different words, additional information, not just repeating name all in range |
| E-008 | 1787-1793 | PASS | different level of detail, lower/precision, higher/intuition, same-level/repeat, "key lever" gloss in range |
| E-009 | 1794-1802 | PASS | units, boundary conditions, null, free/close responsibility, invariants, time-consuming/error-prone all in range |
| E-010 | 1823-1827 | FAIL | "shorter and more useful" is line 1834; "infer the manipulation" is line 1839, both outside cited 1823-1827 |
| E-011 | 1872 | FAIL | closing comparative "than the detail-first habit of engineering" paraphrases line 1873, outside cited 1872 |
| E-012 | 1873-1874 | PASS | step-back, deciding most-important, ignore low-level, essence of abstraction, conceptual framework all in range |
| E-013 | 1897 | FAIL | leading clause "the first sentence explains … why the code is executed / abstract description" is lines 1895-1896, outside cited 1897 |
| E-014 | 1899-1903 | PASS | define abstractions, simplified view, low level, only-with-comments, must document all in range |
| E-015 | 1904-1910 | PASS | separate interface/implementation, define abstraction, internals, shallow, quality clues all in range |
| E-016 | 1924-1930 | PASS | higher-level + precise args/return, side effects, exceptions, preconditions, minimise all in range |
| E-017 | 2035-2038 | PASS | first-paragraph implementation, RPC names, private config params, include header, "says nothing" all in range |
| E-018 | 2050-2054 | PASS | last paragraph duplicative, examples help, deep classes, NULL omitted, server crashes invisible all in range |
| E-019 | 2055-2056 | PASS | red flag name and definition both in 2055-2056 |
| E-020 | 2078-2082 | PASS | `isReady` is the range's referent; DCFT, second paragraph, common error, useful docs inside method all in 2078 |
| E-021 | 2099-2102 | PASS | what not how, easy-how, short methods, longer blocks, comment per block all in range |
| E-022 | 2111-2114 | PASS | explain why, tricky aspects, bug fix, bug-tracking reference, avoiding duplication all in range |
| E-023 | 2117-2119 | PASS | important locals, good names, few lines, large span, what-not-how all in range |
| E-024 | 2121 | PASS | perfect world, multi-class decisions, protocol sender/receiver, bugs, docs crucial all in 2121 |
| E-025 | 2122-2132 | PASS | biggest challenge, obvious central place, RAMCloud Status, many files, enum comments all in range |
| E-026 | 2164-2167 | PASS | designNotes central file, labelled sections, one per topic all in range |
| E-027 | 2178 | PASS | single copy, easy to find, not near code, hard to keep up-to-date all in 2178 |
| E-028 | 2180-2182 | PASS | goal, obvious to readers, first-time perspective, don't argue, clarify all in range |
| E-029 | 2212 | PASS | underrated, documentation, reduce other docs, detect errors, incremental, thousands of variables all in 2212 |
| E-030 | 2229-2235 | PASS | fileBlock/diskBlock, would-have-known, distinct types, cannot-interchange all in range |
| E-031 | 2238 | PASS | `block` is the range's referent; reasonably-close, not horrible, huge time, great names all in 2238 |
| E-032 | 2240-2242 | PASS | create an image, what it is not, guess in isolation, few words, names are abstraction all in range |
| E-033 | 2244 | PASS | "block bug" is the range's referent; precision/consistency, too-vague, hard-to-tell, assume-different all in 2244 |
| E-034 | 2254-2255 | PASS | red flag name and definition both in range |
| E-035 | 2278 | PASS | `cursorVisible`/`blinkStatus` are the range's referents; conveys-more, guess-true, predicates, blink-removed all in 2278 |
| E-036 | 2288-2294 | PASS | no-return-value, misleading, no-information, mergedLine/totalChars, result-reasonable all in range |
| E-037 | 2295-2303 | FAIL | closing "such as struct sock_base and struct inet_sock" is lines 2304-2306, outside cited 2295-2303 (stops at "such as") |
| E-038 | 2319-2323 | PASS | too-specific, delete(Range selection), selected-in-UI, any range, "range" all in range |
| E-039 | 2324-2326 | PASS | hard-to-pick red flag, no-clear-purpose, alternative factorings, identify weaknesses all in range |
| E-040 | 2329-2334 | PASS | pick-one-name, fileBlock, cognitive load, three requirements, block bug consequence all in range |
| E-041 | 2335-2338 | PASS | multiple variables, copy file data, source/destination, prefix, srcFileBlock/dstFileBlock all in range |
| E-042 | 2340-2348 | PASS | loops, i/j, outermost/nested, instant-safe assumptions all in range |
| E-043 | 2351-2359 | PASS | every word useful, clutter, generic noun, fileObject, Object omitted all in range |
| E-044 | 2360-2364 | PASS | type info, filePtr, Hungarian Notation, Microsoft, arru8NumberList, modern IDEs all in range |
| E-045 | 2365-2371 | FAIL | closing "name the variable block (unless the class contains multiple blocks of different types)" is lines 2372-2373, outside cited 2365-2371 (stops at "Just name the variable") |
| E-046 | 2406-2414 | PASS | "RuneCount version"/single-letter version are the range's referents; count-vs-n, reading through, consistent-n all in range |
| E-047 | 2415-2422 | PASS | Go short-name culture, ch/d, confusion and error, block example, readers-not-writers all in range |
| E-048 | 2424-2428 | PASS | Gerrand quote, distance rule, i/j example all in 2424-2428 |
| E-049 | 2430-2432 | PASS | first-guess correct, investment mindset, less bugs, naming skill, benefits almost free all in range |

## Disagreements

(Recorded by this judge if it dissented from the other two judges' verdicts for this batch.)

- This judge did **not** fail E-020 on the single modifier "rule-based" (drawn from line 2069): the clause's substance ("the reference to DCFT and the entire second paragraph … concern the implementation") is in cited line 2078, and "rule-based" merely labels the already-named in-range paragraph rather than importing an independent claim.
- This judge did **not** fail E-005 on the prescriptive tail "so they should be improved or dropped": the cited line 1749 carries the concept (such comments don't help and make people think comments are worthless), and the tail draws on no source line outside the range, so it is a gloss rather than outside material.
- This judge **did** fail E-011, treating its comparative "than the detail-first habit of engineering" as the same class as the batch-3 "than Windows" comparator; a stricter reading could call it a paraphrase and pass it, but the characterisation ("Engineers tend to be very detail-oriented") lives only at line 1873, outside the cited line 1872.
