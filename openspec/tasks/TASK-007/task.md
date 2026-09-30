# TASK-007 — Give the Ontology Manager its own brain

**Your report goes to:** `openspec/tasks/TASK-007/implementation-report.md` (this folder)

**Read first:**
- `openspec/changes/ontology-agent-mental-model/` — the approved plan. `proposal.md`, `design.md`, `tasks.md`, and `specs/ontology-agent-one-engine/spec.md`. This task *executes* that change; it does not redesign it.
- `/home/lordwhitefire/Downloads/documentation-framework-review.md` §4.2 and §8.5 — the rules you are implementing.
- `openspec/tasks-registry.md` — TASK-007's row.

**What this is:** the Ontology Manager is the agent that owns the ontology — the concepts, the relations between them, and the constraints. Right now it has an engine but **no brain of its own**. It works from the methodology alone. This task gives it a mental model, built the same way every other agent's was: knowledge base first, then the Mental Model Agent builds a model from it, and the agent gets its decisions through the Decision agent.

---

## The three things that matter most

1. **Knowledge base before mental model. No exceptions.** The model is built *from* gathered material. If you find yourself writing a mental model before the source material exists and has been read, stop — that inverts the whole recipe and the result is invention, not a model.
2. **The agent owns its model and may not read it.** Ownership is *location*, not access. When the Ontology Manager faces a decision, it asks the **Decision agent**, which consults the model and hands the decision back. The agent never opens its own model. Getting this backwards is the single most common failure in this framework — see the CBR task, where the wording was exactly inverted.
3. **Do not create a second file for the same role.** See Group 0. The rename is a precondition, not your work, and building the engine before it happens leaves two files claiming to be one agent.

---

## Group 0 — Precondition: the rename must already be done

The Ontology Manager was previously called the **Orchestrator**. The blueprint's own order puts that rename **first**, before any mental model is built.

**Check this before anything else:**

| Check | What it looks like |
|---|---|
| The old name is gone | No `orchestrator.md` in `~/.config/opencode/agent/` |
| The new name is there | `ontology-manager.md` exists in the same place |
| No leftovers | `grep -ri orchestrator` finds no live reference to the role (a prohibition scenario or an archive entry is fine; a live file, id, or pointer is not) |

**If the rename has not happened: stop.** Do not write `ontology-manager.md` alongside `orchestrator.md` — you would leave two files for one role and make TASK-013 harder than it already is. Do not rename it yourself; that is TASK-013's scope, not yours. **Report that Group 0 is unmet and stop the task here.** Groups 1 and 2 need the rename, because the model belongs to the renamed agent's workspace.

## Group 1 — The knowledge base (the iron rule)

**Fetch the real material. Do not work from our own summaries of it.** Our existing
citations have already been found to be wrong once — the ontology claimed MOBMAS
publishes a four-role model, and it does not. So this group starts from the sources,
not from what we have written about them.

### The MOBMAS half is already gathered — start here

**Do not re-fetch MOBMAS.** It was fetched and verified on 2026-09-26 and it is already
in the repo. `ontology/intent/knowledge-base/SOURCES.md` is the index; read it first,
then read the PDFs it points at.

- `ontology/intent/knowledge-base/mobmas/mobmas-tran-2005-thesis.pdf` — **the primary
  source.** MOBMAS: A methodology for ontology-based multi-agent systems development,
  Tran, PhD thesis, UNSW 2005, 475pp. This is the full work; the 2008 journal article
  is the condensed version. **Cite the thesis for section numbers** — the article's
  numbering differs and our specs use the thesis's.
- `ontology/intent/knowledge-base/mobmas/mobmas-bogg-2010-icsoft.pdf` — Bogg, Low,
  Henderson-Sellers & Beydoun (2010), ICSOFT. Nine pages, reproduces MOBMAS's whole
  process with every step in one figure. Same author group, so it is a description
  from inside MOBMAS rather than an outsider's account.

**Two things already verified, so do not re-derive them:**

1. **MOBMAS does name an "Ontology Manager"** — §6.2.5, "Step 5 – Identify
   Ontology-Management Role", following FIPA (2001b). Its four tasks are: answer
   ontology queries from other agents; distribute ontology copies to authorised
   agents; control the update of ontologies; inform agents holding copies of changes.
2. **The section numbers our specs cite are all correct** — `6.2.4`, `6.2.4.1.c`,
   `6.2.5`, `6.4.4.3`, `6.5.2.3` all land where the specs say they do, in the
   **thesis's** numbering. Do not "correct" them.

**Still to gather — the Uschold & King half, which is NOT in the repo:**

- **Uschold & King** — the ontology-development method. Note there are two stage
  namings across the papers, both four stages: *identification / construction /
  evaluation / documentation* (1995) and *purpose / building / evaluating /
  documenting* (1996). The 1998 *Enterprise Ontology* paper has **four** authors —
  Uschold, King, Moralee & Zorgios.

**Also read the existing artifacts in this repo** — `ontology/ontology.yaml` and
`ontology/permanent-rules.md`. These are real and already correct as *data*; they are
**sources**, not things to rewrite.

**Then, and this is the part that matters:**

