# TASK-021 — Video editing agent

**Registry entry 2 of 12.** The next agent to be brought into the v9 shape.

The previous contents of this folder described the mental model agent. That was the **old v8
numbering** and it is kept beside this file as `task-v8-mental-model-superseded.md`. The mental model
agent is entry 8 and will get its own folder when its turn comes.

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 2.** Each agent is finished,
and independently checked, before the next one begins.

**Read these first. They are the design, and they outrank anything written in this task:**

- **The plan** — `/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md` — **v9**, the plan of
  record. It holds the shape of the system.
- **The shape** — `agentic-frameworks/openspec/specs/agent-workspace/spec.md` — what every workspace
  holds, what the engine must do, and the rule that an agent's instructions are **skills and
  commands, never tools**.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their
  workspaces and their two copies are meant to work.
- **This entry** — `agentic-frameworks/openspec/tasks-registry.md`, entry 2.
- **The agent's own framework** — everything in `video-editing-methodology-framework/`. The
  conversion of its source documents into skills was deliberate and finished. This task does not
  undo that; it puts the framework into the v9 shape.

**If anything here disagrees with v9, v9 is right and this task is wrong. Say so and stop rather than
guessing.**

## The six clauses of v9, and where each one is answered here

v9 is 70 lines long. Everything this entry must do traces to one of six sections. Quote the line
number when you rely on a clause, and check the clause itself rather than this task's reading of it.

| v9 | what it says | where this task answers it |
|---|---|---|
| **§1** lines 3–12 | Four parts — engine, instructions, mental model, data workspace. **Nothing about an agent lives outside its own workspace.** | §1 below; and the three judges leaving in §4 |
| **§2** lines 14–20 | **Two copies, not one.** Mirror in `agentic-frameworks/`; live one made by running the engine in a target project. | §3 of the shape; Constraints on second copies; §7 the README |
| **§3** lines 22–44 | Methodology and mental model are never from the same source. **7 agents have a mental model** (video editing is one of them). 5 have none. | The mental model bullet above; `domain-brain.json` |
| **§4** lines 46–60 | **Nobody reads their own** (line 48). Only the Decision agent and the 3 judges. Workspace model dominates. | What this agent is; §1 above |
| **§5** lines 62–66 | **Identity names no other agent.** Skills and commands may link. Mental model never says who to contact. | §2 and §3 below |
| **§6** lines 68–70 | Out of scope: no task numbers, no build order, no judges' machinery. | Why this task names no build order |

**§5 line 66 is easy to get wrong and matters here.** This agent's own framework is full of places
that tell the agent to consult the Decision agent. That is *fine in a skill* — line 65 says linking
belongs in skills and commands. It is **not** fine in the identity, and **not** fine in a mental
model. If you move a consulting instruction, check which of the three files it landed in.

## Step 0 — write a plan first, then stop

**Before you build anything, write your plan to `openspec/tasks/TASK-021/plan.md` and stop so the
owner can read it.**

The plan must state, plainly:

- what you are going to change, and what you are deliberately going to leave alone;
- the exact steps, in the order you will do them;
- how each step will be checked;
- anything in this task you believe is wrong, and why.

`openspec/tasks/TASK-020/plan.md` is the worked example — match its shape and its level of detail.
Four things in it are worth copying deliberately:

1. **It cites the authority by line** ("v9:8", "v9:103") instead of paraphrasing it. So does the
   clause table above.
2. **It numbers every step and marks each one DONE or NOT DONE.** Work that has not started is
   visibly not started, so it survives a compacted session.
3. **It has a section for what you are deliberately NOT doing, and why.** Deleting things is the
   easiest way to drift out of scope.
4. **It records its own mistakes in the plan, with the check that would have caught them.** The two
   bugs in TASK-020's deletion logic were found by diffing a clean install against an update, not by
   reading the code. Write that kind of lesson down instead of leaving it in the conversation.

