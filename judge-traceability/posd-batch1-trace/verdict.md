# Judge verdict — posd-batch1-trace
- judge: judge-traceability
- verdict: FAIL
- reason: 69/70 items trace to their cited lines; E-013 FAILs because its judgment ends with the sentence "isolating complexity in a place where it will never be seen is almost as good as eliminating it", which is not on its cited line 298 (298 ends "...To characterize this in a crude mathematical way:") but on line 309 — the line separately cited by E-014.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch1-70items.md; source /home/lordwhitefire/agentic-frameworks/openspec-architect/intent/knowledge-base/12-a-philosophy-of-software-design-2e-2021.txt (lines 220–732)
- basis: the source file 12-a-philosophy-of-software-design-2e-2021.txt, per-item cited line ranges as declared in the work record (chunk 1: front matter + ch1–ch5).

## Per-item traceability (judgment supported by its quote / cited lines)
| id | cited lines | verdict | note |
|---|---|---|---|
| E-001 | 224-226 | PASS | quote = lines 224-226; judgment restates "central design task / fundamental problem". |
| E-002 | 253 | PASS | quote = line 253; judgment restates accumulation, bugs, inevitability. |
| E-003 | 254 | PASS | quote = line 254; judgment restates tools-limit / simpler software. |
| E-004 | 255-258 | PASS | quote = 255-258; two approaches (eliminate / encapsulate = modular design). |
| E-005 | 262-265 | PASS | quote = 262-265; judgment restates waterfall failure. |
| E-006 | 266-269 | PASS | quote = 266-269; incremental/agile approach. |
| E-007 | 270-271 | PASS | quote = 270-271; design never done / continuous redesign. |
| E-008 | 273 | PASS | quote = line 273; no recipe / philosophical concepts. |
| E-009 | 277-280 | PASS | quote = 277-280; red flags cue. |
| E-010 | 281 | PASS | quote = line 281; moderation/discretion. |
| E-011 | 292-295 | PASS | quote = 292-295; definition of complexity. |
| E-012 | 296-297 | PASS | quote = 296-297; cost/benefit and point-in-time. |
| E-013 | 298 | FAIL | quote = line 298, but judgment adds "...isolating complexity in a place where it will never be seen is almost as good as eliminating it" — that sentence is line 309, not in cited line 298. |
| E-014 | 309 | PASS | quote = line 309; judgment restates the isolation claim (correctly cited here). |
| E-015 | 310-311 | PASS | quote = 310-311; complexity more apparent to readers. |
| E-016 | 314-319 | PASS | quote = 314-319; change amplification. |
| E-017 | 320-324 | PASS | quote = 320-324; cognitive load / LOC not valid. |
| E-018 | 327-334 | PASS | quote = 327-334; unknown unknowns. |
| E-019 | 335-337 | PASS | quote = 335-337; obvious system. |
| E-020 | 341-345 | PASS | quote = 341-345; causes = dependencies + obscurity. |
| E-021 | 346-350 | PASS | quote = 346-350; dependency definition / cannot eliminate. |
| E-022 | 351-353 | PASS | quote = 351-353; replaced by simpler obvious dependency. |
| E-023 | 354 | PASS | quote = line 354; obscurity. |
| E-024 | 355-357 | PASS | quote = 355-357; obscurity a design issue. |
| E-025 | 358-361 | PASS | quote = 358-361; dependencies/obscurity → manifestations. |
| E-026 | 362-364 | PASS | quote = 362-364; complexity incremental. |
| E-027 | 364-366 | PASS | quote = 364-366; zero-tolerance. |
| E-028 | 374 | PASS | quote = line 374; tactical vs strategic mindset. |
| E-029 | 376-379 | PASS | quote = 376-379; tactical programming short-sighted. |
| E-030 | 380-382 | PASS | quote = 380-382; accumulation / patches. |
| E-031 | 388-393 | PASS | quote = 388-393; working code isn't enough. |
| E-032 | 394-398 | PASS | quote = 394-398; investment mindset / proactive+reactive. |
| E-033 | 399-401 | PASS | quote = 399-401; 10–20% continual investment. |
| E-034 | 407-409 | PASS | quote = 407-409; technical debt. |
| E-035 | 414-415 | PASS | quote = 414-415; spaghetti / lifetime cost. |
| E-036 | 425 | PASS | quote = line 425; consistency / invest today. |
| E-037 | 430-432 | PASS | quote = 430-432; modular design. |
| E-038 | 434-440 | PASS | quote = 434-440; decompose into modules, minimize deps. |
| E-039 | 441-449 | PASS | quote = 441-449; interface vs implementation. |
| E-040 | 452 | PASS | quote = line 452; best modules simple interfaces. |
| E-041 | 454-458 | PASS | quote = 454-458; formal vs informal interface. |
| E-042 | 459-461 | PASS | quote = 459-461; specified interface eliminates unknown unknowns. |
| E-043 | 462-472 | PASS | quote = 462-472; abstraction two failure modes. |
| E-044 | 473 | PASS | quote = line 473; file-system flush rules visible. |
| E-045 | 477-483 | PASS | quote = 477-483; deep modules cost/benefit. |
| E-046 | 484-516 | PASS | quote = sub-slice starting line 508; judgment restates full cited range incl. five calls (484) and implementation (508-516). |
| E-047 | 517-519 | PASS | quote = 517-519; garbage collector deep module. |
| E-048 | 520-530 | PASS | quote = sub-slice starting line 526; judgment restates cited range incl. shallow-method claim (521-530). |
| E-049 | 531-533 | PASS | quote = 531-533; Red Flag: Shallow Module. |
| E-050 | 534-540 | PASS | quote = 534-540; classitis. |
| E-051 | 541-570 | PASS | quote = sub-slice 564-570; judgment restates cited range incl. classitis (541) and three-object Java setup (542-549). "overexposure" is a label for the concept present at 566-570. |
| E-052 | 571-573 | PASS | quote = 571-573; Unix common-case simple. |
| E-053 | 586-590 | PASS | quote = 586-590; information hiding. |
| E-054 | 598-599 | PASS | quote = 598-599; two ways hiding reduces complexity. |
| E-055 | 600 | PASS | quote = line 600; think what to hide. |
| E-056 | 601-603 | PASS | quote = 601-603; private ≠ information hiding. |
| E-057 | 604 | PASS | quote = line 604; total vs partial hiding. |
| E-058 | 606-610 | PASS | quote = 606-610; information leakage / back-door. |
| E-059 | 610 | PASS | quote = line 610; leakage red flag / remedies. |
| E-060 | 611-619 | PASS | quote = 611-619; temporal decomposition. |
| E-061 | 617-619 | PASS | quote = 617-619; order vs module structure. |
| E-062 | 639-644 | PASS | quote = 639-644; too many classes / HTTP split. |
| E-063 | 644-647 | PASS | quote = 644-647; larger class improves hiding. |
| E-064 | 651-678 | PASS | quote = 651-678; HTTP parameter hiding. |
| E-065 | 679-701 | PASS | quote = 679-701; shallow getParams failure. |
| E-066 | 702-717 | PASS | quote = 702-717; better parameter interface. |
| E-067 | 719-723 | PASS | quote = 719-723; defaults. |
| E-068 | 724-726 | PASS | quote = 724-726; Red Flag: Overexposure. |
| E-069 | 727-728 | PASS | quote = 727-728; hiding within a class. |
| E-070 | 729-732 | PASS | quote = 729-732; taking hiding too far. |
