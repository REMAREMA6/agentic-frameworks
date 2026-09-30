# Testing TASK-021 — Mental model agent copy

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

The mental model agent's file has an exact copy in the one shared place, and no copy inside its own workspace.

## What to check

1. **The copy is exact.** Byte-for-byte against the live file. A hash match is the proof.
2. **Exactly one copy exists.** Search everywhere. Two is a failure even if both are correct.
3. **No brain was added.** This agent is a helper and carries none. If one appeared, that is a failure even if it is a good one.
4. **Nothing else changed.** Gate skill, workspace, OpenSpec, the four-step method.
5. **It still works.** Loads, same mode, same permissions, same behaviour.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script. Do not fail it because the work differs from what you expected.
- **Fail it** if the copy differs by one byte, if a second copy exists, if a brain was added, or if anything outside the copy changed.
- **UNVERIFIED is honest.** Do not upgrade it to PASS because the report was confident.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

The shared place is the system's only copy of itself. If copies can drift, the idea fails. This agent is also the one that builds every brain, so a stray edit to it would quietly affect all of them.

## Write your report to

`openspec/tasks/TASK-021/testing-report.md`. Leave every other file untouched.
