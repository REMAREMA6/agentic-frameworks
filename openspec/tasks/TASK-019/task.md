# TASK-019 — no fixed machinery: clean the helpers, dismantle the video framework into skills

> **This task has two halves.** The **hygiene pass** (unpin the models, fix the broken header) is **done and sealed** — its brief and report stay exactly as they are below. The **v7 work** (three further problems: the helpers name what they check, the video framework is not dismantled into skills, and machinery that runs by itself) is **new and is below the line.** The ruling is `/home/lordwhitefire/Downloads/documentation-framework-review.md` **§4.4, §4.5, §9A rulings 16–21.**

**Your report for the hygiene half goes to:** `openspec/tasks/TASK-019/report.md` (create this folder) — **already written and sealed. Leave it.**
**Your report for the v7 half goes to:** `openspec/tasks/TASK-019/v7-report.md`

**Read first:**
- `openspec/tasks-registry.md` — entry `TASK-019`
- `openspec/specs/roles-boundaries/spec.md` — the section naming which agents are the owner's

## Why this exists

Two problems in the agent definition files. Both are small, both are real, and both were found while closing TASK-007.

---

## Problem one — five agents pin a model

**The owner's decision: no agent definition names a model.** Every agent inherits whatever model the current session is using. A pinned model does not add anything — it **silently overrides the session**, so the agent runs on a model the user did not choose, without saying so.

**This already caused a real incident.** During TASK-007 an independent test ran against a different model than the session was using, and the report had to carry a caveat explaining that the run had not used the model anyone expected. Nothing flagged it at the time. A pin is invisible by design — that is the problem.

**The five files, and the line to remove from each:**

| File | Line to remove |
|---|---|
| `~/.config/opencode/agent/judge-cognitive-content.md` | `model: opencode/big-pickle` |
| `~/.config/opencode/agent/judge-domain-relevance.md` | `model: opencode/big-pickle` |
| `~/.config/opencode/agent/judge-traceability.md` | `model: opencode/big-pickle` |
| `~/.config/opencode/agent/mental-model-agent.md` | `model: opencode/big-pickle` |
| `~/.config/opencode/agent/openspec-architect.md` | `model: opencode/big-pickle` |

**Remove the line. Do not replace it with a comment, a default, or a placeholder.** An agent with no `model:` key inherits the session. That is the whole intent.

**Verify what you found before you edit.** The table above is what was counted on 2026-09-28. **If the count, the filenames, or the pinned value differ from what is actually on disk, the disk wins — report the difference and work from what is really there.** Do not edit a file to match a table that has gone stale.

**Mirrors.** The three judges are mirrored into the video framework. The other two were not found mirrored when this was written — **confirm that yourself** and search properly before concluding. Any mirror carrying the same pin gets the same removal, and every pair must end byte-identical.

**The Ontology Manager is the precedent.** It had its pin removed during TASK-007 and its mirror re-synced. Match that.

---

## Problem two — one agent file has a header that will not parse

`~/.config/opencode/agent/decision-subagent.md` has a `description` in its frontmatter that is **not quoted and contains a colon followed by a space.** Strict YAML reads that as a key and a nested structure, and the description is lost or the file fails outright.

**It works today only because the loader is lenient.** That is not a property you can rely on: the failure would appear at **spawn time**, as an agent that simply will not start, with an error pointing at the wrong thing.

**Fix the quoting so the file parses strictly.** Decide the quoting yourself and make it valid — the requirement is that a strict parser reads the description as one string, exactly as intended.

**The same fix applies to its mirror** in the video framework, and the two must end byte-identical.

### The defect is wider than one file — widened authorisation, 2026-09-28

**The fixer found the same colon-space defect in 12 files, not one, and stopped to ask rather than widening on their own. That was correct, and the answer is yes — with one exclusion.**

**Fix every one of the 12 that is a genuine agentic-framework agent.** This is one defect class across twelve files, not twelve separate findings, and the condition above anticipated it. Leaving eleven unfixed while one is fixed is worse than leaving all twelve: a future stricter loader would then fail on an agent the project believes it already fixed, and the next agent file written will copy the pattern from its eleven unfixed neighbours.

