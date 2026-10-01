# framework/skeleton.md — the six parts of the framework

This document is the skeleton of the video editing methodology framework (the framework
layer, LAYER 1 in the manifest). It names the six parts of the container, defines what
each is for, and records **which construction material shaped each part**.

The governing constraint repeats here so it cannot be missed: **this layer is the
container, not an instruction manual.** It contains no craft guidance and no tool syntax.
The editing-priority understanding is housed as intent material in the intent layer; this
skeleton points at it, it does not command it.

---

## The six parts

The framework's skeleton has six parts. They are:

1. **Principles** — the foundational understanding the framework rests on.
2. **Building blocks** — the vocabulary the framework operates on.
3. **Rules** — the constraints of the framework.
4. **Process** — the ordered lifecycle of an edit.
5. **Artifacts** — the documents the framework produces and requires.
6. **Validation** — the deterministic edges that bound the framework.

Each part below states what it is and which construction material shaped it.

---

> **Awareness layer above both mental models — the workspace entry file.** Above the
> framework's general mental model and any workspace's declared domain mental model sits
> the workspace entry file — a consumer workspace's `ENTRY.md` at its root, when the owner
> has approved one: the owner's short, dated notes for that workspace plus an identity
> line, not a catalogue of mechanisms. **The framework workspace has no entry file** —
> `methodology/manifest.md` is the framework's own document, a different thing. It is an
> awareness layer, not a governance layer; the mechanism is defined in
> `openspec/working-procedures/workspace-entry-file.md`.

---

## 1. Principles

**What it is.** The foundational understanding the framework is built on. The central
principle is: *video editing is not deterministic.* There is no machine-checkable
definition of a correct edit. Therefore the framework houses intent and binds it with
mechanical edges, rather than certifying quality. This principle is why the framework is a
container, why validation judges only mechanical brokenness, and why craft knowledge lives
in the intent layer rather than here.

**Construction material.** The **purpose & scope** component of Gregor & Jones, *The
Anatomy of a Design Theory*: a design theory (here, a framework) must state its purpose
(the intent of video editing, housed and bound) and its scope (what it applies to). The
same purpose-and-scope move governs the manifest's "when it applies and when it does not."
Also shaped by **HowToFramework's** guidance that a framework begins by clarifying the
problem it solves before shaping its parts.

> Note: the editing-priority understanding (e.g. an expert's ordering of what matters in
> an edit) is **housed as intent material** in the intent layer. This skeleton points at it
> through the brain (mental model → ontology → knowledge base); it does not restate it here.
> The framework does not command priorities; it houses them.

## 2. Building blocks

**What it is.** The shared vocabulary the framework operates on — the named units an agent
and the validation both use so they mean the same thing. The building blocks are defined
plainly in `editing-core.md`; the three primary ones are **shot**, **beat**, and
**sequence**. This skeleton names the idea of the vocabulary without redefining it.

**Construction material.** The **constructs** component of Gregor & Jones (the concepts a
design theory uses) and, more operationally, **Uschold & King, *Towards a Methodology for
Building Ontologies*** — whose steps (clarify purpose, capture concepts, code, integrate,
evaluate, document) are the procedure used to build the building-block vocabulary. The same
Uschold & King method is the one the user's ontology/orchestrator agent follows to build
the intent ontology from the knowledge base.

## 3. Rules

**What it is.** The framework's rules come in two kinds, and the distinction is what keeps
the framework from drifting into an instruction manual:

- **Deterministic mechanical invariants** — the **only** enforced rules. They are
  objectively verifiable brokenness: a clip shorter than its voiceover, an element scheduled
  outside its window, a gap with no visual, a zero-duration or zero-opacity element, a
  missing asset, or a tool call made without an open, approved decision. These are the rules
  that can stop an edit.
- **Craft guidance** — comes *exclusively* from the housed intent materials, the ontology,
  and the mental model. It lives in the intent layer and **never gates**: no edit is ever
  rejected for deviating from craft guidance.

The deterministic invariants form two enforced families:

- **I1–I5 — edit-output invariants** — the original five, checked by `video-validate`
  against the assembled edit (audio fits its visual window, elements inside their windows,
  no gap without visual, no dead elements, assets load).
- **I6+ — decision-tag invariants** — the decision-governance family: *a tool call is only
  valid if tagged with an open, approved decision ID that covers it.* It is checked at the
  tool boundary, not by trusting the agent's self-report, in the same enforcement style as
  I1–I5.

