# TASK-013 — Retire the name "Orchestrator"

**Your report goes to:** `openspec/tasks/TASK-013/implementation-report.md` (this folder)

**Read first:**
- `/home/lordwhitefire/Downloads/documentation-framework-review.md` §9.9 and the ordered work list, step 1
- `openspec/specs/roles-boundaries/spec.md` line 34 — the rule you are satisfying
- `openspec/tasks-registry.md` — TASK-013's row
- `openspec/tasks/TASK-007/implementation-report.md` — why this is blocking, and what the Builder found

**What this is:** the role currently called **Orchestrator** is the **Ontology Manager**. It owns the ontology and the permanent rules. This task retires the old name everywhere it is **live**, and changes the agent from primary-only to a full one-engine agent. TASK-007 is blocked behind this and cannot start until it is done.

---

## The three things that matter most

1. **A rename in the ontology can silently break it.** `ontology/ontology.yaml` defines the role as an **entity** (`- name: orchestrator`) and **nine relations point at it** (`- from: orchestrator`). Rename the entity and forget a relation, and the ontology loses that relation — **with no error, no warning, nothing red**. This is the single most dangerous part of the task. Prove the graph still resolves.
2. **The mode changes here, not later.** The file is `mode: primary`. The framework's one-engine standard is `mode: all` — usable as a primary agent *and* spawnable as a sub-agent. This is deliberately assigned to this task because this task already rewrites the file's whole identity. Do it here. Do not leave it for someone else.
3. **History is not a live reference.** Archived changes, completed task records, and the prohibition scenario in `roles-boundaries` all keep the old name on purpose. **Rewriting history to make a search come back clean is the wrong trade** — it destroys the record and lies about what happened. A clean search is not the goal. A *correct* system is.

---

## Group 0 — Survey first, then freeze

Before changing anything, list **every** occurrence and classify it. Put the list in your report.

| Class | Meaning | Fate |
|---|---|---|
| **Live** | makes the running system refer to the role | **rename** |
| **Prohibition** | the rule that forbids the name | **keep** |
| **Historical** | archive, completed task records, prior reports | **keep** |

**This survey is the evidence that you got them all.** Keep it. Two known live sites to seed you, but do not stop at these — there are more:

- `~/.config/opencode/agent/orchestrator.md` — the file itself
- `~/.config/opencode/agent/openspec-architect.md` — 5 live references
- `~/.config/opencode/agent/mental-model-agent.md` — 1
- `agentic-frameworks/ontology/ontology.yaml` — **20, and most are structural**
- `agentic-frameworks/ontology/permanent-rules.md` — 2
- `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — 1 (**prohibition — keep it**)
- `agentic-frameworks/openspec/changes/archive/**` and completed `openspec/tasks/TASK-00{1,2,3,4,6,7}/**` — **historical, keep**

## Group 1 — The agent file

Rename `~/.config/opencode/agent/orchestrator.md` → **`ontology-manager.md`**, and inside it:

- `name: orchestrator` → **`name: ontology-manager`**
- `mode: primary` → **`mode: all`**
- the description's own self-reference to "The Orchestrator" → the Ontology Manager

**Everything else in the file stays exactly as it is.** The model, the permission block, the ontology-cycle description, the "never decides what should exist; sends it back to the user" rule. You are renaming a role and changing one mode. You are not rewriting the agent.

Note the description already calls it "the Ontology Manager for this system" — the new name is half-present already. This task makes it consistent.

**The old file must be gone.** A leftover `orchestrator.md` means two files for one role. That is the exact failure mode this task exists to end.

## Group 2 — References in other live agent files

Update the live references only:

- `openspec-architect.md` — 5 sites. Note this is **the Architect's own instruction file**; it describes the Orchestrator as one of two planning agents and as the agent that converts and validates. Change the role name, keep the meaning.
- `mental-model-agent.md` — 1 site, a reference to the Orchestrator's outputs. Change the name, keep the meaning.

**Do not touch these agents' behaviour, permissions, or anything else.** One name, in the lines that name the role.

## Group 3 — The ontology (the dangerous one)

`ontology/ontology.yaml` is **structured data**. Read it before editing. The old name appears in four different kinds of place, and all four matter:

| Where | What it is | Risk if missed |
|---|---|---|
| `- name: orchestrator` (line 20) | the **entity identifier** | every relation to it dangles |
| `- from: orchestrator` (**9 sites**) | **relation sources** | 9 relations silently point at nothing |
| `applies_to: [architect, orchestrator, ...]` (line 206) | a **constraint's target list** | the permanent-rule constraint stops applying to the renamed role |
| `definition:` prose | human-readable | cosmetic, but should match |

**Use `ontology-manager` as the identifier** — hyphenated, matching the agent file, matching the existing `permanent-rules` token style in that same file.

**Two things need judgement, not substitution:**

1. **The role-model line (line 67) is currently WRONG about its own source, and you are fixing that.** It reads *"MOBMAS Role Model: the four roles (Architect, Orchestrator, Builder, Tester)…"* — presenting our own role choices as if MOBMAS published them. **It did not.** MOBMAS (Tran & Low, 2008) is a *methodology* with five activities; its Analysis activity produces "a first-cut identification of the roles that comprise the future MAS". **Roles are an output derived per project, not a fixed roster the paper supplies.** MOBMAS has no "Orchestrator" role and no such quartet.
   So the honest line separates the two things: **the method is MOBMAS's; the four roles are ours.** Something in the shape of *"Ontology of this system: the four roles (…) and their boundaries, identified by applying the MOBMAS Analysis activity to this domain."* Keep the citation — it is real and it earned the place. **Remove the claim that MOBMAS defines the roles.** Do not invent a different published claim to replace it.
2. **The permanent rule** (line 207 and its twin in `permanent-rules.md` line 19) says no agent, *including the Orchestrator*, may weaken a permanent rule. That is a **permanent rule**, and permanent rules never change. But this is a **name substitution with identical meaning** — not a weakening, not a reinterpretation, not a change to make something pass. **Change only the name token. The substance of the rule must be byte-identical.** `permanent-rules.md` and `ontology.yaml` mirror each other, so they must end up saying the same thing.

**The benchmark that matters: after editing, every relation resolves.** Check that each `from:` and each `to:` names an entity that actually exists in the file. Zero dangling. Then confirm the entity count and relation count did not change — a rename changes names, never structure.

## Group 4 — Live specs

`openspec/specs/roles-boundaries/spec.md` line 34 is the scenario that **requires** this rename. **Keep it exactly as is.** Deleting the rule that forbids the name, in the act of complying with it, would be an own goal.

No other live spec needs changing unless Group 0's survey found one.

## Group 5 — Validation and the proof that history is intact

- `openspec validate --all` passes, and is **not lower** than the 15 currently passing.
- **Re-run your Group 0 survey.** Every live site is now renamed. Every prohibition and historical site is **byte-identical to before**. State the counts both times.
- The ontology still validates as MOBMAS data, and its entity and relation counts are unchanged.

---

## Not this task's job

| Thing | Why not |
|---|---|
| **The agent's mirror** | No mirror of this file exists yet. TASK-014 creates all 12. Do not create one here — but say so in your report, so nobody reads the absence as an oversight |
| **The ontology mental model** | TASK-007, blocked behind this. Do not gather the Uschold & King or MOBMAS material, do not build model kinds, do not touch `mental-models/` |
| **New or improved ontology content** | This is a rename. If you notice something wrong in the ontology, **report it, do not fix it** |
| **Any other agent's behaviour** | Names in reference lines only |
| **The video framework** | Not yours |

## If you get stuck

**Report and stop.** The Builder who hit this task before you stopped correctly at a precondition and that was the right answer. A blocker you report costs a round trip. A blocker you fix inside someone else's scope costs a rewrite.

---

## Rules for your report

- **Lead with the Group 0 survey** and the Group 5 re-run. The before/after counts are the evidence.
- Report the **dangling-reference check** explicitly, with the number of relations checked and the number that resolved.
- **Name anything you found that you did not fix** — a wrong role name, a broken relation, a spec that disagrees. Discovery is valuable; silent repair is not.
- Confirm the permanent rule's **substance** is unchanged, not just that the file still exists.
- Report the **real** validation number.
