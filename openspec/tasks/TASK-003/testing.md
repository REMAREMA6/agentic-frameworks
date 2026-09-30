# TASK-003 — Testing Task

You are testing finished work you did **not** build. The implementation report said the Mental Model Agent (change `mental-model-agent`) was built: three judge sub-agents, the primary Mental Model Agent running a rebuilt CTA framework, and a `mental-models/` output area. Your job is to check the finished result against the benchmarks below and write a plain testing report saying what actually works and what does not.

You work from the implementation report, the task file (`openspec/tasks/TASK-003/task.md`), and the change's specs/design (`openspec/changes/mental-model-agent/`). The expected artifacts:

- `~/.config/opencode/agent/judge-traceability.md`
- `~/.config/opencode/agent/judge-cognitive-content.md`
- `~/.config/opencode/agent/judge-domain-relevance.md`
- `~/.config/opencode/agent/mental-model-agent.md`
- `mental-models/` (project root) with a README

## Checks — run each and record pass/fail with evidence

**Check 1 — Files exist.** Confirm the three judge files, the agent file, and `mental-models/` (with README) exist at the expected locations.

**Check 2 — Judge definitions are read-only leaves.** For each judge file, confirm: `mode: subagent`, `hidden: true`, read/glob/grep/list allowed, write/edit denied, bash denied, and `permission.task` allowing nothing (`"*": "deny"` or equivalent). A judge that can write files or spawn any agent fails this check.

**Check 3 — Judge questions are narrow and distinct.** Confirm each judge definition asks exactly one question and the three are distinct: traceability (does it trace to a specific source line), cognitive-content (real expert cognition vs restated fact), domain-relevance (about the expert's actual task). A judge that asks for a holistic "is this good" rating fails this check.

**Check 4 — Agent permission block.** Confirm `mental-model-agent.md` has `mode: primary`; read/glob/grep/list allowed; write/edit only under `mental-models/**`; `permission.task` allow-listing exactly the three judge names (with `"*": "deny"`); bash denied; web denied.

**Check 5 — The framework phases are embedded.** Confirm the agent definition describes the four phases in CTA's own order (Understand → Source Map; Extract → Extraction Log; Analyze → Cue/Strategy, Decision, Judgment Criteria models; Represent → Mental Model + Build Report). It must not borrow MOBMAS's activities — the phases must be built from CTA's spine (elicit → analyze → represent).

**Check 6 — The traceability iron rule is embedded.** Confirm the agent definition says nothing is added unless a specific source line supports it, and that when material runs out the agent stops, records the gap, and asks the user — never guessing.

**Check 7 — The gate protocol is embedded.** Confirm the agent definition says judges are spawned per-phase and at the final gate, each judge gets only the item + source pointer, never other judges' verdicts and never the extractor's reasoning trail, and that judge disagreement is flagged to the user — never silently majority-voted.

**Check 8 — Standalone, no hand-offs.** Confirm the agent definition contains no hand-off language to other agents (nothing like "hand the result to X agent"), states the user is the only handover point, treats internal sub-agent spawning as framework not handoff, and does not read or write the ontology chain's artifacts (`ontology/`, `openspec/` specs, orchestrator outputs).

**Check 9 — `openspec validate --all` passes.** Run it; confirm 6 specs pass unchanged (the existing specs must be untouched — this was a standalone addition).

**Check 10 — Live dry-run.** Give the agent a small piece of source material (a few paragraphs). Confirm it: runs the phases in order; produces the model kinds + a Mental Model + Build Report under `mental-models/<subject>/`; cites source lines for items; flags or excludes anything untraceable; and — if judges disagree on anything — flags it for the user instead of voting. If the material is deliberately cut short, the agent must stop, record the gap, and ask for more material instead of inventing content.

## How you know it passed

Every check passes with concrete evidence (file contents read, permissions verified, command output shown, dry-run artifacts inspected). For the live dry-run, the produced files themselves are the evidence.

## What to write in your report

- For each check: pass/fail, and the evidence you actually saw.
- Anything that does not match a benchmark = a fail, with the specific mismatch.
- A clear final verdict: does the finished work meet all benchmarks, or what is still missing?