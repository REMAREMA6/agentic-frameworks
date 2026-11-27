> **SUPERSEDED — 2026-10-02. Do not test from this file.**
> This file is dated 2026-09-28 and tests a retired arrangement. It is kept for the record, and
> nothing in it is current.
>
> **Testing is defined by the bar in `TASK-022/plan.md`.** Where this file and the plan disagree, the
> plan wins.

# Testing TASK-022 — Decision agent copy

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

The Decision agent now has an exact copy in the one shared place. It did not have one before, so the point of this task is that it now exists, and that it is an exact copy rather than a good attempt at one.

## What to check

1. **The copy is exact.** Byte-for-byte against the live file. A hash match is the proof. **This matters more here than in the other copy tasks** — a new copy is easiest to get nearly right, and "nearly" is a failure.
2. **Exactly one copy exists.** Search everywhere. Two is a failure.
3. **No brain was added.** It is a helper and owns none.
4. **Nothing else changed.** Workspace, OpenSpec, decision artifact habit.
5. **It still works.** Loads, same mode, same permissions, same behaviour.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if the copy differs by one byte, if it is a paraphrase, if a second copy exists, if a brain was added, or if anything outside the copy changed.
- **UNVERIFIED is honest.** Do not upgrade it to PASS because the report was confident.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

This agent was the one with no copy at all, so the project's claim that it contains all of its agents was weakest here. After this, that claim is true for it — provided the copy is exact.

## Write your report to

`openspec/tasks/TASK-022/testing-report.md`. Leave every other file untouched.
