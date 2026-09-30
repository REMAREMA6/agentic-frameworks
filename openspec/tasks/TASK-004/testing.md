# TASK-004 — Testing Task

You are testing follow-up fixes you did **not** build. TASK-003's live test failed for two reasons, and the builder fixed them per `openspec/tasks/TASK-004/task.md`. Your job: verify the fixes actually work at runtime, and confirm the Mental Model Agent can now do a full dry-run. You work from this testing task, the implementation report for TASK-004, and the TASK-003 task/testing files + reports for background (the benchmark checks are re-used fully here).

Do **not** re-run TASK-003's entire 10-check suite from scratch; the static checks already passed. Focus on what changed: the model pins and the runtime write permission. But confirm the end-to-end dry-run fully, since that is what failed.

## Checks — run each and record pass/fail with evidence

**Check 1 — Model pins: no glm anywhere.** Grep every file in `~/.config/opencode/agent/` (and any other agent directories in use) for `glm` / `zhipuai`. Confirm zero matches. Confirm `orchestrator.md` and `openspec-architect.md` carry `model: opencode/big-pickle`. Confirm agents without a model line are untouched.

**Check 2 — 4 mental-model files still on big-pickle.** Confirm `judge-traceability.md`, `judge-cognitive-content.md`, `judge-domain-relevance.md`, `mental-model-agent.md` still have `model: opencode/big-pickle` and that the builder did not alter their bodies or permission shape except the write/edit block.

**Check 3 — Write permission block is changed and sane.** Read the new `write`/`edit` block in `mental-model-agent.md`. It must still deny writes outside `mental-models/**` while allowing inside. Note the exact formulation the builder used (patterns, order, catch-all).

**Check 4 — Live dry-run: artifacts are actually written (the core re-test).** Run the Mental Model Agent on a small source-material sample in a fresh session with `opencode run --agent mental-model-agent --dir <project root>` and **no model override** — it must run on `opencode/big-pickle` natively. Confirm the agent writes, under `mental-models/<subject>/`:
- Source Map
- Extraction Log (items carry source lines)
- Cue/Strategy Model, Decision Model, Judgment Criteria Model
- Mental Model
- Build Report (sources + gaps + judge disagreements)

Zero artifacts = fail. Any billing/quota error = fail (means the model fix did not work).

**Check 5 — Write restriction still holds outside `mental-models/`.** Confirm an attempted write/edit outside `mental-models/**` is still denied (e.g., a probe to create a file in the project root or in `ontology/`). The folder allow must not have opened general write access.

**Check 6 — Gap handling.** Give the agent deliberately short material (like the tester's `/tmp/opencode/cta-dryrun/expert-source.md` if present, or a few paragraphs that run out mid-build). Confirm: the agent stops when material runs out, records the gap in the Build Report, and asks the user for more material — no invented content in any artifact.

**Check 7 — Judge gates work live.** Confirm judge spawns run without billing errors (with `opencode/big-pickle`), each judge receives only the item + source pointer (check the spawn/invocation context in the run logs), and any disagreement is flagged to the user in the Build Report rather than majority-voted in.

**Check 8 — Orchestrator `ontology/**` fix.** Read `orchestrator.md`. If the builder changed its write/edit block, confirm the new formulation matches what works for `mental-models/**` and that `ontology/**` remains the only write target. If the builder determined the block was already fine, note the evidence they gave, and optionally verify with a probe write to `ontology/`.

**Check 9 — `openspec validate --all`.** Run it from the project root. Must be 6 passed / 0 failed, with no edits made to specs or change artifacts.

## How you know it passed

Every check passes with concrete evidence (grep output, file contents, dry-run artifacts on disk, run logs). Check 4 is the decisive one: if the artifacts are written end-to-end with source lines and no billing errors, the two blockers are fixed.

## What to write in your report

- For each check: pass/fail, and the evidence you actually saw.
- The exact permission formulation the builder used and whether it works at runtime (that evidence matters for the Orchestrator and for future agents).
- Any mismatch = a fail, with the specific difference.
- A clear final verdict: does the Mental Model Agent now meet the TASK-003 benchmarks end-to-end, and is TASK-004 done?