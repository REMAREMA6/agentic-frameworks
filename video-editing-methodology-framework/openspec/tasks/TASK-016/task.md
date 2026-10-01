# TASK-016 — Problems Register (P-1..P-8): declaration/scope, scope-change path, judges' evidence trail, mental-model feedback loop, and the confirmations

## What and why

The problems register (`openspec/problems-register.md`) records the architecture's
open questions and the positions it must hold. Per the owner (2026-09-13), **all
eight items are in work now** — this task lands them:

- **P-1 Declaration vs Scope** — the decision record carries scope twice (the
  declared intention in words, and the machine-readable `scope_spec`); the
  architecture must state the relationship: declaration = intended objective,
  scope = the boundary derived from it.
- **P-2 Scope-change path** — editing is exploratory; discovering new work during
  an approved decision must not be treated as failure. There must be a path:
  record the change, amend the scope (approved), continue.
- **P-3 Judges' evidence trail** — a judge verdict must cite the evidence it used
  and the mental-model basis, so "three judges say PASS" is auditable, not just
  three opinions.
- **P-4 Mental-model feedback loop** — the path observed failure → analysis →
  mental-model refinement, so the methodology evolves instead of accumulating
  guardrails.
- **P-5..P-8 confirmations** — state machine is process not brain; mental model
  is the refinable source of judgment (never a gate, never a hardcoded rulebook);
  mechanical conformance ≠ good edit (confidence ladder, never "objectively a
  good edit"); not every action needs a decision (actions inside the approved
  scope are logged, not declared).

One residual bug found during grounding: `.opencode/skills/video-editing/SKILL.md`
lines 203–204 still say "The three judges sit after the work, comparing actual
work to declared scope" — old-model phrasing that TASK-015's grep missed. The
confirm pass must fix it.

**Mechanism mandate (owner-confirmed): the builder SHALL apply the tiny-chunk
delegation working procedure** — `openspec/working-procedures/tiny-chunk-delegation.md`
— for this task. The work spans a large set of artifacts with deep consistency
requirements; no single builder session may hold multiple whole artifacts
(specs, plugin, skeleton, skill, register) in one context. Dispatch per-artifact
or per-problem-cluster chunks to fresh sub-agent sessions at ~15–20k budgets,
keep the coordinator thin, track progress in files, and record the chunk plan in
the implementation report (the mechanism is required, not optional).

## What to change

**1. Plugin — `~/.config/opencode/plugins/decision-gate.ts` (GLOBAL live copy first),
then mirror into `plugins/decision-gate.ts`** (keep the MIRROR header note):

- **P-2 — new governance tool `decide_amend`** (no new Phase values; the phase
  machine stays exactly `idle | decision_declared | approved | acting |
  evaluating | closed`):
  - Callable only from `acting`.
  - Args: `decision_id`, amended `scope` (words), amended `scope_spec` (same
    `{tool, args_includes[]}` shape), `reason` (why the scope changed).
  - Re-runs the PDP shape check on the amendment (scope + scope_spec non-empty;
    decision_id matches), records the amendment into the decision record (state
    gains an `amendments: []` array: amended scope, scope_spec, reason, at) and
    an audit line; sets the gate's "current scope" to the amended scope; keeps
    phase `acting`.
  - `decide_compare` (unchanged semantics, one refinement): compares the work log
    against the **latest approved scope** (original or last amendment), so a
    legitimately amended scope is not an automatic violation; an action taken
    before the amendment that exceeds the pre-amendment scope still flags.
- **P-3 — `decide_cycle` verdict schema gains the evidence trail**: each verdict
  object becomes `{judge, verdict, evidence, basis}` — `evidence` = which inputs
  the judge used (decision record / work log / work report / actual edit —
  free-text citation), `basis` = the mental-model reasoning for the verdict.
  `judged-pass` still requires exactly 3 PASS verdicts; the verdicts (with
  evidence + basis) are recorded in the decision record as today.

**2. `openspec/specs/methodology/video-editing/spec.md`** — add/amend:

- **P-1** (in "Decisions are governed by an enforced lifecycle", lines ~85–97):
  state the declaration/scope relationship — the declaration is the intended
  objective; the scope is the boundary derived from it, specced mechanically for
  the gate; a declaration is not a prediction of every action; discovery stays
  legal inside the approved scope. Add a scenario: "Discovery inside the approved
  scope is not a violation".
- **P-2**: new requirement or scenario on scope change — when, while acting, the
  agent discovers work relevant to the objective but outside the current scope,
  it may record the change in the work log and amend the scope (re-declaration +
  approval, same PDP shape), then continue; the change is not an automatic
  violation; an amendment not so approved remains out of scope.
- **P-3** (in "Judges evaluate the work…", lines ~211–222): each judge SHALL
  record the evidence it used and the mental-model basis for its verdict; the
  record is part of the decision record; verdicts are never treated as
  infallible (already stated — keep).
- **P-4**: requirement that failure observations (repeated user rulings overturning
  judges; real-world result showing a pattern wrong) route to mental-model
  refinement via the working procedure — NOT to a new guardrail.
- **P-5**: confirm the state machine is process, never judgment (mechanical,
  never craft — extend the existing line).
- **P-6**: confirm the mental model is the refinable source of judgment — never a
  gate, never a hardcoded rulebook.
- **P-7**: state the confidence ladder — properly scoped; work matches declared
  intention; work is supported by the mental model; judges found it consistent —
  and that the framework never claims "objectively a good edit".
