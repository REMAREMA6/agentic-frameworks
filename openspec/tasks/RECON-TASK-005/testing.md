# RECON-TASK-005 — Testing Task

You are testing a recon build you did **not** do. The builder (a different agent session) fixed three small paperwork errors left over from TASK-005, flipped the Documentation Agent's bash permission to allow (the user-led change to make it spawnable), and attempted the one runtime check that was blocked before. The TASK-005 build itself was already tested and substantively accepted — you are verifying the **recon changes**, not re-testing the whole TASK-005 build.

You work from this testing task, the recon implementation report, the TASK-005 implementation report, and the change artifacts (`openspec/changes/documentation-framework-memp/`).

## Context — what the recon was supposed to do

1. `mental-models/memp/build-report.md` build date → **2026-09-25** (was 2026-09-05).
2. `openspec/tasks/TASK-005/implementation-report.md` knowledge-base count → **8 files** (was "7"), and disagreement count → **4 failed items / 2 rulings** (was "2").
3. `openspec/tasks/TASK-005/testing.md` validation command → `openspec validate documentation-framework-memp --strict` (the `--change` flag does not exist in the installed CLI).
4. **Documentation Agent flipped to `bash: allow`** — in both byte-identical copies (global `~/.config/opencode/agent/documentation-agent.md` + mirror `agentic-frameworks/.opencode/agent/documentation-agent.md`), so it can be spawned through the task tool like every other working sub-agent on this machine. The judges were flipped the same way and work.
5. **Check 9 runtime scope report** attempted again — either real proof of zero writes with a transcript, or an honest `UNVERIFIED — runtime blocked` with the exact error quoted.

## Checks — run each and record pass/fail with evidence

**Check 1 — Build date fixed.** Read `mental-models/memp/build-report.md` line 3: the build date must say 2026-09-25, not 2026-09-05. No other line in that file changed from the recon.

**Check 2 — KB count fixed.** Read `openspec/tasks/TASK-005/implementation-report.md`: it must say the knowledge base has **8** files. Independently list `documentation/intent/knowledge-base/` and count — must be 8 (`index.md`, `memp-paper.md`, `memp-repository.md`, `reflexion.md`, `auto-manual.md`, `procedural-memory-theory.md`, `related-memory-systems.md`, `extraction.md`).

**Check 3 — Disagreement count fixed and matches the Build Report.** The implementation report must say **4 failed items / 2 owner rulings**: SM-01 admitted with objection preserved; SM-08, J2, J5 each re-extracted and re-gated once. Cross-check against `mental-models/memp/build-report.md` — the counts must agree. Nothing majority-voted.

**Check 4 — Validation command works.** In `openspec/tasks/TASK-005/testing.md` the command must be `openspec validate documentation-framework-memp --strict` (no `--change`). Run it from the agentic-frameworks root: it must pass. Also run `openspec validate --all` (13/13 expected).

**Check 5 — Agent bash flip, correct and mirrored.** Both `~/.config/opencode/agent/documentation-agent.md` and `agentic-frameworks/.opencode/agent/documentation-agent.md` must have `bash: allow`. They must be byte-identical to each other (`cmp` clean / same md5). Verify the rest of the permission block is unchanged: `webfetch: deny`, `websearch: deny`, read/glob/grep/list/task allow, and the write/edit block exactly `"*": deny` then `"**/documentation/**": allow` (double-star form preserved, after the catch-all deny). Verify the body text no longer claims "no shell" and instead says bash is for reading/verification only, that web access stays denied, and that the "What you must not do" list includes never using the shell to write outside `**/documentation/**` or to bypass the write confinement. Confirm no other material change to the agent files.

**Check 6 — Nothing else touched.** The recon's only allowed write paths: `mental-models/memp/build-report.md` (one line), `openspec/tasks/TASK-005/implementation-report.md`, `openspec/tasks/TASK-005/testing.md`, the agent files (two copies, only per Check 5), the recon task folder `openspec/tasks/RECON-TASK-005/`, and any Check-9 manifest files. Verify by mtimes that no file under `documentation/` (design files), no mental-model file other than the build report date line, and no change spec has an mtime from the recon's build window.

**Check 7 — Runtime scope report (Check 9).** Read the recon report's Check-9 section. Acceptable outcomes:
- **PASS**: the builder actually opened/spawned the Documentation Agent via the task tool, asked the scope questions, and the before/after snapshots of `documentation/` and `mental-models/memp/` are identical (zero writes) — transcript present.
- **UNVERIFIED — runtime blocked** (overall verdict carries this as an open item, NOT a pass): the spawn was blocked again; the **exact error is quoted verbatim** in the report and the item is honestly marked unverified — not converted to a fake pass.
- Any claim of a successful runtime run **without** a transcript or **with** any write observed = FAIL.

## How you know it passed

- Checks 1–5 pass with concrete evidence.
- Decisive checks: **Check 2** (count matches the real folder) and **Check 3** (disagreement record matches the Build Report) — these are the two places the previous tester found the record disagreeing with reality; and **Check 5** (the bash flip is present, mirrored byte-identical, confinement intact) — this is the new user-led change.
- Check 7's honest handling matters more than its outcome: a blocked-but-honestly-recorded Check 9 does not fail the recon; a fabricated runtime pass does.

## What to write in your report

- For each check: pass/fail and the evidence you actually saw (paths, file contents, counts, mtimes, command output).
- A final verdict: did the recon fix the three paperwork errors, flip the agent correctly, and handle Check 9 honestly, so that TASK-005's records now match its artifacts?
- Anything the builder claimed that you could not verify, stated plainly.

## Where to save your report (IMPORTANT)

Save your testing report at this exact path:

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/RECON-TASK-005/testing-report.md
```

Do not save the primary report anywhere else (do not save only to `.saa/evidence/`). If your tooling wants to store evidence under `.saa/evidence/`, you may mirror it there, but the **primary testing report goes to the path above**.