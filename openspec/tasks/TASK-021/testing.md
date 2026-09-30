# Testing — TASK-021, the Video editing agent

**You did not build this. You are checking work done by someone else, and your report is what decides
whether the entry closes.**

**Read these first**

- **The task** — `openspec/tasks/TASK-021/task.md` — what was asked for.
- **The plan** — `openspec/tasks/TASK-021/plan.md` — what the builder said it would do, as the owner
  revised it. The build is checked against **this**, not against the builder's first intentions.
- **The shape** — `openspec/specs/agent-workspace/spec.md` — what every workspace must hold, and the
  rule that instructions are skills and commands and never tools.
- **The plan of record** — `/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md` — **v9**.
  It is 70 lines and has six sections. Read all of it; do not work from anyone's summary of it,
  including the task's.

**Treat the agent as a black box.** Build it in a folder that has never been used, read what appears,
and compare. Where a claim concerns destructive behaviour, actually take the destructive path, observe
the result, then restore and re-verify so you can prove your testing left nothing behind.

**Where your report goes:** `openspec/tasks/TASK-021/testing-report.md` — the full absolute path.
You are **creating** it. Do not overwrite `task.md`, `plan.md`, or the builder's report. If a
`testing-report.md` is already there, stop and say so instead of overwriting it.

## Three rules before anything else

1. **Count things yourself.** Never quote a number from the task, the plan, or the builder's report.
   If the task says "24 skills", count them and report what you counted. A report that repeats
   someone else's numbers has checked nothing. **The task's own numbers are not automatically right**
   — the stale-path count in it was already found wrong once, and a number in a task is a claim, not
   a fact.
2. **Open the thing.** A claim in a report is not evidence. Read the file, run the command, list the
   folder.
3. **Throw away a test that is not a test.** If a check matches nothing, matches too much, or passed
   because it ran in the wrong directory, **discard its result** and do not print the number. An
   invalid test reported as a pass is worse than no test — it manufactures evidence. If you throw one
   away, say so in the report.

## Walk v9 clause by clause

The task is written against v9. Check the build against **v9 itself**, clause by clause, and cite the
line number for each judgement. Then check the task's own reading of each clause. This is how
TASK-020's testing report was organised, and it is what catches a task that has misread the plan of
record.

| v9 | the clause | what you check |
|---|---|---|
| **§1** lines 3–12 | Four parts, nothing outside the workspace | section 2 below |
| **§2** lines 14–20 | Two copies, not one | section 5 below |
| **§3** lines 22–44 | 7 agents have a mental model, video editing is one of them | **section 2b below** |
| **§4** lines 46–60 | Nobody reads their own (line 48) | **section 2c below** |
| **§5** lines 62–66 | Identity names no other agent; skills and commands may link; the mental model never says who to contact | sections 3 and 4 below |
| **§6** lines 68–70 | Out of scope: no build order, no task numbers | the plan invents none |

## What you must check

### 1. The plan was followed

- The plan exists at `plan.md`, and the owner answered it before the build began.
- The built work matches the plan **as revised**, not the plan as first written.
- Every place the build departed from the plan is named in the builder's report. An unnamed departure
  is a finding.

### 2. The engine, from nothing

Run it in a brand-new, empty folder. Report:

- the skills appear, ready to use, counted;
- the commands appear, counted;
- the data folder appears, counted — **one, and empty**;
- **nothing else** appears — no work product, no stray file.

Report these as **v9 §1** conformance: four parts, and the fourth is the subject of 2b.

### 2b. The mental model — it exists, and it is declared

**v9 §3 (line 30) lists the video editing agent among the seven agents that have a mental model, and
it has one.** It lives at `methodology/intent/mental-model/`, declared in the agent's own
`.opencode/domain-brain.json` as `"mental_model": ["methodology/intent/mental-model"]`, beside
separate `ontology` and `knowledge_base` entries. Counted before the build: **8 files** —
`index.md`, `priorities.md`, `technique-choice.md`, `tradeoffs.md`, `validation-thinking.md`,
`README.md`, `implementation-report.md`, `build-artifacts/source-map.md`.

