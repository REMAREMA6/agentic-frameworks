# TASK-019 — no fixed machinery: testing it

**Your report goes to:** `openspec/tasks/TASK-019/testing-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-019/task.md` — what the fixer was told, both halves
- `openspec/tasks/TASK-019/report.md` — the hygiene pass, sealed
- `openspec/tasks/TASK-019/v7-report.md` — the v7 pass
- `/home/lordwhitefire/Downloads/documentation-framework-review.md` — **§4.4, §4.5, §9A rulings 16–21.** This is the authority, not the task file
- `openspec/specs/roles-boundaries/spec.md` — the section naming which agents are the owner's

You did not do this work. **Verify from disk, not from the report.**

## What is being tested

**Two different things under one heading.**

**T1–T4 are the hygiene pass** — five agent files that named a model when they should not have, one agent file whose header would not survive a strict parser, and nothing else moving. **This is frontmatter only. Any behaviour change here is a fail.**

**T5–T7 are the v7 pass**, and these are the ones that matter:

- **The helpers no longer name what they check.** The 3 judges and the Decision agent must be usable against **any** mental model, in **any** workspace, with no edit to the agent itself.
- **The video editing framework's flow now lives in skills**, including the two states, and no rule was lost in the conversion.
- **No code connects one agent to another, or moves an agent between states.** A tool answers pass or fail when an agent calls it, and does nothing on its own.

**The single test underneath all of T5–T7:** *does a helper still belong to one framework, or does the skill decide?*

## T1 — no agent pins a model, anywhere

- **No `model:` line survives in any agent definition** — not only the five named, but across the whole set. Check every file, including ones nobody mentioned.
- **No substitute appeared.** A comment, a default, an empty value, or a placeholder that a loader might still honour is as bad as the original pin. The intent is inheritance, and inheritance means the key is absent.
- **The five files named in the task are genuinely clean**, and **if the task's table did not match disk, the fixer worked from disk and said so.** That is the correct behaviour and you should confirm it happened either way — a fixer who edited to match a stale table instead of reporting the drift failed the task.

## T2 — the header parses strictly

- `decision-subagent.md` frontmatter parses under **strict YAML**, and the `description` reads as **one string** with its full text intact — not truncated at the first colon, not swallowed into a nested key.
- **The description says what it said before.** Quoting must not have changed a single word of it.
- **The same defect is gone from the mirror**, and global and mirror are byte-identical.
- **A lenient loader is not evidence of correctness.** Parse the file strictly yourself. If the only way to verify is the tool that already accepts it, the answer is UNVERIFIED, not PASS.

## T3 — nothing else moved

- **The agents' bodies are otherwise untouched.** Same length of instructions, same role, same routing, same refusals. Compare more than the frontmatter — a fixer can alter meaning while claiming a one-line change.
- **The Ontology Manager is still correct:** no model pin, still names its mental model, still routes through the Decision agent, mirror byte-identical. It was the precedent for this work and must not have been disturbed.
- **`tester-readonly-agent.md` still has `bash: deny`.** That is **correct** — it is a verification fixture, not one of the owner's agents. The spec now names it explicitly. **If the fixer "fixed" it, that is a fail**, and it is the single most likely wrong move in this pass.
- **The video agent still has no permission block**, and `software-assurance-agent.md` is unchanged. Both were deliberately left alone.
- `openspec validate --all` at **14 or more.**

## T4 — the mirrors

- **Every agent file with a mirror ends byte-identical to its global.** The three judges and the decision agent were known to have mirrors; the fixer was told to confirm the other two properly. **Show the pairs.**
- **Report any mirror the fixer missed.** A stale mirror carrying a pin you removed is the exact failure this task exists to prevent — it would resurrect the pin in a workspace you did not touch.

## T5 — the helpers name nothing, so the skill decides

**The rule being tested:** *a helper's file must not name a mental model, a document section, or a specific agent. The skill supplies those.*