- **Check our existing claims against what you actually read.** Where we attribute something to a source that does not say it, **record the discrepancy** — do not silently carry the wrong claim into the knowledge base, and do not fix the ontology here.
- **Keep what is genuinely relevant.** Fetching a paper does not mean adopting all of it. Use the parts that bear on this system's ontology; leave the rest out, and say what you left out and why.
- **Cite what you used**, so a later reader can go and check it.

**Where it goes:** under the ontology intent, in a place the Mental Model Agent can read. Say plainly where you put it and why that location is reachable.

**Benchmark:** after this group, the material exists as files, each source traceable, and **each claim in it attributable to something you actually read**. Where a source did not support a claim we previously made, that gap is written down. Nothing invented. If you could not obtain or read a source, **say so and mark the gap.**

## Group 2 — The mental model, built by the Mental Model Agent

Run the **Mental Model Agent** over the knowledge base from Group 1. It runs CTA — **Understand → Extract → Analyze → Represent** — and each phase is gated by three hidden judges.

**All seven model kinds must exist** under `mental-models/<subject>/` in the ontology agent's own workspace:

| Model kind | What it is for |
|---|---|
| Source Map | what the material was, and where each piece came from |
| Extraction Log | what was taken out of it |
| Cue/Strategy Model | the cues and the strategies they trigger |
| Decision Model | the decisions and how they are reached |
| Judgment Criteria Model | what good judgement looks like here |
| Mental Model | the model itself |
| Build Report | gaps, judge disagreements, sign-off |

**Two things must be true at the end:**
- The **Build Report records every gap and every judge disagreement**, and carries the user's sign-off. A clean run with no disagreements is a claim — verify it, don't assume it.
- If a gate **failed**, report it. Do not re-run the model until it passes and then present only the passing run. A recorded failure is worth more than a hidden retry.

## Group 3 — The agent engine, its permissions, and its mirror

Write the global agent definition.

- **One engine.** Not a second copy of the logic.
- **`mode: all`** — usable directly as a **primary agent** in any workspace, and spawnable as a **sub-agent** mid-session. Both, or it is not done.
- **Per-workspace ontology data.** The engine is shared; the ontology data belongs to each workspace. A workspace's ontology is served without depending on any other framework.
- **Consults its mental model for decisions — through the Decision agent.** Write the ownership rule in the same direction as everywhere else in the framework: *it owns the model, and is not allowed to read it; ask the Decision agent to read it for you.* Both the positive rule and the refusal must be in the file.
- **The methodology remains the authority.** The mental model informs decisions *within* the methodology's steps. It never replaces the steps.

**Permission block:**

| Allowed | Notes |
|---|---|
| read, glob, grep, list | reading its workspace and the methodology |
| write, edit | **within its own scope only** — the ontology workspace |
| task | to spawn judges |

**Mirror discipline:** the project copy is **byte-identical** to the global file. Verify that yourself, do not assume it.

## Group 4 — The operational check (prove it works, change nothing)

Three checks, in this order:

1. **It loads.**
2. **It reports its scope** — what it is for, and what it is not for.
3. **It uses its mental model on a sample decision** — and that decision goes *through the Decision agent*, not by the agent reading its own model.

**The check must not modify existing ontology data.** `ontology.yaml` and `permanent-rules.md` are live artifacts. If your check changed either one, that is a failure, not a demonstration. Take a hash before and after if you want proof.

## Group 5 — Validation

- `openspec validate ontology-agent-mental-model` passes
- `openspec validate --all` passes, and is **not lower** than the 14 currently passing.
  - *Re-baselined 2026-09-27.* The bar said 15. TASK-013 deliberately retired `openspec/specs/validation-tool/`, so the correct count is 14 — verified on disk: 6 specs, no validation-tool spec. The Builder did not cause the drop and reported it rather than claiming the bar. See `openspec/tasks/TASK-013/testing-report-v1.md:280`.

---

## Not this task's job

| Thing | Why not |
|---|---|
| **The rename from Orchestrator** | TASK-013 owns it. Here it is a precondition only — Group 0 checks it and stops if unmet |
| **The 12 workspaces and 12 mirrors** | TASK-014 owns the full set. Mirror *this* agent, because it is yours |
| **The decision gate** | The Decision agent's own machinery. You ask it for decisions; you never touch how it works |
| **New ontology content** | This task builds the agent's brain, not the ontology. If the check wants a new concept, that is a different task |
| **Any other agent's workspace** | Especially the video framework |

## If you get stuck

**Report the blocker and stop. Do not fix someone else's machinery.** A blocker you report is a good outcome. A blocker you fix inside another agent's workspace is a serious one, and it has happened twice in this project already.

---

## Rules for your report

Write it to `openspec/tasks/TASK-007/implementation-report.md`.

- Per group: what you did, what you found, what you could not do.
- **Name the gaps.** What the sources could not supply, what the judges disagreed on, what you could not verify.
- **Disclose anything you touched that was not yours** — in another workspace, another agent's file, any state file. Say what you changed, why, and how it was verified.
- Report the **real** validation numbers, not the ones you hoped for.
- If Group 0 is unmet, that is a short report and a correct one. Do not pad it.
