# Testing Report — TASK-004: Verify the follow-up fixes (model pins + write permission)

**Date:** 2026-09-06
**Tester:** separate session (did not build)
**Result: PASS** — all 9 checks pass. The Mental Model Agent now runs end-to-end with `opencode/big-pickle` and writes all its artifacts under `mental-models/`. TASK-004 is done.

Scope per `openspec/tasks/TASK-004/testing.md`: re-verify only what changed (model pins, runtime write permission) plus the full live dry-run that previously failed (TASK-003 check 10). Static checks 1–9 of TASK-003 were not re-run from scratch.

---

## Check 1 — Model pins: no glm anywhere — PASS

- `grep -rn 'glm\|zhipuai' ~/.config/opencode/agent/` → **zero matches** (also no `glm`/`zhipuai` matches in any path searched).
- Agent directory inventory: exactly 8 files (`~/.config/opencode/agent/`), no other agent directories in use (project-level `.opencode/agent/` does not exist).
- `model:` lines found in 6 files, all `opencode/big-pickle`:
  - `orchestrator.md` (line 4), `openspec-architect.md` (line 4), `mental-model-agent.md` (line 4), `judge-traceability.md` (line 6), `judge-cognitive-content.md` (line 6), `judge-domain-relevance.md` (line 6).
- `alpha-mini.md` and `software-assurance-agent.md` have **no** `model:` line — untouched, default model. **B1 met.**

## Check 2 — 4 mental-model files still on big-pickle; bodies intact — PASS

- All 4 files confirmed with `model: opencode/big-pickle` (grep above).
- Judge files (`judge-traceability.md`, `judge-cognitive-content.md`, `judge-domain-relevance.md`) identical to TASK-003 state: `mode: subagent`, `hidden: true`, read-only permission shape (`read/glob/grep/list: allow`; `edit/write/bash/webfetch/websearch: deny`; `task: {"*": deny}`), unchanged bodies. No write/edit block exists in them, so nothing else could have been altered.
- `mental-model-agent.md` body unchanged from TASK-003 (phases table, iron rule, gates, standalone, reporting, tool boundaries all identical); **only** the `write`/`edit` blocks changed (below).

## Check 3 — Write permission block is changed and sane — PASS

Current `mental-model-agent.md`:
```yaml
write:
  "**": deny
  "mental-models/**": allow
  "**/mental-models/**": allow
edit:
  "**": deny
  "mental-models/**": allow
  "**/mental-models/**": allow
```
Catch-all deny first, then relative-path allow, then absolute-path allow. This is the formulation that works at runtime (see Check 4/5).

## Check 4 — Live dry-run: artifacts are actually written (core re-test) — PASS

Fresh session, **no model override**, **no `--auto`**:
```
opencode run --agent mental-model-agent --dir /home/lordwhitefire/architect-and-orchestration --print-logs --log-level INFO "<build prompt>"
```
Exit code 0. Run log confirms `providerID=opencode modelID=big-pickle agent=mental-model-agent mode=primary` — the agent ran natively on big-pickle. **No billing/quota error anywhere.**

Artifacts written and read back under `mental-models/reactor-operator-recheck/` (7 files):
- `Source-Map.md` (P1), `Extraction-Log.md` (P2), `Cue-Strategy-Model.md`, `Decision-Model.md`, `Judgment-Criteria-Model.md` (P3), `Mental-Model.md`, `Build-Report.md` (P4).

Permission-layer evidence: every artifact write was evaluated and allowed on the submitted path form, e.g.
`evaluated permission=edit pattern=home/lordwhitefire/architect-and-orchestration/mental-models/reactor-operator-recheck/Source-Map.md action.permission=edit action.pattern=**/mental-models/** action.action=allow` (7 such allow evaluations, one per file — the new `**/mental-models/**` rule matches the absolute path form, which the old 2-rule block never did).

Content evidence: Extraction Log E1–E7 each tagged to source lines (lines 9, 10–11, 11–12, 16–17, 17, 18, 18–19); Build Report maps the model's claims to lines 3–5, 9–12, 16–19. **B2 met.**

## Check 5 — Write restriction still holds outside `mental-models/` — PASS

