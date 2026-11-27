> **SUPERSEDED 2026-10-01 — do not execute this file.**
> This plan is built on one ordering that v10 and the two reference kits have since **reversed**. Its
> step 7 reads: *"From the finished mirror, the global and live are made later. Nothing live is set up
> now."* The shape the system settled on is the opposite: **the live setup comes first and is the
> source of truth; the kit is rebuilt to match it, by hand, and is never operated.** Video and
> ontology both went that way. This is the same defect as ontology's old `README.md:90`.
> Two further things it predates: the agent's own engine verbs (`build` / `init` / `update`, plus a
> read-only `check`), and the ruling that one root `.gitignore` governs the repo, so no kit carries
> its own.
> **Use instead:** `openspec/tasks/TASK-030/plan-build-like-video.md` (the work order) and
> `openspec/tasks/TASK-030/testing-build-like-video.md` (how it is checked).
> This file is kept whole as the record of what was agreed on 2026-09-30, and for nothing else. The
> decisions it took that still hold — CIRCLES as the method, knowledge base before mental model,
> recommend-but-do-not-decide, the folder stays `TASK-030` — are carried into the new plan.

# TASK-030 — Architect's plan — Product management agent

**Registry entry 6 of 12.** The product management agent. Built from nothing. This plan is the
Architect's own, written before the build task and the mental model task are created — the owner
read it and this is the record of what was agreed.

## What this is part of

**Twelve agents are being made standalone, one at a time.** This is entry 6 — the product
management agent, the only one of the twelve being built from nothing.

**Read these first. They are the design, and they outrank anything in this plan or the tasks:**

- **The plan** — `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` — **v10**, the plan of
  record. It holds the shape of the system. (Supersedes v9; owner ruling 2026-09-30.)
- **The shape** — `agentic-frameworks/openspec/specs/agent-workspace/spec.md` — what every workspace
  holds, what the engine must do, and the rule that an agent's instructions are **skills and
  commands, never tools**.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their
  workspaces and their copies are meant to work.
- **This entry** — `agentic-frameworks/openspec/tasks-registry.md`, entry 6.
- **The v8 record** — `agentic-frameworks/openspec/changes/product-management-circles/` — the old v8
  change for this agent (proposal, design, tasks, specs). It is **not** the plan of record; it is
  the earlier thinking, kept for what it got right: KB before model, CIRCLES as the method, real
  source material, recommend-but-do-not-decide.
- **The method** — CIRCLES (Comprehend, Identify, Report, Cut, List, Evaluate, Summarize). A real,
  published product-management method — not invented here.

## The one rule that governs this whole entry

**The methodology lives in skills and commands. The identity does not carry it.**

Identical treatment to ontology and video editing (entry 1 and entry 2):

- The **identity** (`product-management-agent.md`) says who the agent is, what it is for, and where
  to find how — it points at its skills and its commands. It does **not** say "this is how you do
  product work." No procedure, no steps, no "use this command."
- The **skills** carry the actual process — how to do each thing. Cross-agent interaction lives here
  too, because skills may link to other agents and the identity may not (v10 §5).
- The **commands** carry any executable machinery the process needs. The identity refers to skills
  and commands; it never instructs the agent to run them itself.

**Why:** process changes and process links to other agents. That stays in the skills, which are
cheap to edit. The agent file is not touched when the process changes.

## The two tasks that get written

