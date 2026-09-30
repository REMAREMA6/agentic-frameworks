# TASK-004 — Implementation Task

Fix the two blockers found by TASK-003's testing report, plus the user's model decision. This is a follow-up task: the Mental Model Agent (change `mental-model-agent`) was built but its live test failed. Your job is to fix the blockers, not redesign anything.

## Context: the two blockers

The TASK-003 testing report (`openspec/tasks/TASK-003/testing-report.md`) failed Check 10 (live dry-run) for two independent reasons:

1. **Model blocker (user decision):** the builder pinned `model: zhipuai/glm-5.2` in all four mental-model-agent files. That model has no credits in this environment — every judge spawn failed with a billing/quota error. The user's decision: **all agents use `opencode/big-pickle`**. The four mental-model files already carry `opencode/big-pickle`; the two older primary agents still pin the broken model and will fail the same way whenever they run.

2. **Write-permission blocker:** `mental-model-agent.md` has a `write`/`edit` permission block that allows `mental-models/**` but denies everything else. At runtime, every write attempt was rejected — the deny rule won over the folder allow. Zero artifacts were written, so the framework cannot produce anything (benchmarks B1/B9 of TASK-003).

The Tester also flagged that `orchestrator.md` uses the identical `"**": deny` + `"ontology/**": allow` pattern — it is probably broken the same way and needs the same check/fix.

## What to do

### 1. Model fix — all agents on `opencode/big-pickle`

- Change `model: zhipuai/glm-5.2` to `model: opencode/big-pickle` in:
  - `~/.config/opencode/agent/orchestrator.md`
  - `~/.config/opencode/agent/openspec-architect.md`
- Verify the four mental-model-agent files already use `opencode/big-pickle` (judge-traceability, judge-cognitive-content, judge-domain-relevance, mental-model-agent) — do not change them if they are already correct.
- Verify agents with no `model:` line (alpha-mini, software-assurance-agent) are untouched — they default to the environment default and are fine.
- Net result: **no agent file anywhere pins `zhipuai/glm-5.2`**.

### 2. Write-permission fix — folder allow must actually work at runtime

Make the Mental Model Agent's `write`/`edit` permissions actually allow writes under `mental-models/**` at runtime while denying everything else. The current block does not work in practice.

Known facts to work from:
- Opencode's permission rules are evaluated by pattern match with the **last matching rule winning** (catch-all first, specific rules after) per the official docs (https://opencode.ai/docs/permissions/); the current block already follows that shape yet the folder allow lost at runtime.
- The observed rejection showed the rule list in the error as: `[{"permission":"*","action":"allow","pattern":"*"}, {"permission":"edit","pattern":"**","action":"deny"}, {"permission":"edit","pattern":"mental-models/**","action":"allow"}]` — every write attempt (relative `mental-models/<subject>/...`, `./`-form, absolute path, and a direct probe inside the existing `mental-models/` dir) was denied.
- Likely causes to investigate: whether the pattern `mental-models/**` fails to match the absolute paths the tools actually pass (try `**/mental-models/**` or a pattern matching the observed path form), whether the merged rule order puts a deny *after* the allow, or whether the catch-all should be `"*"` instead of `"**"` to match the documented example shape.

Your fix is accepted when the behavioral benchmark below is met. Change only the permission block of `mental-model-agent.md` (and `orchestrator.md` if its `ontology/**` block is confirmed broken the same way — apply the same working formulation there). Do not change the agent's body, phase logic, judge behavior, or specs.

### 3. Re-verify

- Run `openspec validate --all` from the project root — must stay 6/6 with no spec changes.
- Live dry-run: run the Mental Model Agent on a small source-material sample (the tester's sample worked at `/tmp/opencode/cta-dryrun/expert-source.md` if still present) with `opencode run --agent mental-model-agent --dir <project root>`. Confirm the agent now produces the model kinds + Mental Model + Build Report under `mental-models/<subject>/`, cites source lines, and — on a deliberately short sample — stops, records the gap, and asks for more material instead of inventing content. Judge gate behavior must work with `opencode/big-pickle` (spawning, isolation, disagreement flagged to the user). The full check list is in `openspec/tasks/TASK-003/testing.md` — you do not need to re-run the whole test suite, but the dry-run must pass.
- Check `orchestrator.md`: if its `ontology/**` write allow is broken at runtime, fix it with the same formulation that works for `mental-models/**`.

## Benchmarks — how you know it is done

After this change:

- **B1** No agent definition file anywhere contains `zhipuai/glm-5.2` or any other glm model. `orchestrator.md` and `openspec-architect.md` each have `model: opencode/big-pickle`.
- **B2** When the Mental Model Agent runs with `opencode/big-pickle` and writes to `mental-models/<subject>/`, the writes succeed and the artifacts appear on disk (Source Map, Extraction Log, the three analysis models, Mental Model, Build Report).
- **B3** When the Mental Model Agent (or any other process) attempts a write/edit outside `mental-models/**`, it is still denied — the folder allow must not open up general write access.
- **B4** The live dry-run on the sample material works end-to-end: phases run in order, source lines are cited, and gap handling stops/records/asks instead of inventing.
- **B5** Judge spawns work with `opencode/big-pickle` (no billing errors), judges stay isolated (each gets only the item + source pointer), and disagreements reach the user rather than being majority-voted.
- **B6** `openspec validate --all` passes 6/6 — no spec or change-artifact edits were made.
- **B7** `orchestrator.md`'s `ontology/**` write allow is fixed with the same working formulation if it was broken, and the Orchestrator's other permissions are unchanged.