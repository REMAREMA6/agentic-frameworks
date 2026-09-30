# TASK-021 — Reconciliation to v10: the video editing agent's mirror and live setup

**Your report goes to:** `openspec/tasks/TASK-021/recon-report.md` (this folder)

**Read first:**
- `openspec/specs/agent-workspace/spec.md` — **today's shape. It carries v10.** This is the authority you walk against, not the task files that were written against v9.
- `openspec/specs/roles-boundaries/spec.md` — the rules, including the 2026-09-30 amendment that makes v10 the plan of record.
- `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` — the plan of record. **Read it; do not work from anyone's summary.**
- `openspec/tasks-registry.md` — entry 2, the video agent's row.
- `openspec/tasks/TASK-021/task.md`, `plan.md`, `implementation-report.md`, `testing-report.md`, `software-assurance-report.md` — what was built, checked, and what the SA agent found **against v9**. They tell you what exists; the SA report's blockers (F1–F6) are findings recorded against v9, and this recon does **not** re-argue them — it maps the v10 gap, and where an SA blocker *is* a v10 gap it records the v10 gap, not the v9 argument.
- The mirror: `video-editing-methodology-framework/` — `program/`, `mental-models/`, `.opencode/` (agent, commands, skills, plugins), `edits/`, `methodology/`, `README.md`, `openspec/`, `.saa/`.
- The live setup: `~/.config/opencode/` — anything named for this agent (`video-editing-agent/`, `.mental-model/video-editing/`, any `agent/video-editing-agent.md`, any `skills/video-*`, any `commands/video-*`), plus the installed CLI `~/.local/bin/vedit` if it exists.

## What this is

The video editing agent was built and independently checked against **v9**. v10 is now the plan of record, and the specs carry it. This recon maps **every place the mirror and the live setup are still v9-shaped** and records the gap. It is **reconnaissance, not construction**: you change nothing, you fix nothing, you move nothing. Your report is the work order the Builder executes and the Software Assurance agent verifies.

## The three rules that make this safe

1. **Never edit the disk to make a record true.** If a record claims something and the disk does not show it, the finding says so — you do not alter either side.
2. **Never rewrite history.** The v9 task files, reports, and change folders stay exactly as they are. You may point at them; you may not change them. The software-assurance report's blockers stay as they are — you do not correct, confirm, or un-confirm them on v9 grounds.
3. **Where you cannot tell which is right, do not guess.** Write it down as an open disagreement and leave both standing.

## Scope — v10 stuff only

This recon exists for one reason: **bump the build kit (the mirror) and the live setup to v10.** Walk the v10 checklist below, and for each requirement record what v10 requires (with the line citation), what exists today (with the path and what you actually saw), and the gap. That is the whole job.

**The v9 disagreement is not your business.** The software-assurance report's NOT READY verdict and its F1–F6 blockers are v9 findings. You do not re-argue them, you do not rank them, you do not propose how to fix them — and where an SA blocker happens to coincide with a v10 gap, you record the **v10 gap** (v10 requires X, today there is Y) and nothing else. The Builder and the Software Assurance agent solve what you record; you do not interfere with their solving by prescribing fixes or doing them.

**You do not build.** No file moves, no renames, no edits, no deletions, no installs, no engine runs that write, no `git add/commit/push`, nothing that mutates.

## The v10 checklist — walk it clause by clause

For every row, your report must have a verdict: **already v10**, or **gap** (with what must change, in v10 terms). Cite the spec line for each requirement.

