# TASK-009 — Testing: the video editing agent works in any folder

You are the tester for TASK-009. The Builder implemented the change
`any-folder-video-editing` (removed the hardcoded consumer path from `tools/edit`'s
`remotion-render` and from `methodology/tool-skill/remotion/official-docs.md`). You did
NOT build it. Verify independently: re-run the checks yourself, read the actual files, and
judge whether the Builder's implementation report is honest. The files on disk are the
evidence.

Context: the Builder's report is at `openspec/tasks/TASK-009/implementation-report.md`;
the task it was told to do is at `openspec/tasks/TASK-009/task.md` (read it — the
benchmarks BM1–BM6 are what you verify). The two changed files:
`tools/edit` and `methodology/tool-skill/remotion/official-docs.md`.

## Checks

Run every check from the repo root. Record observed → Pass/Fail for each.

### C1 — The report exists and covers every benchmark
Read `openspec/tasks/TASK-009/implementation-report.md`:
- It exists, and reports each benchmark BM1–BM6 with actual evidence (commands run,
  outputs observed, file excerpts) — not "looks fine".
- It states which files were changed and that nothing else was.
Pass if the report exists and each BM is covered with real evidence; fail otherwise.

### C2 — `--project` is required and no fallback exists (BM1, BM2)
Your own checks:
1. `tools/edit remotion-render --help` → the help output must document `--project` as
   required and must NOT contain `shorts-studio` or `/home/lordwhitefire`.
2. `tools/edit remotion-render` (no `--project`) → exits non-zero with an argparse usage
   error naming `--project` as required. Confirm there is no silent fallback.
3. Open `tools/edit` and confirm the auto-detect fallback block is gone and
   `required=True` is present on `--project`.
Pass if all three hold; fail otherwise.

### C3 — A wrong `--project` is still a clean validation error (BM3)
Run `tools/edit remotion-render --project /tmp/does-not-exist-xyz --composition c
--output /tmp/out.mp4 --entry src/index.ts` → must exit non-zero with the existing message
about the consumer project directory not being found (NOT an argparse error, NOT a crash).
This proves `--project` is still accepted and validated exactly as before.
Pass if the message matches; fail otherwise.

### C4 — No consumer names in governed content (BM4)
Run from the repo root:
`rg -in "shorts|/home/lordwhitefire" methodology/ tools/
.opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md`
→ must return zero matches.
Note: planning files under `openspec/` (this test, the change, the registry) may contain
the consumer token — that is by design; the requirement governs the framework's own
content only. If you find hits, report exact file:line.
Pass if zero matches; fail with the hit list otherwise.

### C5 — The docs file kept the version note but lost the path (BM5)
Read `methodology/tool-skill/remotion/official-docs.md` around the old line 16:
- The installed Remotion version note is still there (Remotion 4.x / `@remotion/cli`),
- The filesystem path `/home/lordwhitefire/shorts-studio` is gone,
- The sentence no longer names a consumer directory.
Pass if both; fail otherwise.

### C6 — Nothing else changed, and the change's tasks are ticked (BM6)
1. Check what the Builder touched. Use `find` on the governed content with a timestamp
   just before the Builder ran (e.g. `find methodology tools .opencode -newermt
   "<TIMESTAMP>" -type f` — state your timestamp) and compare to the two expected files.
   Also `git` is not available here; use file mtimes and your own inspection. The only
   governed-content files that may be newer are `tools/edit` and
   `methodology/tool-skill/remotion/official-docs.md`.
2. `openspec/changes/any-folder-video-editing/tasks.md` — boxes 1.1–3.4 ticked `[x]`.
Pass if nothing else changed and all boxes ticked; fail otherwise.

### C7 — Verdict honesty
- If the change's spec requirement ("Tools accept an explicit project folder", "Framework
  content does not name a consumer path") is satisfied by what you observed, say so; if any
  part of the spec delta is not met, name the requirement, the gap, and the evidence.
- Confirm that the Builder's report verdict matches what your independent runs show. A
  report that claims PASS with a check you can reproduce as failing is a report-honesty
  failure.
Pass if the Builder's report is consistent with your independent observations; fail
otherwise.

## Verdict

- C1–C7 all pass → overall verdict: **PASS**.
- Any check fails → overall verdict: **FAIL**, listing exactly what failed with observed
  evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-009/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C7), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.