Check:

- **The model is installed, complete, and byte-identical to the source.** Report the file count and
  the count that differ. The engine's job is to install it unchanged, not to edit it.
- **A substitute is a finding, not a fix.** If the report calls any of these the agent's mental
  model, it is a finding: the CBR model from `mental-models/cbr/`, a copy of the knowledge base, a
  stub, or another agent's model.
- **Do not be misled by `mental-models/`.** It holds only `cbr/`, which is the CBR sub-agent's model
  from TASK-030 and has nothing to do with this agent. An earlier draft of the task concluded from
  that empty-looking folder that the model was missing — **it was not.** A test that reached that
  conclusion is a test that read the folder name instead of the folder's contents, and its result
  should be discarded, not reported.
- **v9 line 24 is a real constraint here**: the mental model and the methodology must not come from
  the same source. Confirm the model is the derived reasoning layer and the methodology is separate.
- If the model is **missing** from a fresh run, that is a failure — not a gap to be excused.

### 2c. Nobody reads their own model — v9 §4 line 48

This is the easiest v9 violation to commit in this entry, **because the model is right there in the
workspace.** The model is installed; the agent is still not allowed to read it.

- Search the identity and all fifteen skills for an instruction that makes this agent **load, read,
  open, or consult its own mental model**. Any hit is a finding, and quote it.
- The model may be **referenced** without being read — the framework's skills and its
  `domain-brain.json` name the path so the Decision agent and the judges can find it. Referencing is
  not reading. Judge the instruction, not the mention.
- Confirm nothing in the engine **injects the model's contents into this agent's context** at run
  time. Installing the files and feeding them to the agent are different acts, and only the first is
  correct.
- The wiring that is allowed: the Decision agent and the three judges read mental models, in **their**
  files. This entry is not about them.

### 2d. The deletion sweep

Nine skills leave: six `openspec-*` to the Architect, two to the Decision agent, and
`declaration-check` deleted outright. **A deletion pass is not finished until every place the deleted
thing is described has been searched.** TASK-020's builder missed two live references for exactly
this reason — the sweep covered the code and the identity but not the skills.

- Search **each deleted name on its own** across: the identity, all fifteen remaining skills, the
  README, the engine, the command files, and the docs. Report the table.
- **Two sets of hits are expected and correct. Confirm the builder said so rather than leaving them
  silent:** the frozen mental model, which is not swept, and TASK-021's own planning files, which
  name the deleted items because they describe the deletion.
- **Any other hit is a finding** — a live instruction pointing at something that no longer exists.

### 2e. The mental model moved to a hidden folder

**Ruled 2026-09-29:** `methodology/intent/mental-model/` → `video-editing-methodology-framework/.mental-model/`. **`.mental-model` and nothing else** — no `mental-models/` parent, no nested `intent/`.

Check:

- **The folder is exactly `.mental-model/`** at the workspace root, beside `.opencode/`. A leftover
  `methodology/intent/mental-model/` is a finding — a half-finished rename is worse than none.
- **8 files, and their content is unchanged.** This is a rename, not a rebuild. Diff the moved files
  against git HEAD and report any content change.
- **Still tracked by git.** A dotted folder is normally hidden but not ignored — confirm
  `git ls-files .mental-model` returns the 8 files, and that `.gitignore` did not swallow it.
- **`.opencode/domain-brain.json` now points at the new path.** This is the one that matters: it is
  how brain elements resolve. If it still names the old path, the Decision agent's citations break
  and nothing errors loudly. **Prove the lookup works, do not just read the file.**
- **The live OpenSpec spec and the active change point at the new path:**
  `openspec/specs/methodology/video-editing/spec.md` and
  `openspec/changes/video-editing-methodology/`.
- **Re-grep the old path and account for every surviving hit by name.** These are correct to leave:
  archived changes, every completed task's files (TASK-001…TASK-030), `.saa/evidence` and
  `.saa/strategy`, and the repomix packs. **Any hit outside those is a finding** — especially a live
  instruction the agent would try to follow.
