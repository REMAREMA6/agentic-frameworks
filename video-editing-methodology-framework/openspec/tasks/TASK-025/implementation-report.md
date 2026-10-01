# TASK-025 Implementation Report — Domain-brain declared block, group 4: agent / skill / procedure / judge rewrites

Date: 2026-09-19. Implementer: primary agent (framework maintenance session).

## Status

Complete. The framework's own guidance now matches the decided architecture —
**the brain is consulted, never read**. Six units of text were rewritten: the
video editing agent no longer carries a "Navigate the intent brain" section and
instruction to open brain paths; the decision sub-agent gained its **T0 scout
step** (find a workspace's undeclared brain, return the declaration data / "no
brain found"); the video-editing skill's section 2 is now the **delegate
protocol + T0 discovery flow** instead of "Brain navigation"; both working
procedures dropped the obsolete two-part `mental_model/rules/skills` format and
the "framework is hardcoded because it IS the framework" special case; and the
three judge agents gained their **mental-model-basis** wording
("the workspace's declared domain brain when present (the domain mental model
is the authority), the framework brain otherwise"). All synced deployment
copies are **byte-identical** to their canonical project copies. No plugin, no
spec, no registry tick, no consumer workspace touched. Deterministic proof:
`ALL PASS` (full output embedded below).

## What changed — five project copies rewritten, three NEW judge project copies + three globals synced

Rewrite-first, then byte-identical sync (the discipline is the **opposite** of
the plugin's: the project copy is canonical, the global copy is the synced
deployment — per the task's "Mirror discipline" section):

| Unit | Project copy (canonical) | Sync target | Notes |
|---|---|---|---|
| 4.1 | `.opencode/agent/video-editing-agent.md` | `~/.config/opencode/agent/video-editing-agent.md` | Replaces the **stale** pre-TASK-019 global version |
| 4.2 | `.opencode/agent/decision-subagent.md` | `~/.config/opencode/agent/decision-subagent.md` | Already in sync; re-synced |
| 4.3 | `.opencode/skills/video-editing/SKILL.md` | — | **Project-local only, no global skill copy** (per tasks.md 4.3) |
| 4.4 | `openspec/working-procedures/domain-precedence.md` | — | Framework repo only |
| 4.5 | `openspec/working-procedures/decision-subagent.md` | — | Framework repo only |
| 4.6 | `.opencode/agent/judge-cognitive-content.md` **NEW**<br>`.opencode/agent/judge-domain-relevance.md` **NEW**<br>`.opencode/agent/judge-traceability.md` **NEW** | `~/.config/opencode/agent/judge-*.md` (updated, then copies made) | The repo housed **no** judge files before; globals updated first, project copies created byte-identical |

Executed:

```
# 4.6 first: update the three global judge files (mental-model basis), then create the project copies
cp -p ~/.config/opencode/agent/judge-cognitive-content.md .opencode/agent/judge-cognitive-content.md
cp -p ~/.config/opencode/agent/judge-domain-relevance.md .opencode/agent/judge-domain-relevance.md
cp -p ~/.config/opencode/agent/judge-traceability.md .opencode/agent/judge-traceability.md
# 4.1/4.2: sync rewritten project copies to the globals
cp -p .opencode/agent/video-editing-agent.md ~/.config/opencode/agent/video-editing-agent.md
cp -p .opencode/agent/decision-subagent.md ~/.config/opencode/agent/decision-subagent.md
chmod 664 ~/.config/opencode/agent/video-editing-agent.md ~/.config/opencode/agent/decision-subagent.md \
  ~/.config/opencode/agent/judge-cognitive-content.md ~/.config/opencode/agent/judge-domain-relevance.md \
  ~/.config/opencode/agent/judge-traceability.md   # matches sibling global agents (rw-rw-r--)
```

Byte-identity verified after sync (every pair: `diff` empty + `sha256sum` equal):

```
$ diff -q .opencode/agent/video-editing-agent.md ~/.config/opencode/agent/video-editing-agent.md && echo OK
OK
$ sha256sum .opencode/agent/{video-editing-agent,decision-subagent,judge-cognitive-content,judge-domain-relevance,judge-traceability}.md \
  ~/.config/opencode/agent/{video-editing-agent,decision-subagent,judge-cognitive-content,judge-domain-relevance,judge-traceability}.md
1514e5c1142758e54a9c82b12dab91e9821d294a50b227c1d882d23d770d0513  .opencode/agent/video-editing-agent.md
5f22e43f44d4d706421f847abb38f2644a4d0dbb0b9be8d1ec902fe53a605d32  .opencode/agent/decision-subagent.md
2164e1123b22cce20b641121bb44d16841a16dfefc9c6cbf5ce81f97c13a8a26  .opencode/agent/judge-cognitive-content.md
68cc42bcb5472e890c75fc5f55741a5bae14d41466228e01bd4f55ebcf120d0e  .opencode/agent/judge-domain-relevance.md
9eaf15ecab517ab39db214e0965fac208c7644186b248da5b93c24f13ee49d34  .opencode/agent/judge-traceability.md
1514e5c1142758e54a9c82b12dab91e9821d294a50b227c1d882d23d770d0513  /home/lordwhitefire/.config/opencode/agent/video-editing-agent.md
5f22e43f44d4d706421f847abb38f2644a4d0dbb0b9be8d1ec902fe53a605d32  /home/lordwhitefire/.config/opencode/agent/decision-subagent.md
2164e1123b22cce20b641121bb44d16841a16dfefc9c6cbf5ce81f97c13a8a26  /home/lordwhitefire/.config/opencode/agent/judge-cognitive-content.md
68cc42bcb5472e890c75fc5f55741a5bae14d41466228e01bd4f55ebcf120d0e  /home/lordwhitefire/.config/opencode/agent/judge-domain-relevance.md
9eaf15ecab517ab39db214e0965fac208c7644186b248da5b93c24f13ee49d34  /home/lordwhitefire/.config/opencode/agent/judge-traceability.md
```

## Benchmarks

- **B1 (4.1)** — `video-editing-agent.md` now contains the "The brain is
  consulted, never read" section: the T0 scout (spawn the decider with a scout
  dispatch; write the returned declaration data to `.opencode/domain-brain.json`
  before edit work, or write nothing on "no brain found"), the delegate-every-
  craft-question rule (spawn the decider before declaring and at Plan; use the
  cited brain elements as `informed_by`, never invent citations), and the
  execute-and-raise rule (execute the returned decision; raise disagreements to
  the user instead of silently overriding). The **"Navigate the intent brain"
  section is gone** and no instruction to read `methodology/intent/**` or a
  declared brain path remains. Process/tool paths (`tools/probe`, `tools/edit`,
  `tools/validate`, `methodology/manifest.md`, `methodology/framework/…`) and the
  full decision lifecycle (declare → PDP → act within scope + `decide_amend` →
  submit to judges → raise disagreements) are intact. Project copy and the
  global copy are byte-identical (S1/S2 pass, sha256 above — the global was the
  **stale pre-TASK-019 version**; the sync replaced it).
- **B2 (4.2)** — `decision-subagent.md` now has the **scout dispatch (T0)** at
  the top of its work section: search the named workspace in any folder for the
  three brain parts (subset allowed; no fixed location); on a find, return the
  declaration data (each part relative to the workspace root + the exact
  `.opencode/domain-brain.json` content to write); on none, say **"no brain
  found"**. The craft flow navigates the declared domain brain FIRST, the
  framework brain as fallback, domain wins on conflict, and returns the decision
  document. Read-only permission block intact (`edit: deny / bash: deny /
  write: deny`). Project and global copies byte-identical (S1/S3 pass).
- **B3 (4.3)** — SKILL.md section 2 is now "Brain consultation — delegate,
  never navigate" (the delegate protocol + T0 discovery flow), and the workflow /
  tool / validation / artifact sections (probe → discover shots → declare →
  plan → edit → validate → judge → report) are preserved. The discovery-step
  subsection now routes the shot-methodology citations through the decider (`you
  never open knowledge-base paths yourself`). The skill is **project-local
  only** — no global skill copy was created. The header no longer claims "a
  global skill, usable from any project"; it now truthfully says the skill is
  **hosted by the framework repo and travels with it** (S4 pass).
- **B4 (4.4/4.5)** — `domain-precedence.md` now documents the **universal
  three-part format** (mental model, ontology, knowledge base; a workspace may
  declare a subset; paths relative to that workspace), the **T0
  discovery/declaration flow** (decider scouts → video agent writes
  `.opencode/domain-brain.json` before edit work, or nothing on no brain), the
  **dynamic block semantics** (declared brain paths hard-blocked at the tool
  boundary in every phase; the declaration file itself stays accessible), and
  the **framework's own self-declaration** (the "hardcoded because it IS the
  framework — that is fine" special case is removed; the framework declares
  `methodology/intent/**` in its own `.opencode/domain-brain.json` like any
  workspace). `decision-subagent.md` (procedure) documents the **scout dispatch /
  T0 flow** (the video agent writes the declaration), **domain-first
  navigation**, and the **block relationship** (the video agent is hard-blocked
  from declared brain paths; the read-only decider is the only reader). S5 pass.