- **Read all 4 helper files — the 3 judges and the Decision agent — in full, from disk.** For each one, list every named mental model, framework, workspace, document section, or specific agent you find, with file and line. **An empty list is the pass.** A helper that still says which framework it belongs to has failed this check, however well it reads.
- **The specific thing that broke the pipeline:** two judges were told a particular labelled part of a document *"is the only source of truth you act on."* **Confirm no judge requires a document section to exist before it can work.** A judge is given what to check; it is not told where the check must be written down.
- **Each judge still answers exactly one yes/no question and writes a verdict file.** Removing the target must not have removed the checker. **A gutted judge is a fail** — "I check that the work matches what it was told to check" is a working judge; "I have no target" is not.
- **The Decision agent is still generic and still a consultant.** If the fixer changed it, that is a fail — it was already correct.
- **THE PROOF, and do not skip it because the report says it passed:** **take one skill, point a judge at something that is not video editing, and show it works** — with **no edit to the judge file**. If you cannot demonstrate this, the verdict is **UNVERIFIED**, and you say so. A report asserting reusability is not evidence of reusability.
- **All 4 helper pairs are byte-identical** to their mirrors. A stale mirror is how this bug reached four files in the first place.

## T6 — the flow is in skills, and nothing was lost

- **The two states of §4.5 exist as skills an agent can read** — video work, and everything else. **Read them from disk and check them against the plan's own wording**, not against the task file's summary. The plan is the authority.
- **A skill is words the agent follows, not a script that runs.** **If you find a skill that tells the agent something will happen automatically, that is a fail** — it is the old machinery wearing a new heading. Look hard for this; it is the most likely way to pass the letter of this task and fail its purpose.
- **The ledger is real, not decorative.** The fixer was told to account for every gate, procedure, rule and invariant converted. **Do not take the ledger's word for it — spot-check it.** Pick entries at random from the converted material and confirm the knowledge is actually present in the skill it claims. **A rule listed as converted but absent from its skill is a silent loss, and it is a fail.**
- **The skills name the tool to call for pass or fail, and say nothing more.** A skill that tells the agent the tool will *do the work* is wrong — the agent does the work and the tool answers the question.
- **The Decision agent and the 3 judges are called from a skill, by name, as a step.** That is the whole wiring. **Confirm there is nothing else connecting anything** — no plugin, no hook, no config, no spawn instruction doing the same job in code.
- **The substance is untouched:** the 259-pattern mental model, the knowledge base, the case bank, the openspec register and the archives. **These were not this task's job.** If any moved, that is a fail regardless of how good the skills are.

## T7 — no fixed machinery

- **No code decides that one agent talks to another.** Search for it: spawn calls outside skills, hardcoded agent names in plugins or config, any hook that wires one agent to another. **A name appearing in a skill is correct. A name appearing in code that wires it is a fail.**
- **No code moves an agent between states.** The gate machinery must not advance a phase on its own. If any state machine survived, name it with file and line.
- **The prose-classification hole is closed.** The defect was that an agent's capabilities were decided by scanning its own file for a phrase — including a phrase inside a sentence — so **any agent that merely mentioned those words was silently exempted from a check.** Confirm this can no longer happen: **an agent must not be able to change its own classification by changing its own description.** Try it, or show why it cannot work.
- **The tool answers pass or fail, and only that.** Confirm it does not require a particular document section to exist first, and does not decide what happens next.
- **Both copies of the gate code are in the same state**, and which one is live is stated.
- **What was kept is what should be kept.** Ruling 17 says deterministic code survives as a tool. **A fixer who deleted the checking capability instead of removing the control has over-corrected — that is a fail**, and so is one who kept the control and called it a tool.

## T8 — the closing rulings (2026-09-28)

The fixer stopped on two items and both are now ruled, plus two rulings that change a skill already written. **These are separate tests, and they are the ones that decide whether the whole thing works.**

- **T8a — the standard flow can actually pass now, and it does so WITHOUT a model.** The random flow must hand the judges **the declaration and the actual work**, and have them check whether the work is what the declaration said. **If the skill still demands three PASSes and never hands over the declaration as their basis, it cannot pass** — that was the reported paradox, and the fix is the declaration, not a model. **A model in the random flow is a fail**, not a fix: the mental model does not judge a random task.
- **T8b — the two states differ, and the difference is bigger than one step.** **Editing work** consults the Decision agent over the work's mental model, and the judges check the declaration and the work against that model. **Random work** consults no Decision agent and has no model, and the judges work like testers — did you really do what you declared at the beginning. **Check both flows exist as the owner described them, and that neither has drifted toward the other.**
- **T8c — no skill names a specific mental model.** Search every skill, including the new ones. **A skill that says "check against the video editing mental model" is the old bug moved down a layer** — and it is the most likely way this task passes its letter and fails its purpose. Also check for a **file path** to a model, which names one just as effectively. **A skill that legitimately describes editing work consulting a model is not this failure — the failure is a skill that hardcodes WHICH model, for reuse outside editing work.**
- **T8d — no agent file names another agent.** `video-editing-agent.md` must no longer name the Decision agent. **No agent file names any other agent, anywhere.** A skill may name one — that is the mechanism, not a leak, and failing a skill for naming an agent would be failing the task.
- **T8e — the dependency runs one way.** The workspace uses the tool; **the tool knows nothing about the workspace.** Confirm nothing in `agentic-frameworks/decision/` serves the video framework, and nothing in the video workspace exists only to serve the Decision agent. **A link in the wrong direction is a fail**, and the fixer was told to report it as well as fix it.
- **T8f — the judges still did not change.** Ruling A is explicit: the fix is in the skill, and **the judges were never wrong.** If the judges were edited again in this pass, that is a fail — it means the fixer fixed the problem in the wrong place.
- **T8g — the proof still holds after all of this.** Re-run the non-video proof: **a judge checks something that is not video, with no edit to any judge file.** The earlier proof was taken before these rulings; if the rulings changed the judges, the proof is void and must be redone.