Two positions keep these constraints in their right place. The state machine is process,
never judgment: it locates the agent in the decision and states what is allowed next — it
never decides whether an edit is good. And the mental model is the refinable source of
editing judgment — never a gate, never a hardcoded rulebook; when judgment falls short of
intent, the gap is fixed by refining the mental model, not by adding a rule.

**Construction material.** The **principles of form and function** component of Gregor &
Jones (how the framework is put together and how it behaves). The two-kind split is the
critical **adaption of the OpenSpec specimen**: OpenSpec content is machine-validatable, so
OpenSpec can enforce content-level rules; the intent here is **not** machine-validatable, so
the only enforced rules are the mechanical ones. Gregor & Jones's **testable propositions**
component also shapes this part: the enforced rules are stated so they can be checked
deterministically. The I6+ family — the enforced rule that an action proceeds only past a
state recorded by a check — is shaped by **TrustGate / PolicyCheckpoint
(`trustgate-policycheckpoint-agentmesh.md`)**: a gate node that evaluates a condition,
writes its verdict (score, reason, decision ID, timestamp) into recorded state, and routes
a failure to a halt, so nothing proceeds past the gate unrecorded.

## 4. Process

**What it is.** The ordered lifecycle an edit follows: **plan → assemble → validate →
iterate**. The process is followed in order, and an edit is not finished until it passes
validation. Each stage is defined in one line in `editing-core.md`.

Inside Plan and Assemble, every decision the agent makes about the edit runs through its
own **decision sub-lifecycle** — the governance mechanism designed in
`decision-governance-enforcement design.md` (D1). It is the enforcement architecture that
`raw-footage-shot-discovery` design.md **D9** recorded as the event-gate mechanism that
closes Gaps 25/26 — *this is that mechanism, implemented*. Its phase machine is
`idle → decision_declared → approved → acting → evaluating → closed → idle`; the
evaluation step (the judges' mental-model evaluation, or the user's ruling after a judge
disagreement) sits between ACTING and CLOSED and must pass before the cycle closes.
Displayed as:

```
AWAITING DECISION → EVALUATING DECISION (PDP) → ACTING (PEP) → EVALUATING WORK (judges) → CLOSED
```

Plan contains the decision cycles that declare and approve the edit plan's decisions;
Assemble contains the cycles that declare and approve every edit operation. The outer
process order is unchanged, and an edit is still not finished without a passing
`video-validate` run (I1–I5).

Three positions govern how declaration and scope relate. The decision declaration is the
intended objective — what the agent means to accomplish; the scope is the boundary derived
from it, specced mechanically for the gate. A declaration is not a prediction of every
action: discovery performed inside the approved scope stays legal and never needs its own
declaration. Discovering work beyond the current scope mid-acting is not failure; the
agent records it in the work log and amends the scope through the `decide_amend`
governance tool — an amended scope, scope_spec, and reason, re-approved by the same PDP
shape check, the phase staying ACTING — and the conformance check then checks the latest
approved scope; an un-approved scope break stays out of scope. Actions inside the approved
scope are logged, not declared; a new decision is reserved for a meaningful change of
intent.

**Construction material.** The **principles of form and function** component of Gregor &
Jones, and **HowToFramework's** recurring step of defining the ordered way a framework's
product comes together. The final "validate before done" requirement mirrors **DIRECT's**
precedent (from a later intent-layer material): a rejecting validator that catches the
mechanical class is normal — reject-and-fix is part of the lifecycle, not a failure of it.
The decision sub-lifecycle's ability to hold, persist, and resume state between steps —
an inspected, approved decision resumes as ACTING without loss — is shaped by
**LangGraph checkpointers (`langgraph-checkpointers-docs.md`)**: graph state snapshotted
at every step, enabling human-in-the-loop inspect/interrupt/approve and fault tolerance —
the machine-recorded precondition that a gate verdict is never lost.

## 5. Artifacts

**What it is.** The framework distinguishes two kinds of artifacts:

- **Framework documents (kind 1)** — the stable, per-framework documents: this skeleton,
  the vocabulary (`editing-core.md`), the artifact templates (`artifacts.md`), the housed
  intent brain, and the engine-reference skills (`video-ffmpeg`, `video-remotion`).
  They change rarely.