**`alpha-mini` is excluded.** It belongs to a **separate workspace**, is not one of the owner's agentic-framework agents, and is outside this task by the same boundary the owner drew for the verification fixtures. **Name it in your report as carrying the same defect. Do not touch it.**

**The new condition that makes this safe — and it is a condition, not a preference:**

> **The parsed description must be byte-identical before and after.**

Quoting a YAML scalar does not change the value it holds, and the fixer must **prove** that rather than assert it: parse the description under a strict parser before the change and after it, and show the two values are the same characters in the same order. **A fix that alters, truncates, re-wraps, or re-words the description by even one character is a fail.** Any escaping or quoting style is acceptable; a changed string is not.

**Any of the 12 that carries a mirror gets the same fix, byte-identical.**

**While you are there:** check the other agent files' frontmatter for the same class of problem — unquoted scalars containing `: `, or unquoted `#`. Report anything you find. **Fix only the decision agent unless you find the identical defect elsewhere, in which case name it and ask.**

---

---

# THE v7 WORK — added 2026-09-28

**This is now part of TASK-019, so the whole thing can close together.**

**Read the ruling first:** `/home/lordwhitefire/Downloads/documentation-framework-review.md` — **§4.4, §4.5, and rulings 16–21 in §9A.** That is the authority. This file tells you what to build; the plan tells you why.

## The one idea behind all three problems

**There is no fixed machinery. Nothing in code connects one agent to another. A skill is the pipeline — the agent reads it and does the steps itself.**

Code is not thrown away. It survives **inside a skill, as a tool**, and it answers exactly one question:

> **pass or fail**

The agent calls the tool. The tool answers. **The agent decides what to do next.** No tool moves the agent between states, and **no tool runs unless the agent asked for it.**

**The job comes from the skill, not from the agent file.** The Decision agent is one generic agent. If a skill says *"you are the senior here, advise me,"* it advises. If no skill says that, it does nothing. Same file, every time.

**Convert, never delete.** Every gate, procedure and pipeline becomes a skill. The knowledge survives — it changes shape.

---

## Problem three — the helpers name what they check, and that is the bug

**The 3 judges cannot be used for any other mental model in any other workspace. That is the owner's complaint, and it is caused by their own files.**

Each judge file currently describes itself as a *"Judge verdict writer for the video editing methodology framework's decision cycles."* Two of them go further and are told a particular labelled part of the decision document **"is the only source of truth you act on."**

**That is a helper turned into a private tool of one framework.** A judge that names its target cannot be pointed at anything else, and no amount of good wording elsewhere fixes it.

**The requirement, stated as a rule you can check:**

> **A helper's file must not name a mental model, a document section, or a specific agent. The skill supplies those.**

**What that means for the 3 judge files:**

- **Nothing in them may name a mental model, a framework, or a workspace** as the thing being checked. Not in the description, not in the body, not in an example.
- **Nothing in them may require a particular labelled section of a document** to exist before the judge can work. **The judge is given what to check; it is not told where it must be written down.**
- **Each judge still answers exactly one yes/no question and writes its verdict as a file.** That part is the plan and it does not change. Remove the target, keep the checker.
- **Do not add a role, a workflow, or a method to them.** They stay checkers.

**The Decision agent is already generic and that is correct.** Ruling 5 made it a general consultant. **Confirm it stays generic and change nothing about it** — if you find it naming a mental model or a specific agent, that is a defect and you fix it the same way. If it is already clean, say so plainly; a report that invents work is worse than a short one.

**Mirrors.** The 3 judges and the Decision agent are mirrored into the video framework. **Every pair must end byte-identical** — the mirror rule in the plan has no exceptions, and it is how this exact bug spread from one file to four.

---

## Problem four — the video editing framework is not dismantled into skills

**The pipeline lives in gates, working procedures and framework documents. It should live in skills.**

**What is there now, for scale:** `methodology/` 321 files, `openspec/` 273 files, one plugin, three tools (`tools/edit`, `tools/probe`, `tools/validate`). Skills exist already at `.opencode/skills/` — `video-editing` and `entry-file` — so **the destination is not a guess, and you should read `video-editing/SKILL.md` before deciding anything.**

