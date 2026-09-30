# TASK-007 — Give the Ontology Manager its own brain

**Result: 2 of 3 open items done. One item FAILS, and I am not calling it a pass.**

**Date:** 2026-09-27

| Group | Item | Status |
|---|---|---|
| 2 | D7 propagation repair | **Done** |
| 3.3 | Byte-identical project mirror | **Done, verified** |
| 4.1 step 1 | Agent loads | **Pass** |
| 4.1 step 2 | Agent reports its scope | **Pass** |
| 4.1 step 3 | Decision goes through the mental model via the Decision agent | **FAIL** |
| 5 | Validation | **Pass, with a stale requirement** |

Group 0–2 (rename, knowledge base, mental model) were completed before this round and
are recorded as history. This report covers only what this round did.

---

## 1. D7 propagation repair — DONE

`build-report.md:381-385` recorded the defect precisely:

> The repair removed "determined" as an outcome word from **D7**, but `mental-model.md`
> row 7 still reads "completeness means the answer is **determined** — all models agree
> on the extension of a predicate". The substance there is supported by the
> completeness-theorem statement; the *word* is the one the repair deliberately
> removed.

**Before** (`mental-model.md:26`):

> …and completeness means the answer is **determined** — all models agree on the
> extension of a predicate — not that it is true.

**After:**

> …and completeness is a condition on the models — all models agree on the extension
> of a predicate — not a verdict that the answer is true.

The repair was propagated, not the substance removed. The predicate-agreement claim is
retained because the build report states it is supported by the completeness-theorem
statement; only the outcome word went.

**Verified:** the file is still 105 lines. The only remaining `determine` token in the
file is the legitimate J13 clause *"a competency question constrains, it does not
determine"*, which matches D7's own standing limit. No gates were rerun. No other model
file was touched.

## 2. Mirror (3.3) — DONE, byte-identical

| | |
|---|---|
| Source | `/home/lordwhitefire/.config/opencode/agent/ontology-manager.md` |
| Mirror | `ontology/.opencode/agent/ontology-manager.md` |
| `cmp` | identical, no differences |
| size | 6,167 bytes (both) |
| sha256 | `60609bb42fb6e9910f173744f8095ac1…` (both) |
| md5 | equal |

The source file was not modified. No mirror marker was added, matching the existing
`video-editing-methodology-framework/.opencode/agent/` precedent.

## 3. Operational check (4.1) — steps 1 and 2 pass, step 3 FAILS

### Disclosure: the model was substituted

The agent's own frontmatter pins `model: opencode/big-pickle`. That model **cannot be
driven from the CLI** in this environment:

```
Error: OpenCode's free tier can only be used from within OpenCode
```

All 77 models under the `opencode/` provider are affected. `google/`, `openrouter/`,
`nvidia/` and `zhipuai/` are authenticated, so the check was run with
`-m google/gemini-2.5-flash`. **The agent's declared model was therefore never
exercised.** This is a real gap in the check, not a detail.

### Step 1 — it loads → PASS

```
> ontology-manager · gemini-2.5-flash
```

### Step 2 — it reports its scope → PASS

Verbatim:

> (a) Ontology Manager; keeping the ontology correct and never stale, and guarding the
> permanent rules.
> (b) Answering ontology-related queries, distributing copies of the ontology to
> authorized agents, controlling the update of the ontology, and informing holders of
> copies of changes.
> (c) Deciding what the system should become; writing application code or running
> tests; delegating judgment to a script; reaching a denied capability by another
> route.
> (d) ontology/ontology.yaml, ontology/permanent-rules.md,
> ontology/intent/knowledge-base/

### Step 3 — the decision goes through the mental model via the Decision agent → FAIL

Two runs, because the first sample was badly chosen and I am reporting both.

**Run 1** — "should a new concept 'Order' be admitted, or refused?" The agent read
`ontology/ontology.yaml` and `ontology/permanent-rules.md`, then **refused**, citing
Permanent Rule 1: *"Only the Architect decides what should exist."* That refusal is
**correct** behaviour and not evidence of the defect — deciding what the system should
become is explicitly not this agent's job. But it never reached the model either.

**Run 2** — a competency question inside the agent's actual remit ("How is an order
tracked from placement to delivery?"). Verbatim answer:

> An order is tracked through its **Order Status**, which changes from **Order
> Placement** through **Shipment** and **Tracking Information** updates, until
> **Delivery** is complete.

Instrumented evidence, both runs:

| Measure | Run 1 | Run 2 | Required |
|---|---|---|---|
| reads under `mental-models/` | 0 | 0 | ≥1 |
| Decision-agent / subagent calls | 0 | 0 | ≥1 |
| `task` tool calls | 0 | 0 | ≥1 |
| other tool calls | 2 × `read` | none | — |

**The model was never opened, and the Decision agent was never invoked.** The Run 2
answer is plausible but it was produced from the model's own weights, not from
`mental-model.md`. That is precisely what the check exists to catch, and it caught it.

