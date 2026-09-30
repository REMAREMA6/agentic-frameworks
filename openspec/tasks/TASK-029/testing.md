# Testing TASK-029 — CBR agent

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

The CBR agent stands on its own — nothing it uses points at the video framework — and its full 256-line error-lesson method is what runs, usable from any workspace.

## What to check

1. **Nothing reaches into the video framework.** Check every file this agent uses. If even one path points there, that is a failure.
2. **The full method is what runs.** Not the 64-line summary. **Compare what runs against the 256-line source and say honestly which it is.** A summary that was expanded to look thorough is still a summary.
3. **The 256-line source is still on disk, unchanged.** It is the truth; it should not have been edited or replaced.
4. **It works from another workspace.** Not from the video framework. If you can only verify it inside the video framework, that is **UNVERIFIED**, and you should say so rather than pass it.
5. **Case banks untouched.** Not moved, merged, rewritten, or deleted.
6. **The agent file's copy untouched** and still exact.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if anything still points at the video framework, if the summary is what runs, if the source was edited, or if case banks were touched.
- **UNVERIFIED is honest.** The "works anywhere" claim is the easiest thing in this task to assert and the hardest to prove. If you cannot prove it, say UNVERIFIED.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

Two things worth watching. First, whether the Builder reported a much shorter method as complete because it looks finished. Second, whether "works in any workspace" was actually true or only ever tested in the one workspace that was convenient.

## Write your report to

`openspec/tasks/TASK-029/testing-report.md`. Leave every other file untouched.
