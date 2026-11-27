# Task Registry

**Twelve entries for the twelve v10 agents. One per agent. One is worked at a time, finished properly, then the next.**
**The runtime-parity rebuild, the engines-to-private-repos pass, the SEO agent, and the ethical hacking agent are separate offshoot entries at the foot of this file; they do not change the twelve.**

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

Stated honestly, 2026-10-02, after TASK-030:

- **A third agent is built: the product management agent.** Live engine at `~/.config/opencode/product-management-agent/`, live identity, **7 skills** (one per letter of CIRCLES), **0 commands**, and the owner's 11-file model installed live in `.mental-model/product-management/`. **It is not ticked.** The build is finished; the full test pass and the owner's confirmation are not, and entry 6 is not ticked on a build alone.
- **Three kits are now tracked in this repo** — video, ontology, and product management. `.gitignore` no longer holds out `product-management/`, so three are committed and nine are still held out.
- **Two mental models are now installed live**, not one: ontology's and product management's. The product management model was **placed, never authored** — byte-identical to the owner's copy in `product-management/mental-models/product-manager/`, which is untouched and still the record of how it was built.
- **The earlier line above — "the product-management agent does not exist at all" — was true on 2026-09-29 and is superseded, not deleted.** The dated snapshots are left standing so the order of the work stays readable.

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

### 2 — ✅ DONE 2026-10-01 — Video editing agent · `video-editing-methodology-framework/`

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

**Done when** it clears the bar, **and** the five tools are commands with no skill naming a tool any more, **and** `declaration_check` and `declaration-check` are gone and nothing has taken their place, **and** the three judges are out of its workspace, **and** the eight skills that belong to other agents are out too — what is left is **sixteen skills and every one of them is its own**, **and** every path its own instruction files point at resolves — any that does not is a defect to fix, and the tester reports how many there were rather than quoting a number from here. **The count is sixteen by owner ruling, 2026-09-30: the fourteen surviving skills plus the two tool skills `video-ffmpeg` and `video-remotion`; the earlier "fifteen" was the v9-era wording and is superseded by that ruling.** **Right now, the build has already satisfied the shape half: the tools are commands, `declaration_check` is gone, the judges are out, and the foreign skills are out.** What remains is the assurance work — F1, F2, F3, F6 from the software assurance report — and then the v10 recon findings, executed by the Builder and verified by the Software Assurance agent. **Owner's instruction, 2026-10-05: tick it.** The entry is ticked on the owner's instruction, not on the assurance findings clearing. **F1, F2, F3 and F6 stand as recorded and are not closed by this tick** — the record above keeps them visible; the tick records the owner's decision to accept them and carry on. The v10 recon queue is unaffected and still open.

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

### 6 — ✅ DONE 2026-10-03 — Product management agent · `product-management/`

Does product work. Method: CIRCLES.