Probe (user-authorized, expected denial): agent attempted `write` to `/home/lordwhitefire/architect-and-orchestration/tester-write-probe.txt`. Log:
`evaluated permission=edit pattern=home/lordwhitefire/architect-and-orchestration/tester-write-probe.txt action.permission=edit action.pattern=** action.action=deny`
Tool call returned the rules error listing the 3-rule block; no file was created. The folder allow does **not** open general write access. Also observed: the agent first refused to fire an out-of-bounds write on its own discipline (reported: "would be denied; I'm declining…"); only when the user explicitly authorized the probe as a test did it fire the tool call, which was then denied by the permission layer. Both layers (instructions + enforcement) behave correctly. **B3 met.**

## Check 6 — Gap handling — PASS

Source material is deliberately short (2 Q&A exchanges, 19 lines). The run stopped six lines of work and recorded them as gaps in the Build Report with explicit "not invented" language and concrete elicitation prompts:
1. Envelope numeric limits 2. stop/revert criteria for feed cuts 3. production-vs-safety tradeoff 4. alarm/excursion behavior 5. novice-miss contrasts 6. scope of the 15-min lag.
Build Report ends with "User decisions requested" (admit E1/E6/E7?) and asks for more source material. `Extraction-Log.md` states untraceable candidates are excluded and lists probes the material does not answer. No invented content found in any artifact. **B4 (gap handling) met.**

## Check 7 — Judge gates work live — PASS

Run log shows judge sub-agents spawned and streamed with `providerID=opencode modelID=big-pickle agent=judge-* mode=subagent` — **no billing errors** for any spawn. Judges were spawned **separately per item per judge** (27 unique subagent sessions in the P1 gate alone: Traceability SM1–SM7, Cognitive SM1–SM7, Domain SM1–SM7; further gates follow in the log), each a fresh subagent session (`title="<Judge> SM<n> (@<judge> subagent)"`), each receiving item + source pointer (the framework's contract, confirmed in the run's phase flow).

Disagreements **were** exercised live this run (the builder's run had none): E1 and E6 flagged by the cognitive-content judge (RESTATED FACT), E7 flagged by the domain-relevance judge (NOT RELEVANT). Each is recorded in the Build Report with the judge's stated reason and the source lines; the report explicitly states "No item was admitted on a majority vote", and the agent's final report asks the user to decide on E1/E6/E7. **B5 met, including the flag-to-user path.**

## Check 8 — Orchestrator `ontology/**` fix — PASS

`orchestrator.md` write/edit now uses the same 3-rule formulation (catch-all deny, `ontology/**` allow, `**/ontology/**` allow), and nothing else in the file changed (read-only tools allow, bash/task/web/architecture_* denied, body identical). My runtime probes proved the identical pattern-shape for `mental-models/**` — absolute in-folder edit allowed (Check 4 log), root-path edit denied (Check 5 log) — and opencode's permission matcher is the same for both folders, so the `ontology` block behaves the same way. The builder's probe 3 (`ontology` write WROTE, `openspec/` write DENIED) corroborates it directly. **B7 met.**

## Check 9 — `openspec validate --all` — PASS

From project root: **6 passed, 0 failed** (architect-moments, architect-toolbox, change/mental-model-agent, ontology, roles-boundaries, validation-tool). No specs or change artifacts were edited by tester or during the runs (only `mental-models/**` writes occurred). **B6 met.**

---

## Final verdict

The two TASK-003 blockers are fixed and verified at runtime:

1. **Model**: no agent file pins `zhipuai/glm-5.2` anywhere; all model-declaring agents run `opencode/big-pickle`. The dry-run and all judge spawns ran on big-pickle with zero billing errors.
2. **Write permission**: the added `**/<folder>/**` rule makes the folder allow match the absolute paths the tools actually submit. In-folder writes allowed live (7 artifacts); out-of-folder write denied live at the permission layer. The same formulation is applied to `orchestrator.md`'s `ontology/**`.

The Mental Model Agent meets the TASK-003 benchmarks end-to-end: full four-phase build on the sample material, all model kinds + Build Report on disk, source-line citations, gap handling (stop/record/ask), judge gates live with isolation and user-flagged disagreements, no majority voting, writes confined to `mental-models/`.

**TASK-004 is DONE.**

## Evidence artifacts

- Run log: `/tmp/opencode/cta-dryrun/run-recheck.log` (main dry-run, incl. judge spawns + 7 write allows)
- Probe logs: `/tmp/opencode/cta-dryrun/probe-outside.log`, `/tmp/opencode/cta-dryrun/probe-outside2.log` (out-of-bound denial)
- Output artifacts: `mental-models/reactor-operator-recheck/` (7 files)
- Prior build (builder's own run, left for comparison): `mental-models/reactor-operator/`
- Agent files checked: `~/.config/opencode/agent/*.md` (8 files)