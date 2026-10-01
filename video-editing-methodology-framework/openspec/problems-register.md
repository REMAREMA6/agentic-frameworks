# Problems Register — architecture open questions

Status: living document. Records problems the architecture must explicitly
account for, and whether each is already handled, decided, or still open.
Updated 2026-09-13.

**UPDATE 2026-09-13:** per the owner, all items (P-1..P-8) are now in active
work — being dealt with in the current architecture pass, not just recorded.

**UPDATE 2026-09-13 (TASK-016):** all eight items are handled — plugin (decide_amend scope-change tool, judges' evidence trail), methodology/agent specs, skeleton, agent definition, skill, and the new mental-model-refinement working procedure.

---

## How to read this register

Each entry states the problem, why it matters, and its disposition:

- **Handled** — the architecture already accounts for this (no action, or only
  confirmation).
- **In work** — being dealt with now (the current pass; all items as of
  2026-09-13).
- **Decide later** — acknowledged, deliberately deferred; revisit when the
  relevant capability is built.

The register is indexed from `openspec/tasks-registry.md` — open-work entries
for register items live there.

---

## P-1 — Declaration vs Scope: two different things, one record (handled 2026-09-13 TASK-016)

**Problem.** The decision record today carries the scope twice: the declared
intention in words ("assemble the opening sequence from these shots") and the
machine-readable `scope_spec` (the tool + allowed-args tokens the gate actually
checks). The architecture never explains how those two relate, so readers can
mistake the mechanical scope for the whole intention.

**Why it matters.** Declaration is *what I intend to accomplish*; scope is
*the boundaries within which I may accomplish it*. If they blur, either the
agent is trapped by a literal token list (the "declaration as cage" failure)
or the mechanical check becomes meaningless.

**Disposition: handled (2026-09-13 TASK-016).** Write the relationship explicitly: the declaration
is the intended objective; the scope (specced mechanically for the gate) is the
boundary derived from it. Declaration is not a prediction of every action — it
is the intent that establishes the boundary. Discovery of new work stays legal
as long as it remains inside the approved scope.

---

## P-2 — Scope changes: discovery must not be treated as failure (handled 2026-09-13 TASK-016)

**Problem.** During an approved decision the agent can discover something it
could not reasonably know beforehand — a declared shot is unusable, another
shot is required. Today there are only two outcomes: the new work is inside the
declared scope (fine), or it is outside (mechanical comparison FAIL → new cycle
or raised to user). There is no "expand the boundary and continue" path.

**Why it matters.** Editing is exploratory. Without a scope-change path, the
architecture either traps the agent inside an obsolete declaration or pushes it
to silently change the objective — both wrong.

**Disposition: handled (2026-09-13 TASK-016).** Scope change/expansion should be a
procedural step, not a new plugin state: record the change in the work log, make
a small amendment (re-declaration of the adjusted scope) that is approved, then
continue. The state machine stays thin (P-5); the deterministic check keeps
meaning what it says because scope was re-established before continuing.

---

## P-3 — Judges' evidence trail (handled 2026-09-13 TASK-016)

**Problem.** A judge's verdict is currently a PASS string; nothing requires the
judge to record what evidence it looked at (decision record, work log, report,
actual edit) and why it reached the verdict.

**Why it matters.** Without the trail, "three judges say PASS" can create the
appearance of confidence without auditable confidence — the record shows the
verdict but not the reasoning.

**Disposition: handled (2026-09-13 TASK-016).** Each judge's verdict must cite the evidence used (decision
record, work log, report, actual edit) and the mental-model basis for the
judgment. Verdict schema + workflow refinement.

---

## P-4 — Mental-model feedback loop (handled 2026-09-13 TASK-016)

**Problem.** User rulings overturn judges; real-world results can show a mental
model pattern is wrong. Nothing today feeds those observations back into the
mental model — the architecture's only reaction to failure is more process.

**Why it matters.** The mental model is the source of editing judgment and must
stay refinable (P-6). The intended path is: observed failure → analysis →
mental-model refinement — not: observed failure → add another guardrail.

**Disposition: handled (2026-09-13 TASK-016).** Build the mechanism: observed failure → analysis →
mental-model refinement — not: observed failure → add another guardrail. User
rulings are already recorded; wire them (and real-world result observations) as
the raw material for refinement.

---

## P-5 — The state machine must not become the brain (handled 2026-09-13 TASK-016)

**Problem.** The state machine could grow to own editing judgment.

**Why it matters.** The machine's job is process: *where is the agent in the
decision, and what is allowed next?* Judgment — is this a good edit — belongs to
the mental model and the judges. If the machine starts judging, the architecture
hardcodes editing quality into rules it can never refine.

**Disposition: handled (2026-09-13 TASK-016).** TASK-015 corrected this: the deterministic comparison
is an informational conformance aid, never the work-evaluator; judges evaluate
against the mental model. The recorded lifecycle treats evaluation as its own
step between acting and closed. Confirm-sections in `openspec/specs/` and the
plugin describe exactly this separation — confirm they all read that way and fix
any that don't.

---

## P-6 — Mental model as source of judgment, not hardcoded rules (handled 2026-09-13 TASK-016)

**Problem.** The architecture could drift toward thousands of hardcoded editing
rules.

**Why it matters.** Editing knowledge should flow: mental model → agent
decisions → judges evaluate against the mental model. When something is missing
or wrong, the response is *refine the mental model*, not add another rule.

**Disposition: handled (2026-09-13 TASK-016).** This is the framework's design: patterns extracted
into the mental model, methodology refined over time. The problem register
exists partly to protect this — see P-4 for the refinement path. Confirm the
specs state the mental model as the refinable source, not hardcoded rulebook.

---

## P-7 — Mechanical conformance ≠ good edit (handled 2026-09-13 TASK-016)

**Problem.** "Did the agent do what it said?" and "Was what it did a good
editing decision?" are different questions.

**Why it matters.** The first is checkable mechanically; the second requires the
mental model plus judges. Merging them makes the architecture claim to
mathematically prove an edit is good — which it cannot. The architecture should
establish increasing confidence (properly scoped; work matches declared
intention; supported by the mental model; judges found it consistent) — never
"objectively a good edit."

**Disposition: handled (2026-09-13 TASK-016).** TASK-015 separates the deterministic check from the
judging step, and the specs describe the comparison as informational only.
Confirm the specs never claim mechanical proof of a good edit; state the
confidence ladder (properly scoped; work matches declared intention; supported
by the mental model; judges found it consistent) — never "objectively a good
edit."

---

## P-8 — Not every action needs a decision (handled 2026-09-13 TASK-016)

**Problem.** If every tiny action required a declaration, the system becomes
absurd.

**Why it matters.** The decision system captures *meaningful intent*; the work
log captures ordinary actions performed while carrying out an approved decision.
Failing to state this invites over-declaration (the cage again, P-1).

**Disposition: handled (2026-09-13 TASK-016).** Actions inside the approved
scope are logged, not declared. A new decision is for a meaningful change of
intent (see P-2 for the boundary change path), never per keystroke.