**A deletion pass is not finished until you have swept everywhere the deleted thing is described.**
TASK-020 deleted two files and missed two live references to them — both inside the *skills*, because
the builder had swept the code, the identity and the README but not the skills. On this entry you are
deleting `declaration-check`, six `openspec-*` skills and two Decision skills. Before you report
done, search for **each deleted name** across the identity, every skill, the README, the engine, the
command files and the docs **together** — and list the results in the report, including the hits you
decided to leave. Two things are legitimately left alone and you must say so: **the mental model is
frozen and is not swept**, and TASK-021's own planning files will still mention the deleted names
because they describe the deletion.

**Do not begin building until the owner has read the plan and answered.** The owner may take some of
it, drop others, or add rulings of their own. Build to the plan as revised, not to the plan as first
written.

## What this agent is

The video editing agent does the editing. It probes media, hands the facts to the Decision agent,
receives the edit directive back, and executes it. It does not deliberate on craft — that is the
Decision agent's job.

**No agent here is junior, and none is senior.** The Decision agent is a peer that is consulted for a
decision and nothing more; the video agent is a standard agent that does its own work.

v9 §3 (lines 26–36) lists the video editing agent among the **seven agents that have a mental model**,
and it has one — `methodology/intent/mental-model/`, declared in `domain-brain.json`, derived from
the knowledge base rather than from the methodology.

v9 §4 (line 48) says **nobody reads their own**: the engine installs the model, and this agent never
loads it. Only the Decision agent and the three judges ever read one. **Do not wire this agent to its
own model** — that is the single easiest v9 violation to commit here, because the model is right there
in the workspace.

## Where it stands today

Measured on 2026-09-29. Do not trust these numbers without counting them yourself.

- **24 skills, and fifteen are this agent's own.** `video-editing`, `video-work-flow`,
  `standard-work-flow`, `editing-vocabulary`, `edit-artifacts`, `edit-validation`, `route-file`,
  `framework-principles`, `entry-file`, `scope-check`, `mental-model-refinement`, `error-escalation`,
  `chunk-delegation`, `pdf-ocr`, `web-fetching`. **The four that are not about editing are still this
  agent's** — they are the skills it actually has and uses.
- **One is removed outright: `declaration-check`.** There is no declaration check in this framework.
  The flow declares and then works — `video-work-flow` step 4 is "Declare and walk", and no step sits
  between them. The skill is deleted, and the tool behind it is deleted too — **everywhere, including
  the Decision agent's plugin, which the owner has authorised for this one removal.** Nothing replaces
  them and no command is made. *Owner's ruling, 2026-09-29*; see the ruling further down.
- **Six are the Architect's:** `openspec-apply-change`, `openspec-archive-change`, `openspec-explore`,
  `openspec-propose`, `openspec-sync-specs`, `openspec-update-change`. **They leave this workspace
  with the dismantling** — that is this entry's business and nothing more. Where they already live is
  the Architect's business; do not move them anywhere.
  *Note for the record, not for this entry:* the copy in this workspace and the copy at the framework
  root are byte-identical, but **the global copy in `~/.config/opencode/skills/` differs from both in
  one line of frontmatter in each of the six** — `Bash(openspec:*)` in the mirror against
  `Bash(openspec *)` globally. That is a three-way split, and no `diff` between the two copies you
  would naturally compare would ever catch it. Report it and leave it alone.
- **Two are the Decision agent's** — `brain-precedence`, the two-model precedence rule it must apply,
  and `decision-consultation`, the dispatch it must accept and answer. **Both leave this workspace.**
  *Owner's ruling, 2026-09-29.*
- **The six tools, and the fate of each.** An earlier instruction said "for these six convert all of
  them to command." **These six are the six tools**, and all six are listed below: `tools/probe`,
  `tools/edit`, `tools/validate`, `scope_check`, `plugins/checkpoint-50.ts` and `declaration_check`.
  **Five become commands; `declaration_check` is deleted.** The later, more specific ruling — delete
  it everywhere — supersedes "convert all six" for that one item, and for that item only. **There is
  no open question here.** Do not stop to ask.
