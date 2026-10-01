# TASK-030 — File 3 of 3 — CBR ERROR CASE BANK: testing task (for the tester)

This is the **tester's task**. A separate agent session — you did NOT build this
work and you have not seen the implementer's session. Your job is to verify the
finished work from scratch: read the task files, the reports, and the actual
state on disk, run your own independent checks, and record your verdict.

## What was built (verify this, don't trust it)

The CBR ERROR CASE BANK change (`openspec/changes/cbr-error-case-bank/` —
proposal, 3 delta specs, design, tasks; `openspec validate --all` 10/10 PASS):

1. **CBR mental model** (File 1) — derived from the CBR knowledge-base material
   into `methodology/intent/mental-model/`, traceable, nothing else changed.
2. **Working procedure** — `openspec/working-procedures/cbr-error-learning.md`
   (bank location per workspace, created by the CBR agent on first record, case
   file layout, lookup rules with threshold, recording rules, retention,
   escalation, export).
3. **CBR agent** — `.opencode/agent/cbr-subagent.md` + byte-identical global
   mirror at `~/.config/opencode/agent/cbr-subagent.md`.
4. **Video agent + skill wiring** — error-path steps in
   `.opencode/agent/video-editing-agent.md` and the matching process-only
   bullet(s) in `.opencode/skills/video-editing/SKILL.md`.

Read first: `openspec/tasks/TASK-030/mental-model.md`, `task.md`, and the two
reports (`mental-model-report.md`, `implementation-report.md`). Then verify
**independently** — do not take the reports' word.

## Checks

### A. Mental model
1. CBR reasoning patterns exist in `methodology/intent/mental-model/` following
   the folder's conventions (categories, traceability, index navigation).
2. The patterns cover the CBR cycle, case schema (problem/solution/outcome/
   metadata), thresholded retrieval, explicit difference statement, implicit
   adaptation, verified+novel retention, no-consolidation, zero-training
   ingestion, and the retrieval-vs-adaptation gap distinction.
3. Every claim traces to the CBR material (`methodology/intent/knowledge-base/
   case-based-reasoning-methodology.md` + index §CBR), inferences flagged.
4. Nothing else changed — no code, no skill file, no agent file, no bank, no
   consumer workspace.

### B. Working procedure
5. States the per-workspace rule: every workspace has its own `case-bank/` at
   its root, outside the declared brain; where the mistake happened is where
   the case is stored.
6. States the creation rule: the CBR agent creates the bank (folder + README)
   on its first recorded case; nothing pre-created, nothing seeded by the
   build, the framework never primes another workspace's bank.
7. Case file layout has the four fields (problem / solution / outcome /
   metadata).
8. Lookup: 2nd occurrence, video agent reads the current workspace's bank
   directly (read-only, no spawn), returns top match ≥ threshold with a
   difference statement or "no similar precedent".
9. Recording: only after 3+ failures then a verified solve, inside a declared
   non-editing chore, CBR agent writes; solved within 2 failures → no spawn, no
   case.
10. Retention: append-only, verified-only, novelty-gated, never
    LLM-consolidated, never delete/rewrite existing cases.
11. Escalation: 1st research, 2nd lookup, 3rd raise to the owner.

### C. CBR agent + wiring
12. `.opencode/agent/cbr-subagent.md` matches the global mirror byte-for-byte
    (`diff` both ways).
13. The agent file says the CBR agent owns storage/organization/documentation,
    is spawned only after a 3+-failure solve, is not in the lookup path, only
    writes inside a declared chore, and never edits the brain/framework
    layers/consumer intent, never rewrites/consolidates/deletes cases.
14. The video agent definition has the error-path steps (1st research, 2nd
    lookup in the current workspace's bank, 3rd raise to the owner, spawn CBR
    agent only after 3+ failures + solve, never writes a bank).
15. The skill has only the process bullet(s) — no craft rules added.

### D. Behavioral proof (use a fixture bank you build yourself — never a real
workspace's bank)
16. Second occurrence: a stored fixture case is returned by lookup on a similar
    error with the difference statement.
17. No match: lookup reports "no similar precedent".
18. Third occurrence without solve: the flow raises to the owner (verify from
    the procedure + agent text; you are not executing a live error loop).
19. A 3+-failure solve recording runs as a declared non-editing chore and the
    three judges pass it with no mental model. Verify **the genuine governed
    chore record** exists — a `chore-*.json` + `*.worklog.json` pair from a real
    video-editing-agent session that ran `chore_declare` → CBR agent spawn →
    `chore_close` → three judges → `chore_cycle` — with the case file written
    under the fixture's `case-bank/` and the record showing `closed`
    (or `judged-pass`). The live process is not re-run by you; you verify the
    record, not the run.
20. No `case-bank/` folder exists in any real workspace at build time (grep the
    repo root for `case-bank` outside fixtures).
21. `openspec validate --all` passes in the framework repo.

### E. Gate enabler (owner ruling 2026-09-24)
22. In `plugins/decision-gate.ts` `tool.execute.before` `task` branch, an
    edit-capable subagent MAY be spawned while the chore track is open
    (`choreOpen(s.chore)` — declared or working, not submitted), in addition to
    editing `acting`; the chore OR-branch and `agentPermissionEditCapable`
    (generic, by permission profile — no name-based exception) are unchanged.
23. The loaded global gate `~/.config/opencode/plugins/decision-gate.ts` and the
    repo mirror `plugins/decision-gate.ts` are byte-identical apart from the
    MIRROR header (`diff` both ways; the mirror keeps its documented header).
24. The genuine chore record (check 19) is consistent with this gate change: the
    chore that produced it spawned an edit-capable subagent while open, and the
    record shows the three judges passing with no mental model.

## Verdict

For each check record PASS/FAIL with your executed evidence (what you read, ran,
and found). If any check fails, the work is not done — say exactly what is
missing or wrong. Write your verdict to
`openspec/tasks/TASK-030/testing-report.md`.