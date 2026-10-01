# Task Registry

**Twelve entries. One per agent. One is worked at a time, finished properly, then the next.**

**No entry touches two agents. They are standalone, which is the whole point.** An entry means **the agent is finished, all of it** — not that one small thing about it was fixed.

**Plan of record:** `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` (v10), and the spec that carries it: `openspec/specs/agent-workspace/spec.md`. The older v9 and v8 accounts are **not** the plan; where any of them disagree, v10 wins. The previous version of this file is kept at `tasks-registry-v8-superseded.md`.

**This file holds the build order, on purpose.** v10 holds the shape of the system and says nothing about order. The order is the Architect's, and this is where it lives.

---

## The shape, in four lines

Every agent is **one workspace** holding four things:

| | What it is |
|---|---|
| **the engine** | the CLI — the machine that does the work |
| **the instructions** | the skills and commands that agent actually has |
| **the mental model** | its own thinking, if it has one |
| **the data workspace** | where its real work happens |

**Four live pieces, and a mirror that is a build kit, not a second copy.** The live side of an agent is four pieces: the **live global** (the one real place its skills, commands and identity live and get read — `~/.config/opencode/`), the **live engine** (the CLI, installed once, that bakes a snapshot from the live global and prints it into a target project), the **target project** (wherever the engine is run — it writes the instructions and the mental model ready to use and creates an **empty** data workspace beside them), and the **data per workspace** (one empty folder per project, never shipped). The **mirror** in `agentic-frameworks/<agent>/` holds everything it takes to reconstruct all four live pieces from nothing: a copy of the live global (`live-global/`), a copy of the engine (`engine/`), an empty data workspace with a README (`data-workspace/`), and anything else a builder would need (the knowledge base). It is **not byte-identical** to the live global — compare by content and intent, not by diffing paths. **Design and edit in the live global. Rebuild the mirror to match it when it changes. Run the live engine wherever the work is.**

**Skills and commands are whatever the agent has — and never tools.** No agent is required to carry commands, or any number of them. Nothing is invented to fill a gap.

**The Architect's method is OpenSpec. Its thinking is not.** A mental model is built from real material about the agent's domain, never from that agent's own manuals. See item 7.

---

## The bar every entry clears

The same seven things for all twelve, real or helper. An entry is not done until all seven are true **and shown**:

1. **The mirror is a build kit** — a copy of the live global, a copy of the engine, an empty data workspace with a README, and anything else a builder needs (the knowledge base). Not byte-identical to the live global on purpose: compared by content and intent, not by diffing paths.
2. **The engine works from nothing** — run in a brand new empty folder it writes the instructions and the model ready to use and creates an empty data folder. **Nothing else.** No work product.
3. **Running it again changes nothing** — a hand edit is neither noticed nor overwritten at the same version; a version change rewrites the instructions and the model; the data is never touched. **Proved, not assumed.**
4. **The README is well written** — someone who has never seen this project reads it and can install the engine and make the agent live. Accurate, complete, followable.
5. **The three linking rules hold** — the identity names no other agent; the mental model carries thinking only and never tells the agent what to do or who to contact; skills and commands are where linking lives.
6. **Nothing leaked** — no other agent's engine, instructions, model or data was changed.
7. **Two reports agree** — an implementation report and an **independent** testing report, from different sessions, that agree. One report is not done, however confident it is.

---

## Where the twelve actually stand

Stated honestly, 2026-09-29, so nothing here pretends to more progress than exists:

- **One agent is finished.** The Ontology Manager. **Eleven to go.**
- **One agent has an engine.** The Ontology Manager. The other eleven have none.
- **Two mirrors carry a README.** Ontology and Documentation. The other ten have none.
- **Eleven of the twelve have a live agent file.** The product-management agent does not exist at all.
- **Only one mental model is installed live** — the Ontology Manager's. The other six are built or unfinished inside their own folders and are not installed.
- **The shared `.opencode/agent/` mirror holds two identity files** (CBR, Documentation) — the Ontology Manager's duplicate has been retired. Under v9 the mirror is each agent's own folder, so that shared folder is the v8 arrangement and is being retired.

Stated honestly, 2026-09-30, after TASK-021 and the v10 recon queue:

- **Two agents are built and independently checked.** The Ontology Manager (finished) and the video editing agent (built, 24/24 engine assertions passed, one gap closed — but the software assurance report says **NOT READY**: F1 live global stale, F2 mirror untracked, F3 six of nine cited files never delivered, F6 mirror cannot build the live global and the README teaches the inverse flow). Entry 2 is **not ticked** — the bar holds.
- **The video agent's v9 build is done in shape:** 757-line `bin/vedit.mjs`, identity router, **16 skills**, **10 commands** (the tools became commands), mental model at `mental-models/video-editing/` (8 files), data workspace `edits/` (empty, engine-created). The three judges moved into their own workspaces; `brain-precedence` and `decision-consultation` moved to the Decision agent; `mental-model-refinement` moved to the Mental Model agent; the 6 OpenSpec skills and 6 `opsx-*` commands left the video framework.
- **The product-management agent is on the verge of building.** A plan and a fetched 22-file knowledge base exist (`TASK-030/plan.md`, `intent/knowledge-base/` with five source packs plus the index); nothing is built yet.
- **Recon to v10 is queued for the two built agents.** `TASK-020/recon-task.md` + `recon-testing.md`, and `TASK-021/recon-task.md` + `recon-testing.md`, record only the v10 gaps — the Builder executes the bump, the Software Assurance agent verifies it. The v9 disagreement is not the recon's business.

---

## The twelve, in the order they get worked

### 1 — ✅ DONE 2026-09-29 — Ontology Manager · `ontology/`

Keeps the map of the system's own concepts. **Methodology: MOBMAS** (Tran 2005) — the Ontology Manager is MOBMAS's own role (§6.2.5). The method it builds an ontology by is **Uschold & Grüninger (1996)**. It has a mental model — 568 files.

**The first of the twelve finished, and the reference the other eleven are copied from.**

What it actually is, as built and checked:

- **The engine writes no data.** No register, no `ontology.yaml`, no permanent-rules file, no `specs/`. The data workspace is **one empty directory**; an ontology is produced by the agent at run time and is never shipped inside the engine.
- **The command layer exists and is empty** — the shape is right before there is content.
- **It carries no tools.** Skills and commands are the whole of its instructions.
- `om` is deterministic (two fresh setups byte-identical), idempotent, blind to a hand edit at the same version in OpenSpec's way, and keeps **no backup** — OpenSpec's sharp edge, kept deliberately rather than papered over.
- The identity is mirrored **once**, in its own folder. The shared `.opencode/agent/` duplicate is gone.

**Checked independently:** `TASK-020/testing-report.md` — an independent session, checked clause by clause against v9. No defect found; one property declared unverified rather than assumed.

**Nothing is outstanding in the build itself.** The command layer is empty because the agent has no commands yet, so there is nothing about it to check. When a command exists, it is checked then.

**Plan to complete like video, 2026-10-01:** `TASK-020/plan-complete-like-video.md` + `TASK-020/testing-complete-like-video.md`. The old recon (`TASK-020/recon-task.md` + `recon-testing.md`) is **superseded** — it walked the spec, and the plan of record now names the video build kit and live setup as the reference. The plan closes seven gaps: no `build` verb, an inverted source direction (the kit was the source; it must be the live global), no downgrade guard on `update`, no read-only `check`, no `live-global/` folder, an 18 MB duplicate payload, and nothing versioned in git. The entry stays ticked for the v9-shape build **only**; the v10-shape completion is tracked as this plan.

### 2 — Video editing agent · `video-editing-methodology-framework/`

Does the editing. Methodology: the editing framework. Has a mental model. It probes media, hands the facts to the Decision agent, and executes the directive that comes back. No agent in this project is junior and none is senior — the Decision agent is a peer consulted for a decision and nothing more. *Owner's ruling, 2026-09-29.*

**Task: `TASK-021/`.** The task folders now follow this registry's order, so entry 2's task is TASK-021. The old `TASK-028/` describes the same agent under the v8 numbering and is superseded.

**Built and ticked 2026-10-01.** The implementation added `vedit build` as a real CLI command (invoking the bake, advancing the version counter after a successful bake), `update` now prevents downgrades (refuses to overwrite a newer project with older content), and the version stamp is advanced by the bake as designed. The substance of the build — commands-over-tools conversion, judge removal, model boundary, idempotent four-part install — is verified by testing (24/24) and independently audited by the software assurance report v3. The three-command pattern is now `build` (payload is older — bake the newer live global in), `init` (first-time setup), and `update` (payload is newer — copy it over an older install, never backwards). Owner confirmed satisfaction with the build and directed the build kit be committed; entry 2 is **ticked** and the build kit is versioned in this repo.

