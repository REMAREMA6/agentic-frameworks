# TASK-014 — Decision governance / enforcement layer (Tier 6, Gap 28 event gate)

## What and why

Today the framework lets the agent make edit decisions with no obligation to declare
them: the agent says what it did, and the work is accepted on its own report. Nothing
mechanically checks whether the agent actually acted within what it said it would do.

This task builds the **decision-governance mechanism** — the Tier 6 enforcement layer
that `raw-footage-shot-discovery`'s design (D9) recorded as the "event gate." From now
on, every decision the agent makes about an edit runs through a short enforced
lifecycle:

**AWAITING DECISION → EVALUATING DECISION (PDP) → ACTING (PEP) → EVALUATING WORK
(judges) → CLOSED**

In plain terms: the agent must first declare what it wants to do and why; the
declaration is checked before anything runs; only tool calls tagged with the approved
decision's ID are allowed to execute; after acting, the real work (a machine-recorded
log of actual tool calls) is compared against the declared scope; three judges must all
agree; and if they don't — or the work overstepped the declared scope — the agent stops
and raises the matter to the user.

This lives in the **framework layer** (the same place as the mechanical invariants
I1–I5) — never in the mental model. It checks **structure, never craft**: it never
judges whether an edit or a decision is good. The 32 knowledge-base materials captured
for this gap are cited as construction material in the framework docs, exactly like
`skeleton.md` cites its own construction material. They are **not** added to the mental
model.

## Where the refusal physically happens (resolved design — D7)

The placement question from the change's design (D3) is **resolved**: enforcement lives
in an **OpenCode plugin** using the `tool.execute.before` hook — a hook that fires
before every tool call the primary agent makes and can throw to block it. One choke
point, not checks scattered across tool files, and genuinely mechanical (a skill-level
instruction alone could not satisfy the spec's "refused before it executes" SHALL).

**Phase state machine:** `idle → decision_declared → approved → acting → closed`

1. `declare_decision(decision_id)` records the claim — callable only from `idle`.
2. A separate validation check (does the decision_id exist in the mental model? does it
   fit the current stage?) — only it flips the phase to `approved`. (The PDP.)
3. The hook blocks every **edit-capable** call unless the phase is `approved`/`acting`.
   (The PEP — invariant family I6+.)
4. `close_decision()` logs completion and moves the phase to `closed`; the
   work-comparison + judging step runs, and only after it concludes (all three judges
   agree, or the user rules) does the phase return to `idle` — so a new decision can't
   open while the previous one is unjudged.

**Edit-capable means:** anything that can mutate the edit or the filesystem — `bash`
itself, the write/edit tools, and the edit tooling invoked through them. (The agent
runs `tools/edit` *through* `bash`, so gating only `tools/edit` would leave the bouncer
at the wrong door.) Read-only calls (`probe`, `validate`, `read`, `glob`, `grep`) and
the governance tools themselves are never blocked.

**The subagent blind spot.** The hook does not fire for a spawned subagent's internal
calls. So we don't police the subagent — we gate the **spawn**: a `task` call is a
primary-agent call the hook *does* see, so block `task` calls targeting a subagent with
an edit/write/bash **permission profile** unless the phase is `acting`. Rule defined by
permission profile, never by subagent name — a future custom subagent with edit access
must not slip through outside the rule.

**Precondition (non-negotiable):** first build a standalone test plugin and confirm
that `tool.execute.before` actually fires and blocks on the installed OpenCode version
— there is version history of this hook being declared but not wired. If it doesn't
fire: **stop**, re-open the placement decision with the evidence, and do **not** build
the plugin on assumption.

## What to build

The change's `tasks.md` is the authoritative breakdown (sections 1–4, incl. 3.0–3.4
and 4.1–4.7). Follow it. In short:

**Section 1 — framework documentation** (4 files):
- `methodology/framework/skeleton.md` — parts 3 (Rules), 4 (Process), 5 (Artifacts),
  6 (Validation) gain the mechanism: the I6+ invariant family, the five-state decision
  sub-lifecycle, the two new artifacts, the conformance check, and the judging-step
  guidance — each citing its construction material per design.md D5's mapping table.
- `methodology/framework/artifacts.md` — the **decision record** and **work log**
  templates as kind-2 runtime artifacts (fields per design D4).
- `methodology/framework/editing-core.md` — note the decision sub-lifecycle nested
  inside the Plan and Assemble stages.
- `methodology/intent/knowledge-base/index.md` — a navigation-only pointer: the 32
  Gap-28 / enforcement materials are now cited framework-layer construction material.

**Section 2 — agent definition and skill** (2 files):
- `.opencode/agent/video-editing-agent.md` — declare-first workflow, decision records
  + work logs, stay within approved scope, submit to judging, raise to the user.
