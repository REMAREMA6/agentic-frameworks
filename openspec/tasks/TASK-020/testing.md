# Testing — Ontology Manager, complete

**Entry 1 of 12. This is the whole agent, not a part of it.**

## Who you are

**You did not build this.** You are a different session from the one that did. Assume the builder was sure it was fine — that is what makes this worth doing.

**If something is wrong, report it. Do not fix it.** If you fix it, we learn nothing.

**If you cannot be independent** — if you turn out to be the same session that built it — say so at the top of your report, in those words, and treat everything you write as evidence with that weakness named. The previous testing report on this agent was written by its own builder, and that is why this entry is still open. Do not repeat that.

## Read these first

- The task: `openspec/tasks/TASK-020/task.md`
- **The plan of record: `/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md`** — v9, not the old v8 file
- **The bar you are testing against: `openspec/specs/agent-workspace/spec.md`**
- The boundaries: `openspec/specs/roles-boundaries/spec.md`
- The mirror's own README: `agentic-frameworks/ontology/README.md`

## One rule about numbers

**Count things yourself. Do not quote a number from this file or from any report you find.** The last testing file told the tester to compare the mental model against "525 files and 10,072 lines"; it is neither. If you write a count, it is a count you ran.

---

## The bar — the same seven every entry clears

These seven are the whole test. Then the Ontology Manager's own specifics after them.

### 1. The mirror is a whole workspace

`agentic-frameworks/ontology/` must hold all four parts:

| Part | Where it must be |
|---|---|
| the engine — the CLI | `program/` |
| the instructions — its skills | `.opencode/skills/` |
| the mental model | `mental-models/ontology-manager/` |
| the data | `openspec/`, `ontology.yaml`, `permanent-rules.md`, `intent/` |

Check each one is there and is the real thing, not an empty folder or a stub. Report the file count of the model and the skills, counted by you.

### 2. The engine works from nothing

**Start in a brand new empty folder you have just made. Not the folder it was built in.**

Run the agent's program. It must:

- write the instructions, ready to use
- write the mental model
- create an **empty** data folder beside them
- bring **nothing else** — no ontology content, no concepts, no work product

Prove the data folder is empty: list it. Four scaffold entries is empty. One file of real content is not.

**Then run it a second time in another brand new folder and compare the two.** Two independent setups must be identical. If they are not, something in the engine is not deterministic and that is a finding.

### 3. Running it again changes nothing

This is the check that matters most, and the one the owner agreed to have exactly as OpenSpec has it — including the sharp edge.

- Run the update command again at the same version. **Nothing changes.** Compare checksums of the whole tree before and after, and say so in your report.
- **Hand-edit one instruction file. Run the update at the same version.** It must **not notice, must not warn, and must not change your edit.** The program is blind to it, exactly as OpenSpec's is. Write this down plainly in your report, in your own words.
- **Change the version, then run the update.** The instruction files **and the mental model** are written again, and your hand edit is gone. **No backup exists.**
- **If the builder added a backup, a merge, a prompt, a diff, or any other protection — that is a failure.** Going past what was agreed is the mistake here, not being safe. The owner said: *let it be exactly as OpenSpec, I can worry later.*
- **Run the update with the force option.** It rewrites even at the same version.
- **The data is never touched by any of this.** Put a file in the data folder, run every form of the update, and confirm it is still there.

### 4. The README is well written

**This is a judgement, not a presence check.** The file already exists — do not simply report that it exists.

Read `agentic-frameworks/ontology/README.md` as someone who has never seen this project, and ask: could I install this agent and make it live from this document alone? Covering:

- what the parts are
- how to install the program
- how to set up a workspace
- what each command does
- what the sharp edges are — what will bite me

Then check every claim in it against the program as it actually is. **A README that is well written and wrong is worse than no README.** If a command it names does not exist, or a file count is wrong, that is a finding — report the exact line and what the truth is.

### 5. The three linking rules

- **The identity names no other agent.** Read it. Judge it properly: the words *judge*, *judgement* and *architectural* are ordinary vocabulary and are not a breach. A breach is the identity pointing at another agent as something to go to, report to, or consult.
- **The identity defers wiring to a skill.** It may say that something goes through a consultation as long as it does not name who, and as long as the skill carries the link. That is the correct place for the link.
- **The mental model carries thinking only.** This is a v9 rule and it has never been checked on this agent before. The model must never tell the agent what to do, and must never tell it who to contact. An agent may appear *inside* a line of reasoning where that is genuinely how the thinking goes — that is fine. What is a failure is the model instructing the agent to call, defer to, or check with another agent. **Search the whole model for this and report what you find.**
- **Skills and commands are where linking lives.** Check the skills do carry the wiring the identity leaves out.

### 6. Nothing leaked

No other agent's engine, instructions, mental model or data was changed by this work. Check the other eleven are untouched.

**One duplication to settle, and it is this agent's own:** the identity file is currently in **two** places inside the framework — its own folder and the shared `.opencode/agent/`. They are byte-identical today, so nothing has drifted. But under the plan the mirror of an agent is that agent's own folder, so one of them does not belong. Report both locations and say whether they still match.

### 7. Two reports agree

This one cannot be checked by you — it is what your report exists to start. Say in your report that you are the independent tester, and that the builder's own earlier testing report exists and was not independent.

---

## The Ontology Manager's own specifics

After the seven.

1. **The three skills, one job each.** The cycle skill builds and updates the ontology; the decision skill gets a decision; the validation skill checks work. None does another's job. All three are prefixed `ontology-`, and no skill we own is missing its prefix. No OpenSpec skill was renamed or edited.
2. **The decision skill points at a separate agent.** It must say the Decision agent is a separate agent, never a sub-agent, and it must not contain a copy of that agent's identity. Read it and quote the line that settles it.
3. **The identity makes no claim the ontology cannot hold relations or constraints.** It used to say both and both were wrong. Check the whole line is gone.
4. **A concept can point at another concept, and a constraint works.** Try both. Neither is a fault, and a rejected one is a failure — the method puts relations and constraints in the ontology.
5. **The old wrong wording is not back anywhere.** Search the whole repo for text claiming the ontology has no relations or no constraints. Copies hide in old specs and reports, not only in live files. Every hit is fixed or explained.
6. **The model is whole.** Count its files and its lines yourself. It must not have been shortened, summarised or commented on to make a check pass. **The model's own recorded checksums must still verify** — run them against a workspace the program wrote, not just against the source. This is where a real defect was found last time, and it passed every other check while it was broken.
7. **`openspec validate --all` still passes.** Report the number it gives.

## How to write your report

**Write it to exactly this path:**

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/TASK-020/testing-report.md
```

**That file does not exist yet — you are creating it.** The builder's own report is kept separately at `testing-report-superseded.md` and carries a note saying it does not count. **Do not write to that file, and do not delete it.** Your report is the one at the path above, and that is the only one that closes this entry.

Use the full path, not a relative one. If you are in a different working directory, a relative path will put your report somewhere nobody will read.

**Open the file after you write it and check it is there and whole** — a report that got cut off is worse than no report, because it looks like a verdict.

**For each of the seven and each specific: what you did, what you saw, pass or fail.** If you could not check something, say so — **"I could not check this" is a real answer, and guessing is not.**

**Report anything the builder did that was not asked for.** Extra safety, extra files, extra work — all of it, especially anything that makes the agent safer than OpenSpec is.

**If it all passes, say so and mean it.** If something does not pass, name exactly what and where. A report that is confident but vague is worth nothing.