- **The CBR model was not rewritten.** `mental-models/cbr/` mentions the video model; those mentions
  are a true record and must survive the move untouched. Rewriting a frozen model to match a
  rename is a finding, not tidying.
- The model is installed by the engine at the new path, and **this agent still never reads it**.

### 2f. `declaration_check` is gone from **everywhere**, and `scope_check` survived

**The owner's ruling, 2026-09-29:** `declaration_check` is a product of the video editing framework,
it does not belong to the Decision agent, and there is no declaration check — this agent only
declares. **Delete it everywhere.** Editing `decision/plugins/decision-gate.ts` for this one removal
is authorised.

That file carried a header comment claiming the capability was deliberately *kept* — *"WHAT IS KEPT —
the capability, not the control (ruling 17)"*. **The owner's ruling overturns it.** Check that the
stale comment went with the code; leaving a comment that says a deleted tool was deliberately kept is
a finding, because the next reader will believe it.

- `declaration_check` is absent from `decision/plugins/decision-gate.ts` — search the whole project.
- **The `declaration-check` skill is gone from this workspace**, and nothing replaced it: no command,
  no renamed tool, no new step in the flow.
- **`scope_check` survived.** It lives in the same file and *does* belong to this agent. **A deletion
  that took both is a failure**, and an easy one — check them separately, not as a pair.
- **Nothing else in that file changed.** The authorised exception covers removing `declaration_check`,
  not tidying the Decision agent's plugin. Compare it and report every other difference.
- **No other agent's workspace was touched at all** — not the judges' files, not the Decision
  agent's skills, nothing.

### 3. Running it again changes nothing

- Run it a second time at the same version. Record a checksum of every file before and after, and
  report whether anything moved.
- Place a file in the data workspace, run it again, and confirm the file is untouched.
- If a version change is claimed to rewrite the instructions and the model, prove it — do not accept
  it on description.
- **The check that actually works is a diff against a clean reference, not against itself.** Build
  the agent twice into two different fresh folders, diff the two results, and report the differences.
  TASK-020's two most destructive bugs — one that deleted 22 live model files, one whose 1 KB read
  window could never see a marker on a file's last line — were **both** found this way and **neither**
  was found by reading the code. If the builder only re-ran the engine over its own output, that is
  not this check.
- Take the **destructive path for real** where one is claimed, then restore and re-verify, so you can
  prove your own testing left nothing behind.

### 4. Skills and commands — and zero tools

- Search the whole workspace for tools belonging to this agent. Report exactly what you found.
  **`probe`, `edit`, `validate`, `scope_check` and the checkpoint must not still exist as tools.**
- Confirm each now exists as a **command**, and that the command actually works.
- Confirm each command has a **skill saying how to use it** — when to reach for it, and what to do
  with what comes back. A command with no skill is a finding.
- Find **every** place a skill names a tool. Each one is a finding. Report how many.
- Look for tools that were not listed in the task — a plugin, a registered ability, a compiled
  helper. The task names six; that is not a licence for there to be only six.

### 4b. The declaration check is gone

- **`declaration_check` does not exist** — not as a tool, not as a command, not under another name.
- **The `declaration-check` skill does not exist.** Its folder is gone or holds nothing.
- **Nothing replaced it.** A new command, a new skill, or a step inserted into the flow in its place
  is a finding — the owner deleted it, not relocated it.
- **The flow goes declare → work, with nothing between.** Read the flow the agent actually follows and
  confirm no check sits between declaring and starting. If a check appears anywhere, it is a finding.
- The declaration itself still exists, and the judges still measure the work against it afterwards.
  Confirm that is still true.

### 5. The identity

- Exactly one identity file for this agent, inside its own workspace.
- Read it: it names **no other agent**. Any agent named is a finding.
- It describes this agent as a standard agent doing its own work. **No agent is junior and none is
  senior** — any such wording, here or in any skill, is a finding. The Decision agent is a peer that
  supplies decisions, not a superior.