- `.opencode/skills/video-editing/SKILL.md` — the declare → approve → act → judge →
  close workflow per decision; the PEP tag discipline; the PDP; the raise-to-user rule.

**Section 3 — tooling (placement resolved — D7; build per 3.0–3.4):**
- 3.0 The hook feasibility test plugin (precondition — evidence recorded).
- 3.1 Record the placement resolution in design.md (D7) — done in the change already.
- 3.2 The enforcement plugin: phase machine, `declare_decision`, the validation check,
  the hook (blocking edit-capable calls outside `approved`/`acting`), `close_decision`
  with the judging-sequencing rule.
- 3.3 The subagent spawn gate (deny-by-permission-profile on `task`).
- 3.4 The deterministic comparison check (work log's actual scope vs decision record's
  declared scope) + the judging runner (three judges, all must agree,
  disagreement/failure → halt for the user).
- `tools/` is **not** changed (stays exactly `probe`, `edit`, `validate`; `tools/validate`
  I1–I5 behavior unchanged).

**Section 4 — verification** (tasks.md 4.1–4.7): the three scripted dry-runs, the hook
precondition evidence check, and the spawn-gate dry-run. Keep dry-run evidence
**outside the repo** (e.g. `/tmp/opencode/dryrun-decision-governance/`). The repo ships
no sample footage — generate tiny clips locally with ffmpeg when a real `tools/edit`
call is needed, or reuse the TASK-013 dry-run artifacts in
`/tmp/opencode/dryrun-shot-discovery/`.

## Benchmarks (how you'll know it worked)

- **B1 — Framework docs describe the mechanism.** After this change, reading
  `skeleton.md` (parts 3/4/5/6), `artifacts.md`, and `editing-core.md` shows the
  five-state decision sub-lifecycle, the I6+ tool-tag invariant family, the decision
  record + work log templates, the deterministic comparison check, and the judging
  guidance — each part citing its construction material in the skeleton.md style, and
  the docs state that this mechanism **is** the event gate `raw-footage-shot-discovery`
  D9 recorded.
- **B2 — Undeclared actions are refused (the plugin).** After this change, with the
  plugin live, when the agent attempts an edit-capable call with no open, approved
  decision, the call is refused by the hook before it executes and the agent is told a
  decision is required.
- **B3 — Declarations are checked before acting (PDP).** After this change,
  `declare_decision` works only from `idle`; a declared decision missing a required
  field, or citing material that doesn't exist, is rejected with the reason named, and
  the phase only becomes `approved` via the separate validation check.
- **B4 — Edit-capable classification holds.** After this change, the hook gates `bash`
  and the write/edit tools the same way it gates edit tooling — a mutation attempt
  through `bash` outside `approved`/`acting` is refused too, while read-only calls
  (`probe`, `validate`, `read`) and the governance tools always run.
- **B5 — Only tagged calls run, and they're recorded.** After this change, while a
  decision is ACTING, only tool calls tagged with that decision's ID execute; each
  records in the work log its decision tag, arguments, timestamp, and outcome; a call
  tagged with a closed or rejected decision is refused.
- **B6 — The comparison check is deterministic.** After this change, in-scope work
  passes the comparison; out-of-scope work fails naming the mismatch, and the extra
  work is **not** silently accepted (routes to a new decision cycle or to the user).
- **B7 — Judges must all agree; disagreement goes to the user.** After this change,
  all three judges agreeing passes the decision to CLOSED; disagreement or failure
  stops the agent, which presents the declaration + work log + judge verdicts to the
  user, waits for the ruling, and records it in the decision record; and a new decision
  cannot open until judging concluded (or the user ruled).
- **B8 — The run leaves a complete trail.** After this change, a finished edit outputs
  the edit plan, the validation report, the decision records (one per cycle, with
  scope/goal/reason/informed-by/state history), and the work log, all persisted
  alongside the output.
- **B9 — The hook precondition is proven, not assumed.** After this change, the
  standalone test plugin's evidence is recorded and shows `tool.execute.before` fires
  and blocks on the installed OpenCode version — and the implementation did not claim
  the plugin works without that evidence.
- **B10 — The subagent spawn gate works generically.** After this change, a `task`
  call targeting a subagent with an edit/write/bash permission profile is refused
  outside `acting` and permitted inside `acting` — verified with a generic permission
  profile (e.g. a dummy edit-capable subagent), not by a hardcoded subagent name.
- **B11 — Scope held.** After this change, none of the 32 materials appear in
  `methodology/intent/mental-model/`, `tools/validate`'s I1–I5 behavior is unchanged,
  `tools/` gained nothing, and no new material was gathered.