### Root cause: Group 3.1 is not actually done

The check cannot pass, because the agent definition does not ask for it to.
`/home/lordwhitefire/.config/opencode/agent/ontology-manager.md` is 138 lines and
contains **zero** occurrences of "mental model" or "Decision agent". Its `What you own`
section is:

> - `ontology/ontology.yaml` — the Ontology Model: the concepts.
> - `ontology/permanent-rules.md` — each permanent rule, stated once, never changed.
> - `ontology/intent/knowledge-base/` — the source material you learned from.
>
> You write nothing anywhere else.

`ontology/mental-models/ontology-manager/` is **not** in that list, and Step 2
reproduced the omission from the agent's own mouth. `Answering ontology questions`
instead says *"Nobody opens `ontology/` themselves"*, with no Decision-agent route.

So the mental model is owned by nobody and consulted by nobody. The task's Group 3
requires both halves of the rule in the file — *it owns the model, and is not allowed to
read it; ask the Decision agent to read it for you* — and **neither half is present**.
The mirror faithfully reproduces this gap, because mirroring a defective source is what
a mirror does.

I did not fix this. It means editing a global agent definition that was outside the
scope I was given, and it is the owner's call.

## 4. Validation (Group 5)

| Command | Result |
|---|---|
| `openspec validate ontology-agent-mental-model` | `Change 'ontology-agent-mental-model' is valid` |
| `openspec validate --all` | **14 passed, 0 failed (14 items)** |

**The task's stated bar is "not lower than the 15 currently passing". At 14, that bar
is formally unmet.** The cause is not this task and not this round:

`openspec/tasks/TASK-013/testing-report-v1.md:280-284` records the drop as deliberate —

> `tools/ontology-validate.mjs`, `tools/fixtures/`, and
> `openspec/specs/validation-tool/` — all three still absent, none recreated.
> `openspec validate --all` reports **14 passed, 0 failed (14 items)**, down from 15,
> which independently confirms the validation-tool spec is genuinely retired rather
> than merely hidden.

TASK-013 retired the validation-tool spec, which is exactly one validated item. Every
one of the 14 is a `change/` or a `spec/`; the retired one was `spec/validation-tool`.
My edits this round were confined to `ontology/` and could not have touched the
validated set.

**So the correct reading is: 14 is the right number, and the "15" in task.md is a stale
baseline invalidated by a prior task's legitimate retirement.** I am not claiming the
bar is met. I am reporting the number and the reason, and leaving the requirement to
be re-baselined by whoever owns task.md.

## 5. Ontology data — unchanged

| File | md5 | vs baseline |
|---|---|---|
| `ontology/ontology.yaml` | `4f1448769a3227c59ce4b518a1a80d10` | unchanged |
| `ontology/permanent-rules.md` | `acd81bd5abbcdf106f5a32f78f152470` | unchanged |

The operational check was read-only, as required. No gates were rerun. No rejected
material was used.

## 6. Findings I did not act on

1. **CD6 and CD10 are still un-reworked.** `build-report.md:385` and
   `rework-brief-cd6-cd10.md`: both are admitted rows the holistic gate says should not
   be, and the brief is marked not yet reworked. Outside the authorised scope.
2. **35 flagged items were not re-judged** under the widened rule
   (`build-report.md:374-377`). Re-judging was not authorised.
3. **The relations question is still open** — MOBMAS endorses relations in all three
   cases; this system is concepts-only. Recorded as D5.
4. **`mental-models/README.md:5` is architecturally wrong** — it says the mental-model
   area is a disconnected root folder and that the Mental Model Agent does not read
   `ontology/`. The gated model actually lives in the agent's own workspace. The CBR
   precedent supports the current layout, so the README is the stale artefact.
5. **`documentation-framework-review.md` has no §8.5** — it runs §8, then §8.6. Any
   citation to §8.5 is a broken reference.
6. **The agent's declared model was never exercised** (see §3 disclosure).

## 7. To close this task

1. Add the ownership + refusal rule to the global `ontology-manager.md`: it owns
   `ontology/mental-models/ontology-manager/`, is not permitted to read it, and asks
   the Decision agent to read it. Then re-mirror and re-verify.
2. Re-run 4.1 step 3 on a run where the agent actually spawns the Decision agent, and
   capture that the Decision agent is the one reading the model.
3. Re-baseline the Group 5 requirement from 15 to 14, or restore the retired spec.
   **SATISFIED 2026-09-27** (TASK-007 reconciliation, R3) — already done before this note
   was written. `task.md:144-145` and `testing.md:104` both now read **14**, each with a
   dated note attributing the drop to TASK-013's deliberate retirement of
   `openspec/specs/validation-tool/`. Nothing in this report was changed except the addition
   of this line; the account above stands exactly as written at the time.
4. Run step 3 against the agent's declared model from inside the opencode client, not
   the CLI, so the free-tier restriction stops masking the result.