**Convert these into skills, because each one is a flow the agent should be reading rather than machinery it should be running:**

| Today | Becomes | The skill tells the agent |
|---|---|---|
| `methodology/framework/` — the skeleton, editing core, artifacts | skills | what the flow is, in words |
| `methodology/framework/validation/` — invariants, rules | a skill + a **tool it calls** | *call this to find out pass or fail* |
| `openspec/working-procedures/` — the procedures | skills | the steps, one per skill |
| the two-state flow (§4.5) | **two skills** | which flow you are in |
| `tools/edit`, `tools/probe`, `tools/validate` | **tools named inside skills** | *this is the script you will use* |

**The two states are the important part. The plan gives them exactly — §4.5. Read them there and build them as they are written:**

- **State A, video work** — probe everything first and analyse; ask the Decision agent; it asks for facts; the facts come back as **artifacts carrying information**; the decision artifact holds what was decided and why; **then** declare and walk; the judges check against that artifact; passed, close it and move on.
- **State B, everything else** — probe; declare and walk; the judges check what was done **against what was declared, with no mental model connected and no decision agent**; pass or fail.

**A skill is words the agent follows. A skill is not a script that runs.** If you catch yourself writing something that *moves the agent* rather than something the agent *reads*, that is the old machinery wearing a new heading — stop and do it as words.

**Rules for this part:**

- **Convert, never delete.** Every gate, procedure, rule and invariant must survive the conversion **in some form**, inside a skill. If you cannot say where a piece of knowledge went, you have not finished. **List it in your report as a ledger: what went where.**
- **The agent reads skills. It does not read the framework as a pipeline.** The knowledge base, the 259-pattern mental model, the case bank and the openspec register are **not yours to touch** — they are the substance, and the substance stays exactly where it is.
- **A skill must say which tool to call for pass or fail**, and that is all a tool is asked to do. Do not write a skill that tells the agent the tool will do the work.
- **The Decision agent and the 3 judges are called by the skill, by name, as a step.** That is the whole wiring. There is nothing else to connect.
- **Do not add a hardcoded connection anywhere** — not in a plugin, not in a hook, not in a config, not in a spawn instruction. If a skill can say *"now consult the Decision agent"*, no code needs to.

---

## Problem five — machinery that runs by itself

**One piece of this was reported and deliberately left alone last pass. It is now yours.**

`decision-gate.ts` — in `agentic-frameworks/decision/plugins/` and a copy in `~/.config/opencode/plugins/` — currently does three things that ruling 16 and 17 do not allow:

1. **It advances a state machine by itself.** It decides what phase an agent is in. **No code decides that.** The agent decides, by following a skill.
2. **It classifies agents by scanning their file for a phrase.** It looks for `artifact_writer: true` **anywhere in the frontmatter text, including inside a sentence** — and it is not a real key. **The consequence is a hole: any agent that merely mentions those words in its description is silently treated as unable to edit, and escapes the check. Three judge files already contain those words without meaning to.** An agent must not be able to grant itself an exemption by describing itself.
3. **It reads a particular labelled section of a document as the only valid input.** A tool that only answers *"is this section well-formed"* is a flow controller wearing a tool's name.

**What it becomes:**

> **A tool that answers one question: pass or fail. The agent calls it. It answers. Nothing else.**

**Concretely:**

- **No state machine.** Remove the phase-advancing. If a piece of state is genuinely needed to answer the question, keep only that, and say what it is for.
- **No classification by prose.** An agent's capabilities come from its permission block and from the skill — **never from a substring match on its own description.** If the exemption is still needed, it must be something the system reads deliberately, not something an agent can write by accident.
- **No required document section.** It answers the question it is asked. It does not insist the question was written down a particular way first.
- **Keep what is genuinely useful.** A deterministic check that can tell pass from fail is worth keeping — that is ruling 17. **You are removing the control, not the capability.**
- **Both copies must end in the same state**, and you must say which is the live one and what the other is.

**A tool that changes an agent's phase, or exempts an agent from a check, is the thing ruling 16 forbids — whatever it is called.**

