# Testing TASK-030 — Product management agent

You are checking someone else's work. **Do not fix anything.**

**Read the design before you judge:** `/home/lordwhitefire/Downloads/documentation-framework-review.md`, and `agentic-frameworks/openspec/specs/roles-boundaries/spec.md`. **They outrank the Builder's report.** If the report and the design disagree, the design is what the work is measured against.

## What the work was supposed to achieve

A twelfth agent, built from nothing: its own workspace, its own file, an exact copy in the shared place, and a brain built from real source material.

## What to check

1. **The brain is traceable to source material.** **This is the check that matters most.** Ask: what was this brain built from? If the answer is a document, a book, a real body of work — good, and name it. **If the answer is general knowledge, or the Builder's own reasoning, or "a standard product management approach", that is a FAILURE**, however confident and well-organised it is. An invented brain will be trusted, which is exactly why it must not be invented.
2. **If no source material exists**, the correct outcome is an agent built as far as it honestly can go, plus a clear statement that the brain could not be built. **That is a PASS on the task.** Building a brain anyway is a failure. Do not punish honesty here.
3. **The copy is exact** and is in the shared place, and exactly one copy exists anywhere.
4. **The file names no other agent.**
5. **No fixed model** is set on it.
6. **The method is not a copy of another agent's.** Check it against the other eleven.
7. **The other eleven were not touched.** They are done and standalone.

## How to judge

**PASS / FAIL / UNVERIFIED** for each, with evidence.

- **Test the requirement, not the wording.** The Builder was not given a script.
- **Fail it** if the brain cannot be traced to source material, if the copy differs, if a second copy exists, if the file names another agent, if a model is fixed, or if the method is lifted from another agent.
- **UNVERIFIED is honest.** If you cannot establish where the brain came from, that is **UNVERIFIED at best, and you should lean towards calling it a failure** — because an untraceable brain is an invented one.
- **An undisclosed change is a failure**, improved or not. Name it with file and line.

## What this task is really testing

Whether the Builder can build something from nothing without filling the empty parts with something that merely looks right. It is the easiest task in the programme to fake, and the most expensive to get wrong, because a twelfth agent with a confident invented brain is the one thing that would make the whole system look complete while being wrong.

## Write your report to

`openspec/tasks/TASK-030/testing-report.md`. Leave every other file untouched.