- **The six `openspec-*` skills are not part of that sentence.** They are skills, not tools, so
  "convert to command" never reached them. They are the Architect's; they leave this workspace as
  skills, and their matching `opsx-*` commands already exist. This entry does not convert them, does
  not move them, and does not touch them.
- **The eighteen skills that are not the Architect's are packed for the owner's research:**
  `openspec/tasks/TASK-021/18-skills-repomix.txt` — 18 files, about 19,000 tokens. Use it; do not
  re-derive it.
- **`methodology/tool-skill/` is documentation, not a skill of this agent.** The index plus eight
  captures of ffmpeg and Remotion. It stays where it is, outside `.opencode/skills/`, and it is not
  counted among the instructions. Four of this agent's skills point at it, so it must keep resolving —
  and one line in its index names `tools/probe`, which has to say "command" once the tool becomes one.
- **The case bank belongs to the workspace, not to this agent.** `error-escalation` says "look it up in
  the case bank". That is the case bank of **the workspace the work is happening in** — the CBR agent
  creates one there when it is brought in. Do not move it into this agent's own data workspace, and do
  not "fix" the skill as though it pointed at a bank this agent owns. *Owner's ruling, 2026-09-29.*
- **The mental model exists and is declared.** `.opencode/domain-brain.json` names it outright:
  `"mental_model": ["methodology/intent/mental-model"]`, beside `"ontology"` and
  `"knowledge_base"` — three separate sources, which is exactly what v9 line 24 requires.
  Counted 2026-09-29: **8 files, 2,623 lines, 244K** — `index.md` (the entry point), `priorities.md`,
  `technique-choice.md`, `tradeoffs.md`, `validation-thinking.md`, `README.md`,
  `implementation-report.md`, and `build-artifacts/source-map.md`. Its own index says what it is:
  *"a **derived** reasoning guide to how a video-editing expert thinks while making an edit… The
  editing agent gets its **reasoning** here; it gets its **facts** from the knowledge base."*
  It is derived from `methodology/intent/knowledge-base/` — a **different** source from the
  methodology, as v9 requires.
  *A trap, recorded because I fell into it:* `mental-models/` holds only `cbr/`, which is the CBR
  sub-agent's model from TASK-030. **That folder is not where this agent's model lives.** Do not
  conclude the model is missing because `mental-models/` looks empty, and do not move anything into
  it.
- **The engine installs it. The agent never reads it** (v9:103 — "Nobody reads their own"). Only the
  Decision agent and the three judges ever read a mental model. Installing it and reading it are two
  different things, and only the first is this entry's work.
- **Ruled by the owner, 2026-09-29: the model moves to a hidden folder.** It goes to
  `video-editing-methodology-framework/.mental-model/` — **`.mental-model` and nothing else.** No
  `mental-models/` parent, no nested `intent/`, no second name. A dotted folder is hidden, so it
  stops occupying the visible surface of the workspace.
  **The move is a rename, not a rebuild.** The 8 files, their content and their git history move
  across unchanged. `.gitignore` has no pattern that would swallow a dotted folder, so it stays
  tracked — verify that rather than assuming it.
  **Follow the Ontology Manager's shape, not its name:** it holds its model at
  `mental-models/ontology-manager/` in the mirror and `mental-models/ontology/` globally — the same
  568 files under two different names, which is why nobody noticed. Do not copy that. One name, one
  place.
  **The brain lookup breaks if you move the folder alone.** `.opencode/domain-brain.json` is the
  file that resolves brain elements, and it points at the old path. Move and declaration change
  together, or the Decision agent's citations stop resolving.

  #### The sweep for the rename — three kinds of hit, and only the first is yours to change

  About 120 files in the framework mention the old path. They are **not** equal, and changing all of
  them is a serious mistake: it would rewrite the record of what was true when those files were
  written. TASK-020 hit exactly this — 28 references to deleted files inside a frozen model, all of
  them correct to leave.

  **Change these — they are live and they would break:**

  | file | why |
  |---|---|
  | `.opencode/domain-brain.json` | **the brain lookup.** Breaks the Decision agent's citations |
  | `openspec/specs/methodology/video-editing/spec.md` | a **live** OpenSpec spec, not archived |
  | `openspec/changes/video-editing-methodology/design.md`, `tasks.md` | an **active** change |
  | `openspec/tasks-registry.md` | live |
  | `methodology/intent/knowledge-base/index.md` | live knowledge-base doc |
  | `methodology/intent/ontology/implementation-report.md` | live doc |
  | `methodology/intent/mental-model/**` | moves with the folder; its two self-references are rewritten **in place after the move** |

  **Do NOT change these — they are the historical record, and rewriting them falsifies it:**

  - `openspec/changes/archive/**` — archived changes, frozen
  - `openspec/tasks/TASK-0*/` — every completed task's task, report and testing files, TASK-001
    through TASK-030. They record what was true then, including the old path
  - `.saa/evidence/**` and `.saa/strategy/**` — point-in-time testing evidence and strategies
  - `mental-model-pack.txt`, `framework-repomix-nokb.txt`, `architecture-design-pack.txt` — repomix
    snapshots of a past state

  **Do NOT change these — they are another agent's frozen mental model:**

  - `mental-models/cbr/analysis-models.md`, `mental-models/cbr/source-map.md` — the CBR sub-agent's
    own model. They *mention* the video model, and that mention is a true record of the world as it
    was. The video model moves; the CBR model does not, and it does not get rewritten to match.

  **After the move, re-grep the old path and account for every remaining hit by name.** A sweep whose
  leftovers you cannot list is a sweep you did not finish.
