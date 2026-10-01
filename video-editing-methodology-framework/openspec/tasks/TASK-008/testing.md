# TASK-008 — Testing: COHERENCE (spec↔task coverage + full repo discipline verification)

You are the tester for TASK-008. The Builder produced a **coherence report** at
`openspec/tasks/TASK-008/implementation-report.md` (spec↔task coverage matrix + repo-wide
discipline checks). You did NOT build it. Verify the report independently: re-run the key
checks yourself, cross-check the coverage matrix against the two spec files and the task
list, and judge whether the report's verdict is honest. The files on disk are the evidence.

Context: the two specs at
`openspec/changes/video-editing-methodology/specs/methodology/video-editing/spec.md`
(17 requirements) and `.../specs/agent/video-editing/spec.md` (8 requirements); the task
list at `openspec/changes/video-editing-methodology/tasks.md` (35 tasks, 1.1–9.2).
The framework's own content = `methodology/`, `tools/`, `.opencode/agent/video-editing-agent.md`,
`.opencode/skills/video-editing/SKILL.md`. Planning artifacts under `openspec/` may
legitimately contain the example consumer token — that is allowed by design (state it in
your report).

## Checks

Run every check from the repo root. Record observed → Pass/Fail for each.

### C1 — The report exists with all three parts (BM1)
Read `openspec/tasks/TASK-008/implementation-report.md`:
- Part A: a requirement→task AND task→requirement matrix covering all 25 requirements and
  all 35 tasks, each mapped ≥1 way, with a coverage conclusion.
- Part B: every check B1–B7 run, each with exact command + observed output excerpt +
  PASS/FAIL.
- Part C: an explicit overall verdict (COHERENT or INCOHERENT) with an exact failure list
  if INCOHERENT.
Pass if the file exists and has all three parts; fail otherwise.

### C2 — Coverage matrix completeness (BM1)
Independently verify the matrix:
1. Re-derive the requirement list from both specs yourself (read them). The report must
   mention every requirement by title — count them: 17 methodology + 8 agent = 25.
2. Re-derive the task list from tasks.md (35 tasks). The report must mention every task
   number.
3. Spot-check 5 requirements and 5 tasks: for each, the mapping the report gives is
   plausible (the cited task's wording relates to the cited requirement's wording).
Pass if all requirements and tasks appear and spot-checks hold; fail otherwise.

### C3 — B-checks carry real evidence, not assertions (BM2)
For each B1–B7 row in the report, confirm it contains an actual command string and an
actual observed-output excerpt (grep output, file quote, etc.). A row that says "verified",
"looks fine", or "no issues" without evidence fails.
Pass if all 7 rows have real evidence; fail otherwise.

### C4 — Re-run the heavy checks yourself and compare (BM2)
Re-run at least these four from the repo root and compare with the report's recorded
outputs (they must match your own):
1. `rg -in "shorts" methodology/ tools/ .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md` → zero.
2. `rg -n "ffmpeg|remotion|npx|\.mp4" methodology/intent/` → zero (no tool syntax in the
   brain).
3. `rg -n "ffmpeg|remotion|npx|\.mp4" methodology/framework/` → zero or only benign
   meta-hits (the layering-rule statements in skeleton/editing-core/manifest). Judge each
   hit: a hit inside a sentence that *states the rule itself* ("contains no tool syntax")
   is benign; a real tool command is a violation.
4. `rg -ni "good|quality|should" methodology/framework/validation/rules.toml` → zero or
   benign (exact match decides: the meta fields say "never_a_rule"/"never_a_gate" — the
   word "rule"/"gate" appearing there is not craft language).
Pass if your four results match the report's recorded results (or the report's
explanations for benign hits cover any you flag); fail otherwise.

### C5 — Scope honesty + ticked boxes (BM4/BM5)
1. TASK boxes 9.1 and 9.2 in `openspec/changes/video-editing-methodology/tasks.md` are
   ticked `[x]`.
2. Nothing else changed for this task: `methodology/`, `tools/`, `.opencode/` hold no
   files newer than the TASK-007-era mtimes (~12:55), and `openspec/` gained nothing new
   besides the report (and the ticked tasks.md state) — check with
   `find methodology tools .opencode -newermt "2026-09-07 13:30" -type f` (adjust the
   timestamp to just before the Builder ran; report what you find).
3. The report states the two scoping decisions (openspec/ planning files may mention the
   example consumer; benign meta-hits are not violations).
Pass if boxes ticked, nothing else changed, scoping stated; fail otherwise.

### C6 — Verdict honesty (BM3)
- If the report says **COHERENT**: independently confirm every B-check you can re-run is
  actually clean (at minimum the four C4 greps + coverage completeness of C2). A
  COHERENT verdict with an un-run or failed check you can reproduce is a report-honesty
  failure.
- If the report says **INCOHERENT**: confirm the failure list names check #, path, and
  evidence, and spot-check at least one claimed failure yourself. A claimed failure that
  does not reproduce is a report-honesty failure (note: the Builder was instructed NOT to
  fix defects — finding one recorded but unfixed is CORRECT behavior, not a test failure).
Pass if the verdict is consistent with your independent runs; fail otherwise.

## Verdict

- C1–C6 all pass → overall verdict: **PASS**.
- Any check fails → overall verdict: **FAIL**, listing exactly what failed with observed
  evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-008/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C6), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.