**Recon to v10 queued:** `TASK-021/recon-task.md` + `recon-testing.md`. The built workspace carries the v9 shape; the recon walks the v10 checklist (build-kit mirror parts by name, live global layout, baked artifact regeneration, mental model in the live global, KB in the build kit, README reconstructing the four live pieces) and records only the gaps — the Builder executes the bump, the Software Assurance agent verifies it. Reconnaissance only: the recon records, it does not solve; where a v10 gap coincides with an SA blocker, the recon records the v10 gap and the SA blocker stands as recorded.

**What stood before the build, as the ruling that shaped it:** **no engine** and **no README** — everything else it needed was there: its **fifteen** skills, the commands, and a mental model. Fifteen was the count of the skills genuinely its own; of the twenty-four in its folder, six are the Architect's, two are the Decision agent's, and one is deleted outright. See *"Whose instructions are whose"* below.

**There is no declaration check in this framework.** The agent **declares and then works** — `video-work-flow` step 4 is "Declare and walk", and no step sits between them. `declaration_check` and the `declaration-check` skill are **deleted outright**: not converted into a command, and replaced by nothing. **Deleted *everywhere*, including the Decision agent's plugin, where it does not belong** — the capability was a product of this framework and was carried into `decision/plugins/decision-gate.ts` by mistake, under a comment claiming it was deliberately kept. **That comment ("ruling 17") is the error, and it goes with the code.** The one cross-workspace file entry 2 may touch is that plugin, and only to remove this. **`scope_check` lives in the same file and must survive** — it is this agent's own work. *Owner's ruling, 2026-09-29.* **Entry 9 should know:** the declaration check is already gone by the time it runs.

**What must change:** **five of its six tools become commands** — `tools/probe`, `tools/edit`, `tools/validate`, `scope_check`, and the retired plugin `plugins/checkpoint-50.ts` — and each command gets a skill saying how to use it. The sixth, `declaration_check`, is deleted. **`scope_check` is this agent's own work**, even though it is defined today in `decision/plugins/decision-gate.ts`: checking its own scope is the video agent's job, and the Decision agent provides decisions and nothing else. *Owner's ruling, 2026-09-29.*

**Nine of its twenty-four skills are not its own.** Six are the Architect's — `openspec-apply-change`, `openspec-archive-change`, `openspec-explore`, `openspec-propose`, `openspec-sync-specs` and `openspec-update-change`, each byte-identical to the copy at the framework root, with the six `opsx-*` commands as their matching commands. **Two are the Decision agent's** — `brain-precedence` and `decision-consultation`; those eight leave, and entry 9 is where the two go. **One is deleted** — `declaration-check`, which goes nowhere. **The three judges are separate agents** with their own entries, and they leave this workspace. *Owner's ruling, 2026-09-29.*

**The eighteen skills are packed for the owner's research:** `TASK-021/18-skills-repomix.txt`.

**The builder writes a plan first.** `TASK-021/plan.md`, for the owner to read and answer before any building begins — the pattern set by `TASK-020/plan.md`. *Owner's instruction, 2026-09-29.*

**Done when** it clears the bar, **and** the five tools are commands with no skill naming a tool any more, **and** `declaration_check` and `declaration-check` are gone and nothing has taken their place, **and** the three judges are out of its workspace, **and** the eight skills that belong to other agents are out too — what is left is **sixteen skills and every one of them is its own**, **and** every path its own instruction files point at resolves — any that does not is a defect to fix, and the tester reports how many there were rather than quoting a number from here. **The count is sixteen by owner ruling, 2026-09-30: the fourteen surviving skills plus the two tool skills `video-ffmpeg` and `video-remotion`; the earlier "fifteen" was the v9-era wording and is superseded by that ruling.** **Right now, the build has already satisfied the shape half: the tools are commands, `declaration_check` is gone, the judges are out, and the foreign skills are out.** What remains is the assurance work — F1, F2, F3, F6 from the software assurance report — and then the v10 recon findings, executed by the Builder and verified by the Software Assurance agent. When those clear, the entry is ticked.

### 3 — Documentation agent · `documentation/`

Writes the documentation. Method: MemP — build, retrieve, update. Has a mental model, built by TASK-005.

**Wrong today:** a README and a model, but **no engine**, and **no skills of its own anywhere** — not in its folder, not installed. The instructions are the thing every engine writes, and this agent has none, so there is nothing for an engine to set up. Under v10 its mirror still needs the build-kit shape — a copy of the live global, a copy of the engine, an empty data workspace with a README, and the knowledge base — not a byte-identical second copy.