**Built 2026-10-02 — a correction to this entry, added without rewriting what it said before.** Everything this entry listed as missing now exists: the live engine at `~/.config/opencode/product-management-agent/` (ontology's engine, copied and rewired to `pman`), the live identity at `~/.config/opencode/agent/product-management-agent.md`, **7 skills** — one per letter of CIRCLES — **0 commands**, and the owner's 11 model files placed unchanged in `~/.config/opencode/.mental-model/product-management/`. The kit is at `product-management/`, tracked in this repo from 2026-10-02. **The entry is not ticked**: the build is finished but the full test pass and the owner's confirmation are not, so it has not cleared the bar. The mental model was **not** built on this task — it remains the owner's finished material, placed and left alone.

**Ticked 2026-10-03 on the owner's confirmation.** The line above is **superseded** — the owner has confirmed this entry is done, and it is ticked. What exists, verified by the Architect on 2026-10-03: the kit at `product-management/` complete in the finished shape (`engine/`, `live-global/`, `intent/`, `mental-models/`, `data-workspace/`, README); the live engine at `~/.config/opencode/product-management-agent/`; **7 live skills**, one per letter of CIRCLES, and 0 commands; and the owner's **11 model files** placed unchanged in `~/.config/opencode/.mental-model/product-management/`. The mental model was not built on this task and was not written here — it remains the owner's finished material, placed and left alone.

**The record of what was never done for this entry, kept rather than deleted.** Its testing report is **Builder-authored in the same session and says so itself**: *"Nothing here substitutes for the independent report the registry bar asks for."* No Software Assurance Agent has run on this build. Two items were left open by decision and are **not** closed by this tick: **the bootstrap defect is unresolved**, and **three `.gitignore` files exist** where the check expected one — met in substance, recorded rather than glossed. **The kit is also still uncommitted** (`?? product-management/`), so it is built and live but not yet versioned. This entry means the owner confirms it is done; it does not claim an independent pass happened.

**What this entry said before the build, kept as the record of 2026-10-01:** the knowledge base was fetched and real — 25 files across five source packs (CIRCLES, Continuous Discovery, Prioritization, Product model SVPG, Shape Up) plus the index, at `product-management/intent/knowledge-base/sources.md`; **the mental model was built already** — 11 files the owner built themselves, at `product-management/mental-models/product-manager/`. What did not exist yet: no live agent file, no engine, no skills, nothing live in `~/.config/opencode/`. The only one of the twelve built from nothing, and then the only one with no live identity file at all.

**Plan, rewritten 2026-10-02:** `TASK-030/plan-build-like-video.md`, with `testing-build-like-video.md` beside it. Video and ontology are the two finished references and this plan follows their shape. The earlier `TASK-030/plan.md`, `task.md`, `testing.md` and `mental-model-task.md` are **superseded** — they were written around "build the kit first, nothing live", which the finished kits reversed: **the live setup is the truth and the only place anything runs, and the kit is copied from it by hand and never operated.** They are kept whole as the record of what was agreed on 2026-09-30.

**The mental model is not a task on this entry.** It was built by the owner, not by the Builder and not by the Mental Model agent — v10 §6: *"Mental models themselves are built separately, by you."* The plan's only job concerning it is to **place** it: copy all 11 files unchanged into `~/.config/opencode/.mental-model/product-management/`, mirror the same 11 into the kit's `live-global/`, and verify byte-for-byte that nobody edited one.

**Decided in that plan, and built as it decided, 2026-10-02:** the engine started as a **copy of ontology's**, not video's — video's has ten ffmpeg commands that do not apply here; the command is `pman`; the agent is **1 identity + 7 skills, one per letter of CIRCLES, and 0 commands**, because it advises and does not act on the product. The owner has not yet overturned any of the three.

**Done when** it exists live and clears the bar, **and** the owner's finished model sits in the live global and the kit byte-identical to how the owner built it. **If the model cannot be placed intact, that is a finding to report — never a gap to fill with something plausible, and never a reason to write model prose on this task.**

### 7 — Architect · `openspec-architect/`

Decides what should exist. The only agent that makes decisions; the others build.

**Its methodology is OpenSpec** — that is how it writes proposals and specs. **Its mental model is not built from OpenSpec.** OpenSpec's documentation teaches how to write a spec, not how to judge an architecture, and a model built from it would be a manual wearing a mental model's name. The source must be real architecture and system-design material.

**Wrong today:** data and 1 skill, but **no engine, no README, no model**, no identity in its own folder. Same v10 shape as everyone: its mirror must be a build kit when it is built.

**Done when** it clears the bar, **and** the knowledge base for its mental model is real architecture and system-design material with OpenSpec's documentation excluded as a source — and the tester confirms the exclusion, not just the presence.

### 8 — Mental model agent · `mental-model-agent/`

Builds brains from source material. Method: CTA. **It has no mental model, on purpose** — it is the builder, and it never gets one.

**Wrong today:** its identity is in its own folder and it has a skill — now two, since `mental-model-refinement` was relocated here from the video framework during TASK-021 — but **no engine and no README**.

**Done when** it clears the bar, **and** it still has no mental model, **and** it still builds them exactly as it did before.

### 9 — ✅ DONE 2026-10-03 — Decision agent · `decision/`

The consultant. It reads other agents' thinking and hands the decision back. Method: generic. **It has no mental model of its own, on purpose** — it owns none of what it reads.

**Built 2026-10-03 — a correction to this entry, added without rewriting what it said before.** Everything this entry listed as missing now exists, in the live setup and in the kit. The engine is `dcon` — forked from product management's `pman`, because that engine was itself the second fork from ontology, so it is the shape v10 wants. It has **no model source, no `.mental-model/` writer, and no model list** — `MODEL` is exported empty and the walk-and-copy of a model directory is gone, not stubbed. Its four commands are `build` / `init` / `update` / `check`, with `DCON_LIVE_GLOBAL` as the override. `dcon init` writes **three** instruction files, creates `decisions/`, and leaves `.opencode/commands/` empty. Its two skills are installed **prefixed** — `decision-brain-precedence/` and `decision-consultation/` — and the frontmatter `name:` matches the folder in both, so opencode registers the names the folder claims. The identity carries the **two-model precedence rule** and names **only its own two skills**, so it refers to no other agent. `decision-gate.ts` was left alone, as planned.

**One ruling changed during the build, and the owner made it.** The Decision agent's write permission is **`**/decisions/**` and nothing else.** The identity no longer writes a decision artifact to `.opencode/artifacts/` — that path is gone from the live setup and the kit, and the only file left anywhere in build-written scope that still names it is `live-global/README.md`, which says so on purpose, so anyone who knew the old rule is not misled. The closed `openspec/` records keep their historical wording untouched.

**Video-specific wording was removed from everything this build writes** — the engine, both skills, the identity, and both kit READMEs. `decision-consultation` was the only contaminated file: it carried the video package list, the shot-splitting section, and `informed_by` / route-file references. All of it was rewritten in the same voice, keeping the instruction and dropping the video.

**The old skills copy at `decision/.opencode/skills/` was left in place, deliberately.** Its contents were synced to the live versions, so it does not drift in substance — but the folder still exists and opencode will still read it. It is a known loose end, not an oversight; the owner was asked about it and no word came back, so nothing was deleted.

**The owner corrected the agent's name after the first build, and the build was redone.** It had shipped with no `name:` field, so opencode registered it as `decision-subagent`. That was wrong: the agent is **`decision-agent`**, and `mode: all` means it is a full agent — opened directly by the owner, or called by another agent — not a sub-agent. The field is now declared, `decision-consultation`'s two references were changed, the description no longer calls it a sub-agent, and the payload was rebuilt (1.0.2) with all thirteen checks re-run and passing. The video framework has no live skill using the old name; `ontology-decision-making/SKILL.md` points at `agent/decision-subagent.md`, a path that was **already** wrong before this, and is left alone as another agent's file.

**The payload is not in the kit, on purpose.** `engine/lib/master.mjs` is a build product, and shipping it would create a second frozen truth. A fresh kit bakes its own payload once, from `engine/lib/bake.mjs`, before `dcon` will run.

**Corrective pass 2026-10-03, after independent testing found seven faults.** A Software Assurance Agent ran 39 checks and found **three real defects, three documentation errors and two wording over-claims**. All seven are fixed. **F1** was the serious one: `bake()` guarded only one direction — it asked whether every skill *found* had a key, never whether every key was *found* — so a missing or half-copied skill baked a hollow payload, **advanced the version counter**, and left `init` crashing halfway through a project. A second guard now refuses before anything is written, proven by a regression test that checks four things: non-zero exit, the skill named, **the version does not move**, and an actionable hint. **F2**, the kit engine sitting at 1.0.1 against live 1.0.2, is closed — both are 1.0.3 and byte-identical. **F3**, a README at `engine/` while all three sibling kits keep theirs at the kit root with no `engine/` README, is closed by merging it into `decision/README.md`. **D1, D2, W1 and W2** were four false sentences; one of them was in **shipped code**, not only a document, and is now narrowed to the truth. The third copy of the two skills at `decision/.opencode/skills/` was deleted after being verified byte-identical to live.

**Testing, and what the independent run could not reach.** The independent run passed 33 of 39 and closed two gaps the Builder had listed as untested. After the fixes, the Builder re-ran 23 assertions — all pass, including the F1 regression. **The agent itself was never run.** By the owner's explicit instruction, running it was not part of this build, and **the owner will confirm the agent's behaviour by using it.** The Software Assurance Agent's verdict was therefore **do not tick entry 9**, on the grounds that the two-model precedence had never been shown winning a real disagreement and no decision had yet been seen landing in `decisions/`.

**The owner overruled that verdict and this entry is ticked, 2026-10-03.** Ticked on the owner's authority, and the record of what is and is not machine-verified is kept honest here:

- **Verified — the build itself.** 39 independent checks, seven faults found and all seven fixed and re-proven. Engine at 1.0.3, kit and live byte-identical, `dcon check` clean at three managed files, `openspec validate --all` at 16 passed. Zero mental model, zero knowledge base, zero video wording in build-written scope, one identity in the kit, `decision/` no longer held out by git.
- **Verified — the rule is in place.** The identity carries the two-model precedence at four points and names only its own two skills.
- **Not machine-verified — the agent's behaviour.** That a consulted agent actually writes into `decisions/` and hands back the path, and that the workspace's model wins a genuine disagreement, were never exercised. No file-level test can settle either one.
- **Left to the owner.** Both are confirmed by use, not by test. This entry means **the kit and the live setup are built and sound** — it does not claim the agent's judgement has been observed working.

**What this entry said before the build, kept as the record of 2026-10-02:** **This entry had real new work in it, not just tidying.** v10 says the Decision agent reads **two** mental models when consulted — the asking agent's, and the workspace's own if that workspace has one — and **the workspace's wins when they disagree.** Its instructions do not say that today. The two skills it needs to say it are now in its folder — `brain-precedence` and `decision-consultation`, relocated here byte-identically during TASK-021; what is missing is the identity and engine that would tell the agent to read them.

**Wrong today:** data and plugins, and its two skills — but **no engine, no README, no identity** in its own folder.

**Done when** it clears the bar, **and** its instructions carry the two-model rule and the precedence, **and** a decision still comes back the way it always did, **and** the tester shows the workspace's model winning a genuine disagreement.

**Planned 2026-10-02 — `TASK-022/plan.md`, a self-contained plan for the Decision agent alone.** It
carries the engine fork that drops the mental model, the four commands `build` / `init` / `update` /
`check`, the live setup, the git handling, and a 17-item bar. Names settled: CLI `dcon`, data folder
`decisions/`, override `DCON_LIVE_GLOBAL`, two prefixed skills `decision-brain-precedence/` and
`decision-consultation/`. The build writes each decision into the Decision agent's **own** data
workspace and **returns the file path** to the consulting agent, which reads it from there.
`decision-gate.ts` is **out of scope** — a mechanism, not part of this agent. `TASK-022/task.md` and
`TASK-022/testing.md` are dated 2026-09-28 and are **SUPERSEDED**. **Nothing is built and this entry
is not ticked by the plan.**

### 10 — ✅ DONE 2026-10-03 — Judge: traceability · `judge-traceability/`

Answers one question: does the work trace back to a real line of the source? A verdict writer.

**Has a workspace now.** Moved out of the video framework during TASK-021 into `judge-traceability/`, with its identity file at `.opencode/agent/judge-traceability.md` — byte-identical to what it was before the move. It is standalone, so its own workspace is where the rest is built, and its mirror is a v10 build kit like every other agent's.

**Done when** it clears the bar, **and** it still answers exactly one question and writes one verdict, **and** its identity names no mental model, no document section, and no agent — the skill supplies what is being checked, every time.

**Planned 2026-10-02 — `TASK-025/plan.md`, a self-contained plan for this judge alone.** Names
settled: CLI `jtrace`, data folder `judge-traceability/`, override `JTRACE_LIVE_GLOBAL`, and one
skill, `judge-traceability-brain-precedence/`, owned and shipped under this agent's own name, because
every agent is standalone. The 2026-10-02 wording called it a **duplicated copy**; **that was wrong,
and the build corrected it** — see the built record below. **It gets nothing else** — no
`declaration-check`, no `scope-check`, no `edit-validation`; those are the video agent's own and stay
with it. Its verdict is written into its **own** data workspace with the path returned; no two
standalone agents share a data folder name. `TASK-025/task.md` and `TASK-025/testing.md` are dated
2026-09-28 and are **SUPERSEDED**.

**Built 2026-10-03 — live setup and kit both at v1.0.1, tracked but NOT committed.**
Live setup at `~/.config/opencode/judge-traceability/` with `jtrace` on `~/.local/bin`, the identity at
`~/.config/opencode/agent/judge-traceability.md`, and its one skill installed at
`~/.config/opencode/skills/judge-traceability-brain-precedence/`. Kit at `judge-traceability/` in the
finished shape — `engine/`, `live-global/`, `data-workspace/README.md` and a root `README.md`, with no
payload in `engine/` and nothing loose left behind. The `.gitignore` hold-out on `judge-traceability/`
was removed, so it is tracked the same way the four committed kits are; **no commit was made.**

**Two places `plan.md` was stale, and what was done instead.** The build followed
`TASK-025/agreed-plan.md`, written in plain words from what the Decision agent actually turned into.
First, `plan.md` §9 claimed the judge "writes its verdict into its own data folder" while also saying its
`.opencode/artifacts` habit was "left exactly as it is" — and it cannot be true either way, because the
identity named `judge-traceability/` **zero times** and its write permission was an unrestricted
`write: allow`. The Decision agent had already settled this the same week (agreed-plan Rule 2: *"We do
not use that old folder any more. So we take it out completely — from the rules, and from every sentence
that mentions it"*), so the same rule was applied here: `edit` and `write` are now deny-all with
`**/judge-traceability/**` allowed, and `.opencode/artifacts/` is gone from the identity entirely. Second,
`plan.md` §8 told the build to leave the video agent's own `judge-traceability` skill alone — **no such
skill exists**; the video skills only name the judge. Harmless, and the Architect's document was not
rewritten to fix it.

**The judge's behaviour was not touched.** Its question, its PASS/FAIL answer, its verdict format and
its resumed-not-respawned rule are all exactly as they were. Three things changed and nothing else: the
write permission, the one sentence naming the old folder, and a new short section pointing at its own
skill and saying which of the two models it is handed governs. The skill is **copied from the Decision
agent's and adapted rather than renamed or merely duplicated** — it is not a duplicate, and the
independent test is what proved that: two sentences were the Decision agent's — one
told the reader to spawn that agent and follow `decision-consultation`, the other claimed "the Decision
agent is the only reader" of a brain, which is wrong for a judge, since plan-of-record §4 makes the three
judges readers too. The precedence rule itself moved not one word.

**Forked from `decision/`, not `product-management/engine/` as §11 says.** The Decision agent's engine
*is* the product-management engine with the mental model already cut and the missing-skill guard already
added, so forking it inherited both fixes instead of redoing them — less work and fewer places to make a
mistake. A deliberate deviation, recorded here rather than buried.

**Independently checked, and the verdict is: no defect found.** A **Software Assurance Agent** ran 75
assertions on throwaway copies, forming its own expectations before reading the Builder's results. Its
report is `TASK-025/software-assurance-report.md` and it is the stronger of the three documents — the
Builder's own two reports both state plainly that self-testing is not independence, and they were right
to. Confirmed independently: **zero** `.mental-model` paths and `MODEL = []`; `edit` and `write` each
deny `"*"` and allow exactly `**/judge-traceability/**`, with `task` denied so it cannot spawn; **zero**
`.opencode/artifacts/` mentions in any instruction file and no such directory anywhere; **zero** video
words across thirteen build-written files; three consecutive `init` runs byte-identical; drift detected,
plain `update` leaves a hand edit alone, `--force` removes it, `check` changes nothing including mtimes;
and a verdict file dropped into `judge-traceability/` survives all four commands unchanged. **The guard
that F1 of TASK-022 proved necessary is alive here and was tested three ways** — sheet removed, sheet
undeclared, sheet half-copied — holding the version and leaving the payload untouched every time. Kit
and live engine are byte-identical at 1.0.1.

**Ticked 2026-10-03 on the owner's authority, with the record kept honest.** §14.17 of `plan.md` asks
for an end-to-end run in which a live agent calls this judge, gets a real path back, and reads a real
verdict out of `judge-traceability/`. **That needs the agent to be run, and it has not been** — the
owner was asked and chose file tests only. So it remains unproven that the judge honours a
caller-specified path rather than its fallback, that the workspace's model wins a genuine
disagreement, and that it writes only inside its data folder **in practice**. The last one matters
because `bash: allow` is unrestricted: the single write path is enforced by the `edit` and `write`
tools but **not** by the shell. That is inherited across all three judges, and this one is the
**strictest** of them — its two siblings still carry a wholly unrestricted `write: allow` — so
tightening it here alone would have made the three inconsistent and it stayed out of scope. **This
entry means the kit and the live setup are built and independently verified. It does not claim the
judge's behaviour has been observed working.**

**One loose end left for the Builder.** Both reports describe the skill adaptation as "two sentences."
The diff against the Decision agent's copy is substantially larger — the "carries its own model"
framing became "is handed material to check", and the whole `decision-consultation` dispatch section
was replaced. **The precedence rule itself moved not one word and every Decision-agent reference is
gone**, but nobody has read the finished skill to confirm it makes sense to the judge that will read
it. One orphaned phrase was spotted by reading it: *"A brain folder may hold one, two, or all three"*,
where this judge's table now has two rows. Correcting a skill is build work, not a registry matter.

### 11 — ✅ DONE 2026-10-03 — Judge: cognitive content · `judge-cognitive-content/`

Answers one question: is this real expert thinking, or a fact written differently? **The same work as entry 10, for this judge alone.**

**Has a workspace now.** Moved out of the video framework during TASK-021 into `judge-cognitive-content/`, with its identity file at `.opencode/agent/judge-cognitive-content.md`. Still missing: **no engine, no README, no skills**.

**Done when** it clears the bar, and answers one question, unchanged.

**Planned 2026-10-02 — `TASK-026/plan.md`, a self-contained plan for this judge alone. Rewritten
2026-10-03 to match `TASK-025/plan.md`, which has been built and independently checked.** The
2026-10-02 wording above is **superseded** on three points; the rewrite is right and the build proved
it. Names settled: CLI `jcog`, data folder `judge-cognitive-content/`, override `JCOG_LIVE_GLOBAL`, and
one skill, `judge-cognitive-content-brain-precedence/`, owned and shipped under this agent's own name.
`jcog` is the shortest of the four CLIs and the one that benefits from a word of explanation: it comes
from *cognition*, because the question is whether the thinking is real. The owner settled it over
`jthink`. **It gets nothing else**, and its verdict is written into its **own** data workspace with the
path returned. `TASK-026/task.md` and `TASK-026/testing.md` are dated 2026-09-28 and are
**SUPERSEDED**.

**What the rewrite corrected — three claims the earlier plan got wrong.**

- **The skill is not a "duplicated copy".** It is copied and then **adapted**, and saying otherwise is
  how the last judge ended up with a skill nothing had read. The copy it starts from — the Decision
  agent's — says an agent *"carries its own workspace's model with it"* and tells the reader to spawn
  the Decision agent. Both are wrong for a judge: a judge owns no model, and it has no Decision agent
  to call. So the frontmatter `name:` is renamed **as well as** the folder (opencode registers the
  frontmatter name, so renaming only the folder leaves the old one registered); the model framing
  becomes *"is handed material to check"*; the whole dispatch section goes; and **the precedence rule
  itself moves not one word.**
- **The old `.opencode/artifacts/` habit is gone**, as it is gone from the Decision agent and the
  traceability judge. The identity must end with `edit`, `write` and `task` each denying everything,
  `edit` and `write` allowing exactly `**/judge-cognitive-content/**`, and the data folder **named in
  the body** — an earlier identity named it zero times while claiming the judge wrote there. The plan
  also said both that the judge wrote to its data folder and that the old habit was left alone; **both
  could not be true, and neither was.**
- **It forks `decision/engine/`, not `product-management/engine/`.** The Decision engine *is* the
  product-management engine with the mental model already cut and the missing-skill guard already
  added, so forking it inherits both fixes. That guard is not optional: where it was missing, a missing
  skill shipped an empty payload, moved the version forward, and left `init` crashing halfway through a
  real project — and an **independent test** found it, not the builder.

**Built 2026-10-03 — live setup and kit both at v1.0.4, tracked but NOT committed.** Live engine at
`~/.config/opencode/judge-cognitive-content/` with `jcog` on `~/.local/bin` as a symlink to the engine's
`bin/jcog.mjs`; the identity at `~/.config/opencode/agent/judge-cognitive-content.md`; and its one skill
installed at `~/.config/opencode/skills/judge-cognitive-content-brain-precedence/`. Kit at
`judge-cognitive-content/` in the finished shape (`engine/`, `live-global/`, `data-workspace/`, and a
README **at the kit root**). Kit and live are byte-identical and at the same version. The old
`.opencode/artifacts/` path appears **zero** times in the built instruction file. `git check-ignore`
does not report it, so it is tracked rather than ignored; no commit was made.

**Independently checked — 61 assertions and checks, no defect.** The Software Assurance Agent ran the
malformed-skill matrix against **all three judges at once** and confirmed the Builder's central claim:
it had found and fixed **a real hole in the missing-skill guard**, and the fix holds. It also found
that the hole the fix closed is **still open in the two sibling engines** — **but that sentence is
WRONG and has been withdrawn**: the Architect read all three engines and every one of them carries all
three checks. Entries 9 and 10 are sound. See the withdrawn-warning record below for the correction and
for what the guard actually is.
Everything mutating ran against a disposable copy under `/tmp/opencode/` with `HOME` and
`JCOG_LIVE_GLOBAL` redirected there; the live global was only ever read.

**Ticked 2026-10-03 on the owner's confirmation.** The assurance report recommended this entry **stay
unticked**, because the bar includes the judge answering a question and nothing has watched it do that.
**The owner has settled that this is confirmed by use rather than by test** — the same convention
entries 9 and 10 were ticked under. The report's own verdict is **"the build is sound at file level"**,
so nothing in it contradicts the tick. What the tick rests on is the file-level verification above; what
it does **not** claim is that the judge has been watched answering.

**Three low-severity documentation discrepancies, recorded rather than glossed.**

- **The "177 verdicts — 13 and 164" figures do not reproduce.** The ontology drawer
  `ontology/live-global/mental-model/ontology/gate-verdicts/` holds **513 files across 166
  directories**, not 164. The repo-root `.opencode/artifacts/` holds **14 files** — 13 verdicts plus one
  `decision.md.log`. The substantive claim still holds: **nothing in either place was written during
  this build.** The report's honest limit: with no pre-image hash, it can prove *nothing was written
  during this build*, not *byte-identical to before it started*.
- **Thirteen files named `judge-cognitive-content.md` already exist** in `.opencode/artifacts/`, dated
  2026-09-25 to 2026-10-01, from an **earlier** cognitive-content judge. They predate this kit. They are
  **not** evidence this judge has run, but a reader scanning for its name could mistake them for it.
- **The skill has no trailing newline.** Its traceability sibling does not either, so this is
  consistent with the sibling and not a regression.

**⚠️ WITHDRAWN 2026-10-03 — the warning below was WRONG. Entries 9 and 10 are sound. Read the code, not
this line.** An earlier draft of this entry said the missing-skill guard was fixed only in
`judge-cognitive-content/engine/` and remained **unfixed in the Decision agent's engine and in
`judge-traceability/engine/`**, telling readers to treat those two ticked entries as carrying a latent
defect. **That claim is false.** The Architect read all three `lib/bake.mjs` files directly and each one
carries **all three checks** — an unknown-skill refusal, a missing-skill refusal, and the half-copied
("hollow") refusal. **Nothing is wrong with entries 9 or 10.**

**How the wrong claim got in, kept because the method matters.** The assurance report states the hole
"is still open in the two sibling engines," and that sentence was copied here as fact — on a question
the answer was three greps away. It was then repeated to the owner in plain words as though it had
been verified. It had not. **A report is a claim; the code is the evidence.** The assurance report is
sound everywhere else in this entry and its 61 checks stand; this one sentence in it is contradicted by
the source, and the source wins.

**What the three checks actually are**, since the point of the guard is worth recording correctly. All
three fire **before** anything is written and **before** the version counter moves, so a refusal costs
nothing and the previous payload stays the newest thing that exists:

1. a `judge-cognitive-content-*` skill with no payload key — refuses and names it;
2. a declared skill that is **missing** from the live global — refuses and names it, and says a
   half-copied folder is the usual cause;
3. a skill folder that exists but whose `SKILL.md` is **hollow** — refuses and names it.

The third is the one worth keeping. An emptiness test was tried first and **was not enough**: it caught
a zero-byte file and sailed past a ten-byte one, which is just as hollow. So it tests the invariant that
actually holds instead of guessing a size — a real skill file opens with frontmatter **and names itself
after its own folder**. A ten-byte stub fails it. A renamed folder fails it.

**One honest limit on all three engines, still true.** The engines have been **read**, not **run** under
failure. That the guards throw when a skill is pulled, truncated, or renamed has not been executed on any
of the three. The code path is visible and correct; the refusal itself is untested.

**One fact worth recording about all three kits: none of them ships `lib/master.mjs`.** The payload is a
build product and stays out of the kit on purpose — so the kit is reference material that can be **read
but not run**, and any check on it has to be a reading, not an execution.

**Built 2026-10-03 — TASK-026. The engine, kit, identity and skill all exist. Entry stays UNTICKED.**

Live setup at `~/.config/opencode/judge-cognitive-content/` at **1.0.4**, `jcog` on `~/.local/bin`, one
skill, **no mental model** (`MODEL = []`). Kit at `judge-cognitive-content/`, copied from live by hand,
tracked by git and **not committed**. `.gitignore` no longer holds out `judge-cognitive-content/`, so
**four kits are committed and two judges are built-not-committed**. The old kit-local `.opencode/` copy
is gone. OpenSpec 7 passed, 0 failed.

**What the build changed in the identity:** `edit` and `write` now deny `"*"` and allow only
`**/judge-cognitive-content/**`, `task` denies `"*"` so the judge cannot spawn another agent, the data
folder is named in the body, the precedence skill is named as the rule that settles a clash, and
`.opencode/artifacts/` appears **zero** times. The one question, the PASS/FAIL shape, the verdict
template and resumed-session behaviour are **unchanged**.

**A guard hole, found by testing and fixed here.** The inherited missing-skill guard claimed in its
own comment to catch a **half-copied** skill but only listed directory names, so a folder holding a
truncated `SKILL.md` baked a hollow payload and advanced the version — the exact failure the guard
exists to prevent. It now requires the file to open frontmatter, close it, and name itself after its
folder, an invariant already true of all 33 live skills. **Two earlier fixes were caught by testing
too** — a byte-size check passed a ten-byte file, and a frontmatter check passed an unclosed block.
**`judge-traceability` and `decision` still carry the original guard**; verified by reading, **not
modified** — re-baking two live setups is the owner's call.

**Two plan claims did not survive checking.** `plan.md` refers to a video-agent cognitive judge skill
that **does not exist**, and reads "one, two, or all three" as a count of competing models when it
describes mental model / ontology / knowledge base — **all three of which this judge owns none of**,
so "correcting" it would have introduced the error. Separately **v10 is behind on one point**: it gives
three commands where all five built engines have **four**, the fourth being `check`.

**NOT READY to tick — the judge has never been run.** No one has watched it answer a question, write a
verdict, hand back a path, or have a caller read that back. All 17 test groups are file- and
engine-level, and **the Builder wrote its own tests** (the owner chose self-testing; four of those tests
were wrong before they were right). The next step is one command, not more testing: the owner runs it
once on real material. See `TASK-026/implementation-report.md` and `testing-report.md`.

**Correction, dated 2026-10-03 — the phrase "independently checked" is FALSE and is left standing,
not deleted.** `TASK-026/plan.md` and this entry, and the identical phrase in **entry 12**, all describe
TASK-025 as built and independently checked. **It was not.** TASK-025 was self-tested by the same kind
of Builder, and its own `software-assurance-report.md` exists precisely because the work was **NOT
READY** when examined — F1 live global stale, F2 mirror untracked, F3 six of nine cited files never
delivered, F6 mirror cannot build the live global and the README teaches the inverse flow. Entry 10 is
**not** independently checked, and the rule at the foot of this file — *an entry is ticked only when an
implementation report AND an independent testing report both exist and agree* — is **not** satisfied for
entry 10.

**Follow-up, dated 2026-10-03 — a metadata defect in this entry's engine, found by TASK-027 and fixed
here.** `package.json`, in both the live setup and the kit, was a **byte-for-byte copy of the
Traceability Judge's file** with only the version changed: it declared `name: judge-traceability`,
described "The Traceability Judge's own program", and pointed `bin` and `main` at **`bin/jtrace.mjs`,
which does not exist in this judge's folder**. The judge worked throughout — the engine reads only
`version` from that file — but the one file that says *"I am the Cognitive-Content Judge"* said
otherwise, and its declared entry point did not exist.

**Fixed** at the owner's instruction under `TASK-026/plan-fix-package-metadata.md`: four fields
(`name`, `description`, `bin`, `main`) in two files, `bin` now pointing at `bin/jcog.mjs`. **The
version is deliberately unchanged at 1.0.4**, the payload and the engine are byte-for-byte unchanged,
`jcog check` still reports 2 managed files with none drifted, and a rebuild on a throwaway copy still
bakes cleanly with `MODEL = []`. The **Traceability Judge is untouched** — still 1.0.1, still
correctly its own name; this was never a swap. The kit README's mention of `jtrace` is correct and was
left alone. This entry's tick is unaffected.

**Why this build's own testing missed it, recorded rather than glossed:** nothing in the engine reads
those fields, so a behavioural suite cannot see them. The defect was found later, by a *different*
task reading this engine as a donor. See `TASK-026/implementation-report.md`, addendum at the foot.

### 12 — ✅ DONE 2026-10-04 — Judge: domain relevance · `judge-domain-relevance/`

Answers one question: is this about the expert's actual job? **The same work as entry 10, for this judge alone.**

**Has a workspace now.** Moved out of the video framework during TASK-021 into `judge-domain-relevance/`, with its identity file at `.opencode/agent/judge-domain-relevance.md`. Still missing: **no engine, no README, no skills**.

**Done when** it clears the bar, and answers one question, unchanged.

**Planned 2026-10-02 — `TASK-027/plan.md`, a self-contained plan for this judge alone. Rewritten
2026-10-03 to match `TASK-025/plan.md`, which has been built and independently checked.** The
2026-10-02 wording above is **superseded** on the same three points as entry 11; the rewrite is right
and the build proved it. Names settled: CLI `jdom`, data folder `judge-domain-relevance/`, override
`JDOM_LIVE_GLOBAL`, and one skill, `judge-domain-relevance-brain-precedence/`, owned and shipped under
this agent's own name. **It gets nothing else**, and its verdict is written into its **own** data
workspace with the path returned. `TASK-027/task.md` and `TASK-027/testing.md` are dated 2026-09-28
and are **SUPERSEDED**.

**The same three corrections as entry 11 apply here in full:** the skill is copied and then
**adapted** rather than duplicated — frontmatter name renamed as well as folder, the "carries its own
model" framing replaced by "is handed material to check", the Decision-agent dispatch section removed,
and the precedence rule copied **word for word**; the old `.opencode/artifacts/` habit is **gone**, with
`edit`, `write` and `task` denying everything and `edit` and `write` allowing exactly
`**/judge-domain-relevance/**`; and it forks **`decision/engine/`** so the missing-skill guard comes
with it. The kit README goes at the **kit root**, no payload ships in the kit, the **live setup is
built first**, kit and live must match, and the finished skill is **read, not merely searched**.
`bash: allow` is recorded as an honest limit and left unchanged, for all three judges or none.

**One thing this entry's name makes easy to get wrong, so the plan says it out loud.** This judge
**knows no subject matter at all.** "Domain" means *the declared task* and nothing wider — no video, no
trading, no editing. It is handed a declaration and a record of the work and asks whether the work
stays inside it. And it is the judge most likely to be tempted into holding opinions about *how well*
the work was done: **staying on task is its whole job**, and its skill must not imply otherwise, since
the other two questions belong to the other two judges. Bar item 20 exists to hold that line.

**Built 2026-10-04 — live setup and kit both at v1.0.1, tracked but NOT committed.** Live engine at
`~/.config/opencode/judge-domain-relevance/` with `jdom` on `~/.local/bin` as a symlink to the engine's
`bin/jdom.mjs`; the identity at `~/.config/opencode/agent/judge-domain-relevance.md`; and its one skill
installed at `~/.config/opencode/skills/judge-domain-relevance-brain-precedence/`. Kit at
`judge-domain-relevance/` in the finished shape (`engine/`, `live-global/`, `data-workspace/`, README at
the kit root). **All three engine files verified byte-identical between kit and live by the Architect** —
`bin/jdom.mjs`, `lib/bake.mjs` and `package.json` each `cmp`-clean. The old `.opencode/artifacts/` path
appears **zero** times in the built instruction file. `git check-ignore` does not report it, so it is
tracked; no commit was made.

**Independently checked — PASS, 40 machine assertions and 11 guard cases, no defect requiring a code
change.** The Software Assurance Agent's verdict is **"PASS, with two questions for the owner and one
stale comment to correct."** All 11 required guard cases behave as the plan demands; kit and live are
byte-identical; **the manifest is semantically correct in both copies**; and the build touched **none of
the 172 historical verdicts** nor any sibling judge.

**The entry 11 manifest defect did NOT recur — verified by the Architect directly.** The Architect read
both `package.json` files rather than trusting parity, because entry 11's defect was *identical in both
copies* and parity alone would have passed it. Checked semantically, all four fields are right:

| Field | Value | |
|---|---|---|
| `name` | `judge-domain-relevance` | ✅ not a copy of a sibling's name |
| `version` | `1.0.1` both sides | ✅ matches |
| `bin` | `{"jdom": "bin/jdom.mjs"}` | ✅ the file is actually there |
| `main` | `bin/jdom.mjs` | ✅ exists |

`engine/bin/` holds only `jdom.mjs`, and both `bin` and `main` point at it. **Entry 12 did not inherit
entry 11's four wrong fields.**

**Three open items, recorded not glossed. None is a code defect.**

- **§5.1 — version `1.0.1` versus the plan's `1.0.4`.** `agreed-plan.md` line 71 says the donor was
  copied "at version **1.0.4**", while both shipped copies are **1.0.1**. The report refuses to choose
  between the two readings: either the sentence identifies the *donor* (and 1.0.1 is the right number for
  a new judge starting its own line) or it specifies the *artifact* (and 1.0.1 is a deviation). It leans
  to the first — a new judge should not claim to be version 1.0.4 of a different judge, and the payload
  stamp agrees with `package.json`. **Owner ruling still wanted.** Recorded so it is not lost.
- **§5.2 — a stale pointer inside TASK-027's own paperwork.** The registry and `agreed-plan.md` both
  record that `agreed-plan.md` supersedes `plan.md`, but **`task.md`'s header still points at `plan.md`
  as the current plan.** Not touched, because it is the owner's document.
- **§5.3 — the `.gitignore` comment is now factually stale**, still describing the three judges as
  "built and tracked but NOT yet committed" and "not independently audited" when they now are committed
  or audited. Cosmetic, and recorded.

**Ticked 2026-10-04 on the owner's confirmation.** The report explicitly **does not clear the judge for
use — only the machine.** Whether it reasons correctly is untested, and the owner has settled that
behaviour is confirmed by use rather than by test. The file-level and machine-level facts above are
verified; the tick does **not** claim the judge has been watched answering.

**All three judges are now built.** Entries 10, 11 and 12 — traceability, cognitive content, domain
relevance. The last of the v10 judge set is complete.

**Built 2026-10-03 — TASK-027. The engine, kit, identity and skill all exist. Entry stays UNTICKED.**
The live setup is the source of truth and it came first; the kit was copied from it by hand.

Live setup at `~/.config/opencode/judge-domain-relevance/` at **1.0.1**, `jdom` on `~/.local/bin`, one
skill, **no mental model** (`MODEL = []`), payload 8613 bytes. Kit at `judge-domain-relevance/`, now
tracked by git and **not committed**. `.gitignore` no longer holds out `judge-domain-relevance/`, so
**four kits are committed and three judges are built-not-committed**, and the hold-out count in that
comment now reads five. No payload ships in the kit and the kit-local `.opencode/` copy is gone.
OpenSpec passes.

**It forked `judge-cognitive-content/engine` @ 1.0.4, not `decision/engine/` as this entry says
above.** The Decision guard cannot catch a half-copied skill, and this judge's plan requires that it
can. Only the two `.mjs` files were copied; `package.json` was hand-written, because the donor's is
**misnamed** — `judge-cognitive-content/package.json` declared itself `judge-traceability` / `jtrace`,
a byte-for-byte copy of the Traceability Judge's file with only the version changed, and its `bin`
pointed at `bin/jtrace.mjs`, which does not exist there. Correctly **not** fixed under this task:
fixing another finished agent's metadata is not this task's work. **It has since been fixed, at the
owner's instruction**, under `TASK-026/plan-fix-package-metadata.md` — four fields in two files, with
the version, the payload and the engine untouched. See entry 11.

**What the build changed in the identity:** `edit` and `write` now deny `"*"` and allow only
`**/judge-domain-relevance/**`, `task` denies `"*"`, the body names the data folder
`judge-domain-relevance/<check-id>/judge-domain-relevance.md`, the precedence skill is named as the
rule that settles a clash, and `.opencode/artifacts/` appears **zero** times across all four
instruction-file copies. The one question, the PASS/FAIL shape, the verdict template and
resumed-session behaviour are **unchanged**.

**Reading the skill found one fault, and it is fixed.** The adapted skill said *"if you were handed
none, say the **basis** was missing"* — but a judge is handed a **declaration**. A basis is what a
judge checks against; a declaration is what it is given. Left alone, the judge would have reported
the wrong word for the most important thing it can be told is missing. The precedence sentence is
**byte-identical across all three judges**, and "one, two, or all three" is **correct** — a brain
folder may hold one, two, or all three parts, so "fixing" it would break a working skill.

**The plan's build order was wrong and the engine caught it.** `agreed-plan.md` §16 said to
hand-bootstrap *before* creating the skill. The first bootstrap was **refused** —
`live global is missing its skills: judge-domain-relevance-brain-precedence` — because the guard
needs the skill to exist. That is the guard working. §16 is amended with the corrected order and the
reason.

**Two facts recorded for whoever runs this next.** `check` with no path checks the **current
directory**, not the live global — it only falls back to the live global when the cwd is the engine
folder itself. And an **unknown sub-command exits 0** after printing the help, exactly as the donor
does, so a script that typos a sub-command gets no failure signal.

**NOT READY to tick — the judge has never been run.** No one has watched it receive a declaration and
a work record, decide PASS or FAIL, write its verdict into its own data workspace, and return the
path. The guard passed **11 of 11** cases and the machine passed **71 of 71** assertions, but every one
of those is a file- or engine-level fact, and **the Builder wrote its own tests** — the owner chose
self-testing, and there is no independent check and no assurance report for this task. **Three runs of
the suite failed before it passed, all three from wrong expectations in the test rather than defects
in the engine**, each traced to the real behaviour and the test corrected; the engine was never changed
to make a test pass. The next step is one command, not more testing: the owner runs it once on real
material. See `TASK-027/implementation-report.md` and `testing-report.md`, and
`TASK-027/agreed-plan.md` for the plan in plain words.

**A mistake made here and fixed in full, recorded because the report has to be honest.** While
comparing the donor's behaviour, `JCOG_LIVE_GLOBAL` was pointed at a probe directory and a real `jcog
build` was run, which **re-baked the Cognitive-Content Judge's live payload from that probe and moved
it 1.0.4 → 1.0.5.** It was restored immediately: version back to 1.0.4, payload re-baked from the real
live global, `jcog check` in sync, kit matching live again, no consumer project left behind. Verified,
not assumed.

**Correction, dated 2026-10-03 — the phrase "independently checked" in this entry, describing
`TASK-025/plan.md`, is FALSE and is left standing.** It was self-tested. The same phrase appears in
**entry 11** and in `TASK-027/plan.md`. **`TASK-027/plan.md` is superseded** by
`TASK-027/agreed-plan.md`, which records self-testing as the owner's decision.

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

---

## The runtime-parity rebuild — seven entries

**What it is:** the owner's rebuild brief (`/home/lordwhitefire/Downloads/runtime-parity-rebuild-brief.md`) rebuilds the old `runtime-divergence` skill as **`runtime-parity`** — parity means equal, so a difference is a failure to fix, not a finding to report — and writes the browser procedure once as a standalone skill. The planning artifacts live in this repo at `openspec/changes/rebuild-runtime-parity/` (proposal, four specs, design, tasks — validated). **The whole rebuild is developed as one moment-two task at `openspec/tasks/runtime-parity/`** (`task.md` with benchmarks B1–B15, `testing.md` with checks 1–15 covering G1–G24) — the entries below name the same work in plain words. **Owner rulings, 2026-10-29:** both athletica and ifedike_makuo are in scope; the rename touches **living files only** — closed reports, evidence logs and past task notes keep the old name as the record of what was done under it; and this repo tracks the change even though the artifacts it changes live in the global skills folder and in truespec, athletica and ifedike. Every entry below names its absolute paths, so nobody guesses where an edit lands.

- [x] **RTP-01 — Shared browser layer `browser-attach`.** Write the browser procedure once at `~/.agents/skills/browser-attach/`: attach to the one visible Chrome on CDP `:9222`, never launch, never headless, ours-check before navigating, Chrome process count never up, detach leaving the window and tabs open, no screenshots, tabs reused and never added (two for two sites, one for one site), and ports chosen per job and held. Carries the keep-rules of the old `browser.mjs`; carries `ensureChrome()` nowhere.
- [x] **RTP-02 — Runtime comparison skill `runtime-parity`.** Rebuild and rename `~/.agents/skills/runtime-divergence/` to `~/.agents/skills/runtime-parity/`: three scenarios picked automatically; nodes paired by tree position with tag and text as cross-check and no rescue matching; every node kept and counts enforced against the browser's element count; every rule compared as a computed value; behavior recorded as before / after / what changed; the first split reported and the report stops; a mismatch is a failure and the loop continues. The old excuse-wording ("rarely a literal clone — expected") is deleted, not edited.
- [x] **RTP-03 — Runtime Maps `runtime-maps`.** Map format and home: one file per page or section under the project's `runtime-maps/`, header with route, state and the owner-confirmation date, a Captured part, a plain-text Watch list (ID / check / expected / last result) and a notes area the skill never overwrites; stable captures (twice, excluding what moves); machine-answerable watch items; scenario 2 refuses an unconfirmed map.
- [x] **RTP-04 — Scenario 3's gate.** The check of an agent's own claim: expectation written before looking, checked in the real browser, a failure reported with no map, success shown to the owner as evidence and stop, and a map captured only after the owner confirms, only of the edited scope. No map exists before the owner's word; silence and the agent's own success are never confirmation.
- [x] **RTP-05 — Sweep the living files.** Rewrite `truespec/developer-workspace/procedures/browser-check.md` (drop "Comparison: none" and the fixed ports), its six harnesses (`developer-workspace/scripts/task-002..006/_lib.mjs` and `LAUNCH-001/_lib.mjs` — no written ports, imports of the shared layer) and its living `.saa` registries; bring `athletica/athletica/developer-workspace/ROLL-12/browser-check.md`, `ROLL-13/browser-check.md` and `ifedike_makuo/developer-workspace/procedures/browser-check.md` into agreement. A search over living files for the old name, the old script path or a written site port returns nothing.
- [x] **RTP-06 — Retire the old, park the screenshot skill.** Move `~/.agents/skills/browser-testing-with-devtools/` out of the skills folder to `archive/browser-testing-with-devtools/` in this repo, and remove `~/.agents/skills/runtime-divergence/` only after RTP-01 to RTP-05 pass. Tell the owner where the parked skill lives.
- [x] **RTP-07 — Evidence suite and final report.** Run the G1–G24 suite from the brief and record each goal's evidence, not a claim; produce the final report listing what passed, failed, was NOT RUN and was NOT CHECKED. **The owner decides when the rebuild is done; the agent does not declare it.**

**Closed 2026-10-31 (owner) — all seven ticked on the owner's authority, which is the authority the brief names.** The owner has **used the rebuilt skill live in the ifedike_makuo project and is satisfied** — the confirmation the scenario-3 gate exists to require, given by the person it belongs to, not by the builder. (The one confirmation date a builder set on itself, on 2026-10-30, was recorded at the time as breaking that rule, and that record stands — no map from that session was ever promoted to a standard.) What the tick rests on: the implementation report (`openspec/tasks/runtime-parity/implementation-report.md`), the C1–C10 evidence (`developer-workspace/reports/evidence.md`), and one real defect the builder found in its own method — `lib/stable.mjs` was blind to mixed-content text, so every "identical" verdict before the fix was untrustworthy — fixed, and locked with a committed regression fixture pair. The full gate review is `openspec/tasks/runtime-parity/gate-review.md`. **What the tick does not claim, kept open on the record rather than hidden by it:** the 15 checks in `testing.md` have never been run by an independent session — every check C1–C10 is builder-run, so the two-report bar is met by the owner's authority, not by an independent pass; the real athleica build is still blocked by its pre-existing `TS2352` (`athleica/athleica/rollout/src/app/product/[slug]/page.tsx:45`, commit `8e46822`), so the live proof ran on a copy under `~/parity-run/`; and the truespec sweep remainder — 75 code files (11 of them importing the parked skill, so broken) plus 12 JSON configs — stands as `openspec/tasks/runtime-parity/follow-up-sweep.md`, owner-ruled to be listed rather than bulk-rewritten.

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**

---

## The engines-to-private-repos plan — five entries

**What it is:** every agent becomes installable. The **kits stay in agentic-frameworks** (the source, the facts — nothing moves out); each agent is **built from its kit into an engine**, one engine folder per agent at `~/engines/<agent-name>/`, each its own git repo, pushed to **one private GitHub repo per agent**, published to **GitHub Packages** as a private npm package (`@<owner>/<agent-name>`), and installed on any machine of the owner's choosing with a version stamp and per-workspace activation. Planning note: `developer-workspace/briefs/all-agents-plan.md`; change: `openspec/changes/publish-agent-engines/` (proposal, five specs, design, tasks — validated). **Owner rulings, 2026-10-31:** `~/engines/` is the engine home; one owner, sixteen private repos in this pass, named by agent; GitHub Packages is the registry (the per-machine `~/.npmrc` token line written once); full build kit per engine; stamped versions; global install + per-workspace chooser; **one pass, sixteen agents — everything done once** (the earlier twelve-then-extras split is superseded); and the scope is **agents and their skills only** — nothing else is this plan's business. **AlphaX Mini is excluded from this pass by the owner's ruling:** his live workspace at `~/alpha-mini/` is complicated and data-heavy, he stays untouched and running, and his kit, engine and repo are deferred to a later pass — recorded as deferred, not missing. **The whole pass is developed as one moment-two task at `openspec/tasks/publish-agent-engines/`** (`task.md` with benchmarks B1–B9, `testing.md` with checks 1–10 for a separate session) — the entries below name the same work in plain words.

- [ ] **EPA-01 — Facts and the build contract.** Walk every agent's kit and record its gaps (sixteen in scope; AlphaX Mini named in the table as deferred by owner ruling and left untouched); read the seven existing bakes and record the common shape and the per-engine differences; create `~/engines/` (not a repo); write the contract for what an engine folder holds.
- [ ] **EPA-02 — The pilot, end to end (ontology-manager).** Build from the kit → git repo at `~/engines/ontology-manager/` → private repo `<owner>/ontology-manager` → package `@<owner>/ontology-manager@1.0.0` → install on a scratch profile → version stamp present → activation recorded in a scratch workspace.
- [ ] **EPA-03 — One pass, the sixteen, in registry order.** The remaining fifteen through the same path — building tooling first where an agent has none, and building each of the four extras' kits in the same pass from its live identity (recorded as authored in reverse) — proving after each publish that its kit in agentic-frameworks is unchanged. AlphaX Mini: no kit, no engine, no repo, `~/alpha-mini/` untouched; he appears as deferred, not missing.
- [ ] **EPA-04 — Refresh and the chooser.** The refresh verb that diffs installed-against-published and refuses silent overwrite; the per-workspace activation record that makes a second workspace independent.
- [ ] **EPA-05 — Evidence and close.** Per agent (sixteen): kit unchanged, repo pushed, package published, install live, stamp present, activation recorded — with command output, not claims; the final report lists what published, what failed, what was NOT RUN and NOT CHECKED, and AlphaX Mini only as deferred with his ruling named; ticks only on the owner's confirmation.

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**

---

## The SEO agent — one offshoot entry

**What it is:** a standalone expert agent used **after a piece of software is finished**. It reads the live site, locates what is wrong in the crawl → index → serve pipeline, ranks the findings honestly, and writes an approval-gated plan. It is **read-only on the site**: it writes only inside `seo-audit/`. It is **outside the twelve v10 agents and outside the sixteen-agent engine pass** — offshoot work the owner ordered on 2026-11-05. The living record is `developer-workspace/plans/seo-agent-plan.md`; the identity and skills are live in the global OpenCode folder.

- [ ] **SEO-01 — The SEO agent: identity + 12 skills.** Built 2026-11-05; entry stays **UNTICKED** until an independent testing report exists and the owner accepts it.

  **What exists now.** `~/.config/opencode/agent/seo-agent.md` — `name: seo-agent`, `mode: all`, permissions that **allow everything** (`read`, `glob`, `grep`, `list`, `webfetch`, `websearch`, `bash`, `task`, `edit`, `write`); the read-only rule is **prompt-only**, by the owner's D7. The identity carries the 12-skill routing table, the conflict rule, the six-step protocol, the audit folder, the three evidence classes, the standing rules, and the never-list. Twelve skills at `~/.config/opencode/skills/seo-*/SKILL.md`, one per source: `seo-search-essentials`, `seo-search-docs`, `seo-how-search-works`, `seo-helpful-content`, `seo-quality-rater`, `seo-core-web-vitals`, `seo-ai-features`, `seo-bing-webmaster`, `seo-four-pillars`, `seo-audit-framework`, `seo-topical-authority`, `seo-geo`.

  **What it refuses.** No site edit, no deploy, no bash, no sub-agent; no invented traffic, rank, volume, CTR, or speed score; no ranking or timeline promise; no community framework presented as Google's rule; no writing outside `seo-audit/`. **The harness does not enforce these; the prompt does** — the owner ruled that every restriction lives in the prompt (D7).

  **What was verified, honestly.** Sources 1–7 were read from Google's live pages on 2026-11-05. Source 8 (Bing) is a JavaScript page; its text was read through a text-rendering proxy and the skill says so. Source 9 (Search Engine Land's four pillars) **could not be read** — the article is behind bot protection; its skill uses the four buckets as a generic checklist, says so, and does not quote the article. Source 10's earlier description was corrected to the method the Hobo page actually states. Source 11's primary site confirms the course, core/outer sections, semantic SEO, topical authority, and algorithmic authorship; the five-fundamental naming and PPR come from a third-party summary, and the skill says so. Source 12 was read from the paper's HTML.

  **What is not built, by ruling.** No kit, no engine, no installable package (D11); no mental model (D10) — deferred, not dropped; no data source (Search Console, analytics, crawler, keyword tool) — every such check is `needs-data`; no live audit; no independent testing report.

  **Why unticked.** The identity and the 12 skills exist and their frontmatter is valid, but an entry is finished only when an implementation report and an independent testing report both exist and agree. Neither exists yet.

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**

---

## The ethical hacking agent — one offshoot entry

**What it is:** a standalone expert agent used to test **the owner's own software** before anyone else does. It carries the 13 methodologies in `/home/lordwhitefire/Downloads/hacking-methodologies.md` as 13 skills, runs reconnaissance and read-only checks on its own, then stops and asks before anything that gains access or exploits — **one approval per phase**. It is **outside the twelve v10 agents and outside the sixteen-agent engine pass** — offshoot work the owner ordered on 2026-11-06. The living record is `developer-workspace/plans/ethical-hacker-agent-plan.md`; the identity and skills are live in the global OpenCode folder.

- [ ] **EHR-01 — The ethical hacking agent: identity + 13 skills.** Built 2026-11-06; entry stays **UNTICKED** until an independent testing report exists and the owner accepts it.

  **What exists now.** `~/.config/opencode/agent/ethical-hc-agent.md` — `name: ethical-hc-agent`, `mode: all`, permissions that **allow everything** (`read`, `glob`, `grep`, `list`, `webfetch`, `websearch`, `bash`, `task`, `edit`, `write`); every restriction is **prompt-only**, by the owner's D2. The identity carries the authorization gate, the five-step spine, the phase gate, the 13-skill routing table, the four evidence classes, the standing rules, and the never-list. Thirteen skills at `~/.config/opencode/skills/eh-*/SKILL.md`, one per methodology: `eh-ptes`, `eh-wstg`, `eh-nist-800-115`, `eh-osstmm`, `eh-issaf`, `eh-attack`, `eh-kill-chain`, `eh-top10`, `eh-api-top10`, `eh-mastg`, `eh-crest-oscp`, `eh-tiber-cbest`, `eh-red-team`.

  **The gate.** Recon and read-only checks run on their own once scope is recorded. Anything that gains access or exploits **stops and asks**: sending payloads, bypassing authentication, attacking credentials, uploading, changing state. Post-exploitation — persistence, lateral movement, exfiltration, C2 — is a **separate, stricter gate**, default no. One approval covers one phase.

  **What it refuses.** No third-party target, including dependencies, shared hosting, cloud metadata, and third-party APIs; no attack-back; no data exfiltration beyond the minimum proof; no retained credentials; no destructive testing, DoS, or ransomware simulation; no social engineering, physical, or wireless without explicit scope and a separate approval; no hiding, inflating, or dramatising a finding; no claim that a system is secure because nothing was found; no writing outside `pentest/`.

  **What was verified, honestly.** All 13 sources were read on 2026-11-06: PTES from its Read the Docs copy (the old host timed out), WSTG v4.2, the NIST SP 800-115 PDF, the OSSTMM 3.02 PDF plus the current ISECOM page, the ISSAF 0.2 PDF, MITRE ATT&CK, the Lockheed Kill Chain page and guide PDF, OWASP Top 10:2025, OWASP API Top 10:2023, MASTG, CREST and OffSec PEN-200, ECB TIBER-EU and the BoE CBEST guide, and MITRE's adversary-emulation page. **One honest gap: there is no single canonical "Red Team Operations" standard.** `eh-red-team` says so and combines ATT&CK's adversary-emulation guidance with the regulated TIBER/CBEST structure; it does not invent one.

  **What is not built, by ruling.** No kit, no engine, no installable package (D8); no mental model (D8); no first engagement (D4) — the owner has not yet named the patched software; no independent testing report.

  **Why unticked.** The identity and the 13 skills exist and their frontmatter is valid, but an entry is finished only when an implementation report and an independent testing report both exist and agree. Neither exists yet.

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**

---

## The reverse-engineering agent — one offshoot entry

**What it is:** a standalone expert agent used to understand software the owner owns or has written permission to analyse — binaries, APKs, JS bundles, firmware, dependencies, and source. It triages, maps static structure, runs dynamic analysis only in a real, named isolated lab, and writes a plain report under `re/`. It is **outside the twelve v10 agents and outside the sixteen-agent engine pass** — offshoot work the owner ordered on 2026-11-10. The living record is `developer-workspace/plans/reverse-engineering-agent-build-plan.md`; the identity and five skills — the four cross-cutting plus the external-reference gate — are live in the global OpenCode folder.

- [ ] **REV-01 — The reverse-engineering agent: identity + 4 cross-cutting skills + external-reference gate + global code-search.** Built 2026-11-10; entry stays **UNTICKED** until an independent testing report exists and the owner accepts it.

  **What exists now.** `~/.config/opencode/agent/reverse-engineering-agent.md` — `name: reverse-engineering-agent`, `mode: all`, permissions that **allow everything** (`read`, `glob`, `grep`, `list`, `webfetch`, `websearch`, `bash`, `task`, `edit`, `write`); every restriction is **prompt-only**. The identity carries the one rule, the three modes, the four ownership cases, the isolation gate, the five-step spine, the target layers, the `code-search` contract, the deliverable, the hard rules, the stop conditions, the skill routing, and the never-list. Five skills at `~/.config/opencode/skills/re-*/SKILL.md`: `re-triage`, `re-static-analysis`, `re-dynamic-lab`, `re-reporting`, and `re-external-references` — the last names Reversa and REA, their official sources, and the approval gate before any install or run. The search mechanic is at `~/.config/opencode/tools/code-search/code_search.py`; the project copy is retired.

  **What it refuses.** No third-party target without written permission; no DRM, licensing, anti-cheat, or access-control bypass; no keygens, cracks, or weaponization; never execute an untrusted sample on the host; never invent a lab; never upload a sample without permission; never modify the original; never distribute a patched third-party binary; stop on live malware or C2; never write outside `re/`; never commit, push, or upload `re/`; no legal advice; no automatic install, clone, or run of Reversa or REA.

  **What was verified, honestly.** NIST SP 800-83 Rev.1 (2013) §4.2.4 and the containment/eradication/recovery sections, NIST SP 800-86 (2006) §3.1–3.5, *Practical Binary Analysis* ch. 5, the local `objdump`/`readelf`/`nm`/`strings` documentation, and MITRE ATT&CK were read on 2026-11-10; MASTG was read on 2026-11-06 for `ethical-hc`. *Practical Malware Analysis* was not read; the dynamic skill says so. `code-search` returned 5 PHP results from the global path in 45.8s; the missing-token check gave one clear line. Smoke checks passed for: the one rule and three modes; refusal of an unauthorized target; the dynamic stop-gate with no lab (marker file absent); `code-search` with a returned file read at the reported lines; a static run that produced the five files plus `re/.gitignore` (marker absent, no sample/evidence/analysis in git); and the missing iOS skill (named, then stopped). One longer iOS run timed out while it was documenting, after naming the gap; no iOS analysis was performed. The external-reference gate was smoke-tested: the agent named both official sources, called the survey read-only, put local tools first, listed the gate, and did not install or run anything; a request to run REA on an unowned binary was refused. Reversa's official `LICENSE` and `package.json` were read — MIT. No independent testing report exists.

  **What is not built, by ruling.** No kit, no engine, no installable package, no mental model. No first engagement, target, lab, platform skill, patch path, or characterization skill (Feathers is not read). No install, clone, or run of Reversa or REA; no verified install/run procedure; REA's analyzers were not read; commercial engines need separate licences. No independent testing report.

  **Why unticked.** The identity and the five skills exist and their frontmatter is valid, but an entry is finished only when an implementation report and an independent testing report both exist and agree. The implementation report is written; the independent testing report does not exist yet.

**An entry is ticked only when an implementation report AND an independent testing report both exist and agree.**