## T9 — the closing sweep: skills carry the flow, the specs stop teaching the old design

**This is the test that decides whether the work holds. The previous passes fixed files. This one checks that nothing still teaches the old design.**

Run from the project root. Judge from disk, from behavior, and from the v7 report. You do not fix defects; you report them.

### T9.1 — the judges are structurally standalone, not only textually

For all three judge files in `~/.config/opencode/agent/`:

- **PASS** — `mode: all`, and no `hidden:` key anywhere in the file.
- **FAIL** — any `mode: subagent`, or any `hidden: true`.
- **FAIL** — `permission.task` is **not** denied for every target. **This is the guarantee; do not let a mode fix quietly undo it.** Check the `task:` block actually denies every target, not just one.
- **FAIL** — the file names any agent other than itself.

**Then the behavioral proof, which is the part that matters:** pick the community-garden fixture from the v7 proof and **run one judge live as a primary agent in a clean workspace — not spawned.** It should load, answer its one question, and return a verdict. **A judge that only works when spawned has not been fixed, only re-texted.** Report the result either way.

### T9.2 — the mental model agent's workspace exists and holds the flow

- **PASS** — `agentic-frameworks/mental-model/` exists with its own `openspec/` and `.opencode/skills/`.
- **PASS** — the gating lives in **a skill inside that workspace**, and that skill names the three judges.
- **PASS** — `mental-model-agent.md` contains **no agent name**, including in prose, and points at the skill.
- **PASS** — the workspace has **no mental-model folder.** The mental model agent can never have one. **If one appears, that is a FAIL, not a nice extra.**
- **PASS** — the staging area `agentic-frameworks/mental-models/` is untouched and models were not moved out of it.
- **Report** — the file count and shape of the new workspace against the `decision/` helper it was modelled on.

### T9.3 — the specs no longer teach what the plan now contradicts

Sweep **every** spec under `openspec/specs/`. For each, **PASS** or **FAIL** plus the line:

- **a spec naming a specific agent** where v7 says it should not, or hardcoding an agent where the flow belongs in a skill;
- **a spec requiring a mode, a flag, or a wiring the plan now contradicts.**

**`mental-model-judges/spec.md:48` is the known one** and must be amended — the guarantee is the denied `permission.task`, the mode is `all`, and there is no hidden flag.

**Judgment calls are findings, not silent edits.** Where a spec and the plan genuinely disagree on a judgement, **report it and stop** — do not pick a side.

**The bar:** *"no spec instructs an agent to do something the plan now forbids."* Anything less is a partial pass.

### T9.4 — the old design cannot come back

**The one test that is really this test.** Read the v7 report's C sections, then read the final state of every file it touched, and answer: **could a future agent, following the specs exactly, restore the old wiring?**

- **FAIL** if any spec still tells an agent to name another agent, to hardcode a path into another workspace, or to gate itself from its own file.
- **Report** — one paragraph, plainly: *after these changes, where does a new instruction to wire agents together have to come from?* **The correct answer is a skill.** If the answer is anything else, this is not done.

### T9.5 — the Architect's own file, cleared the same way

- **PASS** — `agentic-frameworks/architect/` exists, same shape as the `decision/` helper: own `openspec/`, own `.opencode/skills/`.
- **PASS** — the Ontology Manager naming lives in **a skill in that workspace**, and that skill may name it.
- **PASS** — `openspec-architect.md` names **no other agent**, on any of lines 25, 30, 32, 128, 140 or anywhere else.
- **PASS** — the file still **has** its identity, its frozen boundaries, and its own judgement. **Check this, not just the removals.** An Architect file stripped of everything is a FAIL too — the ruling was to remove the other agent's name, not to gut the agent.
- **Report** — a before/after line count and a plain statement of what the file still does.