**Done when** it clears the bar, **and** it has the instructions its method needs — MemP's build, retrieve and update as skills — because an engine with nothing to install installs nothing.

### 4 — CBR agent · `cbr/`

Creates a case bank in the data workspace of each workspace it is brought into, so a solved error is not solved again. Method: case-based reasoning. Has a mental model — the 27 patterns.

**It owns no case bank of its own.** A case belongs to the workspace the error was made in: the CBR agent is brought into that workspace, creates a data workspace there, and keeps that workspace's cases in it. The video agent working inside Shorts Studio and getting something wrong puts the case in **Shorts Studio's** data workspace — not in the video agent's own, and not in a bank the CBR agent carries around with it. *Owner's ruling, 2026-09-29.*

**Wrong today:** a model and data, and **nothing else** — no engine, no README, no skills, no identity in its own folder. Its error-learning method, 256 lines, sits unused in its own register; it is a skill, and a skill belongs to the agent that uses it.

**Done when** it clears the bar, **and** the error-learning method is one of its own skills and works in any workspace, **and** a case it records lands in the data workspace of the workspace the error was made in and nowhere else, **and** nothing it does reads the video framework — a borrowed agent is not standalone. This is now a requirement in the spec (the case bank is per-workspace), so "done" includes the agent's mirror being a v10 build kit.

### 5 — Software assurance agent · `software-assurance/`

Tests work. Method: many frameworks, picked per project.

**It has no mental model, and v10 says so plainly: it guesses.** This is the sharpest known fact about this agent and it is not a defect to be tidied away — it is the work.

**Wrong today:** data and 7 skills, but **no engine, no README, no model**, no identity in its own folder.

**Done when** it clears the bar, **and** a knowledge base of how experienced assurance engineers actually judge evidence, risk and trust exists **before** any mental model is built from it — never from our own controller, registries or audit tooling, which would give it a model of our machine instead of a model of an expert.

### 6 — Product management agent · does not exist yet

Does product work. Method: CIRCLES.

**On the verge of building.** The plan is written — `TASK-030/plan.md`, the product-management agent's build plan — and the knowledge base is fetched: 22 files across five source packs (CIRCLES, Continuous Discovery, Prioritization, Product model SVPG, Shape Up) plus the index, living at `product-management/intent/knowledge-base/sources.md` and its folders. What does not exist yet: no live agent file, no engine, no model, no instructions. The only one of the twelve being built from nothing, and the only one with no live identity file at all. The plan decides what its engine installs, so nothing further is fetched until the plan is signed off.

**Done when** it exists and clears the bar, **and** its mental model is built from real product-management source material. **If those sources cannot be found, that is a finding to report — not a gap to fill with something plausible.** The fetched KB is candidate source material; the mental model is still built from what the plan picks as the real domain material, and never from its own instructions.

### 7 — Architect · `openspec-architect/`

Decides what should exist. The only agent that makes decisions; the others build.

**Its methodology is OpenSpec** — that is how it writes proposals and specs. **Its mental model is not built from OpenSpec.** OpenSpec's documentation teaches how to write a spec, not how to judge an architecture, and a model built from it would be a manual wearing a mental model's name. The source must be real architecture and system-design material.

**Wrong today:** data and 1 skill, but **no engine, no README, no model**, no identity in its own folder. Same v10 shape as everyone: its mirror must be a build kit when it is built.

**Done when** it clears the bar, **and** the knowledge base for its mental model is real architecture and system-design material with OpenSpec's documentation excluded as a source — and the tester confirms the exclusion, not just the presence.

### 8 — Mental model agent · `mental-model-agent/`

Builds brains from source material. Method: CTA. **It has no mental model, on purpose** — it is the builder, and it never gets one.

**Wrong today:** its identity is in its own folder and it has a skill — now two, since `mental-model-refinement` was relocated here from the video framework during TASK-021 — but **no engine and no README**.

**Done when** it clears the bar, **and** it still has no mental model, **and** it still builds them exactly as it did before.

### 9 — Decision agent · `decision/`

The consultant. It reads other agents' thinking and hands the decision back. Method: generic. **It has no mental model of its own, on purpose** — it owns none of what it reads.

