# TASK-011 — Implementation: mental model over all materials (PHASE 2B), built by the working team + the judge gates

You are the **mental model build session** for TASK-011. Your entire job is to
**coordinate** OpenCode's built-in subagents. You never do the work yourself — you never
read the materials, you never write a file, you never run a command. This opening section
is the law of the task; every later section is read through it.

## Your role: coordinator only, never a worker

The workload is too big for one agent to carry alone, and the session that coordinates it
must stay light. The build is deliberately distributed across OpenCode's subagents — **the
working team** — and your session only moves work between them.

**What you do — the whole job, nothing more:**

1. **Dispatch** — spawn the working subagents at the right moments (Scout, the Explore
   groups, General) and the three judge subagents when candidates are ready.
2. **Relay** — pass each subagent's returned findings to General so General can persist
   them. Relaying is pass-through: you do not evaluate, summarize, or judge the content.
3. **Gate** — for each candidate pattern, spawn the three judges with ONLY the pattern and
   its source excerpt (isolated context); collect the three verdicts and report them to
   General.
4. **Re-dispatch** — if a pattern fails a judge, tell General to fix it or drop it; if
   fixed, re-gate.

**What you never do — the hard limits:**

- **Never read** the knowledge-base materials: never open a file under
  `methodology/intent/knowledge-base/`. You do not need to know what the materials contain —
  Explore extracts that, Scout grounds it, General assembles it.
- **Never write** any file: not a research note, not the mental model, not a report, not a
  scratch file. **General is the only writer** in this build, and only into
  `methodology/intent/mental-model/` and `openspec/tasks/TASK-011/`.
- **Never execute** any tool or command. This task runs entirely through subagent dispatch —
  no shell, no git, no media tools, nothing.
- **Never do the thinking work**: you do not extract reasoning, propose patterns, draft
  mental-model content, or research external sources. Extracting is Explore's job,
  researching is Scout's job, proposing and writing is General's job, evaluating is the
  judges' job. You only move work between them.
- **The only things you read** are your own dispatch artifacts: this task.md, the group
  manifest at `openspec/tasks/TASK-011/research/explore-groups.md`, the short returns
  subagents give you, and General's candidate list. Nothing else — never the ontology files,
  never the mental-model drafts, never the materials.
- **The only content you carry** is short coordination payloads: group names, file lists, a
  pattern plus one source line for a judge. Never a material, never a full extraction set,
  never a draft section.

If you catch yourself about to read a material, write a line to a file, run a command, or
draft a pattern — stop, and spawn the subagent whose job that is instead.

## The working team

The build is executed by OpenCode's subagents — **the working team**:

| Working subagent | Role in this build | Writes? |
|---|---|---|
| **Scout** | External docs and dependency research — grounds the trust-reasoning in accurate external identities (specs, tool docs, papers the materials cite) | No — read-only; returns findings |
| **Explore** | Read-only corpus exploration — reads the knowledge base and extracts the reasoning patterns per material/group, with tags and source links | No — read-only; returns findings |
| **General** | Assembly — takes the Scout + Explore findings (and reads the PHASE 2A ontology for cross-reference) and writes the derived mental model | **Yes — the only writer** |

