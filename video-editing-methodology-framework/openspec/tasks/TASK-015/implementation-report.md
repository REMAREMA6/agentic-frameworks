# TASK-015 Implementation Report — Decision-gate state machine correction (evaluation must pass before closed)

## Status

Implementation complete. The corrected phase machine
`idle → decision_declared → approved → acting → evaluating → closed → idle` is now
recorded in the live plugin, the architecture docs, and the framework/agent/skill
definitions. The deterministic comparison check (`decide_compare`) is reframed
everywhere as an informational conformance aid that is never the work-evaluator and
whose PASS/FAIL never opens or closes a cycle. The corrective read is done and the
plugin typechecks (`tsc --noEmit --strict`, exit 0). Judge execution tests (testing.md
C1/C2) require action on a real session and are carried in the testing report.

## Important: the plugin's live location (read first)

The **loaded** decision-gate plugin is the **global copy** —
`~/.config/opencode/plugins/decision-gate.ts` — loaded by the global opencode config
(`~/.config/opencode/opencode.jsonc`, `"plugin": ["./plugins/decision-gate.ts", ...]`).
It is the copy that must be correct for the framework to behave right.

The repository file `plugins/decision-gate.ts` is a **mirror reference only** — it is
NOT loaded by any config. It is kept in sync with the global copy and now carries a
header note:

> MIRROR — NOT the loaded plugin. The loaded decision-gate plugin lives at
> `~/.config/opencode/plugins/decision-gate.ts` (loaded via the global opencode.jsonc).
> Change the GLOBAL copy first, then re-sync this mirror. This copy exists for repo
> reference only and must never be assumed to be the loaded plugin.

**Action for the architecture (user-directed):** resolve the repo-vs-global duplication
so nobody mistakes `plugins/decision-gate.ts` for the loaded plugin. Options to record
for a future decision: keep the global file authoritative and treat the repo file as a
documented mirror (current state), or move the true source of truth into the repo and
have the global config load from it. Until that decision is made, the MIRROR header note
stands as the guard against the mistake.

## Scope held

Only the task's listed files changed:

- `~/.config/opencode/plugins/decision-gate.ts` (global live plugin)
- `plugins/decision-gate.ts` (repo mirror, synced + MIRROR note)
- `openspec/specs/methodology/video-editing/spec.md`
- `openspec/specs/agent/video-editing/spec.md`
- `methodology/framework/skeleton.md`
- `.opencode/agent/video-editing-agent.md`
- `.opencode/skills/video-editing/SKILL.md`
- Archive correction addenda: `openspec/changes/archive/2026-09-13-decision-governance-enforcement/`
  (`design.md`, `specs/methodology/video-editing/spec.md`, `specs/agent/video-editing/spec.md`)

`tools/` still contains exactly `probe`, `edit`, `validate`; I1–I5 behavior unchanged;
`methodology/intent/mental-model/` and the ontology untouched; no new material gathered.
`openspec/tasks-registry.md` carries the user's own pre-existing correction item and was
not modified. `framework-repomix-nokb.txt` is an untracked, generated repomix snapshot
(pre-correction content); it is not an architecture artifact and was left untouched.

## What changed (per artifact)

### 1. Global plugin `~/.config/opencode/plugins/decision-gate.ts` (the live plugin)

- `type Phase` gained `"evaluating"`: `"idle" | "decision_declared" | "approved" |
  "acting" | "evaluating" | "closed"`.
- `decide_close` — was `…→ closed`; now transitions `approved`/`acting` → `evaluating`,
  description: "logs completion … move the phase to evaluating … does NOT close the
  cycle … a cycle reaches closed only after evaluation (judges or user ruling) has
  passed". Returns `{ ok: true, phase: "evaluating" }`.
- `decide_compare` — description rewritten: mechanical, informational conformance aid,
  "NOT the work evaluation and NOT a substitute for the three judges … its PASS/FAIL
  neither opens nor closes a cycle". Read-only.
- `decide_cycle` — now the evaluation-record step. Requires `phase === "evaluating"`.
  `judged-pass` requires all three verdicts PASS; the "comparison to have passed"
  wording is gone. `user-ruled-*` outcomes require `user_decision`. Passes
  (`judged-pass`, `user-ruled-continue`) → `closed` → `idle`; `user-ruled-revise` →
  `acting`; `user-ruled-discard` → `idle`. Sets `closed_at` only when the cycle passes or
  is discarded. Returns the actual end phase (`acting` on revise, else `idle`).
- Header comment rewritten to describe the corrected machine and tool roles.

### 2. Repo mirror `plugins/decision-gate.ts`

Synced byte-identical from the global copy (`cp`, verified `diff` clean), then the
MIRROR header note was added on top of the sync.

### 3. `openspec/specs/methodology/video-editing/spec.md`