- **Runtime artifacts (kind 2)** — the per-edit documents an agent produces: the **edit
  plan**, the **validation report**, and — for the decisions the agent made along the way —
  the **decision record** and the **work log**. They change every edit and are persisted
  alongside the edited output as the source of truth for what was planned, decided,
  declared, and actually done.

**Construction material.** The **artifact mutability** component of Gregor & Jones — the
design theory distinguishes the *artifact* (the framework itself and its stable artifacts)
from *artifact instantiations* (the runtime instances). This is exactly the kind-1/kind-2
split. The **expository scope** component of Gregor & Jones also shapes this part: the
framework documents state their own boundaries and relationships so another reader or agent
can consume them. The two governance artifacts' record shapes are shaped by **W3C PROV-O
(`w3c-prov-o.md`)** — the Entity/Activity/Agent provenance model for "who did what with
what, when" — and **IEEE 1849 XES (`ieee-xes-event-logs.md`)** — the XML standard for
ordered, machine-checkable event logs with extension-defined semantics.

## 6. Validation

**What it is.** Validation is the deterministic edge of the framework. It checks a finished
edit against the **mechanical invariants** with deterministic, machine-runnable tools, and
rejects only output that is objectively broken or has left the framework — with specific
feedback (which invariant failed, where, and how). It **never judges** whether an edit is
good; judgment belongs to the agent, based on the intent it gleaned. The ontology and
mental model are **not** part of the deterministic enforced checks; the one place alignment
with them is judged is the judges' evaluation step, which must pass before a decision cycle
closes.

Alongside the edit-output checks (I1–I5), validation carries a **decision-governance
conformance check** — a deterministic, informational aid designed in
`decision-governance-enforcement design.md`: does the **work log** (the machine-recorded
actual tool calls, each with its decision tag, arguments, timestamp, and outcome) match the
**latest approved scope** — the original scope or the most recent amendment? Same shape as
I1–I5: pass/fail, no craft judgment. An amended scope is therefore not an automatic
violation: the check runs against the latest approved scope, and entries taken before an
amendment are judged against the scope then in force. A mismatch — work outside the
approved scope, or declared actions absent from the work log — yields a FAIL naming the
mismatch, and the extra work is **not** silently accepted; it routes to a new decision
cycle or is raised to the user. This check is a mechanical aid —
**not** the work evaluation and **not** a substitute for the judges: its PASS/FAIL neither
opens nor closes a cycle.

The **evaluation** of the work is the judging step that sits between ACTING and CLOSED
(Process part 4). It is not a deterministic check. The three judges evaluate whether the
work aligns with the framework's mental model — using the decision record, the work log,
and the work report — and it MUST pass before the cycle reaches CLOSED. The framework
records engineering guidance (not a new rule) for keeping the judging step itself
trustworthy: the framework SHALL require **all three judges to agree** for the evaluation
to pass; the user is called **only** when the judges disagree, and the user's ruling passes
evaluation so the cycle may close. A judge's verdict is never treated as infallible.

Three further positions sit on this validation edge. Each judge records, with its verdict,
the evidence it used — the decision record, the work log, the work report, or the actual
edit, with a citation — and the mental-model basis of the verdict; verdicts are part of the
decision record and are never infallible. Mechanical conformance never means a good edit:
correspondence to scope builds a confidence ladder — properly scoped; work matches the
declared intention; work is supported by the mental model; the judges found it consistent
— and the framework never claims "objectively a good edit." Failure observations —
repeated user rulings overturning the judges, or a real-world result exposing a wrong
pattern — route to analysis and a proposed mental-model refinement via the working
procedure `openspec/working-procedures/mental-model-refinement.md`, never to a new
guardrail; the framework does not edit the mental model itself, it proposes refinements to
the mental-model agent.

