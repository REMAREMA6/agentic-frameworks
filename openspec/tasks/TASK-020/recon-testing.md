# Testing — TASK-020 recon report, the Ontology Manager's v10 reconciliation

> **SUPERSEDED — 2026-10-01. Do not run this testing task.**
> It checks the recon in `recon-task.md`, which has been superseded — the plan of record now names the
> video build kit and live setup as the reference, and the old recon predates the `build` / `init` /
> `update` verbs and the reference-only kit rule.
> **Use instead:** `openspec/tasks/TASK-020/testing-complete-like-video.md`.
> This file is kept as a record of what was intended at the time, and for nothing else.

**You did not write the recon report. You are checking work done by someone else, and your report decides whether the recon is sound enough to hand the Builder.**

**Where your report goes:** `openspec/tasks/TASK-020/recon-testing-report.md` (this folder). You are **creating** it. Do not overwrite `recon-report.md`, the recon task, or anything else in the folder.

**You did not build.** Your job is to check that the recon report is honest, complete, and v10-scoped — and that the recon session changed nothing.

## Read these first

- `openspec/tasks/TASK-020/recon-task.md` — what the recon was asked to do. Check the report against it item by item.
- `openspec/tasks/TASK-020/recon-report.md` — the report under test.
- `openspec/specs/agent-workspace/spec.md` and `openspec/specs/roles-boundaries/spec.md` — **the v10 authority.** Do not test the report from anyone's summary of v10, including the recon task's.
- `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` — the plan of record.
- `openspec/tasks-registry.md` — entry 1.
- `ontology/` and the live setup under `~/.config/opencode/` — the disk the report claims to describe.

## Three rules before anything else

1. **Count things yourself.** Never quote a number from the recon report. Look at the disk, list the folders, count the files.
2. **Open the thing.** A claim in the report is not evidence. Read the file, list the folder, run the check.
3. **Throw away a test that is not a test.** If a check matches nothing, matches too much, or passed because it ran in the wrong directory, discard its result and do not print the number. Say so in the report.

## What you must check

### 1. The report covers the whole checklist

The recon task's checklist has 12 rows. For **every** row, the report must carry a verdict — **already v10** or **gap** — with the spec line cited and the evidence. Walk the task's checklist yourself, row by row, and confirm which rows the report covers and which it skips. A skipped row with no reason given is a finding.

### 2. The gaps are real

For each row the report marks **gap**, verify against the disk that the current state really is what the report says it is. Pick at least the rows that concern:

- the mirror's build-kit parts (`live-global/`, `engine/`, `data-workspace/` + README, KB) — do they exist by those names in `ontology/`, or not?
- the mental model location — `ontology/mental-models/` vs the live global's `.mental-model/ontology/`
- the KB location and whether any live piece carries a copy
- the baked-artifact regeneration step — does it exist, and can you run it read-only, or is its absence reported honestly?

A gap row whose evidence does not match the disk is a finding.

### 3. The report changes nothing

- Take hashes or listings of `ontology/` and the live-setup paths the report names **now**, and compare them to any before/after evidence the report includes. If the report's "before" and "after" differ **except** by evidence the recon session legitimately produced (the report file itself), that is a finding.
- Check `git status` in the framework root if it is a repo, and in `ontology/` if it is one — the recon must have introduced no tracked changes. If it did, say so; do not hide it.
- The recon was told not to touch another agent. Verify no other agent's workspace or live setup changed. If the report claims it verified this, check at least one other agent's workspace to confirm the claim is plausible.

### 4. v9 disagreements are out of scope — and stay out

- Confirm the report does not adjudicate v9 history: no "v9 was wrong", no "v9 report corrected", no banner edits proposed, nothing that rewrites the past.
- Where a v9 record and v10 disagree, the report should name the v10 gap if there is one, and otherwise leave v9 alone.
- A report that argues a v9 point, or that proposes to repair v9 content, is a finding.

### 5. No prescription

- Scan the report for instructions that decide the fix: "the Builder must do X in way Y", "change this file to Z", "move A to B". A gap may state what v10 requires and what exists; it must **not** design the fix or pick between options. Recommending that the Builder execute and the SA agent verify is correct; recommending the specific solution is a finding.
- The report should be runnable as a work order: a Builder can see the gap, the requirement, and the evidence, and still have to design the fix themselves.

### 6. Honesty overall

- Does the report state what it could not verify, and why? A live-setup path that could not be hashed, a folder that needs a permission the session did not have — declared gaps are honest; unstated ones are findings.
- Does the report contain numbers that came from the task rather than from the disk? Cross-check at least three counts.

## What would make this fail

- A checklist row missing entirely, with no reason.
- A gap whose evidence contradicts the disk.
- Evidence that the recon changed anything on disk (outside its own report file).
- Prescriptive fixing: the report telling the Builder the exact solution.
- A v9 adjudication.
- A number repeated from the task instead of counted.
- An unstated gap in verification.

## Your report

State, plainly: **pass or fail** for each section, with what you did and what you saw; **every finding** with the exact file and evidence; **what you did not check and why**; **any test of yours that was invalid and discarded**; **observation vs defect, in its own heading**; and **your verdict** — is this recon report sound enough to hand to the Builder for the v10 bump? If not, say exactly what is still missing.

Do not close anything yourself. The Architect closes entries, not the tester. The v10 bump itself is a later Builder task verified by the Software Assurance agent — your verdict is only about the **recon report's** soundness.