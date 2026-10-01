# TASK-016 Implementation Report — Problems Register P-1..P-8

## Status

Complete. All eight register items are handled, the plugin gained the scope-amendment
tool and the judges' evidence trail, all live artifacts record the P-1..P-8 positions,
the residual TASK-015 miss in SKILL.md is fixed, and the register + archive are honest.
Strict `tsc --noEmit` on the plugin exits 0; global ↔ repo mirror sync differs only by
the MIRROR note; `tools/` unchanged.

## Mechanism (mandatory): tiny-chunk delegation

Applied per `openspec/working-procedures/tiny-chunk-delegation.md`. The coordinator
stayed thin: it built the headings index by line-numbered grep only, wrote a
chunk-progress file (`openspec/tasks/TASK-016/chunk-progress.md`, progress in files not
context), and dispatched each chunk to a FRESH sub-agent session, sequentially. Chunks
were sized per-artifact / per-problem-cluster with per-chunk budget estimates
(system ~3k + instruction ~1k + material + report, aiming ≤ ~18k).

### Chunk plan (recorded here per the mandate)

| Chunk | Artifact(s) | Cluster | Est. budget | Session | Result |
|-------|-------------|---------|-------------|---------|--------|
| C1 | global plugin + repo mirror | P-2 (decide_amend), P-3 (evidence/basis) | ~18k | fresh | done |
| C2 | methodology spec | P-1..P-8 | ~18k | fresh | done |
| C3 | agent spec | P-1/P-2/P-3/P-8 | ~16k | fresh | done |
| C4 | skeleton.md | P-1..P-8 | ~16k | fresh | done |
| C5 | agent file | decide_amend, steps 3/4 | ~14k | fresh | done (1 retry after transient provider error) |
| C6 | SKILL.md | steps 3/7 + residual fix | ~14k | fresh | done |
| C7 | problems-register.md | flip to handled | ~12k | fresh | done |
| C8 | mental-model-refinement.md | P-4 | ~10k | fresh | done |
| C9 | archive design.md addendum | TASK-016 note | ~10k | fresh | done |

Each chunk ran in its own fresh general sub-agent session, resumed only the one
artifact it was pointed at, re-located by text search (never raw line numbers), and was
verified per-chunk (grep + re-read) before the next began. Two transient upstream
provider errors occurred (explore index dispatch, one C5 dispatch); both retried
successfully. No chunk ever edited the same target concurrently.

## What changed

### Plugin (global `~/.config/opencode/plugins/decision-gate.ts`, then mirrored)

- **decide_amend** (P-2) — new governance tool: callable only from `acting`; args
  `decision_id`, `scope`, `scope_spec` (same `{tool, args_includes[]}` shape), `reason`.
  Re-runs the PDP shape check (non-empty scope/scope_spec, decision_id matches the open
  decision), appends `{scope, scope_spec, reason, at}` to the record's new
  `state.amendments` array, updates the gate's `currentScope`, keeps phase `acting`
  (no new Phase value). Added to `GOVERNANCE_TOOLS` and the header comment.
- **decide_compare** (P-2) — now compares each work-log entry against the **latest
  approved scope**: new `scopeForEntry()` resolves the applicable scope by timestamp
  (entries before an amendment's `at` against the pre-amendment scope, at/after against
  the amended scope, untimestamped against the latest). An amended scope is not an
  automatic violation; pre-amendment excess is still flagged.
- **decide_cycle** (P-3) — verdict schema extended to `{judge, verdict, evidence,
  basis}` (evidence = inputs used with citation; basis = mental-model reasoning);
  verdicts (with evidence + basis) still recorded into `state.judged`; `judged-pass`
  still requires exactly 3 PASS verdicts; user-ruled paths unchanged.
- `decide_validate` now initializes `state.amendments: []` in the record.
- Repo mirror synced (diff vs global = only the MIRROR header note); strict tsc exit 0.

### Docs / framework layer

