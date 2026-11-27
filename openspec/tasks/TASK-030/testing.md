> **SUPERSEDED 2026-10-01 — do not test against this file.**
> It checks a **kit-first** build and assumes nothing is live. Both are wrong now: the live setup is
> the source of truth and the kit is rebuilt to match it, so the checks that matter — that
> `build`/`init`/`update`/`check` work in the live setup, that `update` cannot downgrade, and that the
> kit ships no payload — are not in this file.
> **Use instead:** `openspec/tasks/TASK-030/testing-build-like-video.md`.
> Kept whole as the record of what was agreed on 2026-09-30, and for nothing else.

# Testing — TASK-030, the Product management agent

**You did not build this. You are checking work done by someone else, and your report is what decides
whether the entry closes.**

## Read these first

- **The task** — `openspec/tasks/TASK-030/task.md` — what was asked for.
- **The plan** — `openspec/tasks/TASK-030/plan.md` — **two plans live there.** The Architect's plan
  (the design, read first) and the Builder's plan (what the builder said it would do, as the owner
  revised it). The build is checked against the **Builder's plan as revised**, not against the
  builder's first intentions — and against the **Architect's plan** for the design the build must
  match.
- **The shape** — `openspec/specs/agent-workspace/spec.md` — what every workspace must hold, and the
  rule that instructions are skills and commands and never tools.
- **The plan of record** — `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` — **v10**.
  Read all of it; do not work from anyone's summary of it, including the task's.
- **The knowledge base index** — `product-management/intent/knowledge-base/sources.md` — what the KB
  claims to be. You will verify pieces of that claim.

**Treat the agent as a black box.** Build it in a folder that has never been used, read what appears,
and compare. Where a claim concerns destructive behaviour, actually take the destructive path, observe
the result, then restore and re-verify so you can prove your testing left nothing behind.

**Where your report goes:** `openspec/tasks/TASK-030/testing-report.md` — the full absolute path. You
are **creating** it. Do not overwrite `task.md`, the plans, or the builder's report. If a
`testing-report.md` is already there, stop and say so instead of overwriting it.

## Three rules before anything else

1. **Count things yourself.** Never quote a number from the task, the plan, or the builder's report.
   If the task says "22 files", count them and report what you counted. A report that repeats someone
   else's numbers has checked nothing.
2. **Open the thing.** A claim in a report is not evidence. Read the file, run the command, list the
   folder.
3. **Throw away a test that is not a test.** If a check matches nothing, matches too much, or passed
   because it ran in the wrong directory, **discard its result** and do not print the number. An
   invalid test reported as a pass is worse than no test — it manufactures evidence. If you throw one
   away, say so in the report.

## Walk v10 clause by clause

Check the build against **v10 itself**, clause by clause, and cite the line number for each judgement.
Then check the task's own reading of each clause — this is what catches a task that has misread the
plan of record.

| v10 | the clause | what you check |
|---|---|---|
| **§1** | Every agent is one workspace holding engine, instructions, mental model, data workspace; nothing outside it | section 2 below |
| **§2** | Four live pieces, and a mirror that is a **build kit**, not a second copy — not byte-identical, compared by content and intent; data workspace never templated; the engine's output is a baked artifact, never hand-edited | sections 2, 3, 6 below |
| **§3** | Methodology and mental model are not the same thing and never come from the same source; Product management's methodology is **CIRCLES** | sections 4 and 5b below |
| **§4** | Nobody reads their own mental model; only the Decision agent and the 3 judges read one; the Decision agent reads two — the asking agent's and the workspace's — and the workspace's dominates | section 4 below |
| **§5** | Identity: no linking; skills and commands: linking is fine; mental model: thinking only, no linking | sections 5, 5b and 8 below |
| **§6** | Out of scope: no task numbers, no versioning, no judges' pass/fail, no memory taxonomy, no build order | the plan invents none |

## What you must check

### 1. The plan was followed

- The Builder's plan exists at `plan.md` and the owner answered it before the build began.
- The built work matches that plan **as revised**, not as first written.
- Every place the build departed from the plan is named in the builder's report. An unnamed departure
  is a finding.

### 2. The mirror is a build kit for all four live pieces — and the KB is in it

`product-management/` must hold the v10 build kit:

| Part | What it must be |
|---|---|
| `live-global/` | a rebuildable copy of the live global, in the v10 global layout: `agent/product-management-agent.md`, `skills/product-management-*/SKILL.md`, `commands/product-management-*.md`, `.mental-model/product-management/` (empty) |
| `engine/` | a rebuildable copy of the live engine — the CLI source (bin, payload, package metadata) |
| `data-workspace/` | empty, **plus** a README explaining what belongs in it |
| the knowledge base | `intent/knowledge-base/`, present with its files and its `sources.md` index |

