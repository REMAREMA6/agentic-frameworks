# Testing TASK-023 — Software assurance agent copy

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

The software assurance agent now has an exact copy in the one shared place. It did not have one before.

## What to check

1. **The copy is exact.** Byte-for-byte against the live file. A hash match is the proof. **A new copy is easiest to get nearly right — "nearly" is a failure.**
2. **Exactly one copy exists.** Search everywhere. Two is a failure.
3. **Nothing else changed.** Brain, testing method, gate, workspace.
4. **It still works.** Loads, same mode, same permissions, same behaviour.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if the copy differs by one byte, if it is a paraphrase, if a second copy exists, or if anything outside the copy changed.
- **UNVERIFIED is honest.** Do not upgrade it to PASS because the report was confident.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

Another gap in the project's claim to contain all of its agents. After this, the software assurance agent is in the shared place, exactly like the rest.

## Write your report to

`openspec/tasks/TASK-023/testing-report.md`. Leave every other file untouched.