1. **Four live pieces** — live global, live engine, target project, data per workspace (`agent-workspace` Requirement "Four live pieces", lines 38–59). For the video agent: which of the four exist today, and where?
2. **Live global layout** — `~/.config/opencode/`: `agent/<agent>.md`, `skills/<agent>-*/`, `commands/<agent>-*.md`, hidden `.mental-model/<agent>/` (lines 52–56, 61–77). What is actually installed for this agent under `~/.config/opencode/`, and under what names?
3. **Target project layout** — `.opencode/agent/<agent>.md`, `.opencode/skills/<agent>-*/SKILL.md`, `.opencode/commands/` (may be empty), `.mental-model/<agent>/` (lines 54–56, 81–93). Does the engine (`vedit`, if installed) produce this shape when run in a fresh folder? What does it produce today?
4. **Data per workspace** — one empty folder per target project, created by the engine, never shipped, never templated (lines 25–26, 49–50, 111–114). Where is the data workspace today (`edits/`?) and is it empty of templated content?
5. **The mirror is a build kit, not a second copy** — `live-global/`, `engine/`, `data-workspace/` + README, and anything else a builder would need (lines 35–43). Look at `video-editing-methodology-framework/` today: which of those four parts exist by that name, and which are missing or named differently (`program/` vs `engine/`, `edits/` vs `data-workspace/`, `mental-models/` vs `live-global/.mental-model/`)? The mirror is **not byte-identical** to the live global, on purpose — compare by content and intent, never by diffing paths (lines 45–49).
6. **The knowledge base is part of the build kit, never any live piece** (Requirement "The knowledge base is part of the build kit", lines 230–247). Where is the video agent's knowledge base, if one exists? Does anything live (global, engine output, target project) carry a copy of it?
7. **The engine's output is a baked artifact** — generated from the live global, never hand-edited, never a second source of truth; if they disagree, the live global wins and the payload is regenerated (lines 116–118, 184–201). The v9 testing report claimed "master is current — regeneration is a no-op". Verify read-only: can the regeneration step be located and run without writing, and does the installed behavior match a baked-artifact flow, or is the payload hand-maintained?
8. **The mental model is part of the live global** — hidden, at `.mental-model/<agent>/` (lines 75–77, 249–267). Where does the video agent's mental model sit today: inside the mirror at `mental-models/video-editing/`? inside the live global at `~/.config/opencode/.mental-model/video-editing/`? both? What does the mirror's `live-global/` copy (if any) carry?
9. **Methodology and mental model never come from the same source** (lines 269–285). For the video agent: is the mental model's source material distinct from the methodology's material, and is that recorded in the brain declaration (`.opencode/domain-brain.json` in the mirror) if one exists?
10. **Instructions are skills and commands — never tools** (Requirement "An agent's instructions are skills and commands — never tools", lines 93–116). Search the mirror and the live setup for any tool belonging to this agent (`tools/`, plugins, registered abilities). Record what you find.
11. **Design and edit in the live global; rebuild the mirror to match it when it changes; run the live engine wherever the work is** (lines 51–52, 58–59). Given what exists today, which direction does the current arrangement actually support?
12. **The README reconstructs the four live pieces** (Requirement "The mirror carries a README that makes the agent shippable", lines 203–228). The video agent's `README.md` exists — read it as someone who has never seen this project. Does it tell the reader how the live global is made from `live-global/`, the live engine from `engine/`, the data workspace from `data-workspace/`, and where the KB sits and that it stays in the build kit? Record every place you had to guess. (The SA report's F6 concerned the README teaching the inverse flow under v9 — here you judge only whether the README as it stands satisfies the v10 requirement, without arguing F6's v9 merits.)

Where the Ontology Manager's recon (`TASK-020/recon-task.md`) exists, your two reports are siblings: same checklist, different agent. Do not read it as a source of answers — your evidence comes from this agent's own mirror and live setup.

## What you may not do

- **Change anything.** No edits, no moves, no deletions, no renames, no installs, no engine runs that write, no `git add/commit/push`, nothing that mutates.
- **Fix or prescribe fixes.** A gap is recorded as *v10 requires X (cite), today there is Y (evidence), so the gap is Z* — with the sentence "the Builder executes this and the Software Assurance agent verifies it." You do not design the fix in detail and you do not argue for one option over another.
- **Re-argue the SA report.** Its blockers stand as recorded; you neither confirm nor dispute them on v9 grounds. Where they overlap a v10 gap, the v10 gap is what you write.
- **Touch another agent.** Not the Ontology Manager, not the others, not AlphaX Mini.
- **Invent.** If you cannot find something, record it as not found. An empty spot in the report is honest; a filled-in guess is a defect.

## Benchmarks — after this recon, when…

- **B1** — anyone reads `recon-report.md`, every row of the checklist above has a verdict: **already v10** or **gap**, with the spec line cited and the evidence (path + what you saw) for each.
- **B2** — anyone reads a gap, they can see exactly what v10 requires and exactly what exists today, and the report states plainly that the Builder executes and the Software Assurance agent verifies — the report itself contains no fix, no edit, no prescription.
- **B3** — anyone checks, the recon changed nothing: the report includes a before/after hash or listing of the mirror and the live setup proving zero writes, or states honestly which parts of the live setup could not be hash-verified and why.
- **B4** — anyone reads the report, the SA report's v9 findings are either absent or explicitly mapped as "recorded v9 finding — out of scope", never argued, and no gap is stated as "the SA report is wrong".
- **B5** — a Builder can take the report and produce the v10 bump without guessing what the recon meant, and a Software Assurance agent can verify the bump against the same checklist rows.

Never guess — if something is ambiguous, write it as an open question in the report and leave both sides standing.