# Working procedure — decision sub-agent

## What this is

A **decision sub-agent** is a non-edit-capable artifact-writer the acting agent
consults for the methodology, and the **only reader of the brain**. The
methodology (what to change, where, how much, when to stop) is decided against
the intent brain (mental model → ontology → knowledge base, universal
three-part format) and returned as a **decision document**. The acting agent
stops thinking/deciding on craft itself and just executes within the declared
scope. This is the core of "consult, don't decide."

Agent file: `/home/lordwhitefire/video-editing-methodology-framework/.opencode/agent/decision-subagent.md`
(non-edit-capable artifact-writer: `edit: deny`, `write: allow` only for its own
thinking artifacts with the `artifact_writer: true` marker in its description —
the decision gate classifies it non-edit-capable, so it is spawnable before and
during a decision without tripping the spawn gate, and it is never
edit-capable).

## The reader split

The acting agent is **hard-blocked from declared brain paths**: reads and
writes into a workspace's declared brain (its `.opencode/domain-brain.json`
paths) are refused at the tool boundary in every phase — in the framework
workspace and in any consumer workspace alike. The **decision sub-agent is the
only reader**. Two kinds of dispatch cover that reading:

1. **Scout dispatch (T0)** — find whether the current workspace has a brain.
   The acting agent spawns the decider with a scout request naming the
   workspace, before any edit work. The decider searches the workspace, **in
   any folder**, for brain material — one or more of the universal three parts
   (mental model, ontology, knowledge base; a workspace may declare a subset,
   none needs a fixed location). If found, the decider writes the declaration
   itself to `.opencode/domain-brain.json`. If none, the decider says **"no
   brain found"** and writes nothing and proceeds.
2. **Craft dispatch** — decide the methodology for one edit. The acting agent
   hands over the **whole package** (skill, procedures, materials, probing
   results, plan) and asks "what is your decision?". The decider navigates the
   workspace's declared domain brain first when one exists, then the framework
   brain, reasons with the domain layer as the authority (domain rule wins on
   conflict), and returns the decision document. This is the normal consult
   flow below.

## When to consult

- **Before every decision declaration.** The decision that a declaration
  carries (scope, goal, reason, informed_by) is the sub-agent's decision, not
  the acting agent's recollection of craft.
- **At Plan.** The edit plan's craft content comes from the sub-agent's
  decision document.
- **Whenever you catch yourself about to reason about craft.** If you notice
  yourself choosing technique A over B, weighing trade-offs, or judging what
  looks right — stop, delegate the thinking, and wait for the returned
  decision.

## What to send

The **whole package** (the sub-agent navigates the brain itself; just-in-time
context, but the full picture it needs to decide):

1. **The dispatch kind + the package** — a craft dispatch (the skill, the
   procedure steps, the source materials, the probing results, the master plan,
   the planned edit, the current situation — plus the workspace) or a scout
   request ("scout this workspace for a brain" + the workspace).
2. **The question** — one question: "this is the skill, what the owner said,
   the videos/sounds/analysis — what is your decision?"

Do not send the whole corpus or the whole decision record. The package is what
the sub-agent decides from; a single partial observation is not enough to decide
the methodology.

## What comes back

The **decision document** — short, in plain words:

- **Domain consulted** — the workspace's declared domain elements consulted,
  each named and cited.
- **Decision / methodology** — what the edit should be (what to change, where,
  how much, when to stop); the concrete steps that execute it.
- **Brain elements** — the mental-model patterns / ontology concepts /
  knowledge-base materials that informed it, each named and cited. These
  become the acting agent's `informed_by` in the declaration. (On a scout
  dispatch, the return is the declaration data instead.)
- **Precedence** — when the domain won a conflict, said explicitly: "Domain
  rule X wins over framework pattern Y because …"; when both agree, "both
  cited"; when the domain has no rule, "framework brain fills the gap".
- **Contradictions** — anything in the observation or the plan that conflicts
  with the mental model, or "none".
- **Request for more** — when the package is not enough to decide, the
  sub-agent names what more probing/analysis it needs; the acting agent
  provides it and re-presents the package, looping until the sub-agent
  answers. If even then the brain does not support a judgment, it returns
  "not enough information" rather than guess, and the acting agent asks the
  user.

## The executing-agent rule

The acting agent **executes the returned decision** within the declared scope;
it does **not** re-derive it. Craft was decided once — by the sub-agent. If the
acting agent disagrees with the sub-agent's decision, it is **raised to the
user**, not silently overridden. Verification while acting is read-only
checking against the declared scope, not re-deciding the craft. The acting
agent never opens a brain path to check a citation, and never invents one — if
a citation is missing from the returned document, it asks the decider again.

## Why this fixes the bloated worklog

The acting agent's work log bloats because verification and consultation
(reading the brain, comparing, re-checking the plan) happen *inside* the
decision cycle's own session — dec-007 was 50/71 bash entries, dec-008 76/88 —
and `decide_compare` flags those read-only consultations when they drift
outside the declared scope tokens (dec-007: 6 pre-amendment flags, dec-008:
28), forcing scope amendments just to keep checking.

With a decision sub-agent, that verification/consultation lifetime moves into
the **non-edit-capable sub-agent's session**, not the acting agent's. The
acting agent's work log holds execution entries; its scope holds; the thinking
that used to bloat the cycle is done by a reader that is never gated and never
edit-capable.

## Never

- The sub-agent never edits, never runs media tools, never opens or drives a
  decision cycle, and never executes the decisions it returns. Its only writes
  are its own thinking artifacts — the declaration file (scout) and the
  decision document (craft). Reader and reasoner only.
- The acting agent never does craft-reasoning itself and never reads the brain
  itself — but the framework lifecycle (gather → consult decision sub-agent →
  declare → act → judges → closed) is unchanged. The sub-agent feeds the
  declaration; it does not replace the lifecycle.