- **B5 (4.6)** — each of the three judge agents now carries the mental-model
  basis: "The work under review is evaluated against the mental model that
  governs the decision — the workspace's declared domain brain when one is
  declared (the domain mental model is the authority), the framework's mental
  model otherwise." Present in all three **global** files and all three **new
  project copies**, byte-identical within each pair, with the single-question
  design and read-only permission block intact (S6 pass).
- **B6 (no stale navigation)** — a grep across the video agent's own guidance
  (its agent file, SKILL.md, and the two working procedures) finds **no**
  "Navigate the intent brain", no "read the intent brain", no instruction for
  the video agent to open `methodology/intent/**` or a declared domain path
  itself (S7 pass). The decider's own file legitimately references the framework
  brain fallback path — it is the reader; expected and unchanged.
- **B7 (scope + proof)** — `git status` (framework repo) shows exactly: the five
  modified project copies (`video-editing-agent.md`, `decision-subagent.md`,
  SKILL.md, both working procedures), the **three NEW judge project copies**, and
  TASK-025's own files — plus pre-existing state from earlier groups (modified
  `plugins/decision-gate.ts`, `.opencode/domain-brain.json`, `.saa/` entries,
  `openspec/tasks-registry.md`, earlier change dirs) — none of which this task
  touched. The globals (`video-editing-agent.md`, `decision-subagent.md`, three
  judges) are synced byte-identical. The deterministic proof under
  `/tmp/opencode/task025/` embeds the sha256/diff checks for every synced pair
  and the grep-based no-navigation checks, runs, and prints `ALL PASS`:

