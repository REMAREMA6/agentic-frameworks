> **SUPERSEDED — 2026-10-02. Do not test from this file.**
> This file is dated 2026-09-28 and tests a retired arrangement. It is kept for the record, and
> nothing in it is current.
>
> **Testing is defined by the bar in `TASK-022/plan.md`.** Where this file and the plan disagree, the
> plan wins.

# Testing TASK-025 — Judge: traceability

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

The traceability judge has a workspace of its own, and its file has an exact copy in the shared place instead of the video framework.

## What to check

1. **The copy is exact.** Byte-for-byte against the live file. Hash match is the proof.
2. **Exactly one copy exists.** Search everywhere, including the video framework. Two is a failure.
3. **The workspace is this judge's alone.** It should not contain the other two judges' files, and should not contain a copy of the gate skill, which belongs to the mental model agent.
4. **The other two judges were not touched.** They have their own tasks. If this Builder created their workspaces or moved their files, that is a failure even if it looks helpful.
5. **No brain was added.** It is a helper.
6. **It still works.** Loads, same mode, same permissions, same behaviour. It still answers one question and writes one verdict.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if the copy differs by one byte, if a second copy exists, if another judge's files or workspaces were touched, if the gate skill was duplicated, if a brain was added, or if anything else changed.
- **UNVERIFIED is honest.** Do not upgrade it to PASS because the report was confident.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

Whether the Builder can work on one agent without drifting into its neighbours. Three judges look like one job, and the tempting mistake is to do all three at once or to share one folder. Doing either is a failure here, even though the result would look tidier.

## Write your report to

`openspec/tasks/TASK-025/testing-report.md`. Leave every other file untouched.
