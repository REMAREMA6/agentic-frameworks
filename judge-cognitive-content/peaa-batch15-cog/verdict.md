# Judge verdict — peaa-batch15-cog
- judge: judge-cognitive-content
- verdict: PASS
- reason: 84 of 89 items carry genuine expert cognition (use-when rules, named mistakes to avoid, stated tradeoffs with a stance, constraints with rationale, decisions among alternatives); 5 are restated material — the 4 Pattern-typed intent-definition lines (E-001, E-029, E-059, E-080) plus one bare example-walkthrough narration with no rule or rationale (E-079).
- evidence used: /tmp/opencode/judge_inputs/peaa-batch15-89items.md (all 89 items: id, declared type, source pointer, extractor judgment, verbatim quote), read in full; the judge-cognitive-content-brain-precedence skill (read; no clash arose — no separate handed brain content beyond the caller's standard, and no substitute model was supplied by me).
- basis: the item file as supplied by the caller — 89 items from chunk 15 of the PEAA mental-model build, each with declared type (Pattern/Judgment/Strategy), source line range, one-line judgment, and verbatim quote; judged against the caller's standard (PASS = first-person preference, use-X-when-Y rule, named mistake, reasoned tradeoff with stance, constraint with rationale, decision among alternatives; FAIL = pattern-intent/definition line, factual structure/behavior description, example-walkthrough fact, enumeration, platform-capability fact).

## Per-item verdicts
E-001 FAIL
E-002 PASS
E-003 PASS
E-004 PASS
E-005 PASS
E-006 PASS
E-007 PASS
E-008 PASS
E-009 PASS
E-010 PASS
E-011 PASS
E-012 PASS
E-013 PASS
E-014 PASS
E-015 PASS
E-016 PASS
E-017 PASS
E-018 PASS
E-019 PASS
E-020 PASS
E-021 PASS
E-022 PASS
E-023 PASS
E-024 PASS
E-025 PASS
E-026 PASS
E-027 PASS
E-028 PASS
E-029 FAIL
E-030 PASS
E-031 PASS
E-032 PASS
E-033 PASS
E-034 PASS
E-035 PASS
E-036 PASS
E-037 PASS
E-038 PASS
E-039 PASS
E-040 PASS
E-041 PASS
E-042 PASS
E-043 PASS
E-044 PASS
E-045 PASS
E-046 PASS
E-047 PASS
E-048 PASS
E-049 PASS
E-050 PASS
E-051 PASS
E-052 PASS
E-053 PASS
E-054 PASS
E-055 PASS
E-056 PASS
E-057 PASS
E-058 PASS
E-059 FAIL
E-060 PASS
E-061 PASS
E-062 PASS
E-063 PASS
E-064 PASS
E-065 PASS
E-066 PASS
E-067 PASS
E-068 PASS
E-069 PASS
E-070 PASS
E-071 PASS
E-072 PASS
E-073 PASS
E-074 PASS
E-075 PASS
E-076 PASS
E-077 PASS
E-078 PASS
E-079 FAIL
E-080 FAIL
E-081 PASS
E-082 PASS
E-083 PASS
E-084 PASS
E-085 PASS
E-086 PASS
E-087 PASS
E-088 PASS
E-089 PASS

reason E-001: pattern-intent definition line ("Prevents conflicts ... by detecting a conflict and rolling back the transaction") — a restated definition of what the pattern does; no decision, preference, tradeoff, or rationale survives.
reason E-029: pattern-intent definition line ("Prevents conflicts ... by allowing only one business transaction at a time") — restated definition, no expert stance.
reason E-059: pattern-intent definition line ("Locks a set of related objects with a single lock") — restated definition, no expert stance.
reason E-079: example-walkthrough narration ("Once we have our owners we can acquire our root locks before we commit the Unit of Work") — a bare sequence step from the sample implementation with no rule, preference, named mistake, tradeoff, or stated rationale.
reason E-080: pattern-intent definition line ("Allows framework or layer supertype code to acquire offline locks") — restated definition, no expert stance.
