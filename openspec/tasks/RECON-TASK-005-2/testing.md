# RECON-TASK-005-2 — Testing Task

You are testing a recon build you did **not** do. The builder applied three user architecture decisions: (A) the MemP mental model moved **inside** the documentation framework; the Documentation Agent is **blocked from writing in its own framework folder** (`agentic-frameworks/documentation/` — design, KB, mental model, index.md, docs/), but it **IS allowed to document in other workspaces** (its per-workspace docs). (B) The Decision sub-agent became a **generic** consultant (`mode: all`) used by every agent to consult mental models, with its own folder + openspec design and no framework/mental model of its own. (C) The rule: no agent consults its own framework directly — only the Decision sub-agent consults and hands the decision over.

Verify the **recon changes** — do not re-test the whole TASK-005 build. Work from this testing task, the recon implementation report, and the actual files.

## Checks — run each and record pass/fail with evidence

**Check 1 — Mental model moved whole.** `documentation/mental-model/` exists and contains the same files that used to be in `mental-models/memp/` (model-kind files + `build-report.md`), **byte-identical** (compare with the recon report's before/after hashes; spot-check content). The old `mental-models/memp/` folder is gone. Nothing of the MemP model remains outside the framework.

**Check 2 — Agent blocked from its framework folder, still allowed in other workspaces.** Both `~/.config/opencode/agent/documentation-agent.md` and `agentic-frameworks/.opencode/agent/documentation-agent.md`:
- reference `documentation/mental-model/` for reading (no `mental-models/memp/` anywhere),
- are byte-identical to each other (`cmp` clean / same md5),
- have write/edit blocks that **deny the framework's own** `documentation/` folder (`agentic-frameworks/documentation/**` — design files, KB, mental model, index.md, docs/ all unwritable there),
- **still allow per-workspace docs in other workspaces** — the agent can write its docs folder in the workspace it runs in,
- keep `bash: allow` (part 1), `webfetch: deny`, `websearch: deny`,
- body text states the agent documents in the workspace it runs in and never writes in its own framework folder.
- Run/live-probe sanity: a write into `agentic-frameworks/documentation/` is denied; a write into another workspace's docs folder is allowed.

**Check 3 — Nothing written into the framework folder (except the two listed pointer fixes).** Verify by manifests/mtimes that this recon wrote **no** documentation content into `agentic-frameworks/documentation/` (design, KB, mental model, index.md, docs/). Allowed changes: the mental-model **move** (into `documentation/mental-model/`), deletion of the old `mental-models/memp/`, **exactly two path-pointer edits that the move breaks — `documentation/index.md:33` and `documentation/README.md:71` (old path `mental-models/memp/` → new path `documentation/mental-model/`; nothing else in those two files changed)**, the agent-file edits (two copies), the `decision/` folder creation, and the recon task/report files. If the implementation report lists a third or wider edit to those files, that is a FAIL.

**Check 4 — Decision sub-agent generic.** `~/.config/opencode/agent/decision-subagent.md` has `mode: all` and reads as the **generic decision consultant for every agent** — no video-agent-only wording; it consults the relevant framework / mental model and hands the decision over; read-only (edit/write deny). If a mirror exists in `agentic-frameworks/.opencode/agent/`, it is byte-identical.

**Check 5 — Decision folder exists, no framework/mental model.** `agentic-frameworks/decision/` exists with an openspec design (e.g. `decision/openspec/` README + change skeleton proposal/design/tasks). It contains **no framework content and no mental model** of its own.

**Check 6 — The rule is written.** The rule *"no agent consults its own framework directly — only the Decision sub-agent consults frameworks / mental models; it checks and hands the decision over"* is explicitly stated in the decision folder's design (README and/or proposal).

**Check 7 — Validation.** `openspec validate --all` passes (13/13). No change specs or other workspaces touched.

## How you know it passed

- **Check 1, Check 2, Check 3** are the decisive ones for the Documentation Agent — the move is byte-faithful, the lock on the framework's own folder is real, per-workspace documenting still works, and zero documentation content landed in the framework folder.
- Checks 4–6 confirm the generic Decision sub-agent, its folder, and the written rule. Check 7 confirms nothing else broke.

## What to write in your report

Per check: pass/fail + the evidence you actually saw (paths, hashes, permission blocks, greps, live probe output). Then a final verdict: did the user decisions land correctly — mental model inside the framework and framework folder agent-blocked while per-workspace documenting still works, Decision sub-agent generic with its own folder — so TASK-005's records now match its artifacts?

## Where to save your report (IMPORTANT)

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/RECON-TASK-005-2/testing-report.md
```

Do not save the primary report anywhere else (do not save only to `.saa/evidence/`). You may mirror evidence there, but the **primary testing report goes to the path above**.