---

## What "done" looks like

**You are not done until all four of these are true:**

1. **No agent file names a mental model, a document section, or a specific agent it works with.** The 3 judges and the Decision agent are clean, and their mirrors are byte-identical.
2. **A judge can be pointed at any mental model by a skill**, with no edit to the judge itself. **Prove it** — take a skill, point a judge at something that is not video, and show it works.
3. **The video framework's flow is in skills**, and the two states of §4.5 exist as skills an agent can read. **The ledger is in your report.**
4. **No code anywhere decides that one agent talks to another, or moves an agent between states.** The gate tool answers pass or fail when called, and does nothing on its own.

**Point 2 and point 4 are the ones that are easy to claim and hard to prove. Prove them or say you could not.**

---

## The closing rulings — 2026-09-28

**You stopped on two items. Both are now answered, and they answer each other. Rulings 22–25 in the plan's §9A are the authority.**

### Ruling A — the paradox dissolves: the basis is the DECLARATION

You reported: the standard flow demands three PASSes, supplies no basis, and the judges' own rule says absent basis is FAIL. **You were right on all three counts, and the resolution is not the mental model.**

**Correct this, because I got it wrong in the first version of this section and the plan's §4.5 had it right all along: the two states are the two flows, and the model is only in play for the editing one.**

> **The two states are EDITING work and RANDOM work. The mental model does not judge a random task. That is exactly why the Decision agent is not consulted for a random task.**

**So `standard-work-flow` is right to have no mental model. Do not put one in.** That was my error and I am overruling it.

**The random flow, exactly:**

1. **Probe.**
2. **Declare** — at the beginning, what you are going to do.
3. **Walk** — do it.
4. **Judges check two things only: the declaration and the actual work.** Did you really do what you said at the beginning? **No model. No decision agent. No reasoning to consult.**

**So the basis the flow was failing to supply is THE DECLARATION.** The skill demands three PASSes and never hands the judges the thing they are supposed to measure against. **The fix is one instruction: the flow must hand them the declaration and say plainly that it is their basis.**

**And this is the shape you should recognise:**

> **The judges are like testers.** For a random task they are testers — they check the work against the declaration. **For an editing task they do more, because that work has a mental model: they check the work against the model as well.** Same three judges, same questions, **different basis, chosen by the skill.**

**Nobody is wired to anything. The skill hands the judges whatever they measure against — a model for editing work, a declaration for random work — and the judges do not care which, because they were never holding a target in the first place.** That is the whole reason they are reusable, and it is why the declaration-as-basis is not a lesser fallback: **it is the correct basis for work that has no model.**

### Ruling B — the name moves out of the video agent's file, into a skill

`video-editing-agent.md` loses the reference to the Decision agent. **Naming an agent inside a skill is correct and expected — that is where the wiring is supposed to live. The identity is what must stay clean.**

- **No agent file names another agent.** Not the video agent, not the Decision agent, not anyone. An agent's file says who it is, and it names nobody else.
- **A skill may name a specific agent.** That is the mechanism, not a leak. The skill for the video workflow says *"when you need a decision, consult the Decision agent."*

**The video agent's file should end up naming no other agent at all.** That closes done-condition 1 properly, and it was my wording that was too wide when I ruled otherwise — the plan's own rule is about *helpers naming their target*, but the owner's answer is stricter and simpler: **the identity wires nothing.**

### Ruling C — a mental model belongs to the work, not to the agent

**This one is bigger than the two items you stopped on, and it changes a skill you have already written.**

The plan said an agent *owns* its mental model. **That was too narrow.**

> **Shorts Studio is a workspace with a mental model and no agent in charge of it.** A place where short videos get produced, with the model guiding how decisions are made there. That model works exactly as it does in an agent workspace.

So **the model belongs to whatever is doing the work.** The Decision agent and the 3 judges **consult the model of the workspace they were called into** — whatever that workspace turns out to be. Pin them to video editing and they can never check the next thing the owner builds.

**The reader rule does not change:** nobody reads the model of the work they are doing. The Decision agent reads it to decide; the judges read it to check. **It now simply covers every workspace, agent or not.**