## Constraints

- Only these files change: the 6 documentation files above, plus the plugin (a new
  component outside `tools/`) and the test plugin; `tools/` itself is untouched and
  `tools/validate`'s I1–I5 behavior is unchanged.
- **No mental-model changes** — none of the 32 Gap-28 materials enter
  `methodology/intent/mental-model/`, ever.
- **No ontology changes.**
- **No new material gathering** — all construction material is already in the
  knowledge base; you cite the 32 materials, you don't capture new ones.
- **No craft judgment anywhere** — the mechanism scores nothing on taste or style.
- The judge step uses the framework's read-only judges; all three must agree; the
  raise-to-user rule is a requirement, not a suggestion.
- The knowledge-base index change is navigation-only.
- The hook feasibility result is a gate: if it fails, stop and re-open the placement
  decision — do not build the plugin on assumption.

---

## Round 2 (added 2026-09-13) — fix the confirmed testing findings

Round 1 is built and tested. The round-1 testing report (`testing-report.md`) passes
C1–C12 and C14, and passes C13's stated pass criteria — but it records **two confirmed
findings** (F1, F2). This round fixes them. **The round-1 reports are left as they
are** — the builder's round-2 result lands in a new `implementation-report-round2.md`,
and the tester's in `testing-report-round2.md`, per the Round 2 section of `testing.md`.

### What to fix

**R2-A — F1: the permission-profile parser cannot read a real agent file.**
`.opencode/plugins/decision-gate.ts`, `agentPermissionEditCapable` (~lines 127–151):
the regex `/^permission:\s*\n/` has no `m` flag, so `^` anchors to string start only.
Real agent files begin with `---` YAML frontmatter, so the `permission:` block is never
matched and any custom agent falls through to `if (!m) return true` — default
edit-capable (line 137). Only the hardcoded `knownReadOnly` set (explore, plan, the
three judges) classifies read-only today. Fix the parser so it reads the
`permission:` block inside frontmatter — match at any line start
(`/^permission:\s*\n/m` or an equivalent frontmatter-aware parse) — and check the
agent-file format the repo/opencode actually uses (`.opencode/agent/*.md`, the judge
agents) so the parse matches reality. The rule stays deny-by-permission-profile,
generic — never by subagent name.

**R2-B — F2: the "typechecks clean" claim is not reproducible.** The round-1
implementation report claims a clean strict typecheck, but the tester's run
(`tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler
--lib es2022 --types node --skipLibCheck plugins/decision-gate.ts`, run from
`.opencode/` where the deps live) fails at line 297 (TS2345 — annotated parameter on
an `unknown[]` callback in `decide_compare`). Fix the type so that command returns 0
errors; the plugin must still auto-load and run.

### Benchmarks (round 2)

- **R2-1 — Real files are read.** A **custom-named** dummy read-only subagent whose
  frontmatter permission block denies edit/bash/write is classified read-only: a `task`
  call to it **succeeds at idle**.
- **R2-2 — Generic by profile, both directions.** A **custom-named** dummy edit-capable
  subagent (allow block) is refused at `idle` and at `approved`, and permitted once
  `acting`. The read-only dummy from R2-1 is permitted at every phase. Neither check
  uses a hardcoded subagent name — both dummies are custom-named files on disk.
- **R2-3 — Built-ins unaffected.** `explore`, `plan`, and the three judges still
  classify read-only (permitted at idle); `general` is still edit-capable (refused at
  idle, permitted at acting).
- **R2-4 — Deny-by-default preserved.** An agent with no permission block, or one the
  parser cannot read, still defaults to edit-capable (refused outside `acting`) — the
  safe direction never loosens.
- **R2-5 — Typecheck claim true.** The R2-B command returns 0 errors, and the plugin
  still auto-loads and runs in a live session.
- **R2-6 — No regression + record updated.** The happy-path cycle still works
  (declare → validate → act → close → compare PASS → judges PASS → idle); untagged
  edit-capable calls are still refused (C5 behavior); `tools/` still exactly `probe`,
  `edit`, `validate`; mental-model/ontology untouched; no new material gathered;
  round-1 reports (`implementation-report.md`, `testing-report.md`) unmodified. The
  change's evidence/notes that claimed deny-by-permission-profile behavior are updated
  to match reality (e.g. `evidence/dryrun-4.7.md` corrected or a new
  `evidence/verify-round2.md` added).

### Round-2 deliverables

- Fixed `.opencode/plugins/decision-gate.ts` (F1, F2).
- `implementation-report-round2.md` in this folder (F1 fix + verification, F2 fix +
  verification, R2-1..R2-6 outcomes, updated change-evidence note).
- Updated change evidence so the record says what is true.