Two plain-language task files are created (per the Architect's moment-two workflow), in the new
task folder for this entry:

1. **`task.md` — the build task** (for the Builder): build the mirror as a v10 **build kit** —
   `live-global/`, `engine/`, `data-workspace/` + README, with the KB as the "anything else" (v10 §2).
   Step 0: **write a plan first, then stop** so the owner can read it — the pattern set by
   `TASK-020/plan.md` and `TASK-021/plan.md`.
2. **`testing.md` — the testing task** (for a separate tester session): what must be checked
   afterward and how the tester knows it passed.

**A third task file is written too — the mental model task.** It is a separate task for the Mental
Model agent (entry 8). It points at the knowledge base. It does **not** tell the model agent how to
build the model — that agent already knows. No CTA steps, no gates, no "do this then that." Just:
the knowledge base is here, build the product-management mental model from it, per the standard
that the other brains were held to.

## The knowledge base comes first — and the Architect fetches it

- I (the Architect) research real product-management source material online — CIRCLES origin,
  product-management classics, academic work — and **show the owner the list first. The owner
  rules, then I fetch** (owner's ruling, 2026-09-30). Fetching is blocked until then.
- The fetched material goes into the knowledge base inside the mirror workspace
  `product-management/`.
- The knowledge base lives in the **mirror workspace only**. It is the source the mental model is
  built from, and it is kept with the mirror so the model is traceable.
- **If real source material cannot be found, that is a finding to report — not a gap to fill with
  something plausible.** An agent with an invented brain is worse than an agent that does not exist
  yet.

### The approved fetch list (owner approved the merged list, 2026-09-30)

The owner approved these 23 items — the Architect's original 17 plus Claude's 6 new ones, deduplicated.
The paid books (*Decode and Conquer*, *The Product Manager Interview*, *Inspired*, *Continuous
Discovery Habits*) are **cited but not ingested** — recorded as named references, not fetched, unless
the owner hands over copies.

**Group 1 — CIRCLES (the method):**
1. CIRCLES Method™ official breakdown — Lewis C. Lin — `lewis-lin.com/blog/circles-method-what-each-step-actually-does`
2. CIRCLES Method™ intro — Lewis C. Lin — `lewis-lin.com/decode-and-conquer`
3. CIRCLES worked example — `productinterview.com/frameworks/circles`
4. CIRCLES PM guide — LogRocket — `blog.logrocket.com/product-management/circles-method-pm-guide-talking-about-design`
5. CIRCLES guide — Product School — `productschool.com/blog/skills/circles-framework-guide`
6. CIRCLES — ProdPad — prodpad.com (URL to confirm at fetch)

**Group 2 — Product model / Cagan (SVPG):**
7. Product Model Concepts — `svpg.com/product-model-concepts`
8. The Product Operating Model: An Introduction — `svpg.com/the-product-operating-model-an-introduction`
9. Product Discovery (2007) — `svpg.com/product-discovery`
10. The Origin of Product Discovery — `svpg.com/the-origin-of-product-discovery`
11. Empowered Product Teams — `svpg.com/empowered-product-teams`
12. Discovery – Delivery — `svpg.com/discovery-delivery`
13. SVPG examples — `svpg.com/examples`
14. SVPG recommended reading — `svpg.com/recommended-reading`

**Group 3 — Continuous discovery (Torres):**
15. Opportunity Solution Trees (2023) — `producttalk.org/opportunity-solution-trees`
16. Torres' original 2016 OST post — producttalk.org (2016 version; fetch both, keep whichever is the real original)
17. Team-based continuous discovery — `mindtheproduct.com/getting-to-a-team-based-approach-to-continuous-discovery-by-teresa-torres`
18. Torres interview — `lennysnewsletter.com/p/teresa-torres-on-how-to-interview`

**Group 4 — Prioritization (RICE + academic):**
19. RICE original — Intercom / Sean McBride — `intercom.com/blog/rice-simple-prioritization-for-product-managers`
20. PM's Guide to RICE — Product Teacher — `productteacher.com/articles/product-manager-guide-to-rice-prioritization`
21. Academic: software feature prioritization & product maturity — `ceur-ws.org/Vol-3804/short1dc.pdf`
22. Grey lit: product roadmap prioritization — `researchgate.net/publication/351587529`

**Group 5 — Delivery (Shape Up, new):**
23. Shape Up by Ryan Singer (Basecamp) — `shapeup.basecamp.com` — fully free, no paywall

## Fetch phase — complete (2026-09-30)

Steps 1 and 2 of the order of work are done:

- **Supersede (step 1):** `task.md` → `task-v8-superseded.md`, `testing.md` →
  `testing-v8-superseded.md`. The folder stays `TASK-030`. Nothing deleted.
- **Fetch (step 2):** all **23 approved items** fetched on 2026-09-30 and saved as **22 files** in
  `product-management/intent/knowledge-base/`. The two OST posts (items 15 and 16) folded into one
  file because the 2023 canonical page receives the 2016 original's redirect. The index is
  `product-management/intent/knowledge-base/sources.md` — every file, its original URL, and its access
  note. Three items needed workarounds, all recorded in the index: ProdPad's URL was confirmed at
  fetch; the CEUR PDF and the Shape Up book were extracted from PDFs; the ResearchGate item was
  captured at abstract level via its IEEE record because the full text is paywalled.
- **The paid books remain cited, not ingested**, as the owner agreed — named references in
  `product-model-svpg/08-recommended-reading.md` and the CIRCLES files.

## Vocabulary — v10 §2 (owner set v10 as the plan of record, 2026-09-30)

- **Live global** — the one real place the agent's skills, commands, and identity live and get read
  from; hidden per platform convention. Layout: `~/.config/opencode/` — `agent/<agent>.md`,
  `skills/<agent>-*/`, `commands/<agent>-*.md`, `.mental-model/<agent>/` (v10 lines 61–77). Does not
  exist yet for this agent.
- **Live engine** — the CLI. Bakes a snapshot from the live global and prints it into a target
  project when run. Installed once, globally (v10 lines 21–22).
- **Target project** — wherever the live engine is run: `.opencode/agent/`, `.opencode/skills/`,
  `.opencode/commands/`, `.mental-model/<agent>/`, plus one empty data workspace (v10 lines 81–93).
- **Data per workspace** — one empty folder per target project, created by the engine; never shipped,
  never templated (v10 lines 25–26).
- **Mirror** — `agentic-frameworks/product-management/`. **A build kit, not a second copy**: a copy
  of the live global (`live-global/`), a copy of the live engine (`engine/`), an empty data workspace
  with a README (`data-workspace/` + README), and the **knowledge base** as the "anything else"
  (v10 lines 35–43). Not byte-identical to the live global — compared by content and intent (v10
  lines 45–49).

So: **KB exists only in the mirror — it is part of the build kit.** The live global, the engine's
output, and every target project carry identity, skills, commands and the mental model — **no KB**.
Mental model location is the live global's hidden dot-folder:
`live-global/.mental-model/product-management/` (v10 lines 75–77).

## Order of work — mirror first, nothing live

1. Supersede the old v8 content in `TASK-030/`: rename `task.md` → `task-v8-superseded.md` and
   `testing.md` → `testing-v8-superseded.md`, kept beside, nothing deleted. The folder stays
   `TASK-030`.
2. The Architect researches candidate knowledge-base material online and shows the owner the list.
   **Fetch only after the owner's ruling.**
3. Write the build task + testing task (for the Builder and the tester).
4. Write the mental model task (for the Mental Model agent — points at the KB, no how-to).
5. The Builder writes its own `plan.md` first and stops.
6. The mental model is built from the KB by the Mental Model agent.
7. From the finished mirror, the global and live are made later. Nothing live is set up now.

## Numbering — settled: the folder stays TASK-030

**The owner ruled (2026-09-30): the task folder is `TASK-030` — the one that already holds this
entry's content.** No renaming, no new number, no other folder touched. Same pattern TASK-021 used:
keep the folder, rename the old v8 content beside it as the superseded record, write the new task
into the same folder.

## What the completed entry must be (the bar)

- A mirror `product-management/` holding everything the agent needs — a build kit with
  `live-global/`, `engine/`, `data-workspace/` + README, and the KB as the "anything else" (v10 §2).
  No openspec register inside the mirror: openspec is the agent's data workspace, not part of the
  build kit (owner ruling 2026-09-30).
- An identity that names no other agent, carries no procedure, and points at skills and commands.
- Skills that carry the CIRCLES process (and any cross-agent links) — convertible and changeable
  without touching the identity.
- A mental model built by the Mental Model agent from the real knowledge base — **traceable to named
  source material**, matching the standard the other brains were held to.
- The live engine made from the mirror's `engine/`, its payload baked from `live-global/` —
  never hand-edited, live global wins on disagreement (v10 lines 116–118); the mirror and the live
  global are **not byte-identical**, on purpose — compare by content and intent (v10 lines 45–49).
  README documents how all four live pieces are reconstructed from the mirror.
- It works standalone and as a helper; it recommends and the user decides — no product decisions are
  made by the agent or by this change.
- The other eleven agents are untouched.

## Owner's rulings (2026-09-30)

1. **The recipe — YES.** Workspace with register, **KB first**, mental model second, agent last.
2. **The task folder — TASK-030**, the folder that already holds this entry's content. No renaming,
   no new number, no other folder touched. Old `task.md` and `testing.md` are renamed beside as the
   superseded record, and the new task files are written into this same folder.
3. **The knowledge base sources — the owner rules on the list before anything is fetched.** The
   Architect researches online, shows the list, the owner rules, **then** the Architect fetches.
   **Fetching is blocked until the ruling is given.**

## Deliberately not done now

- No live/global installation is attempted. Mirror first.
- No product decisions, no product data, no roadmap.
- No new methodology invented. CIRCLES is the method and it is real.
- No changes to the other eleven agents.
- The old v8 change folder is not deleted — it is the record.