Count each part yourself. The KB must be present with its files and its `sources.md` index. Spot-check
the index's claim: pick at least three files from three different groups, open them, and confirm each
file really carries the source the index names (URL or access note). A mismatch is a finding.

Then check what **kind** of thing this is: per v10 lines 35–49, the mirror is **not a second copy**
and is **not required to be byte-identical to the live global**. The live global does not exist yet
for this agent, so the meaningful question is: does the mirror contain everything needed to rebuild
every live piece — the live global from `live-global/`, the live engine from `engine/`, the data
workspace from `data-workspace/` + README, and the KB as the "anything else" (line 43)? And: is the
KB confined to the mirror? Nothing outside the mirror may carry KB content (v10 §2, §... — the KB is
part of the build kit, not any live piece).

### 3. The engine, from nothing — and no KB leak

Run it in a brand-new, empty folder. Report:

- the v10 target tree appears: `.opencode/agent/product-management-agent.md`,
  `.opencode/skills/product-management-*/SKILL.md`, `.opencode/commands/` (may be empty — the layer
  exists first), `.mental-model/product-management/` — each counted;
- the data workspace appears — **one, and empty**;
- **nothing else** appears — no work product, no stray file.

Then the check that matters most for this entry: **the KB must not leak.**

- Search the fresh workspace for any knowledge base content — a copied file, a skill that quotes a
  long passage, a data folder that shipped with KB material. **Any KB content in a fresh run is a
  finding.** The live pieces carry identity, skills, commands and the mental model — **no KB**. If
  the engine ships KB material, the build-kit contract is broken.
- If no leak is found, say plainly that the KB-is-build-kit-only rule held.

Then the **bake discipline** (v10 lines 116–118): the engine's payload (`lib/master.mjs` or
equivalent) is a baked artifact, generated from the live-global — never hand-edited, never a second
source of truth. Regenerate the payload using the documented step, then diff it against what the
engine actually installs. If they disagree, the live global wins and the payload is stale — check
whether the regeneration step exists, works, and reproduces the installed payload. A payload that
cannot be regenerated from `live-global/` is a finding.

### 4. The mental model — declared, and not built here

The mental model is a **separate task** for the Mental Model agent; the build's job was to declare
the location and leave it empty.