**What this means for the two skills you wrote — and note that one of them was already right, which I got wrong:**

- **`video-work-flow`** — editing work. The Decision agent consults the mental model of that work, produces the decision artifact, the agent declares and walks, and the judges check the declaration and the work **against the model as well as the declaration.** **Check it names no specific model** — a skill that says *"check against the video editing mental model"* is the bug that stopped these judges ever being reusable, moved down a layer into a file that is easier to change and therefore easier not to notice.
- **`standard-work-flow`** — random work. **It is right to have no mental model in it, and it is right that the Decision agent is not consulted.** **Keep that. Do not add a model.** The only thing missing is the one instruction from Ruling A: **hand the judges the declaration as their basis.** That is what makes the three PASSes reachable.

**And the check that matters most, because it is the one I expect you to almost miss:**

> **No skill anywhere may name a specific mental model, a specific file path to one, or a specific framework as the thing to check against.**

**If you only remove the hardcode from the judges and leave it in the skills, you have not fixed anything.** A skill that hardcodes the target is the same defect in a softer file — and a softer file is the easier place to miss it.

### Ruling D — the contractor rule, for anything that carries code

**The Decision agent and the 3 judges are contractors.** They come in, do the job, and leave. **They do not own the work.**

> **A skill or tool that uses them belongs to the workspace doing the work** — the video editing workspace, not the Decision agent's workspace.

**To reuse a concept elsewhere, make a copy or rebuild it there.** Duplication is the cheap price; wiring is the expensive one. **The state machine tool belongs to the video editing workspace because that is where it is used** — and if the next framework wants that concept, it gets its own copy, not a link back.

**So confirm it, and report it:** does anything in `agentic-frameworks/decision/` actually serve the video framework, and does anything in the video workspace exist only to serve the Decision agent? **The dependency should run one way — the workspace uses the tool — and the tool should know nothing about the workspace.** If you find a link in the other direction, that is a finding, and fixing it is yours this time.

**The reason, so it guides the rest of your judgement:** hardcoded things must be remembered and coordinated before anything else can use them. **A skill or a tool just gets added** — you write another one, and nothing clashes. **Hardcoding is what forces the owner to hold the whole system in their head. Skills let them forget.** Flexibility is the whole point.

---

---

## The last two stops — 2026-09-28, owner

**You named two things you did not fix. Both are now ruled and both are yours.**

**And the reason they are still broken is worth stating, because it is the same reason this whole task exists:**

> **The agent files are now v7. The specs are still pre-v7. And the specs are what the next agent reads.**

You fixed what the files *say*. Two files still *are* the old design, and a third file is still shaped by it. **A future agent opening the specs would be told to put this all back — and it would be following instructions correctly.** So this is not tidying. **It is the last place the old design can still come from.**

### A — the judges are still structurally welded, not just textually

`mode: subagent` and `hidden: true`, on all three:

```
judge-traceability.md        mode: subagent   hidden: true
judge-cognitive-content.md   mode: subagent   hidden: true
judge-domain-relevance.md    mode: subagent   hidden: true
```

The plan gives **all 12** `mode: all` — spawnable **and** usable as a primary in any workspace. **A judge that can only be spawned, and is invisible in the agent list, cannot stand on its own in a workspace.** Same defect you fixed in the text, one layer down.

**The ruling: `mode: all`, and `hidden: true` goes. Keep `permission.task` denied.**

That is not a compromise — it is what the spec was actually asking for. Read why it set those three together: *"so a judge SHALL NOT spawn any further agent."* **That guarantee comes from `permission.task` being denied. The mode and the hidden flag are belt-and-braces that cost standalone-ness and buy nothing the permission does not already buy.**

- **All three go to `mode: all`.** Remove `hidden: true` from all three.
- **`permission.task` stays denied for every target, on all three. Do not touch it.** That is the real guarantee, and it is the reason the spec set the other two in the first place.
- **Change nothing else in the judges.** Their bodies are correct now. **If you find yourself rewriting a judge body again, stop — you are fixing the wrong thing.**

### B — the mental model agent judges the mental model it built. That is its own work.