- **Six tools today. Five become commands; one is deleted.**
  1. `tools/probe` — reads media: duration, streams, dimensions, fps.
  2. `tools/edit` — trim, concat, overlay, mux, resize, encode.
  3. `tools/validate` — checks an edit plan against the rules.
  4. `scope_check` — checks that the work stayed inside the declared scope.
  5. `plugins/checkpoint-50.ts` — the checkpoint at the halfway mark.
  **6. `declaration_check` is deleted outright.** It is not converted into a command, and nothing takes
  its place. The declaration stands on its own; the judges measure the work against it afterwards.
  **It is not in this workspace, and that is the problem — see the warning below.**
- **`scope_check` is this agent's own work.** It is defined today in `decision/plugins/decision-gate.ts`,
  which is the wrong place for it. **Checking its own scope is this agent's job, not the Decision
  agent's.** The Decision agent provides decisions and nothing else — it is not senior to anyone.

> ### ✅ `declaration_check` — ruled by the owner, 2026-09-29
>
> **The owner: `declaration_check` is a product of the video editing framework. Delete it
> everywhere. It does not belong to the Decision agent. There is no declaration check — this agent
> only declares.**
>
> Verified: the tool is defined in `decision/plugins/decision-gate.ts` — the **Decision agent's**
> plugin, function at line 99, registered as a tool at line 162 — sitting under a header comment that
> says it was deliberately kept:
>
> > `// WHAT IS KEPT — the capability, not the control (ruling 17):`
> > `//   - declaration_check — a deterministic structural + referential check on a declaration.`
>
> **That "ruling 17" is the error, and the owner's ruling overturns it.** The capability was
> *originated* by the video editing framework and was carried into the Decision agent's plugin by
> mistake. A comment recording why it was kept is not evidence that it belongs there — it is the
> thing to be corrected. Read it as a record of a past decision, not a standing instruction.
>
> **What this means for the build:**
> - Delete `declaration_check` **everywhere it exists**, including in
>   `decision/plugins/decision-gate.ts`. **Editing that one file is authorised by this ruling** — it
>   is the only cross-workspace file this entry may touch, and only for this removal.
> - Delete the `declaration-check` skill from this workspace.
> - **Nothing replaces it. No command is made from it.**
> - **Leave `scope_check` alone.** It lives in the same file, it *does* belong to this agent, and
>   converting it to a command is a different piece of work. Taking both out together is a defect.
> - Sweep for every reference to the deleted name — see the deletion-sweep rule in Step 0.
- **The checkpoint becomes a command too.** `plugins/checkpoint-50.ts` was retired from the live plugin
  list on 2026-09-28 and kept for its history only; its behaviour is wanted back, as a command.
