# Testing TASK-024 — Architect

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

Two things: an exact copy of the Architect's file in the shared place, and the Architect made usable the same way as the other eleven agents.

## What to check

1. **The copy is exact.** Byte-for-byte against the live file. Hash match is the proof.
2. **Exactly one copy exists.** Search everywhere. Two is a failure.
3. **The only content change is the `mode` line.** This is the one that needs real attention. Read the file and confirm the Builder did not reformat, re-wrap, "tidy", or restructure it while changing one line. A file that is *the same in meaning* but different in bytes is a failure here.
4. **Both ways in work.** It can be spawned directly, and another agent can call it in as a helper. Test the second one, do not assume it.
5. **Nothing in the file's text contradicts its new mode.** A large file can make a claim that the mode change quietly breaks. Read it and say so if you find one.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if the copy differs, if a second copy exists, if more than the `mode` line changed, or if either way in does not work.
- **UNVERIFIED is honest.** Especially for the helper path — if you could not actually test being called in, say so. Do not upgrade it to PASS because the report was confident.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

The Architect is the agent that decides what should exist. It is also the one agent that could not be borrowed, which is the only asymmetry left in a system built on twelve standalone agents. A quiet reformat of this file is also the worst possible outcome, because everything else gets built from what it says.

## Write your report to

`openspec/tasks/TASK-024/testing-report.md`. Leave every other file untouched.
