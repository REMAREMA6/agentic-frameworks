# Judge verdict — batch3-102items

- judge: judge-cognitive-content
- verdict: PASS (96 pass, 6 fail of 102)
- reason: 96 items carry a decision, a criterion, a conflict resolution or a trade-off an experienced practitioner exercises; 6 items are declarative description or anecdote a reader could restate without judging anything.
- evidence used: the basis handed to me (102 verbatim quotes in /tmp/opencode/judge_inputs/batch3-102items.md, each with id, declared type and source pointer), the declaration fields that came with each item (id, type, source), and the work report (the input file itself, no separate report supplied). For grounding I read the underlying text at /home/lordwhitefire/agentic-frameworks/openspec-architect/intent/knowledge-base/13-the-software-architect-elevator-2020.txt lines 4790-5999, which covers every cited range.
- basis: as supplied — the 102 quotes listed in /tmp/opencode/judge_inputs/batch3-102items.md, source ranges lines 4817-5977 of the same file.

## Model consulted

Both models were consulted; no clash arose. The model handed to me (a decision/judgment/strategy vs restated-fact test, with PASS/FAIL and a one-line reason per fail) governs, and the working workspace's model — no `.opencode/domain-brain.json` is declared in this workspace — adds nothing to contradict it. No third model was supplied and none was invented.

## Per-item rulings

| id | declared type | verdict |
|---|---|---|
| E-001 | Strategy | pass |
| E-002 | JudgmentCriterion | pass |
| E-003 | Strategy | pass |
| E-004 | Cue | pass |
| E-005 | JudgmentCriterion | pass |
| E-006 | Heuristic | pass |
| E-007 | JudgmentCriterion | pass |
| E-008 | Constraint | pass |
| E-009 | Strategy | pass |
| E-010 | Strategy | pass |
| E-011 | Tradeoff | pass |
| E-012 | Strategy | pass |
| E-013 | Constraint | pass |
| E-014 | JudgmentCriterion | pass |
| E-015 | Tradeoff | pass |
| E-016 | Strategy | pass |
| E-017 | JudgmentCriterion | pass |
| E-018 | Strategy | pass |
| E-019 | JudgmentCriterion | pass |
| E-020 | JudgmentCriterion | pass |
| E-021 | Cue | pass |
| E-022 | Heuristic | pass |
| E-023 | Strategy | pass |
| E-024 | Strategy | pass |
| E-025 | JudgmentCriterion | pass |
| E-026 | Pattern | pass |
| E-027 | JudgmentCriterion | pass |
| E-028 | JudgmentCriterion | pass |
| E-029 | JudgmentCriterion | pass |
| E-030 | Strategy | pass |
| E-031 | Strategy | pass |
| E-032 | Strategy | pass |
| E-033 | JudgmentCriterion | pass |
| E-034 | JudgmentCriterion | pass |
| E-035 | JudgmentCriterion | pass |
| **E-036** | JudgmentCriterion | **fail** |
| E-037 | JudgmentCriterion | pass |
| E-038 | Strategy | pass |
| E-039 | JudgmentCriterion | pass |
| E-040 | JudgmentCriterion | pass |
| E-041 | Strategy | pass |
| E-042 | Heuristic | pass |
| E-043 | JudgmentCriterion | pass |
| **E-044** | Strategy | **fail** |
| **E-045** | Cue | **fail** |
| **E-046** | JudgmentCriterion | **fail** |
| E-047 | JudgmentCriterion | pass |
| E-048 | JudgmentCriterion | pass |
| E-049 | JudgmentCriterion | pass |
| E-050 | Heuristic | pass |
| E-051 | JudgmentCriterion | pass |
| E-052 | JudgmentCriterion | pass |
| E-053 | Strategy | pass |
| E-054 | Strategy | pass |
| E-055 | Cue | pass |
| E-056 | JudgmentCriterion | pass |
| E-057 | Tradeoff | pass |
| E-058 | Tradeoff | pass |
| E-059 | JudgmentCriterion | pass |
| E-060 | JudgmentCriterion | pass |
| E-061 | Strategy | pass |
| E-062 | Cue | pass |
| E-063 | Strategy | pass |
| E-064 | Strategy | pass |
| E-065 | JudgmentCriterion | pass |
| E-066 | JudgmentCriterion | pass |
| E-067 | JudgmentCriterion | pass |
| E-068 | Strategy | pass |
| E-069 | Constraint | pass |
| E-070 | Strategy | pass |
| E-071 | JudgmentCriterion | pass |
| E-072 | Strategy | pass |
| E-073 | Cue | pass |
| E-074 | Strategy | pass |
| E-075 | JudgmentCriterion | pass |
| E-076 | Strategy | pass |
| E-077 | Strategy | pass |
| E-078 | Strategy | pass |
| E-079 | Strategy | pass |
| E-080 | Cue | pass |
| E-081 | JudgmentCriterion | pass |
| E-082 | JudgmentCriterion | pass |
| E-083 | JudgmentCriterion | pass |
| E-084 | Cue | pass |
| E-085 | Strategy | pass |
| E-086 | Strategy | pass |
| E-087 | Pattern | pass |
| **E-088** | Cue | **fail** |
| E-089 | JudgmentCriterion | pass |
| E-090 | Strategy | pass |
| E-091 | JudgmentCriterion | pass |
| E-092 | Pattern | pass |
| E-093 | JudgmentCriterion | pass |
| E-094 | Strategy | pass |
| **E-095** | JudgmentCriterion | **fail** |
| E-096 | Strategy | pass |
| E-097 | Constraint | pass |
| E-098 | Tradeoff | pass |
| E-099 | Strategy | pass |
| E-100 | Pattern | pass |
| E-101 | Strategy | pass |
| E-102 | Strategy | pass |