```
=== S1 — synced pair byte-identity ===
PASS S1 video-editing-agent byte-identical (diff empty + sha256 equal)
PASS S1 decision-subagent byte-identical (diff empty + sha256 equal)
PASS S1 judge-cognitive-content byte-identical (diff empty + sha256 equal)
PASS S1 judge-domain-relevance byte-identical (diff empty + sha256 equal)
PASS S1 judge-traceability byte-identical (diff empty + sha256 equal)
=== S2 — B1 video-editing-agent.md ===
PASS S2a agent brain-protocol section
PASS S2b agent T0 scout write
PASS S2c agent no-brain path
PASS S2d agent delegate every craft question
PASS S2e agent execute-and-raise
PASS S2f agent informed_by never invented
PASS S2g agent no 'Navigate the intent brain'
PASS S2h agent no 'Brain navigation' heading
PASS S2i agent keeps tool path
PASS S2j agent keeps lifecycle
PASS S2k agent keeps process step
=== S3 — B2 decision-subagent.md ===
PASS S3a decider scout dispatch
PASS S3b decider declaration data
PASS S3c decider 'no brain found'
PASS S3d decider domain-first
PASS S3e decider fallback
PASS S3f decider read-only block
=== S4 — B3 SKILL.md ===
PASS S4a no 'Brain navigation' in skill
PASS S4b skill delegate-protocol section
PASS S4c skill T0 scout flow
PASS S4d skill decider is only reader
PASS S4e skill workflow preserved (probe)
PASS S4f skill workflow preserved (validate)
PASS S4g skill artifact section preserved
PASS S4h skill truthful header
=== S5 — B4 working procedures ===
PASS S5a domain-precedence three-part format
PASS S5b domain-precedence T0 flow
PASS S5c domain-precedence dynamic block
PASS S5d domain-precedence self-declaration
PASS S5e no 'hardcoded because it IS the framework'
PASS S5f decision-subagent procedure scout
PASS S5g decision-subagent procedure block
PASS S5h decision-subagent procedure domain-first
PASS S5i decision-subagent procedure decision document
=== S6 — B5 judges ===
PASS S6 judge-cognitive-content (agent/judge-cognitive-content.md) basis
PASS S6 judge-cognitive-content (agent/judge-cognitive-content.md) authority
PASS S6 judge-cognitive-content (agent/judge-cognitive-content.md) basis
PASS S6 judge-cognitive-content (agent/judge-cognitive-content.md) authority
PASS S6 judge-cognitive-content project/global byte-identical
PASS S6x judge-cognitive-content single-question requirement intact
PASS S6y judge-cognitive-content read-only block intact
PASS S6 judge-domain-relevance (agent/judge-domain-relevance.md) basis
PASS S6 judge-domain-relevance (agent/judge-domain-relevance.md) authority
PASS S6 judge-domain-relevance (agent/judge-domain-relevance.md) basis
PASS S6 judge-domain-relevance (agent/judge-domain-relevance.md) authority
PASS S6 judge-domain-relevance project/global byte-identical
PASS S6x judge-domain-relevance single-question requirement intact
PASS S6y judge-domain-relevance read-only block intact
PASS S6 judge-traceability (agent/judge-traceability.md) basis
PASS S6 judge-traceability (agent/judge-traceability.md) authority
PASS S6 judge-traceability (agent/judge-traceability.md) basis
PASS S6 judge-traceability (agent/judge-traceability.md) authority
PASS S6 judge-traceability project/global byte-identical
PASS S6x judge-traceability single-question requirement intact
PASS S6y judge-traceability read-only block intact
=== S7 — B6 no stale navigation in the video agent's own guidance ===
PASS S7a video-editing-agent.md no 'Navigate the intent brain'
PASS S7b video-editing-agent.md no 'read the intent brain'
PASS S7a SKILL.md no 'Navigate the intent brain'
PASS S7b SKILL.md no 'read the intent brain'
PASS S7a domain-precedence.md no 'Navigate the intent brain'
PASS S7b domain-precedence.md no 'read the intent brain'
PASS S7a decision-subagent.md no 'Navigate the intent brain'
PASS S7b decision-subagent.md no 'read the intent brain'
=== S8 — B7 scope (informational; exact git status in report) ===
[NOTE] git status captured to /tmp/opencode/task025/git-status.txt

ALL PASS
```