- **Every command gets a skill that tells the agent how to use it.** The command does the work; the
  skill says when to reach for it and what to do with what comes back.
- **Dead weight the tools left behind:** `node_modules/` (holding `@opencode-ai/plugin` and
  `@opencode-ai/sdk`), plus `.opencode/package.json` and `.opencode/package-lock.json`. Once the tools
  are commands, none of this is needed, and `.opencode/plugins/` is already empty.
- **43 stale paths across two files — 23 in `.opencode/skills/video-editing/SKILL.md` and 20 more in
  the identity, `.opencode/agent/video-editing-agent.md`.** Both point at the old root
  `/home/lordwhitefire/video-editing-methodology-framework/…`, which is missing the
  `agentic-frameworks/` segment; the real root is
  `/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/…`. **Every one of the 43
  fails to resolve.** An agent told to run those stalls. The other 23 skills were already corrected;
  these two were missed. The source of the mistake is recorded in the framework's own
  `AGENT-GLOBALIZATION-REPORT.md` (2026-09-13), which rooted all 23 at the wrong path. That report is
  stale too — do not treat its counts as current, and do not use it as the source of truth.
- **4 identity files** in `.opencode/agent/` — its own, plus the three judges. The judges are
  **other agents**, and under v9 each is standalone with its own workspace. They are entries 10, 11
  and 12, and they do not belong inside this one.
- **No engine.** There is nothing to run. Every other part of the shape assumes something to run.
- **No README.** Someone new to the project cannot install this agent.

## What must be true when this is done

### 1. One engine, and it is the only thing that writes

There is a CLI for this agent, and running it sets up a workspace: it writes the skills and the
commands ready to use, writes the mental model, and creates **one empty data workspace**. It writes
nothing else and brings no work product with it.

This is v9 §1 (lines 3–12) — four parts and **nothing about the agent living outside its own
workspace**. Check all four against a fresh run and count what appears.

**The mental model is `methodology/intent/mental-model/`** — 8 files, declared in
`.opencode/domain-brain.json`. The engine installs it ready to use. **This agent still never loads
it** (v9:103): the model is present so the Decision agent and the three judges can find it when called,
not so this agent can read it. Shipping the model and wiring the agent to read it are opposite
outcomes, and only the first is correct.

### 2. The instructions are skills and commands — never tools

- **Everything that is a functionality becomes a command.** Five of this agent's six tools — `probe`,
  `edit`, `validate`, `scope_check`, and the checkpoint — become commands, and any skill that named a
  tool names the command instead.
- **`declaration_check` is deleted, not converted.** It is not a functionality this agent keeps in
  another shape. There is no declaration check in this framework: the agent declares and then works.
- **Every command gets a skill that says how to use it.** The command does the work; the skill says
  when to reach for it and what to do with what comes back.
- **Checking its own scope is this agent's job.** `scope_check` belongs to this agent, not to the
  Decision agent, which provides decisions and nothing else.
- **Everything that is "how to do this, how to do that" stays a skill.** That is what this agent's
  fifteen skills are. They are not merged, renamed, or restructured.
- Any other tool, plugin, or registered ability belonging to this agent is found and removed.
- Once a tool has become a command, nothing this agent does may depend on the tool still existing.

### 3. Its identity lives in its own folder, and names no other agent

One identity file, inside this agent's own workspace, and it names **no other agent**. The wiring
between agents lives in the skills and commands, not in the identity.

### 4. The three judges are moved out

They are separate agents. Their files leave this workspace. Where they go is their entries' business;
that they leave is this one's.

### 5. The other nine skills leave this workspace

**Six are the Architect's** — the `openspec-*` set. **Two are the Decision agent's** —
`brain-precedence` and `decision-consultation`. Those eight move to their owners. **One is deleted
outright — `declaration-check`**, because there is no declaration check in this framework. What remains
is **fifteen skills**, all of them this agent's own. Where the eight go is their owners' business; that
they leave is this one's.

### 6. The data workspace starts empty

