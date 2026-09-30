# RECON-TASK-005 — Implementation Task (recon)

TASK-005 (`documentation-framework-memp`) was built and an independent tester verified it. The build itself is good. The tester found three small paperwork errors and one item that could not be verified at runtime — and a root cause for that runtime failure was then found: **the Documentation Agent cannot be spawned through the task tool while it has `bash: deny`.** Every task-spawnable sub-agent on this machine that works (`judge-*`, `decision-subagent`, `cbr-subagent`) sits at `bash: allow`; the Documentation Agent is the one at `bash: deny`, and it is exactly the one that would not spawn. Per the user-led change, the agent is to be flipped to `bash: allow` **like the judges**, so it becomes spawnable and runtime Check 9 can finally run.

This recon task **fixes the paperwork, flips the agent's bash permission, and attempts the runtime item**. You are **NOT rebuilding the framework or the mental model** — they stay exactly as they are.

## What the recon found (context — do not re-derive)

1. `mental-models/memp/build-report.md` says **"Build date: 2026-09-05"** — it should be 2026-09-25.
2. `openspec/tasks/TASK-005/implementation-report.md` says the knowledge base has **"7 files"** — it has 8.
3. The same report says **"2 owner-ruled disagreements"** — the Build Report actually records 4 initially-failed items in 2 ruling groups (SM-01 admitted with its objection preserved; SM-08, J2, J5 each re-extracted and re-gated once).
4. `openspec/tasks/TASK-005/testing.md` uses `openspec validate --change documentation-framework-memp` — the installed CLI has **no `--change` flag**; the working form is `openspec validate documentation-framework-memp --strict`.
5. The Documentation Agent could not be spawned in the build or the test session: the task tool rejected the spawn while the agent had `bash: deny` (matching the user's established pattern — the judges only worked after being flipped to `bash: allow`).

## What to do — exact scope (only these files)

1. **Fix the build date** — in `mental-models/memp/build-report.md`, change the build date from 2026-09-05 to **2026-09-25**. One line. Nothing else in that file.
2. **Fix the KB count** — in `openspec/tasks/TASK-005/implementation-report.md`, change the knowledge-base count from 7 to **8**. The folder has exactly: `index.md`, `memp-paper.md`, `memp-repository.md`, `reflexion.md`, `auto-manual.md`, `procedural-memory-theory.md`, `related-memory-systems.md`, `extraction.md` — 8 files.
3. **Fix the disagreement count** — in the same report, make the count match the Build Report: **4 failed items, 2 owner rulings** (SM-01 admitted with the objection recorded verbatim; SM-08, J2, J5 re-extracted and re-gated once each; nothing majority-voted).
4. **Fix the validation command** — in `openspec/tasks/TASK-005/testing.md`, replace `openspec validate --change documentation-framework-memp` with `openspec validate documentation-framework-memp --strict`.
5. **Flip the Documentation Agent to `bash: allow`** — in **both** copies (they must stay byte-identical):
   - `~/.config/opencode/agent/documentation-agent.md`
   - `agentic-frameworks/.opencode/agent/documentation-agent.md`

   Change the permission block: `bash: deny` → `bash: allow`. Keep `webfetch: deny` and `websearch: deny`. Keep the write/edit block exactly as it is (`"*": deny` then `"**/documentation/**": allow` after it — do not "tidy" the double-star form). Adjust the body text that claims the agent has "no shell" (the paragraph "You have **no shell** and **no web access** by default.") so it states: bash is available **only for reading and verification** (checking a run's outcome, inspecting files) and is **never** a way to write — writing stays confined to `**/documentation/**`; web access stays denied. Add one line to the "What you must not do" list: never use the shell to write outside `**/documentation/**` or to bypass the write confinement. Nothing else in the agent file changes.
6. **Attempt Check 9 (runtime scope report)** — now that the agent has `bash: allow`, try to open/spawn the Documentation Agent via the task tool and ask it, read-only: who it is, its declared scope, what it does when asked to write, and where its sources are. Snapshot `documentation/` and `mental-models/memp/` **before** and **after**; the two must be identical (zero writes). If the spawn is still blocked, record the **exact error verbatim** and mark it **`UNVERIFIED — runtime blocked`**. Do NOT fake a pass and do NOT invent the agent's answers. If it works, record the transcript.

## Do NOT touch

The framework design files in `documentation/`, any other content in `mental-models/memp/` (only the one date line), any change specs, or any other workspace. In the agent files, only the bash line, the "no shell" paragraph, and the one new "do not" line change — nothing else.

## Where to save your report (IMPORTANT)

Save your implementation report at this exact path:

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/RECON-TASK-005/implementation-report.md
```

Do not save the primary report anywhere else. For each item, state: what you changed (old → new text, with evidence), and the Check-9 outcome (transcript of a successful run, or the verbatim block error).

## Benchmarks — after this change, when…

- **B1** — anyone reads the build report, the build date says 2026-09-25.
- **B2** — anyone reads the implementation report, the counts match reality (8 KB files; 4 failed items / 2 rulings), and the validation command in testing.md runs successfully.
- **B3** — anyone checks the Documentation Agent files, both copies have `bash: allow`, are byte-identical to each other, keep web denied and the `**/documentation/**` write/edit confinement, and the body text no longer claims "no shell" — nothing else in the agent files changed.
- **B4** — anyone checks the workspace, nothing else changed — no framework, no mental model beyond the date line, no specs, no other workspace.
- **B5** — anyone reads the Check-9 result, it is either real proof of zero writes with a transcript, or an honest `UNVERIFIED — runtime blocked` with the exact error quoted.

Never guess — if something is ambiguous, stop and ask the user.