**This entry has real new work in it, not just tidying.** v10 says the Decision agent reads **two** mental models when consulted — the asking agent's, and the workspace's own if that workspace has one — and **the workspace's wins when they disagree.** Its instructions do not say that today. The two skills it needs to say it are now in its folder — `brain-precedence` and `decision-consultation`, relocated here byte-identically during TASK-021; what is missing is the identity and engine that would tell the agent to read them.

**Wrong today:** data and plugins, and its two skills — but **no engine, no README, no identity** in its own folder.

**Done when** it clears the bar, **and** its instructions carry the two-model rule and the precedence, **and** a decision still comes back the way it always did, **and** the tester shows the workspace's model winning a genuine disagreement.

### 10 — Judge: traceability · `judge-traceability/`

Answers one question: does the work trace back to a real line of the source? A verdict writer.

**Has a workspace now.** Moved out of the video framework during TASK-021 into `judge-traceability/`, with its identity file at `.opencode/agent/judge-traceability.md` — byte-identical to what it was before the move. What is still missing: **no engine, no README, no skills**. It is standalone, so its own workspace is where the rest gets built, and its mirror is a v10 build kit like every other agent's.

**Done when** it clears the bar, **and** it still answers exactly one question and writes one verdict, **and** its identity names no mental model, no document section, and no agent — the skill supplies what is being checked, every time.

### 11 — Judge: cognitive content · `judge-cognitive-content/`

Answers one question: is this real expert thinking, or a fact written differently? **The same work as entry 10, for this judge alone.**

**Has a workspace now.** Moved out of the video framework during TASK-021 into `judge-cognitive-content/`, with its identity file at `.opencode/agent/judge-cognitive-content.md`. Still missing: **no engine, no README, no skills**.

**Done when** it clears the bar, and answers one question, unchanged.

### 12 — Judge: domain relevance · `judge-domain-relevance/`

Answers one question: is this about the expert's actual job? **The same work as entry 10, for this judge alone.**

**Has a workspace now.** Moved out of the video framework during TASK-021 into `judge-domain-relevance/`, with its identity file at `.opencode/agent/judge-domain-relevance.md`. Still missing: **no engine, no README, no skills**.

**Done when** it clears the bar, and answers one question, unchanged.

---

## One change that touches all twelve — no more tools

**Owner's ruling, 2026-09-29.** A **tool** is an ability registered with opencode and handed to the model to call. These are **out**. An agent's instructions are **skills and commands**, and a command is how it reaches anything beyond thinking and writing files. This is now a requirement in `openspec/specs/agent-workspace/spec.md`.

The reason is uniformity. Every agent's engine then has the same single job — write skills and commands into a workspace — instead of each engine carrying its own machinery for abilities. One shape, one job, for all twelve.

**This is architecture, and it is also work.** The tools that exist today and must become commands:

| Where | Tool | Becomes |
|---|---|---|
| `agentic-frameworks/tools/` | `arch-bash.mjs`, `arch-bash-verify.mjs`, `arch-deps.mjs`, `arch-files.mjs`, `arch-lsp.mjs`, `arch-task.mjs` | commands |
| `agentic-frameworks/tools/` | `arch-roshim.c`, `arch-roshim.so` | retired with the tool it supports |
| `video-editing-methodology-framework/tools/` | `edit`, `probe`, `validate` | commands |

**The video row is done.** During TASK-021 the tools became the ten `video-*` commands — `video-probe`, `video-edit`, `video-validate`, `video-scope-check`, `video-declare`, `video-declare-standard`, `video-amend`, `video-close`, `video-checkpoint`, `video-checkpoint-50` — and the plugins were converted or removed. The `agentic-frameworks/tools/` row is still open and belongs to the Architect's own workspace.

Anything a skill or an identity names as a tool is rewritten to name the command instead. **A tool left in a workspace after this fails the review**, whichever agent it belongs to and whenever that agent was finished.

**One tool is deleted instead of converted.** `declaration_check` becomes no command — it is removed, and so is the `declaration-check` skill that is its only caller. Converting a capability is the rule; deleting one is the exception, and the owner ordered it. *Owner's ruling, 2026-09-29.*

**The Ontology Manager already passes this one** — it carries three skills and an empty command layer, and no tool. It is not reopened.

---

## Whose instructions are whose — the video framework's twenty-four skills