(Raw output also preserved at `/tmp/opencode/task025/proof-output.txt`; the
proof script at `/tmp/opencode/task025/proof.sh`.)

## Why this design

The enforcement already exists (groups 1–3: the plugin hard-blocks every
declared brain path from the video agent, the framework declared its own brain,
and the decider is registered globally as the only reader). What made it
incoherent was that the framework's own guidance still told the video agent to
do the one thing the tool boundary now refuses — navigate the brain. Each
rewrite is the same rule restated in the right file: the video agent consults
(T0 scout → write the declaration → spawn the decider for every craft question →
execute, never derive), the decider reads (scout first, then domain-first
navigation), the skill and procedures document the protocol, and the judges
check the work against the mental model that actually governed the decision —
the declared domain brain when present, the framework brain otherwise. Nothing
about the lifecycle or the tooling changed; only the words that direct who reads
what changed. This task deliberately does NOT create a global skill copy: the
skill is hosted by the framework repo (tasks.md 4.3).

## Scope held

Repo side: this task modifies only the five project copies listed above and
adds the three NEW judge project copies plus TASK-025's own files
(`openspec/tasks/TASK-025/`). Everything else in `git status` is pre-existing
state from earlier groups (TASK-022/023/024 artifacts, `.opencode/domain-brain.json`,
`.saa/` testing-side entries, modified `plugins/decision-gate.ts`, modified
`openspec/tasks-registry.md`, the earlier change dirs) — none of it touched by
this group. Outside the repo: the three global judge files were updated (then
project copies made), and the two global agent files were synced byte-identical.
No spec (delta or main) edited — they sync at change confirmation. The change's
own `tasks.md` checkboxes are untouched; the registry entry `TASK-025` in
`openspec/tasks-registry.md` stays UNCHECKED until moment three; the parent
`DOMAIN-BRAIN DECLARED BLOCK` entry stays UNCHECKED. No consumer workspace name
appears anywhere in the rewritten content or the evidence.

## Deployment note (recorded per tasks.md 4.3, NOT solved here)

Whether a **consumer workspace needs a global skill copy** of `video-editing`
is a **group-5 / owner decision**, not this task's scope. This task only made
the skill header truthful: the skill is hosted by the framework repo and travels
with it; there is **no** global `~/.config/opencode/skill/video-editing/SKILL.md`
today and none was created.

## Open items for the owner

- Independent verification is the separate tester session
  (`openspec/tasks/TASK-025/testing.md`) — run it, then record verdict, executed
  proof output, and evidence in `.saa/evidence/TASK-025-testing-evidence.md` so
  a later `/tmp` reboot loss cannot destroy the executed-proof evidence.
- Moment three (ticking the change's `tasks.md` 4.1–4.6, the registry entry, and
  archiving) belongs to the change-confirmation step, not this group.
- User-global agent files (`~/.config/opencode/agent/video-editing-agent.md`,
  `decision-subagent.md`, `judge-*.md`) require an opencode restart to take
  effect in a new session.
- Group 5 (`TASK-026`) still needs to settle the consumer-workspace skill
  deployment question noted above.