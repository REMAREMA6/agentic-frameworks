# Testing TASK-028 — Video editing agent

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

The video editing agent's copy is in the shared place, and every path in every instruction file in its framework points at something real.

## What to check

1. **The copy is exact.** Byte-for-byte against the live file. Hash match is the proof.
2. **Exactly one copy exists.** Search everywhere. Two is a failure.
3. **Every path resolves.** Check **all** of them yourself, not only the 17 that were reported. **Count them yourself — do not take a number from the report.** A report that claims 17 fixed when 16 were is a failure.
4. **Nothing was invented or restructured.** No file created, deleted, renamed, or merged to make a path resolve. No skill reorganised. If a path pointed at something that genuinely does not exist, the correct answer was to report it, not to fabricate a file.
5. **The tools still run.**
6. **It still works.** Loads, same mode, same permissions, same behaviour.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if the copy differs, if a second copy exists, if any path still points nowhere, if the count is wrong, if files were invented or restructured, or if the tools broke.
- **UNVERIFIED is honest.** If you could not check every path, say which ones you did not check.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

This is the largest agent in the system and the only one whose instructions currently lead nowhere. The failure mode worth watching is a Builder that makes the reported number true by editing the paths it was told about and missing the ones it was not — and a Tester that takes the number on trust. **Count them yourself.**

## Write your report to

`openspec/tasks/TASK-028/testing-report.md`. Leave every other file untouched.