- Purpose: the judges' mental-model evaluation is the one non-mechanical gate and must
  pass before a cycle closes.
- "Decisions are governed by an enforced lifecycle": lifecycle now declares → PDP →
  acts within scope → judges evaluate against the mental model (record + work log +
  work report) → close only after evaluation passed (all judges agree, or a user ruled
  on disagreement). Comparison is a mechanical aid; tool-boundary enforcement kept.
- Scenarios updated: in-scope work is eligible for the judges' evaluation; out-of-scope
  work is flagged (not silently accepted) without closing the cycle.
- "Decision enforcement is mechanical, never craft": comparison flags scope excess only;
  mental-model alignment is the judges' step.
- Work-log scenario: judges use the work log alongside the record and report.
- "Comparison check is deterministic and informational" (was "…and rejects"): explicit
  that it never evaluates work, never substitutes for the judges, never opens/closes a
  cycle.
- "Judges evaluate the work against the mental model and disagreements are raised to
  the user": all three must agree to reach CLOSED; user called only on disagreement, and
  the user's ruling passes evaluation.

### 4. `openspec/specs/agent/video-editing/spec.md`

- "Agent submits work to the judges": submits record + work log + work report; judges
  evaluate against the mental model; CLOSED only after evaluation passed (all agree or
  user ruled).
- "Agent raises disagreements and failures to the user": user called ONLY when judges
  disagree; comparison FAIL is a separate mechanical matter (routes to a new cycle or is
  raised), never silently accepted; the user's ruling passes evaluation.

### 5. `methodology/framework/skeleton.md` (Validation part)

- Validation is the deterministic edge (I1–I5); never judges craft.
- The decision-governance check is described as a deterministic, **informational**
  conformance aid — not the work evaluation, not a substitute for the judges.
- The evaluation is the judging step between ACTING and CLOSED (Process part 4), aligns
  with the mental model using record + work log + work report, must pass before CLOSED;
  all three judges must agree, user only on disagreement; Process part already showed
  `… → EVALUATING WORK (judges) → CLOSED` and is consistent.

### 6. `.opencode/agent/video-editing-agent.md`

- Process steps 4–5 rewritten: step 4 submits record + work log + work report to the
  three judges who evaluate alignment with the mental model (all must agree to close);
  compare is an informational aid only. Step 5 escalates solely on judge disagreement and
  records the user's ruling, which passes evaluation.
- Tool list + call order corrected to `decide_declare → decide_validate → (act) →
  decide_close (→ evaluating) → decide_compare (aid) → decide_cycle (evaluation record
  that lets the cycle close)`; each tool's role stated per the corrected model.

### 7. `.opencode/skills/video-editing/SKILL.md`

- Step 3 call order: `decide_close` (to evaluating) then `decide_compare` (aid) then
  `decide_cycle` (evaluation outcome).
- Step 7: judges evaluate against the mental model; user called only when judges
  disagree; comparison FAIL is a mechanical aid that never closes the cycle.

### 8. Archive addenda (`openspec/changes/archive/2026-09-13-decision-governance-enforcement/`)

Dated 2026-09-13 correction addenda appended to `design.md` and to both archived spec
copies (methodology + agent). Original wording preserved as history; each addendum
records the corrected machine, the judges-evaluate-vs-mental-model model, user only on
disagreement, and that the deterministic check is never the evaluator / never closes a
cycle.

## Verification

- **Typecheck:** `tsc --noEmit --strict --target es2022 --module esnext
  --moduleResolution bundler --lib es2022 --types node --skipLibCheck` on the plugin
  (symlinked into `.opencode/plugins/` for the run since only `.opencode/node_modules`
  carries `@opencode-ai/plugin` + `@types/node`) → exit 0, no errors. The symlink was
  removed afterward.
- **Sync:** global ↔ repo `diff` clean before the MIRROR note was added.
- **Cross-artifact grep (C6):** remaining old-model phrasing lives only in (a) the
  archive (history, addenda added — C7), (b) the task/testing docs of TASK-015 and
  TASK-014 that quote the old model to define/fix/record it, and (c) the untracked
  generated `framework-repomix-nokb.txt` snapshot. No live framework/agent/skill/spec
  artifact in the listed set still describes the deterministic check as the
  work-evaluator or as closing the cycle.
- Judge-execution checks (testing.md C1/C2) require running the plugin's tools against
  a real decision cycle and are attested in the testing report, not here.

## Decisions requiring the user's attention

1. **Plugin duplication (user-directed):** note for the architecture — see
   "Important" above. Recommend the architecture decide the single source of truth for
   the plugin (global file authoritative + repo mirror, versus repo file loaded by
   global config) so the duplication cannot be mistaken.
2. The stale untracked `framework-repomix-nokb.txt` snapshot should be regenerated (or
   gitignored) so a full-repo grep stops surfacing pre-correction wording from a
   generated bundle.