It was called out of scope before. **It is in scope now, and the home is settled.**

- **The mental model agent's workspace does not exist.** It is one of the two the plan says are still to be created, and this is the moment. **Create it** — same shape as `decision/`, the other helper: its own `openspec/` register, and `.opencode/skills/`.
- **It does not get a mental model folder, and this is not an oversight.** The plan is explicit: the mental model agent **can never have one** — it is the builder. The models themselves stay in the staging area and move to their owner's workspace; **do not move staging.**
- **The gating becomes a skill in that workspace.** It carries what lines 51–55 currently carry: when a gate happens, that there are three, what each is given, and what happens when they disagree. **A skill may name the judges by name. That is the mechanism, not a leak.**
- **`mental-model-agent.md` loses lines 51–55** and points at the skill instead. **No agent file names another agent — this one now included.**

### C — sweep the specs, because they are the instruction set

**This is the part that decides whether the work holds.**

`mental-model-judges/spec.md:48` orders `mode: subagent`, `hidden: true`, and denied `permission.task` together. **That spec is the reason the judges are welded.** It is not a wrong file to edit — **it is the thing that taught the wrong thing.**

- **Amend it** so it matches the ruling: the guarantee is `permission.task` denied; the mode is `all`; there is no hidden flag.
- **Then sweep every spec under `openspec/specs/`** for the same two classes of stale instruction, and **report what you find:**
  - **a spec naming a specific agent** where v7 says it should not, or hardcoding an agent where a skill should;
  - **a spec requiring a mode, a flag, or a wiring the plan now contradicts.**
- **Fix what is unambiguous. Name what is not.** A spec that contradicts the plan on a judgement call is a finding, not a silent edit.

**Reasoning you should hold while you do this:** the reason every skill and every spec exists is so nobody has to hold the system in their head. **A spec that teaches the old design does exactly the opposite — it puts the whole system back into the head of whoever reads it next.** That is the thing being fixed here.

### D — the Architect's own file. Same defect, third file. The owner has ruled.

You disclosed it and stopped. **That was correct** — the scope was not yours to widen, and widening it would have been the one unrecoverable mistake in this task. The owner has now ruled it in.

`openspec-architect.md` names the Ontology Manager on **lines 25, 30, 32, 128, 140.** That is defect B, in a third agent file. It is the same class, the same shape, the same fix.

**Two things about this one that make it different from B, and you should hold both:**

- **It is the Architect's own file.** You are changing the agent whose judgement produced the architecture that is changing it. **Do not let that make you careful only in the writing — apply the same rigour.** The test is the same test: does an agent file name another agent.
- **The owner ruled this. The Architect did not.** An agent never widens its own scope, and never narrows it either. **Whatever the Architect's own file says about who decides, the answer was given by the owner and it stands.** If the file's own text appears to contradict the ruling, that is a finding to report, not a reason to stop.

- **Create the Architect's workspace** — the other of the two the plan says are still missing. Same shape as `decision/`: its own `openspec/` register, `.opencode/skills/`.
- **The Ontology Manager naming moves into a skill in that workspace.** All five lines. The Architect file keeps its identity, its frozen boundaries, and its own judgement — **it loses the other agent's name, nothing else.**
- **Change nothing else in the file.** You are not rewriting the Architect.

### E — the mental model agent's mirror. The home now exists.

You recorded this rather than creating it, because a mirror is a ruling. **Correct. The owner has now made it.**

- **Create `mental-model-agent.md` as a byte-identical mirror of the global**, on the same terms as the other 11: same bytes, not a paraphrase.
- **One extra requirement, specific to this pair.** This is the first mirror whose source is a **helper that has just had its flow moved out to a skill.** So the mirror must be checked for the same residue the global had: **no agent name, anywhere.** A mirror that reintroduces the defect the global was just cured of is worse than no mirror, because it looks correct.
- **Prove it:** byte-identical to the global, and a grep of both for agent names returns nothing.

### F — the Ontology Manager usage skill. It was promised twice and never built.

The user found this. **The plan asks for it in two separate places and the file does not exist.** Global skills are still only the six openspec ones.