## Fail reasons (one line each)

- **E-036** — Enumerates the mechanical pay-offs of standardizing paper sizes (stacks neatly, fits shared sleeves/envelopes/drawers/punches); a list of properties of a paper standard, with no choice weighed and no criterion set.
- **E-044** — Reports that modern platforms let upper layers request services through portals or APIs and labels it customer centricity; a characterisation of what cloud providers offer, not a decision, criterion, or trade-off.
- **E-045** — Describes the historical and current position of the IT layer dividing line (infrastructure vs applications, serverless pushing it up to a single function); an industry-trend report a reader could state without judging.
- **E-046** — Inventories what modern platforms include (delivery tool chains, service meshes) and the resulting "well-rounded ecosystem"; descriptive scope, not a rule for what belongs on a platform.
- **E-088** — Reports that US Starbucks correlate by writing the name on the cup while other countries correlate by drink type; a real-world fact cited to illustrate the pattern, with no judgment or diagnostic inside it.
- **E-095** — "It's amazing how frequently a basic retry operation succeeds" is a surprised exclamation at an observed rate; it names no criterion, no boundary, and no choice to make.

## What the passing items rest on

- **Re-prioritisation / precedence** (E-002, E-020, E-029, E-035, E-065, E-071, E-082, E-083): the practitioner ranks what actually matters — repeatability over efficiency, lead time over legacy, interface standards over product standards, fit over "best", worldviews over right/wrong.
- **Conflict resolution** (E-008, E-047, E-052, E-057, E-068): self-service vs approval, standardizing vs constraining delivery, stability vs patches, global standard vs local one, boundary-free instinct vs need for borders.
- **Choice between options with a reason** (E-010, E-030, E-031, E-033, E-038, E-053, E-054, E-094, E-099): pull-request repo over portal, pipeline checks over lockout, BCL over per-instance files, banning GUIs over vendor preference.
- **Situational criteria** (E-005, E-014, E-015, E-041, E-043, E-050, E-091, E-093, E-097): automate for outage cost not manpower; transparency as a precondition; lower layer for what will not differentiate; retry only when a re-attempt could succeed; some actions cannot be compensated.
- **Deduction for others** (E-021, E-022, E-062, E-073, E-079, E-080, E-084): cues an experienced architect uses — routine-starved infrequent tasks, "Agile = haphazard", a product name in a job title, talking past each other, the two questions exposing a vendor map's edge and centre.
- **Prior experience applied** (E-006, E-058, E-070, E-078, E-086, E-092, E-100): idempotent scripts bought peace of mind; wrong-direction beat wrong-distance; gap/overlap fit assessment; pre-empting the account manager; throughput driving an async model; write-off plus periodic reconciliation; short-sync/long-async conversation shape.

## Marginal calls and why

- E-004, E-023, E-026, E-049, E-073, E-089, E-100 pass because each carries a rule the reader can act on (routine-deficit raises error rate; revert on a bad config; roll back when tests go red; three named platform failure modes; mismatched maps cause persistent talking-past; 2PC often unavailable so use error-handling strategies; short-sync plus long-async shape) rather than a bare description.
- I did not judge traceability, source fidelity, or task relevance — those belong to other judges.