- **methodology spec** — P-1 in the lifecycle requirement (+ "Discovery inside the
  approved scope is not a violation" scenario); new P-2 requirement "Scope change is a
  recorded, approved amendment, not a failure" (+ scenarios); P-3 + P-6 in the judges
  requirement; new P-4 "Failure observations feed mental-model refinement, not new
  guardrails"; P-5 sentence in "Decision enforcement is mechanical, never craft"; P-8 in
  "Tool calls require an approved decision tag"; new P-7 "Mechanical conformance never
  means a good edit" (+ confidence ladder). Comparison requirement updated to latest
  approved scope.
- **agent spec** — P-1/P-2 rewritten in "Agent stays within approved decision scope"
  (record change → decide_amend → continue; un-amended break still routes back); P-3
  sentence in "Agent submits work to the judges…"; P-8 in work-logs requirement.
- **skeleton.md** — Rules: P-5 (state machine is process not judgment), P-6 (mental
  model refinable, never a gate). Process: P-1, P-2, P-8. Validation: conformance check
  now against latest approved scope; P-3, P-7, P-4. Corrected lifecycle lines intact.
- **agent file** — step 3: scope-change = record + `decide_amend` + continue (never
  silent, never drift), plus P-8 (in-scope actions logged not declared); step 4: judges
  record evidence + basis; tool list gains `decide_amend` (between `decide_validate`
  and `decide_close`); `decide_compare` description → latest approved scope.
- **SKILL.md** — **residual TASK-015 miss fixed**: "The three judges sit after the
  work, comparing actual work to declared scope" → judges evaluate the work against the
  mental model (grep confirms the old phrase is gone). `decide_amend` added to step 3's
  call order; judges cite evidence + basis in step 7; conformance reference → latest
  approved scope.
- **problems-register.md** — all 8 headings + dispositions flipped to
  `handled 2026-09-13 TASK-016`; header gains the TASK-016 UPDATE completion note;
  Problem/Why-it-matters text and "How to read" preserved.
- **NEW `openspec/working-procedures/mental-model-refinement.md`** (P-4) — trigger
  (repeated user overturns / observed pattern failure), analysis, refinement (proposal
  to the mental-model agent — the framework does not edit the model itself), guard
  (refinement, never a guardrail; model is never a gate). Short, plain, in the
  working-procedures style.
- **Archive `design.md`** — dated 2026-09-13 TASK-016 addendum appended after the
  TASK-015 addendum (P-2 tool, P-3 evidence trail, P-1/P-4..P-8 positions, register
  handled note). Original history and the TASK-015 addendum byte-preserved; no rewrite.

## Verification (B1–B7)

- B1 declaration-vs-scope: methodology lifecycle requirement now states it; in-scope
  discovery scenario present.
- B2 scope-change: `decide_amend` in plugin (acting-only, PDP re-check, amendments
  trail, currentScope), `decide_compare` latest-scope via `scopeForEntry`; Phase set
  unchanged (`idle | decision_declared | approved | acting | evaluating | closed`).
- B3 evidence trail: verdict schema `{judge, verdict, evidence, basis}`, judged-pass
  still requires 3 PASS; recorded into `state.judged`.
- B4 feedback path: mental-model-refinement.md created and referenced from P-4
  sections in the methodology spec and skeleton.
- B5 confirmed positions + residual fixed: grep for the old-model phrase over live
  specs/skeleton/agent/skill returns NONE; "logged, not declared" and confidence-ladder
  wording present across the artifacts.
- B6 register/archive honest: register reads handled everywhere (8/8), archive carries
  the TASK-016 addendum with the TASK-015 addendum intact (both present).
- B7 scope held + typecheck: `tools/` = exactly `probe`, `edit`, `validate`; I1–I5
  untouched; mental-model/ontology untouched; no new material gathered; strict tsc exit
  0; global↔repo diff clean (MIRROR note only); Phase value set unchanged.

## Notes / anomalies

- Two transient upstream provider errors (explore index dispatch, one C5 dispatch);
  both retried successfully. One dispatch (C1) reported "cancelled" in its result but
  had already fully landed and was verified independently (tool presence, scope logic,
  verdict schema, mirror sync).
- `openspec/tasks-registry.md` and `framework-repomix-nokb.txt` are pre-existing
  workspace states (user/unrelated), not modified by this task.

Decisions for the tester: none pending from the builder side — all content is in place;
judge-style reader checks (specs read consistently; register honest) are the remaining
verification.