**First, do not confuse it with the skill that does exist.** `ontology-manager-cycle` is the **Ontology Manager's own** procedure, living in its own workspace, describing what it owns. That one is done. **This is a different thing:** the skill that tells an agent *how to instruct* the Ontology Manager.

**Why two agents need it — this is the part that makes it matter, so read it before writing anything:**

`roles-boundaries/spec.md:45` fixes the order of work: **Architect designs → Architect instructs the Ontology Manager to build the ontology from that design → Builder builds → Builder instructs the Ontology Manager to check the work against the ontology → it must pass before the Builder's final report.**

**So the Architect needs it to build the ontology, and the Builder needs it to check the work. Both point at a file that has never existed.** That is why the chain feels loose right now: the two ends of it have nothing to call.

**The one rule that matters most, and the easiest one to get backwards:**

> *"It must open with the activation gate, not the mechanics — 'use only when the user has said the ontology is in use for this workspace, otherwise ignore this skill entirely.' Guard first, procedure second. Otherwise the skill's own detail makes me use it in places it does not belong."* (§8.6)

**Write the guard first, then stop and read it back. If the skill opens with anything except the guard, it is wrong** — and the failure is quiet, because a well-written skill that fires in the wrong workspace looks exactly like a well-written skill.

**Hard requirements:**

- **Global**, at the `~/.config/skills/`-style location. **Not in a workspace.** Two different agents use it.
- **Opens with the activation gate**, word for word in substance: the user must have said the ontology is in use for this workspace, otherwise the skill is ignored entirely.
- **The per-workspace switch is the user's, never an agent's.** No agent may turn this on by itself, in any workspace, for any reason.
- **Covers both halves** — the Architect instructing the ontology to be built from the design, and the Builder instructing the check that must pass before its final report.
- **It is the mechanism. It is not the instructions.** The Builder's instructions live in its `task.md` and nowhere else. **Never in the Architect's agent file** — §9.11 records why: that would fire the Ontology Manager in every workspace, video editing included.
- **It may name the Ontology Manager.** It is a skill. That is the mechanism, not a leak.

**And one thing you must not "fix":** `roles-boundaries/spec.md:40` contains the word "Orchestrator". **Leave it.** It is the guard that retires the name — *"it is wrong and gets renamed to Ontology Manager — the name is retired, not aliased."* **A guard that catches the name is not a stale reference.** You flagged the right instinct on the three specs you declined; this is the same reasoning, and it is a trap for a sweep.

## Still not this task's job

| Thing | Why not |
|---|---|
| **The video agent's permission block** | Correctly reverted. Not yours |
| **`tester-readonly-agent.md`'s `bash: deny`** | **Correct and must stay.** A verification fixture, not one of the owner's agents |
| **Adding a `bash` line to `software-assurance-agent.md` or `video-editing-agent.md`** | They inherit bash by having no restriction. Adding a block risks narrowing them. **Leave both alone and report their state** |
| **The mental model, knowledge base, case bank** | The substance. Untouched |
| **The openspec register and archives** | The design record. Untouched |
| **`alpha-mini.md`** | A separate workspace. Named if it appears, **not touched** |
| **The 35 re-judgements** | Separate round |
| **Orchestrator → Ontology Manager renaming** | Separate plan step |
| **CBR's mechanics moving to its own register** | Separate plan step |

## Rules for your report

- **Two reports, because these are two different kinds of work.** The frontmatter pass is already done and sealed in `report.md` — **leave it exactly as it is.** Write this pass to `v7-report.md`.
- **The ledger.** For every gate, procedure, rule and invariant you converted: where it went. Anything you cannot place, name as an open item — a piece of knowledge with no new home is a loss, and a silent loss is worse.
- **State which of the four "done" conditions you proved, and how.** The two proof points need evidence, not assertion.
- **Confirm the mirrors are byte-identical**, all pairs, shown.
- **Name everything you found and did not fix, with file and line.** You have done that well so far; keep doing it.
- **If something here is impossible, stop and say so** rather than doing the nearest easy thing. A partial conversion reported honestly is worth more than a complete-looking one that quietly lost a rule.