- The brain declaration (`.opencode/domain-brain.json` or the shape's equivalent) names the
  **knowledge base** and the **mental model location** as separate sources — per v10 §3: methodology
  and mental model never come from the same source (lines 122–127).
- The declared location is `live-global/.mental-model/product-management/` (v10 lines 75–77: the
  model is part of the live global, hidden in a dot-folder). It **exists and is empty** — no stub, no
  summary, no "placeholder model", no content invented by the builder. **Any model content in the
  mirror that the Mental Model agent did not write is a finding.**
- The engine knows the location (so target projects can carry the model once it exists) **without**
  having written model content itself.
- Check the §4 rule: **nobody reads their own mental model** (lines 149–153). Nothing built may be
  wired to load `.mental-model/product-management/` into the agent's own context. Only the Decision
  agent and the 3 judges read mental models — and today the model is empty; check that nothing built
  could load it into the agent itself.

### 5. The identity

- Exactly one identity file for this agent, inside its own workspace, at `live-global/agent/`.
- Read it: it names **no other agent** — v10 §5, line 174 (identity: no linking). Any agent named is
  a finding.
- It carries **no procedure** — no "here is how you do product work", no steps, no commands. The one
  rule of this entry: methodology lives in skills and commands, never in the identity.
- Confirm no second hand-maintained identity copy exists anywhere in the project. Copies produced by
  the engine into target projects are fine — they are generated artifacts of the same source, not a
  second source of truth.

### 5b. Skills and commands — zero tools

- The skills exist, they carry the process, and where a skill names a source it points at a
  **knowledge base file**, not a web URL. Search the skills for `http` — a web URL is not an error if
  it is provenance, but a skill that directs the agent to go fetch the web instead of using the KB
  file is a finding.
- Search the whole workspace for **tools** belonging to this agent — a plugin, a registered ability,
  a compiled helper. **Any tool is a finding.** The process is skills and commands, never tools.
- Each command has a **skill saying how to use it** — when to reach for it and what to do with what
  comes back. A command with no skill is a finding.
- Per v10 §5, **skills and commands may link** to other agents — this is where wiring lives. Check
  that any cross-agent link sits in a skill or command, never in the identity or the model.
- **The CIRCLES method is CIRCLES** — v10 §3 line 138 names it as this agent's methodology.
  Comprehend, Identify, Report, Cut, List, Evaluate, Summarize — real, published, not renamed, not
  re-ordered, not "improved". A renamed or invented framework is a finding.
- **Recommend-and-user-decides holds.** Nothing instructs the agent to make a product decision. A
  skill that tells the agent to pick a roadmap item, choose a priority, or "decide what to build"
  outright is a finding — the agent recommends, the user decides.

### 6. Running it again changes nothing

- Run the engine a second time at the same version. Record a checksum of every file before and after,
  and report whether anything moved.
- Place a file in the data workspace of a fresh run, run it again, and confirm the file is untouched.
- **The check that actually works is a diff against a clean reference, not against itself.** Build
  the agent twice into two different fresh folders, diff the two results, and report the differences.
  TASK-020's two most destructive bugs were **both** found this way and **neither** was found by
  reading the code.
- If a version change is claimed to rewrite the instructions, prove it — do not accept it on
  description.
- Take the **destructive path for real** where one is claimed, then restore and re-verify.

### 7. The README

- It exists. Read it as someone who has never seen this project, then follow it. Report every place
  you had to guess, and every claim you found to be wrong.
- It explains the **v10 build-kit** relationship: the mirror is where all four live pieces are
  reconstructed from — `live-global/` → live global, `engine/` → live engine, `data-workspace/` →
  data workspace — and that **the KB stays in the build kit**, never shipping to any live piece.

### 8. Every path resolves; nothing live was installed

- Take **every** instruction file in the workspace and resolve **every** path it names. Not the ones
  the builder listed — all of them. Report the count you checked and the count that failed.
- **Nothing live was installed for this agent.** Check `~/.config/opencode/` — no new identity,
  skills, commands or mental model for a product management agent were placed there by this build.
  The live pieces are made **from the finished mirror** later; this entry's build must not have made
  them.
- **No other agent's workspace was touched.** The other eleven are untouched.

### 9. The recommend-and-user-decides rule, end to end

The build must never have made a product decision, and nothing in it lets the agent make one. Read
what was built — identity, skills, commands, README — and judge whether a product call is ever made
by the agent. This is a judgement, not a grep. A "decide" that means "recommend to the user" is fine;
a "decide" that decides is a finding.

## What would make this fail

- A tool still present, or a skill still naming one.
- A path that does not resolve, or a file invented to make one resolve.
- The engine writing work product, or failing to create the empty data workspace.
- **KB content in a fresh run or in any copy the engine produces.**
- A mental model stub, summary, or placeholder — the build was not asked to write model content.
- The brain declaration naming the KB and the model as the same source.
- The identity naming another agent, or carrying procedure.
- The CIRCLES method renamed, re-ordered, or replaced.
- A skill that lets the agent make a product decision.
- **The baked payload that cannot be regenerated from `live-global/`, or that disagrees with the live
  global when regenerated** (v10 lines 116–118 — the live global wins).
- A second hand-maintained copy of anything (engine-generated copies are fine; hand-maintained ones
  are not).
- A missing build-kit part — no `live-global/`, no `engine/`, no `data-workspace/` + README, or no KB
  in the mirror.
- A README that is wrong, or that leaves the reader guessing.
- The builder's report claiming something the work does not do.
- A change to another agent's workspace.
- Anything installed live for this agent.

## Your report

State, plainly:

- **Pass or fail** for each section above, with what you did and what you saw. Walk the six v10 clauses
  in order and cite line numbers.
- **Every finding**, with the exact file and the exact evidence. A finding without evidence is not a
  finding.
- **What you did not check**, and why. Declaring a gap is honest; leaving one unstated is not.
- **Corrections the builder made to their own work, disclosed.** If the builder found a defect in
  what they wrote, that belongs in your report even if it was fixed. If they found one and did not say
  so, that is itself a finding.
- **Any test of yours that was invalid**, and therefore discarded.
- **Observation, not defect** — kept in its own heading, so it is not read as a failure.
- **Your verdict**: can this entry be closed? If not, say exactly what is still missing. Remember:
  the **mental model's content** is NOT missing if it is absent today — it is a separate task that
  has not run yet. The entry cannot fully close until the mental model lands and is checked against
  its own task, but this testing report can and should pass the build on its own terms first.

Do not close anything yourself. The Architect closes entries, not the tester.