# TASK-030 — mental model report — the CBR reasoning patterns

Build date: 2026-09-24. Task: `openspec/tasks/TASK-030` (File 1 of 3). Built by the mental
model framework run (P1 Understand → P2 Extract → gates → P3 Analyze → P4 Represent → final
gate). The framework's own build records live under `mental-models/cbr/` (`source-map.md`,
`extraction-log.md`, `analysis-models.md`, `build-report.md`).

## What was built and where

The CBR research stored in the knowledge base was turned into the **CBR mental model** — 27
reasoning patterns describing how the CBR reasoner retrieves, reuses/adapts, retains,
validates, and reports on solved error cases. They join the existing mental model at
`methodology/intent/mental-model/`, following the folder's conventions (four categories,
material-file/line traceability, inference flags, index updated so the CBR material is
reachable through the entry point).

**Inputs read only:** `methodology/intent/knowledge-base/case-based-reasoning-methodology.md`
(sole content authority) and the CBR navigation section of
`methodology/intent/knowledge-base/index.md` (scope anchor; **not modified by this build** —
its current diff is the change's own CBR section, 2026-09-23). No other material, no web.

## Files changed

Product surface (the mental model folder):

| File | Change |
|---|---|
| `methodology/intent/mental-model/priorities.md` | +5 patterns (P062–P066), appended after P061 |
| `methodology/intent/mental-model/tradeoffs.md` | +7 patterns (T054–T060), appended after T053 |
| `methodology/intent/mental-model/technique-choice.md` | +8 patterns (TC091–TC098), appended after TC090 |
| `methodology/intent/mental-model/validation-thinking.md` | +7 patterns (V089–V095; no V088 — one candidate folded into V089), appended after V087 |
| `methodology/intent/mental-model/index.md` | counts table 59/53/90/87 → 55/49/89/93; scope sentence adds the CBR material; file map row mentions TASK-030; new "CBR reasoning patterns (TASK-030 addition)" section before `## Reliability tags`; final-gate paragraph 259 → **286** patterns |
| `methodology/intent/mental-model/README.md` | counts table 50/42/81/86 → 55/49/89/93, total 259 → 286; four category subheads recount (50→55, 42→49, 81→89, 86→93); benchmark-table note after BM6 |
| `methodology/intent/mental-model/implementation-report.md` | added the TASK-030 addendum (what built, source, traced-vs-inferred, judge gate + user ruling, verification, left undone) |

Framework memory (not part of the product surface): `mental-models/cbr/` — `source-map.md`,
`extraction-log.md`, `analysis-models.md`, `build-report.md`.

Nothing else changed: no code, no skill file, no agent file, no bank, no consumer workspace;
the knowledge-base `index.md` was not touched by this build.

## What the output looks like

Each pattern follows the folder's entry format: `### <ID>: <Title>`, `**Pattern**`,
`**Source excerpt**`, `**Source trace**` (`case-based-reasoning-methodology.md:<lines>`, named
`M`), `**Ontology concept(s)**` ("Case-based reasoning (CBR) methodology — storing and reusing
solved problems (agent memory / error learning)"), `**Reliability**` (all **no tag** — the
material carries no Reliability tag; folder policy takes tags verbatim), optional
`**Inference**` before Reliability, optional `**Gate note**` after Reliability.

## Pattern counts per category

| Category | Before | Added | After |
|---|---|---|---|
| Priorities | 50 | 5 (P062–P066) | **55** |
| Tradeoffs | 42 | 7 (T054–T060) | **49** |
| Technique Choice | 81 | 8 (TC091–TC098) | **89** |
| Validation Thinking | 86 | 7 (V089–V095) | **93** |
| **Total** | **259** | **27** | **286** |

## Traced vs inferred (folder convention)

- **Traced (11)** — the paper-derived material text carries the claim; synthesis lines only
  restate: **P062, P064, T057, T058, T059, TC095, TC096, TC097, TC098, V092, V093**.
- **Inferred (16)** — the decisive formulation rests on the material's §10 synthesis
  (lines 151-161), its own implication lines, or a connective reading; flagged in the entries:
  **P063, P065, P066, T054, T055, T056, T060, TC091, TC092, TC093, TC094, V089, V090, V091,
  V094, V095**.
- Nothing untraced was admitted; every entry points at a material file/line.

## Trace list (pattern → material lines)

`M` = `methodology/intent/knowledge-base/case-based-reasoning-methodology.md`.

| Pattern | M:lines |
|---|---|
| P062 4-RE cycle as the fixed reasoning order | 14-18, 30 |
| P063 Bank-first retrieval before reasoning | 159 |
| P064 No-forced-match truthfulness | 67-68, 106 |
| P065 Verify before retain | 79-82, 158 |
| P066 Raw verified episodes first-class, append-only | 125, 127, 158 |
| T054 Knowledge-container interchange | 40-53 |
| T055 Implicit vs explicit adaptation | 133-135, 157 |
| T056 Threshold selectivity vs recall | 67-68, 156 |
| T057 Retention utility gate vs unbounded growth | 79-82 |
| T058 Raw episodes vs consolidated abstractions | 121-124 |
| T059 Cases-without-understanding vs rule acquisition cost | 22, 46 |
| T060 CBR vs CoT vs RAG | 90-100 |
| TC091 Case as structured episode (problem/solution/outcome/metadata) | 59-65, 115, 155 |
| TC092 Similarity lookup on the problem part | 67-70, 156 |
| TC093 Hybrid retrieval combining signals | 71 |
| TC094 Implicit adaptation with select → transform → compose | 73-77, 133-135 |
| TC095 Utility-gated retention test | 79-82 |
| TC096 Report format: matched case + explicit difference | 102, 104, 160 |
| TC097 Non-parametric memory, zero-training ingestion | 141-145 |
| TC098 Two-stage retrieval in a growing bank | 32 |
| V089 Gate consolidation explicitly or skip it | 121-127, 158 |
| V090 Classify retrieval failure vs adaptation failure | 106, 161 |
| V091 Surface gaps as known unknowns | 106, 161 |
| V092 Similarity-assumption failure as learning signal | 24 |
| V093 Case-density calibrates confidence | 106 |
| V094 Require the precedent anchor in a CBR answer | 90-100 |
| V095 Corroborate the retrieval ranking mechanically | 114 |

## Required content coverage

All eight mandated themes are present (task `mental-model.md` lines 33-46): the 4-RE cycle
(P062); cases as structured episodes — problem/solution/outcome/metadata (TC091); thresholded
retrieval with "no similar precedent", never a forced match (P064, T056, TC092); nearest case
+ explicit difference statement, the trust-maximising report format (TC096); implicit
adaptation, no rule engine (T055, TC094); gated retention — verified only, novelty-gated,
append-only, raw first-class, never LLM-consolidated (P065, P066, T057, TC095, V089);
zero-training ingestion, usable immediately (TC097); metacognition — retrieval vs adaptation
failure, gaps as known unknowns (V090, V091).

## Gate record

- **Item gate:** the 27 candidates each ran three independent judges (traceability,
  cognitive-content, domain-relevance). 11 passed all three; 16 drew a cognitive-content
  dissent ("restated fact" — the material's declarative content under the judge's strict
  standard). **User ruling (2026-09-24): admit all 16, each marked with the dissenting judge's
  caveat in a `Gate note`.**
- **Final gate (whole artifact):** traceability PASS, domain-relevance PASS, cognitive-content
  dissent — the same judgment class (the same 16 entries as restated facts, applied at the
  aggregated level). User confirmed this is the already-ruled dissent; no new decision required.
  Recorded in `mental-models/cbr/build-report.md`.

## Verification

- Recount of shipped files: **55 + 49 + 89 + 93 = 286** (was 259).
- Source-trace scan of all 27 entries against the material's lines (independent
  final-gate traceability verdict: none untraced, none miscited).
- Flag and `Gate note` presence checked against the extraction log and the ruling.
- `git status`/`git diff` scan: changed files are exactly the table above plus the framework
  memory directory; the knowledge-base `index.md` diff is the change's own CBR navigation
  section, untouched by this build.

## Left undone / not imported

The owner's operating rules — 1st/2nd/3rd-occurrence escalation, the 3+-failures recording
rule, per-workspace banks, the default threshold value (τ = 0.5) — were deliberately **not**
imported (recorded in the change, not paper-derived reasoning). No web fetch, no other
material. Next steps in TASK-030 (Files 2 and 3 — Builder and tester) start from here.