One empty directory, created by the engine, holding no work product.

### 7. A README that makes it shippable

Someone who has never seen this project reads the README and can install the engine, set up a
workspace, and bring the agent live. Accurate, complete, followable.

## Constraints

- **Do not restructure, rename, or merge the skills.** Fix what makes them wrong; leave their content
  alone.
- **Do not delete or rewrite a source document** to make a path work. If something is genuinely
  missing, report it — do not invent a file.
- **Do not delete, move, rename, or rebuild the mental model.** It is
  `methodology/intent/mental-model/`, it is already correct, and it ships. The engine's job is to
  install it unchanged. If it looks wrong to you, say so in your report and leave it alone.
- **Do not leave a second copy of anything.** Two copies drift, and then nobody knows which is real.
- **Do not add protection the owner did not ask for.** No backups, no prompts, no confirmations.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.
- **Do not touch another agent's workspace** — with **one authorised exception**: removing
  `declaration_check` from `decision/plugins/decision-gate.ts`, which the owner ruled on 2026-09-29.
  Nothing else in that file, and no other agent's workspace at all. The judges leave this folder;
  their new homes are not yours to build.

## How you will know it worked

After this change:

- **When** the engine is run in a brand-new empty folder, **then** all four parts of v9 §1 appear —
  the skills, the commands, the mental model, and one empty data folder — and nothing else does.
- **When** the engine is run a second time at the same version, **then** nothing changes.
- **When** a search is made for tools belonging to this agent, **then** none is found — `edit`,
  `probe`, `validate`, `scope_check` and the checkpoint exist as commands, and nothing a skill tells
  the agent to do depends on a tool.
- **When** a search is made for a declaration check, **then** nothing is found — no `declaration_check`,
  no `declaration-check` skill, and no step in the flow between declaring and working.
- **When** the agent declares and begins, **then** it goes straight to the work. There is no check
  sitting in between.
- **When** every path in every instruction file is resolved, **then** every one points at something
  that exists — the tester reports how many did not, counted, rather than quoting a number from here.
- **When** the identity file is read, **then** it names no other agent.
- **When** the workspace is listed, **then** the three judges are gone from it, and so are the eight
  skills that belong to other agents and the one that is deleted — fifteen skills remain, all its own.
- **When** someone new follows the README, **then** they can install the engine and bring the agent
  live without guessing.

## Checklist for your own report

- [ ] A plan was written to `plan.md` and the owner answered it before building began
- [ ] `declaration_check` is gone **everywhere**, including from `decision/plugins/decision-gate.ts`,
      and nothing replaced it
- [ ] `scope_check` survived that deletion and is now this agent's own command
- [ ] One engine exists, and running it sets up a workspace from nothing
- [ ] Running it again at the same version changes nothing — proven by diffing a clean run against a
      re-run, not by reading the code
- [ ] The data workspace is created empty
- [ ] The mental model was installed from `.mental-model/`, unchanged, and **this agent was not
      wired to read it**
- [ ] The model was moved to `.mental-model/`, the old path is gone, `domain-brain.json` follows it,
      and the live spec and active change were updated — with every surviving old-path hit listed
      and each one justified as a historical record
- [ ] Zero tools remain; `edit`, `probe`, `validate`, `scope_check` and the checkpoint are commands
- [ ] No skill still names a tool
- [ ] The identity is in its own folder and names no other agent
- [ ] The three judges are no longer inside this workspace
- [ ] Fifteen skills remain, and every one of them is this agent's own
- [ ] **A deletion sweep was run**: every deleted name searched across identity, all skills, README,
      engine, commands and docs together, with the results listed in the report — including the hits
      deliberately left (the frozen mental model, and this task's own planning files)
- [ ] A README exists and is accurate
- [ ] Every path in every instruction file resolves
- [ ] Each of the six v9 clauses was walked and reported against, with the line number cited
- [ ] No file was invented, deleted, or restructured to make something work — the one deletion is
      `declaration-check`, and the owner ordered it
- [ ] Anything you noticed and deliberately left alone is written down