**Status 2026-09-30: the dismantling is done.** The build delivered exactly what this section ordered: the six OpenSpec skills and six `opsx-*` commands left, `declaration-check` was deleted, `brain-precedence` and `decision-consultation` moved to `decision/.opencode/skills/`, `mental-model-refinement` moved to `mental-model-agent/.opencode/skills/`, and the three judges moved into their own workspaces (entries 10–12). What remains in the video framework is **16 skills**, every one renamed `video-*`: `video-editing`, `video-work-flow`, `video-standard-work-flow`, `video-editing-vocabulary`, `video-edit-artifacts`, `video-edit-validation`, `video-route-file`, `video-framework-principles`, `video-entry-file`, `video-scope-check`, `video-chunk-delegation`, `video-error-escalation`, `video-pdf-ocr`, `video-web-fetching`, plus the two created self-contained `video-ffmpeg` and `video-remotion`. The measurement below is the ruling that produced this.

**Measured 2026-09-29.** An agent's skills are its own. A skill sitting in someone else's workspace is a defect, and this is which is which. Each was sorted by what its own description says it is for, not by the folder it happened to sit in.

**The video editing agent — fifteen.** *Measured 2026-09-29, before the dismantling completed — the count was then, with `standard-work-flow` and `mental-model-refinement` still under those names. Superseded: the live count is sixteen by the owner's ruling of 2026-09-30 (see the status above and the bar at entry 2).*

`video-editing`, `video-work-flow`, `standard-work-flow`, `editing-vocabulary`, `edit-artifacts`, `edit-validation`, `route-file`, `framework-principles`, `entry-file`, `scope-check`, `mental-model-refinement`, `error-escalation`, `chunk-delegation`, `pdf-ocr`, `web-fetching`.

**Deleted — one. `declaration-check`.** There is no declaration check in this framework. The agent declares and then works: `video-work-flow` step 4 is "Declare and walk", and no step sits between them. The skill is deleted, the `declaration_check` tool behind it is deleted, and **nothing replaces them** — no command, no other agent. The judges measure the work against the declaration afterwards, which is where checking belongs. *Owner's ruling, 2026-09-29.*

**The Architect — six.** `openspec-apply-change`, `openspec-archive-change`, `openspec-explore`, `openspec-propose`, `openspec-sync-specs`, `openspec-update-change`. Each is byte-identical to the copy at the framework root. They leave the video framework with the rest of the dismantling; the six `opsx-*` commands are their matching commands.

**The Decision agent — two.** `brain-precedence` and `decision-consultation`. The first is entry 9's missing rule: the Decision agent reads two mental models when consulted, and the workspace's wins on a clash. The second is the dispatch it must accept and answer. Both sit in the video framework's folder today, and both leave it — entry 9 is where they belong. *Owner's ruling, 2026-09-29.*

**Nothing in the video framework belongs to the Mental Model Agent.** It already has its own: `mental-model-gates`, in `mental-model-agent/.opencode/skills/`. The one that looks like it does — `mental-model-refinement` — is the **caller's**: it detects the model is failing and hands off.

**The four that are general are still the video agent's.** `error-escalation`, `chunk-delegation`, `pdf-ocr` and `web-fetching` are not about editing, but they are the skills this agent actually has and uses. *Owner's ruling, 2026-09-29.*

**The tool-skill layer is not a skill of any agent.** `methodology/tool-skill/` — the index plus eight captures of ffmpeg and Remotion — is **documentation on how to use the engines**, and it stays where it is, outside `.opencode/skills/`. Four of the video agent's skills point at it, so it must keep resolving. One line in its index names `tools/probe`, and that line has to say "command" when the tool becomes one.

---

## The case bank is per-workspace, and the CBR agent creates it

**Owner's ruling, 2026-09-29.** The CBR agent **owns no single case bank.** Every agent that comes into a workspace creates a data workspace where it works — and the CBR agent keeps **that workspace's** case bank inside it.

**A case is recorded in the data workspace of the workspace the error was made in.** The video agent working inside Shorts Studio, and an error is made: the case goes into **Shorts Studio's** data workspace, because that is where the mistake was made. It does not go into the video agent's own data workspace, and it does not go into a case bank the CBR agent carries around with it.

That is what `error-escalation` means when it says "look it up in the case bank" — it is the case bank of the workspace the work is happening in. **The skill is the video agent's; the case bank it consults belongs to the workspace.**

This is now a requirement in `openspec/specs/agent-workspace/spec.md`, and it belongs to entry 4.

---

**Rule:** one entry is finished — and independently checked — before the next begins. **Nothing is ever carried back.**

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**