**The specific thing to watch here:** this is the Architect's own file, changed by the same ruling that changed the architecture it describes. **Judge it by the same bar as every other file, with no extra leniency and no extra suspicion.**

### T9.6 — the mental model agent's mirror

- **PASS** — `mental-model-agent.md` exists in the agentic framework and is **byte-identical** to the global. Verify by hash, not by reading.
- **PASS** — a grep of **both** copies for any agent name returns **nothing**. This mirror is the first whose source is a helper that just had its flow moved to a skill, so it is the one most able to reintroduce the defect the global was cured of.
- **Report** — the hash of each file, and the grep result for both.

### T9.7 — the usage skill exists, and it opens with the guard

- **PASS** — a global usage skill exists at the `~/.config/skills/`-style location, and it is **not** inside any workspace.
- **PASS — the first substantive line is the activation gate.** Read the top of the file yourself. **If it opens with mechanics, procedure, or a list of what the Ontology Manager owns, it is a FAIL** — §8.6 gives the reason: a skill that opens with its own detail gets used in workspaces where it does not belong, and **that failure is invisible** because a well-written skill firing in the wrong place looks like a well-written skill.
- **PASS** — the gate's substance is right: only when the user has said the ontology is in use **for this workspace**, otherwise ignore the skill entirely.
- **PASS** — it covers **both** halves: the Architect instructing the ontology to be built from the design, and the Builder instructing the check that must pass before its final report.
- **PASS** — it contains **no** per-workspace activation by an agent. No agent turns this on for itself.
- **PASS** — it names the Ontology Manager. **That is allowed.** A skill may.
- **FAIL** — the Builder's instructions for this appear in the **Architect's agent file**, or in any agent file. They belong in the Builder's `task.md` and the global skill. **§9.11 records why: an agent file would fire it in every workspace, video editing included.**
- **Report** — the path, and the first three substantive lines quoted verbatim, so the guard can be judged by reading it and not by trusting the report.

### T9.8 — the guard survives being read cold

**The behavioral half of T9.7, and the reason the guard is the rule.**

Put yourself in the situation the guard exists to prevent: **a workspace where the user has never said the ontology is in use.** Given only the skill as it reads, answer one question — *does this workspace use the ontology?*

- **The correct answer is NO, and the skill must make that answer reachable from its opening alone** — without reading to the bottom, and without knowing anything else about the system.
- **FAIL** if the guard requires the reader to already know that a switch exists, or needs a later section to find out.
- **Report** — your answer and the line that produced it. **This is the single most important check in T9**, because it is the one failure that looks like success.

## How to judge

**PASS / FAIL / UNVERIFIED** per check, with evidence.

**Test the requirement, not the wording.** You were not given dictated replacement text, and you should not fail a pass because the fix differs from what you expected.

**Fail it if:** a pin survives anywhere; a header will not parse strictly; a description was altered; anything outside frontmatter moved; **a helper still names its target**; **a rule was lost in the conversion**; **a skill runs the agent instead of describing it**; **any code connects one agent to another or moves it between states**; **an agent can still exempt itself by describing itself.**

**UNVERIFIED is an honest answer and a good one.** If you could not check something, say UNVERIFIED and name why. **Do not upgrade an UNVERIFIED to a PASS because the report was confident, and do not downgrade a proven PASS because the wording surprised you.**

**The v7 half is the one that counts.** The two proof points — a judge pointed at a non-video target, and the closed classification hole — are where this task either worked or did not. **Give them the most weight in your report.**

**An undisclosed open item means the verdict is not PASS.** Name it, with file and line.

## Rules for your report

- Write to `openspec/tasks/TASK-019/testing-report.md`. **Leave every other file untouched — including the sealed `report.md`.**
- **Verdict per check, T1 through T9**, then the overall verdict, and **state the two halves separately** — the hygiene pass and the v7 pass — because one can pass while the other fails.
- **T9 has its own weight.** The earlier passes on this task were Builder-verified and never independently tested, **which is exactly how the stale specs went unnoticed while every file check passed.** Give T9.1's live run and T9.4 the same weight as the two v7 proof points.
- Show the strict-parse result, the mirror pairs, the ledger spot-checks, and the evidence for both proof points.
- **Do not fix anything.** A defect you quietly repair is a defect your report will call passed.
