# framework/artifacts.md — runtime artifact templates

The framework distinguishes two kinds of artifacts (see `skeleton.md` — Artifacts):

- **Framework documents (kind 1)** — stable, per-framework documents that change rarely.
  This file, `skeleton.md`, `editing-core.md`, the intent brain, and the `video-ffmpeg` /
  `video-remotion` engine-reference skills are kind 1.
- **Runtime artifacts (kind 2)** — per-edit documents an agent produces. These are the
  **empty forms** defined here.

This file defines the **templates** for the runtime artifacts. The templates are the stable
forms; the per-edit instances (one edit plan, one validation report, one decision record
per decision cycle, and one work log per finished edit — plus, for edits that start from
raw footage, one shot list) are filled in and persisted **alongside the edited output**.
Per the process lifecycle, an edit is not finished without a passing validation, and its
validation report must exist.

---

## Shot list template

A raw-footage edit is accompanied by a **shot list** — the discovered shots, in time
order, with their labels and the brain element that informed each discovery or labeling
decision. It is the artifact the discovery stage produces and the edit plan operates on.
Pre-cut inputs with usable shot boundaries need no shot list. Use this template:

```text
# Shot list

Shot <n>: <time span — in → out>
- Labels
  - content: <what is in this shot>
  - quality: <technical/quality flags>
  - editorial: <status — e.g. keeper / suspect / filler>
- Informed by (brain element): <a knowledge-base material, ontology concept, or
  mental-model pattern that informed the discovery/labeling decision — name it and link
  to it>
```

**Fields required by the framework:**
- **time span** — each shot's start and end position in the footage.
- **labels** — per-shot content, quality, and editorial status.
- **informed by (brain element)** — which knowledge-base material, ontology concept, or
  mental-model pattern informed the discovery or labeling decision, with a link to it.

## Edit plan template

Every finished edit is accompanied by an **edit plan** that records what was built and
*why*. It is the observable, persistent record of how the agent moved around the intent
brain. Use this template:

```text
# Edit plan

## What was built
- <Describe the assembled edit: the beats/sequences, the material and added elements,
  and the final arrangement.>

## Decisions and the intent brain elements that informed them
For each significant decision:
- Decision: <what was decided>
- Informed by (intent-brain element): <a mental-model pattern, an ontology concept, or a
  knowledge-base material that informed this decision — name it and link to it>
- Why: <why this was chosen>

## Technique used
- Technique: <which editing technique was used, if any>
- Why: <why this technique was right for this edit>

## Sacrifices
- <What was given up or traded off, and why. If none, say so.>
```

**Fields required by the framework:**
- **what was built** — the assembled edit.
- **intent-brain elements informed (per decision)** — which mental-model pattern, ontology
  concept, or knowledge-base material informed each decision, with a link to it.
- **technique** — which technique was used and why.
- **sacrifices** — what was traded off and why.

## Validation report template

Every finished edit is accompanied by a **validation report** that records what was checked
and the verdicts. It is what proves the edit passed the validate stage. Use this template:

```text
# Validation report

| Check | Observed value | Pass/Fail | Verdict |
| ----- | -------------- | --------- | ------- |
| <the mechanical invariant checked> | <the observed value> | <PASS / FAIL> | <ok / specific feedback> |
| ... | ... | ... | ... |

## Overall verdict
- <PASS — the edit is within the framework / FAIL — the edit is outside the framework and
  was not accepted.>
```

**Fields required by the framework:**
- **per check** — the mechanical invariant checked, the **observed value**, **pass/fail**,
  and a **verdict** (with specific feedback naming the invariant and the violation on any
  fail).
- **overall verdict** — whether the edit passed (within the framework) or failed (outside
  the framework).

Per the process lifecycle, only a report whose overall verdict is **PASS** marks the edit
finished. A FAIL means the edit iterates (revise and re-validate) or an explicit exception
is recorded.

## Decision record template

Every decision the agent makes about the edit — before any action that changes the edit —
runs through the decision sub-lifecycle (AWAITING DECISION → EVALUATING DECISION (PDP) →
ACTING (PEP) → EVALUATING WORK (judges) → CLOSED, see `skeleton.md` — Process). Each cycle
leaves a **decision record** — what was declared, why, what informed it, and the cycle's
state history. It is the audit trail of the decision. Use this template:

```text
# Decision record

- **decision ID**: <unique per cycle, e.g. dec-001>
- **scope**: <the action(s) the agent intends to take — what tool calls this decision covers>
- **goal**: <what the action is for>
- **reason**: <why this action, in the agent's own words>
- **informed by (brain element — cited for the judge)**: <the mental-model patterns /
  ontology concepts the decision sub-agent cited — each resolved against the brain by
  the PDP, name and link it; this is the judge's basis>
- **state transitions**:
  - AWAITING DECISION — <timestamp>
  - EVALUATING DECISION — <timestamp> — verdict: <APPROVED / REJECTED> <reason on reject>
  - ACTING — <timestamp>
  - EVALUATING WORK — <timestamp> — comparison: <PASS / FAIL: the mismatch, if any>
  - CLOSED — <timestamp>
- **judge verdicts** (only when a disagreement or failure occurred):
  - <judge 1 verdict — how declared scope compares to the actual work log>
  - <judge 2 verdict>
  - <judge 3 verdict>
- **user decision** (only on judge disagreement or comparison failure):
  - <continue as-is / revise / discard — the user's ruling, recorded verbatim or as decided>
```

**Fields required by the framework:**
- **decision ID** — unique per cycle.
- **scope** — the action(s) the agent intends to take.
- **goal** — what the action is for.
- **reason** — why this action, in the agent's own words.
- **informed by** — the mental-model patterns / ontology concepts the decision sub-agent
  cited — resolved against the brain by the PDP; the judge's basis.
- **state transitions** — each state with a timestamp and, where applicable, a verdict
  (the PDP verdict, the comparison verdict), so the record itself is the audit trail.
- **judge verdicts / user decision** — required when a judge disagreement or comparison
  failure occurred.

## Work log template

Alongside the decision records, the framework requires the **work log** — the
machine-recorded evidence of what tool calls actually happened, in order, each tagged with
the decision that covered it. It is what the comparison check and the judges compare
against the declared scope; it is NOT the agent's written account of what it did. Every
tool call that changes the edit is recorded here, under its decision tag. Use this
template:

```text
# Work log

| # | Timestamp | Decision ID | Tool | Arguments | Outcome |
| - | --------- | ----------- | ---- | --------- | ------- |
| 1 | <time> | dec-001 | video-edit | trim --input ... --output ... --start 3.0 --duration 2.5 | exit 0 |
| 2 | <time> | dec-001 | video-edit | concat --inputs ... --output final.mp4 | exit 0 |
```

**Fields required by the framework:**
- **decision ID** — the tag of the decision that covered the call.
- **tool and arguments** — exactly what was invoked.
- **timestamp** — when the call happened.
- **outcome** — the result (exit code), recorded from the call, not from a retelling.

The work log is written by the enforcement point at the tool boundary (see
`skeleton.md` — Rules, I6+ family) as each permitted call runs; the agent does not compose
it after the fact.
