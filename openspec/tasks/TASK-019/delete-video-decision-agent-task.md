# Remove the video framework's own Decision agent

**Your report goes to:** `openspec/tasks/TASK-019/deletion-report.md` (this folder)

**Read first:**
- `/home/lordwhitefire/Downloads/documentation-framework-review.md` — the owner's standing plan, especially §4.2, §8.6 and the ruling list §9
- `openspec/tasks/TASK-019/task.md` — the frontmatter work, already finished
- `openspec/tasks/TASK-019/report.md` — your own frontmatter report

## What the owner decided

**One generic Decision consultant. The video framework's own copy goes away.**

`agentic-frameworks/video-editing-methodology-framework/.opencode/agent/decision-subagent.md` — the 201-line "senior editor" — is to be **deleted**. It is not one of the twelve agent files in the plan, and it is not a mirror: it was a separate agent that drifted from the global one, and the two disagree on 299 lines.

This is not a new decision. It implements the plan's standing rulings:

- **Ruling 5** — the Decision agent is a **single generic consultant**, `mode: all`, which every agent spawns to consult mental models. It has no framework and no mental model of its own. **There is one, not one per workspace.**
- **Ruling 8** — all twelve agent files get a **byte-identical** mirror in the framework, no exceptions. The video copy was never a mirror; it is a thirteenth file that the plan does not include. **Deleting it brings reality into line with ruling 8.**
- **Ruling 7** — the judges have no mental model of their own; they **check work against** a mental model. They are not wired to the Decision agent's output format.
- **Ruling 10** — the decision gate is the Decision agent's **own machinery** in its own workspace, and the video-editing-only restriction goes.

---

## The three questions you asked — answered

**1. The marker and the classification flip — not a problem. Do not add a marker.**

You established the truth of it: `artifact_writer` is not a real frontmatter key, it is detected by a substring scan at `decision-gate.ts:392`, and the general agent's nested `edit:` map is invisible to the scalar regex, so the classification would flip. **All of that is correct, and none of it is a reason to act.** The marker and the Decision agent being subject to the spawn gate are the **old coupling, which the plan retires.** Ruling 10 puts the gate in the Decision agent's own machinery, not in a mechanism that classifies it as an editor.

**Do not add `artifact_writer` to the general agent. Do not add it anywhere.** Adding it would be preserving retired mechanics in a live file, which is how the coupling outlived its own plan.

**2. The `FOR THE JUDGE` section — not a problem. Do not add it.**

The plan does not couple the judges to the Decision agent's output format. **Do not add those sections to the general consultant** to make the judge files happy. The judge files that still demand them are stale, and rewriting them is a separate task.

**3. The five live documents — named, not touched.**

`.opencode/agent/video-editing-agent.md`, `skills/video-editing/SKILL.md`, `specs/agent/decision-subagent/spec.md`, `working-procedures/decision-subagent.md`, and the `methodology/framework/` artifacts describe an agent the plan no longer has. **Name them precisely in your report — file, and the lines that describe the senior editor — and change none of them.** There is already an open entry for that class of work in the video framework.

---

## Two things that still stand from your own findings

**Nothing needs repointing.** You established that the video agent spawns by type name, the resolver walks cwd and then a stale `FRAMEWORK_ROOT`, and the chain falls through to the global file after deletion. **That finding is correct and it is why this deletion is safe.** Record it in your report — it is the evidence.

**A stale path worth reporting.** `FRAMEWORK_ROOT` points at `/home/lordwhitefire/video-editing-methodology-framework`, which **does not exist** — the framework moved under `agentic-frameworks/`. It is harmless today because resolution falls through, but a stale root that happens to be harmless is still stale. **Report it. Do not fix it here.**

**After deletion, the Decision agent has no mirror.** Ruling 8 requires one; a separate open entry covers creating the missing mirrors. **Record the gap. Do not create the mirror in this pass.**

---

## The real finding of this task — report it clearly

**The plan is ahead of the code.**

- The gate still detects the retired marker by substring scan of raw frontmatter text.
- The judge files still require a section the plan removed.

**Report this precisely enough that it can become a task** — what the code does today, what the plan says should happen, and therefore what has to change. **Do not patch either in this pass.** The frontmatter work, this deletion, and any code change are three separate reports.

---

## Boundaries

| Thing | Why not |
|---|---|
| **The five stale documents** | Named, not touched |
| **The three judge files** | Stale coupling, separate task |
| **`decision-gate.ts`** | Report the drift, do not change it |
| **Creating the missing mirrors** | Ruling 8 gap, already tracked |
| **The stale `FRAMEWORK_ROOT`** | Report it, do not fix it |
| **The frontmatter work you already did** | Finished, and it gets its own report |

## Rules for your report

- Report to `openspec/tasks/TASK-019/deletion-report.md`, separate from the frontmatter report.
- Confirm what was deleted, and confirm the global `decision-subagent.md` is untouched.
- **Show that the video agent still resolves its adviser** — the evidence, not the assertion.
- List the five stale documents with file and line.
- State the `decision-gate.ts` drift precisely, and the judge files' coupling precisely.
- **Record the mirror gap.** Name anything else you found and did not fix.