- Confirm no second copy exists anywhere in the project.

### 6. The three judges have left

- The judges — traceability, cognitive content, domain relevance — are no longer inside this
  workspace. Count what remained.
- Do not check where they went; that is not this entry's business. Only that they left.

### 6b. Only this agent's own skills are left

- The workspace holds **fifteen** skills. Count them yourself.
- **None of the six `openspec-*` skills is there** — they are the Architect's.
- **`brain-precedence` and `decision-consultation` are not there** — they are the Decision agent's.
- **`declaration-check` is not there** — it was deleted, not moved.
- **Each of the fifteen that remain is genuinely its own** — check it against the list in the task. A
  skill that has been merged, renamed, or quietly rewritten to be tidier is a finding, not an
  improvement.
- **`error-escalation`, `chunk-delegation`, `pdf-ocr` and `web-fetching` are among the fifteen.** They
  are not about editing, and they still belong to this agent. Their absence is a finding.
- Do not check where the eight went; that is not this entry's business. Only that they left.

### 7. The README

- It exists. Read it as someone who has never seen this project, then follow it. Report every place
  you had to guess, and every claim you found to be wrong.

### 8. Every path resolves

- Take **every** instruction file in the workspace and resolve **every** path it names. Not the ones
  the builder listed — all of them. Report the count you checked and the count that failed. A path
  that points at something which is not there is a defect, always.
- The stale paths were in exactly **two** files: `.opencode/skills/video-editing/SKILL.md` and the
  identity `.opencode/agent/video-editing-agent.md`, all rooted at
  `/home/lordwhitefire/video-editing-methodology-framework/` — missing the `agentic-frameworks/`
  segment. Confirm those resolve, and confirm **no third file** carries the same wrong root.
- **Do not accept a fix that hard-codes a new absolute path without asking why the path was absolute
  in the first place.** These paths were made absolute on 2026-09-13 so the agent would work outside
  this folder. An engine that installs the agent into a *target project* cannot ship paths pointing
  back at the mirror. Report whether the builder addressed that or only repointed the prefix, and
  treat a repointed prefix as a partial fix, not a pass.

## What would make this fail

- A tool still present, or a skill still naming one.
- A path that does not resolve, or a file invented to make one resolve.
- A judge still inside the workspace.
- The engine writing work product, or failing to create the empty data workspace.
- Two copies of anything.
- A README that is wrong, or that leaves the reader guessing.
- The builder's report claiming something the work does not do.
- **The mental model missing from a fresh run, or replaced by a substitute.**
- **This agent wired to read its own mental model** (v9:103).
- **A live instruction still naming a deleted file, outside the two sets that are allowed to.**
- **A change to another agent's workspace beyond the authorised `declaration_check` removal.**
- **`scope_check` removed along with `declaration_check`.**
- **The stale "ruling 17" comment left behind, describing a deleted tool as deliberately kept.**

## Your report

State, plainly:

- **Pass or fail** for each section above, with what you did and what you saw. Walk the six v9 clauses
  in order and cite line numbers.
- **Every finding**, with the exact file and the exact evidence. A finding without evidence is not a
  finding.
- **What you did not check**, and why. Declaring a gap is honest; leaving one unstated is not.
- **Corrections the builder made to their own work, disclosed.** If the builder found a defect in
  what they wrote, that belongs in your report even if it was fixed — a report listing only successes
  is not useful to the next reader. If they found one and did not say so, that is itself a finding.
- **Any test of yours that was invalid**, and therefore discarded. A check that matched nothing,
  matched too much, or passed from the wrong directory must not appear as a pass.
- **Observation, not defect** — kept in its own heading, so it is not read as a failure.
- **Your verdict**: can this entry be closed? If not, say exactly what is still missing.

**A declared gap is a pass; a hidden gap is a failure.** The mental model is **not** one of those gaps
— it exists and must ship. But if the build honestly reports that some *other* thing could not be
fixed without a ruling, that is the system working. Say so and close the section.

Do not close anything yourself. The Architect closes entries, not the tester.