**Construction material.** The **testable propositions** and **justificatory knowledge**
components of Gregor & Jones (the framework's claims must be testable, and those tests are
the validation). The **adaption of the OpenSpec specimen** is decisive here again: OpenSpec
validates content mechanically because it is machine-readable; the intent here is not, so
validation stays mechanical only. The mechanical edge that rejects rather than scores is
grounded in **DIRECT's** rejecting-validator implementation. The validation mechanism
itself (gather → probe → check structure → check invariants → verdict) is described in the
`validation/` folder filled by the tools task. The comparison check — declared-process vs
actual-trace — is shaped by **conformance checking
(`conformance-checking-appian.md`)**: comparing the discovered model (from event logs)
against the reference model and flagging extra, missed, or wrong-order steps. The judging
step's reliability guidance is shaped by the judge-bias and prover-verifier materials:
**`llm-as-a-judge-zheng.md`** and **`llm-as-a-judge-survey.md`** (known judge biases —
position, verbosity, self-enhancement — and their mitigations),
**`prover-verifier-games-kirchner.md`** and **`checkable-answers-prover-verifier-anil.md`**
(separating generation from verification and keeping the check cheap and mechanical),
**`selfcheckgpt-manakul.md`** (consistency-based checks as a no-external-KB probe),
**`constitutional-ai-bai.md`** (rules-checkable constraints as a self-check surface),
**`ai-safety-via-debate-irving.md`** (adversarial consultation), and the **Fresh Eyes
pattern (`fresh-eyes-pattern-nikiforovall.md`)** (a separate, dedicated-context reviewer —
the shape of independent judges). These materials inform the judges' reliability notes;
judging is never treated as infallible, which is why disagreement escalates to the user.

---

## Construction record — and evaluation

This section records **how the framework was built** from the Group 1 framework-construction
materials, and **how it was evaluated** against them. This is the design.md D2 requirement.

### Construction method

The framework layer was built by composing an explicit design-theory/ontology/framework
method, drawn from:

- **Gregor & Jones, *The Anatomy of a Design Theory*** — supplied the anatomy: purpose &
  scope, constructs, principles of form & function, artifact mutability, testable
  propositions, justificatory knowledge, expository scope. Each of the six parts above maps
  onto one or more of these components (`#1` purpose & scope; `#2` constructs; `#3`&`#4`
  principles of form & function; `#5` artifact mutability; `#6` testable propositions).
- **Uschold & King, *Towards a Methodology for Building Ontologies*** — supplied the
  procedure for the building-block vocabulary (clarify purpose, capture concepts, code,
  integrate, evaluate, document) and is reused by the ontology task for the intent ontology.
- **Beeler, *Designing Frameworks with Clarity*** — governed how the documents are shaped:
  each layer and each part states its job plainly and keeps to it, so a reader never has to
  guess where craft ends and mechanics begin.
- **Think Insights, Framework vs Methodology** — distinguished the framework (a structure
  for thinking/housing) from a methodology (a how-to procedure), keeping the container from
  becoming an instruction manual.
- **HowToFramework, How to Build a Framework: 7 Steps** — supplied the ordering: clarify
  the problem (principles), define the parts (skeleton), define how they work together
  (process/validation).
- **OpenSpec (working specimen)** — the concrete example of "a framework that houses
  content and validates it." Used with the **critical adaption**: OpenSpec content is
  machine-validatable, so OpenSpec can gate on content; the intent here is not machine-
  validatable, so validation is limited to mechanical edges and never reaches craft.

### Evaluation against the construction materials

The framework was checked against each material before acceptance:

- **Purpose & scope stated?** Yes — the manifest states what the framework is and when it
  does/does not apply (`framework #1`, manifest Scope).
- **Constructs defined?** Yes — shot, beat, sequence are the building blocks, defined in
  `editing-core.md` and shared with validation (`framework #2`).
- **Principles of form & function coherent?** Yes — the two-kind Rules split (mechanical
  invariants vs craft guidance) is stated and mirrored by the actual separation of layers;
  the process lifecycle is ordered and validation-gated (`framework #3`, `#4`).
- **Artifact mutability honored?** Yes — kind-1 framework documents vs kind-2 runtime
  artifacts are distinct; runtime artifacts are per-edit and persisted (`framework #5`).
- **Testable propositions / justificatory knowledge present?** Yes — the only enforced rules
  are mechanical invariants, stated so they can be checked deterministically; validation is
  machine-runnable and its grounds (mechanical only) are justified by the OpenSpec
  adaption and the DIRECT precedent (`framework #6`).
- **Expository scope clear?** Yes — every layer and every part states its own job and its
  relationship to the rest, so another reader or agent can consume the framework.
- **Ontology-building method applied?** Yes — Uschold & King's steps are applied to the
  building-block vocabulary here and reused for the intent ontology on hand-off.
- **Framework-vs-methodology kept separate?** Yes — the container houses and structures;
  it does not instruct how to edit.

### Result

The framework layer is constructed with an explicit method and passes the evaluation above.
It is deliberately empty of craft and of tool knowledge — those live in the intent layer
and the `video-ffmpeg` / `video-remotion` reference skills — so this skeleton can point at
them rather than command them.