- **P-8**: explicit — actions inside the approved scope are logged, not declared;
  a new decision is for a meaningful change of intent, never per keystroke.

**3. `openspec/specs/agent/video-editing/spec.md`** — amend:

- **P-1/P-2** ("Agent stays within approved decision scope", lines ~73–89): the
  agent may continue inside the approved scope on discovery; to go beyond it, it
  records the change in the work log and amends the scope (decide_amend →
  approval) rather than drifting or silently closing; an un-amended scope break
  still routes back (existing behavior).
- **P-3** ("Agent submits work to the judges…", lines ~104–111): the agent
  submits the decision record, work log, work report; the judges record evidence
  used + mental-model basis for each verdict.
- **P-8**: explicit — the agent logs actions inside the approved scope without
  declaring each one; it declares a new decision only for meaningful intent
  change.

**4. `methodology/framework/skeleton.md`** — Process / Validation / construction
parts: record P-1..P-8 in the framework layer's own words (declaration vs scope;
amendment path as the scope-change mechanism described as a governance tool, not
a state; judges cite evidence + basis; the confidence ladder; mental model
refinable and never a gate; actions logged not declared). Keep the existing
corrected lifecycle lines (evaluating between acting and closed) intact.

**5. `.opencode/agent/video-editing-agent.md`** — tool list and process steps:

- Add `decide_amend` to the decision-gate tool list with its role (amend scope
  from acting; approval via PDP shape; no new phase).
- Update the scope-change instruction (step 3): on discovery beyond scope, record
  in the work log + amend + continue; never drift silently.
- Update submit-to-judges (step 4): judges record evidence + mental-model basis.

**6. `.opencode/skills/video-editing/SKILL.md`** — steps 3/7 and the tool lines:

- Fix the residual old-model phrasing at lines 203–204: the judges evaluate the
  work against the **mental model** (not "comparing actual work to declared
  scope").
- Add `decide_amend` to step 3; judges cite evidence + basis in step 7.

**7. `openspec/problems-register.md`** — after each item lands, flip its
disposition to "handled" with a dated done-note (2026-09-13 TASK-016); the header
UPDATE note records the completion.

**8. NEW `openspec/working-procedures/mental-model-refinement.md`** (P-4) — the
recorded feedback path: trigger (repeated user overturns of judge verdicts;
observed pattern failure in real results), analysis (what the ruling/outcome says
about the model), refinement (propose the model change to the mental-model agent
— the framework does not edit the mental model itself), guard (refinement, never
a new guardrail; mental model still never a gate). Short, plain, in the
working-procedures style.

**9. Archive addendum** — `openspec/changes/archive/2026-09-13-decision-governance-enforcement/design.md`
gains a dated 2026-09-13 addendum (TASK-016) recording that the plugin and specs
were refined post-archive: amendment tool (no new phase), judges' evidence trail.
Preserve original history — addendum only, no rewrite.

## Benchmarks

- **B1 — Declaration vs scope separated.** After this change, reading the
  methodology spec's lifecycle requirement shows the declaration is the intended
  objective and the scope is the boundary derived from it; when the agent
  discovers something inside the approved scope that the declaration did not
  enumerate, the work is legal, not a violation.
- **B2 — Scope-change path works.** After this change, when the agent discovers
  work beyond the scope mid-acting, it can record the change in the work log,
  amend the scope (decide_amend from acting, approved via the PDP shape), and
  continue; `decide_compare` checks the latest approved scope so a legitimately
  amended scope passes; the phase machine has no new Phase values.
- **B3 — Judges cite evidence and basis.** After this change, every recorded
  judge verdict carries the evidence used and the mental-model basis; judged-pass
  still requires all three PASS.
- **B4 — Mental-model feedback path recorded.** After this change, the framework
  has a recorded path (working procedure) from repeated user overturns / observed
  pattern failure → analysis → mental-model refinement, explicitly not "add
  another guardrail".
- **B5 — Confirmed positions, P-8 explicit, residual fixed.** After this change,
  the specs, agent file, and skill consistently say: state machine is process not
  brain; mental model is the refinable source (never a gate, never hardcoded);
  mechanical conformance is not a good-edit verdict (confidence ladder, never
  "objectively a good edit"); actions inside the approved scope are logged not
  declared. The SKILL.md "comparing actual work to declared scope" line is gone.
- **B6 — Register and archive honest.** After this change, every problems-register
  item reads "handled" with a dated note; the archived design.md carries the
  dated TASK-016 addendum; original history preserved.
- **B7 — Scope held + typecheck.** After this change: `tools/` still exactly
  `probe`/`edit`/`validate`; I1–I5 behavior unchanged; mental-model/ontology
  untouched; the phase machine Phase set unchanged; strict `tsc --noEmit` on the
  plugin exits 0; global ↔ repo mirror sync is clean (only the MIRROR note
  differs); no new material gathered.

## Constraints

- Only the listed files change (global plugin + repo mirror, the two live specs,
  skeleton.md, agent file, SKILL.md, problems-register.md, new working procedure,
  archive addendum). No `tools/` changes; no mental-model/ontology changes; no
  new material.
- Global plugin is authoritative: change `~/.config/opencode/plugins/decision-gate.ts`
  first, then sync the repo mirror and keep the MIRROR header note.
- No new Phase values — the amendment is a governance tool, not a state.
- The archive change is a dated addendum that preserves history — never rewrite
  the archived change as if it always said this.
- Tiny-chunk delegation is mandatory (working procedure); the implementation
  report records the chunk plan, per-chunk budgets, and which chunks ran in
  fresh sessions.