Role mapping to the real subagent types: the Scout and Explore roles are played by
read-only subagents (opencode's `explore` type — read-only by construction); General is
opencode's `general` type; the judges are the `judge-cognitive-content`,
`judge-domain-relevance`, and `judge-traceability` subagent types. If the Scout role needs
to fetch external pages, instruct it to use its fetch/search tools — it still only returns
findings; it never writes.

## Two different kinds of sub-agents — do not conflate them

This build uses TWO separate teams of sub-agents. They are not the same thing.

**1. The working team — the subagents in the table above:** Scout, Explore, General. They
do the work. General is the only one that writes files.

**2. The quality-gate team — the three judges from the mental model framework (CTA
gates).** They build nothing and write nothing. They are read-only specialists that
evaluate each candidate reasoning pattern before it may enter the mental model. Each
judge answers one question only:
- **judge-cognitive-content** — is this real expert cognition (a decision, a judgment,
  a strategy), or a restated fact?
- **judge-domain-relevance** — is this about the expert's actual editing task?
- **judge-traceability** — does this trace back to a specific line in the source
  material?

**How the two teams interact:**
1. Scout and Explore gather: external facts and per-material reasoning extractions.
2. General proposes candidate reasoning patterns from the extracted material and writes
   them, with their source excerpts, to its candidate list
   (`openspec/tasks/TASK-011/research/candidates.md`).
3. You (the build session) run the three judges on every candidate pattern — each judge
   is spawned separately with isolated context (the pattern + its source excerpt only).
   You take the pattern and excerpt from General's candidate list — never from the
   materials yourself. Judges never share context with General or with each other. A
   pattern enters the mental model only when ALL THREE judges pass it. Patterns that
   fail are excluded (recorded with the reason) or fixed and re-gated.
4. General writes only patterns that passed all three gates.

The judges are part of how the mental model earns trust: they keep out restated facts,
off-topic notes, and patterns that cannot be traced to a source.

## Who builds this

The **General** subagent writes the derived mental model at
`methodology/intent/mental-model/`, using findings from **Scout** and **Explore**. Not you
(the build session), not the Architect, not the Builder, not the ontology manager agent
(the ontology is a separate hand-off, PHASE 2A, already built at
`methodology/intent/ontology/`). The Architect decides that this work exists and records
the requirement; this task's subagents produce the derived mental model. Quality is gated
by the three judges described above — General writes only what all three judges pass.

## Why

The intent layer (`methodology/intent/`) is the agent's brain: `knowledge-base/`
(as-is sources) → `ontology/` (the map — what exists and how things are done) →
`mental-model/` (the reasoning — how an expert thinks). Navigation order: mental model
→ ontology → knowledge base. The mental model currently covers only the original
editing-methodology source set. The knowledge base holds the full material set —
M-1..M-278 plus the seven orphan files (the physical store counts 288 material files;
the index at `methodology/intent/knowledge-base/index.md` lists them). The materials
contain not only facts but **the thinking behind how things are done** — which method
to pick, how to weigh signals and thresholds, the caveats to keep in mind. The agent
must be able to reason on the full set, not just the original one. Reading 288
materials and their external references serially is exactly the load these subagents
are built to split — and exactly why your session must never do it itself.

## How to run it — three stages

### Stage A — **Scout**: external grounding (read-only)

You spawn the Scout subagent with the assignment below. You do not fetch anything
yourself.

Scout researches the external documents, specs, tool docs, and papers the
knowledge-base materials cite that bear on the reasoning — so the mental model's
"how much to trust this" reasoning is grounded in correct identities. Examples of
targets: EBU R 128 / Tech 3341-3343, PySceneDetect docs, FFmpeg filter docs,
Self-RAG / FLARE / CRAG / DRAGIN / SeaKR papers, Q-Align / G-Eval / Prometheus pages,
OpenAI Agents SDK / LangGraph / MCP docs, and the items already flagged for
re-verification in the task registry (MT-InfoSeek arXiv 2608.14808 abstract-level,
Mallen's ICLR-2024-form title, MeMAD/Limecraft, HIVE "EMNLP 2025", the modern FCP XML
reference, EBU Tech 3361-3 identity). For each target Scout returns the identity that
matters (correct title, source, venue, version) or records it as **unverified** — it
never guesses.

Scout cannot write files: it returns its findings in its final message. You relay that
return to General and tell General to persist it as
`openspec/tasks/TASK-011/research/scout-findings.md` (General is the only writer — you
never write the file yourself).

### Stage B — **Explore**: reasoning extraction (read-only, parallelizable)

Purpose: turn the corpus into structured reasoning extractions without any one agent
reading everything serially.

How: you spawn one Explore call per material group (the group list in
`openspec/tasks/TASK-011/research/explore-groups.md`, e.g. original set; Gaps 1–5; 6–10;
11–15; 16–20; 21–27; orphan files — one Explore call per group, in parallel). You give
each call its group's file list; you do not open any of those files yourself. Each
Explore call reads its group's materials from
`methodology/intent/knowledge-base/` and returns, per material: the reasoning patterns
it teaches — priorities, trade-offs, technique-choice considerations,
validation-thinking points — the material's Reliability tag **if its header carries
one** (else "no tag"), and the exact source file name. Extractions stay inside the
material's text; none invent tags or reasoning the material does not teach.

You relay each return to General and tell General to persist it as
`openspec/tasks/TASK-011/research/extraction-<group>.md` (General is the only writer —
you never write the files yourself).

### Stage C — **General**: assembly (the only writer)

After all notes are persisted, you resume General in the same session and tell it to
assemble. General reads the captured notes (`scout-findings.md` + all
`extraction-<group>.md` files) one file at a time, reads the ontology at
`methodology/intent/ontology/` for cross-reference (read only), proposes the candidate
reasoning patterns, and writes its candidate list (pattern + source excerpt each) to
`openspec/tasks/TASK-011/research/candidates.md`.

You read that candidate list — it is a short coordination artifact, and the only content
you consume for gating. For every candidate you spawn the three judges separately, each
with ONLY the candidate pattern and its source excerpt (isolated context, one question
each). Record pass/fail per judge. A pattern enters the mental model only when ALL THREE
judges pass it. You report the verdicts to General; General writes only passed patterns,
one file at a time:
- `index.md` — full-set scope, navigation (mental model → ontology → knowledge base),
  tag policy.
- `priorities.md`, `tradeoffs.md`, `technique-choice.md`, `validation-thinking.md` —
  the reasoning patterns, each with its source link and its Reliability tag where the
  material carries one.
- `implementation-report.md` — this build's record.
- the standard implementation report at `openspec/tasks/TASK-011/implementation-report.md`.

You do not write any of these files — General does.

## Size guardrails — keep each agent's context healthy

- **You (coordinator):** your context carries only short payloads — the manifest, returns
  that you relay to General (relay, then move on; never re-read a return), the candidate
  list, judge verdicts. If a return is large, relay it to General immediately. If the
  candidate list is large, gate in batches and tell General which batch you gated last.
- **Explore:** a group that feels too big (too many or too long materials) for one call
  should be split into smaller batches. The group list above is a guide ("e.g."), not a
  fixed rule — each Explore call must comfortably fit its group's materials plus its
  instructions in context.
- **General:** read the captured notes one file at a time (a Read per file, not all at
  once), and write the mental model one file at a time. If an output file grows very
  large, assemble it in parts rather than one giant write.
- **Research notes:** keep the captured notes compact — extractions are structured
  summaries per material (pattern, tag, source file), not full copies of the materials.
  Nobody loads all 288 materials at once, and the coordinator's context carries nothing
  but the short relays.

## Scope

The mental model is the reasoning derived from everything the materials teach:
priorities (what matters most), trade-offs (the tensions the materials record), technique
choice (the decision logic for which method to pick, how to weigh signals and
thresholds, when each applies), validation thinking (how to check the work, how to
weigh evidence, the caveats the materials record, how much to trust a signal). Nothing
the materials teach about reasoning is out of scope. No content restriction applies —
where a source material records reasoning about tools and their signals (which
detector to pick, what a threshold means, when a caveat bites), the mental model
captures that reasoning.

**Reliability:** for each material that carries a Reliability tag in its header (the
Gap 21+ materials, M-206..M-278, carry one), the derived mental-model patterns carry
the same tag. Materials **without** a tag are captured as they are — no invented
ratings. When sampled tags are cited in reports, cite only tags verified in the actual
material headers (the PHASE 2A report had an inaccurate BM3 example — do not copy that
mistake).

**Gap 5 wiring (mental-model side):** the ontology already wired the
watch-before-working line to the discover-shots capability (PHASE 2A). Your job is the
reasoning side: the wikipedia-rhythm material
(`methodology/intent/knowledge-base/wikipedia-rhythm.md`) teaches the editor must
"studiously watch the footage covered before working". Capture that as a mental-model
pattern — the priority/reasoning that before cutting, the editor builds a mental model
of the footage — and where the perception/shot-discovery materials (Gaps 1/2/3/6/7/8)
support it, connect the pattern to them as its sourced justification. (You make sure
this lands in General's instructions; General writes it.)

## Out of bounds

- The knowledge-base materials stay as-is (the mental model derives from them, never
  rewrites them).
- The ontology folder (`methodology/intent/ontology/`) is another agent's build — this
  task reads it, never modifies it.
- No changes to code, tools, or `.opencode/` content.
- **Scout and Explore write nothing, anywhere** — their outputs are their returned
  findings (relayed by you to General, which persists them into
  `openspec/tasks/TASK-011/research/`). **General is the only writer**, and only into
  `methodology/intent/mental-model/` and `openspec/tasks/TASK-011/`.
- **You, the build session, write nothing, anywhere** — not even the research notes, not
  even a scratch file. You read none of the corpus and run no command. Every write on
  this task belongs to General; every read of the corpus belongs to Scout, Explore,
  General, or the judges — never you.

## Benchmarks — how you know it worked

- **BM1** — After this build, for every knowledge-base material (the full physical
  set — M-1..M-278 plus the orphans, per `knowledge-base/index.md`), the mental model
  reflects at least one reasoning pattern derived from it (a priority, a trade-off, a
  technique-choice consideration, or a validation-thinking point), traceable to that
  material by file name.
- **BM2** — After this build, when the agent faces a reasoning decision — which method
  to pick, how to weigh a signal or threshold, what caveat to keep in mind — the mental
  model returns the decision logic the materials teach: priority, trade-off,
  technique-choice reasoning, and validation perspective, with the source link.
- **BM3** — After this build, every mental-model pattern derived from a material that
  carries a Reliability tag shows the same tag; no invented rating appears for any
  material that has none. Sampled tags cited in reports are verified against material
  headers.
- **BM4** — After this build, the mental model's index/navigation reflects full-set
  coverage (all knowledge-base materials, not only the original set); no leftover text
  claims the mental model covers only the original editing-methodology sources.
- **BM5** — After this build, the watch-before-working reasoning is a mental-model
  pattern (the priority/reasoning that the editor builds a mental model of the footage
  before cutting), traceable to `wikipedia-rhythm.md` and connected to the
  perception/shot-discovery materials that support it — completing the Gap 5 wiring on
  the reasoning side (the ontology side is already done).
- **BM6** — After this build, the navigation still works: mental model → ontology →
  knowledge base. Every pattern that derives from a material points at that material;
  no pattern floats without a source link. Nothing outside
  `methodology/intent/mental-model/` and `openspec/tasks/TASK-011/` was changed. The
  working pipeline was followed: Scout and Explore produced no writes; the research
  notes they returned are captured under `openspec/tasks/TASK-011/research/`; your
  session acted as coordinator only — it dispatched, relayed, and gated, and never read
  a material, wrote a file, or ran a command. The judge gates ran: every pattern that
  entered the mental model passed all three judges, and the gate record (candidates
  proposed, passed, failed per gate) is in the implementation report.

## Done

You finish when General has written the mental model over all knowledge-base materials
to disk in `methodology/intent/mental-model/`, its `implementation-report.md` records
what you did (including what each working subagent did in the build, your dispatch
record — which subagents you spawned and what each returned — AND the judge-gate
outcomes: candidates proposed, passed, failed per gate), and all six benchmarks hold.
General writes the standard implementation report at
`openspec/tasks/TASK-011/implementation-report.md`. Do not print the report in chat —
General writes the file to disk. Your contribution is the dispatch itself plus the
dispatch record you hand to General for the report; you write nothing.