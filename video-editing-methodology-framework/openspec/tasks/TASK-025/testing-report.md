# TASK-025 Testing Report — Domain-brain declared block, group 4: agent / skill / procedure / judge rewrites

Date: 2026-09-19. Tester: separate tester session (independent verification, no
code written or fixed). Verdict: **PASS** (all C1–C8).

Methodology: `TASK-025-prescribed-verification` 1.0.0 (prescribed-checklist,
checks C1–C8 in `openspec/tasks/TASK-025/testing.md`). Every check was verified
from primary evidence on disk / executed output; this report does not rely on
the implementation report's word alone.

---

## C1 — The video agent no longer navigates the brain (B1, B6) — **PASS**

- **C1a** — "## Navigate the intent brain" section is **gone**: `grep -c`
  returns 0 in `.opencode/agent/video-editing-agent.md` for "Navigate the
  intent brain", "Brain navigation", "open methodology/intent",
  "read methodology/intent", "you open", "open the intent", "read the brain
  directly". The file has **zero** occurrences of `methodology/intent` at all.
  The current section is "## The brain is consulted, never read" (line 132).
- **C1b** — the "consulted, never read" protocol present in the file's own
  words (lines 142–161): (1) "**T0 scout** — ... spawn the decision sub-agent
  with a **scout dispatch** naming the workspace ... write the returned
  declaration data to `.opencode/domain-brain.json` at the workspace root
  before proceeding. If it reports 'no brain found', write nothing and
  proceed"; (2) "**Delegate every craft question.** Before declaring a
  decision, and again at Plan, you spawn the decision sub-agent ... the brain
  elements it cites become your declaration's `informed_by` ... you never
  invent one"; (3) "**Execute the returned decision.** ... If you disagree with
  the sub-agent's decision, you do **not** silently override it — you raise the
  disagreement to the user".
- **C1c** — every process/tool path and lifecycle step survived (grep counts):
  `tools/probe` 2, `tools/edit` 1, `tools/validate` 3,
  `methodology/manifest.md` 1, `decide_declare` 2, `decide_validate` 2,
  `decide_amend` 2, `decide_close` 1, `decide_compare` 2, `decide_cycle` 1,
  "declare" 19, "PDP" 7, "judge" 17. The full decide lifecycle (declare → PDP →
  act in scope + `decide_amend` → submit to judges → raise disagreements) is
  documented at lines 84–123.

## C2 — Decision sub-agent scout step (B2) — **PASS**

- **C2a** — scout dispatch path present: "### Scout dispatch (T0) — find the
  workspace's brain" (line 36) — "search the current workspace — the directory
  named in the dispatch — for brain material **in any folder**" (lines 41–49);
  "If you find brain material, return the declaration data: each found part
  named with its path **relative to the workspace root**, plus the exact
  `.opencode/domain-brain.json` content for the acting agent to write" (lines
  50–54); "If you find none, say 'no brain found'" (lines 55–57 in the project
  file).
- **C2b** — craft flow: "Navigate the workspace's declared domain brain FIRST,
  then the framework brain" (line 64) — domain-first, framework as the generic
  layer; the decision document contract intact (lines 91–110: Question / Domain
  consulted / Decision / Brain elements for informed_by / Precedence /
  Contradictions).
- **C2c** — read-only permission block intact (frontmatter lines 4–8:
  `mode: subagent`, `edit: deny`, `bash: deny`, `write: deny`).

## C3 — Skill section 2 replaced (B3) — **PASS**

- **C3a** — "Brain navigation" is gone from section 2 (grep 0); section 2 is
  now "## 2. Brain consultation — delegate, never navigate" (line 60) with the
  T0 scout flow (lines 73–81) and "The **decision sub-agent is the only
  reader.**" (line 71); no instruction for the video agent to open brain paths
  remains anywhere in the skill.
- **C3b** — workflow / tool / validation / artifact sections preserved: probe
  (line 41), discover shots (line 42), declare (line 126), plan (line 152),
  edit (line 160), validate (line 167), judge (line 172), report (line 187);
  `tools/probe` and `tools/validate` present; "## 5. Runtime artifact
  requirements" intact (line 215).
- **C3c** — no global skill copy: `~/.config/opencode/skills/video-editing/`
  **absent** (and the singular `~/.config/opencode/skill/video-editing/` absent
  too); the header is truthful — the skill says it is "hosted by the framework
  repo and travels with it (not installed globally across projects)" (lines
  10–11); the implementation report records the deployment note (line 265–268)
  that whether a consumer needs a global skill copy is a group-5 / owner
  decision.

## C4 — Procedures rewritten (B4) — **PASS**

- **C4a** — `domain-precedence.md` documents the **three-part brain format**
  ("## The universal brain format", lines 26–37: mental model / ontology /
  knowledge base, subset allowed; the `"mental_model"` JSON key at line 46 is
  the current three-part key — matches `.opencode/domain-brain.json` and the
  plugin's `["mental_model","ontology","knowledge_base"]` loop, NOT the
  obsolete two-part `mental_model/rules/skills` shape, which is absent: grep
  for `"rules"/"skills"` keys → 0), the **T0 discovery/declaration flow**
  ("## Discovery: T0 scout + declaration", lines 39–73), the **dynamic block
  semantics** ("block reads/writes into the declared paths in every phase",
  line 70), and the **framework's own self-declaration** ("The framework itself
  declares its own brain through the same mechanism", line 79–82). The
  "hardcoded because it IS the framework — that is fine" special case is
  **gone** (grep 0).
- **C4b** — `decision-subagent.md` (procedure) documents the **scout dispatch /
  T0 flow** ("## The reader split" lines 18–40: Scout dispatch (T0) returns
  declaration data or "no brain found"; the acting agent writes), **domain-first
  navigation** (line 37), and the **block relationship** ("The acting agent is
  **hard-blocked from declared brain paths** ... The **decision sub-agent is the
  only reader**", lines 18–24).

## C5 — Judge mental-model basis (B5) — **PASS**

- **C5a** — each of the three judge files (project + global copies, six
  locations) states the basis: "you are evaluated against the mental model that
  governs the decision — the workspace's declared domain brain when one is
  declared (the domain mental model is the authority), the framework's mental
  model otherwise" (each judge file, "## Mental-model basis" section). grep:
  `declared domain brain when one is declared`=1 and `domain mental model is
  the authority`=1 in all six locations.
- **C5b** — each judge keeps its single-question design ("You answer exactly
  one question" → 3 hits each) and read-only permission block (`edit: deny` present in each), with `mode: subagent`, `hidden: true`.

## C6 — Byte-identity of every synced pair (B1, B2, B5, B7) — **PASS**

All five pairs `diff` empty and sha256 equal (re-verified by the tester):

| pair | sha256 |
|---|---|
| video-editing-agent | 1514e5c1142758e54a9c82b12dab91e9821d294a50b227c1d882d23d770d0513 |
| decision-subagent | 5f22e43f44d4d706421f847abb38f2644a4d0dbb0b9be8d1ec902fe53a605d32 |
| judge-cognitive-content | 2164e1123b22cce20b641121bb44d16841a16dfefc9c6cbf5ce81f97c13a8a26 |
| judge-domain-relevance | 68cc42bcb5472e890c75fc5f55741a5bae14d41466228e01bd4f55ebcf120d0e |
| judge-traceability | 9eaf15ecab517ab39db214e0965fac208c7644186b248da5b93c24f13ee49d34 |

These equal the implementation report's recorded hashes, so the claimed byte
identity is reproducible.

## C7 — No stale navigation anywhere the video agent is guided (B6) — **PASS**

grep across the four guidance sources (video-editing-agent.md, SKILL.md,
domain-precedence.md, decision-subagent.md procedure) for "Navigate the intent
brain", "read the intent brain", and "Brain navigation" → **0 hits in every
source** (the proof's S7 checks confirm the same). The decider's own file
legitimately references the framework brain fallback path
(`methodology/intent/`) — it is the reader, expected and fine; the procedures'
`methodology/intent` mentions are the block description / framework
self-declaration, not instructions for the video agent to open those paths.

## C8 — Scope held (B7) — **PASS**

- `git status --porcelain` (framework repo) shows exactly the modified project
  copies (` M .opencode/agent/video-editing-agent.md`,
  ` M .opencode/agent/decision-subagent.md`,
  ` M .opencode/skills/video-editing/SKILL.md`,
  ` M openspec/working-procedures/domain-precedence.md`,
  ` M openspec/working-procedures/decision-subagent.md`), the **three NEW judge
  project copies** (`?? .opencode/agent/judge-*.md`), and TASK-025's own files
  (`openspec/tasks/TASK-025/`) — plus the **pre-existing** state from earlier
  groups (` M plugins/decision-gate.ts` = the TASK-022 delta, mtimes unchanged
  2026-09-17 19:17:17 global / 19:18:10 mirror, diff HEAD 128/1 exactly as
  recorded in TASK-023/024 evidence; `?? .opencode/domain-brain.json` =
  TASK-023 artifact; `.saa/` testing-side entries; `openspec/tasks-registry.md`
  modified pre-existing; earlier change dirs TASK-022/023/024). Nothing beyond
  that.
- No spec change (`git status --porcelain specs/ openspec/specs/` empty), no
  global skill copy, no registry tick (`openspec/tasks-registry.md:317`
  `- [ ] **TASK-025 …**` UNCHECKED; parent entry line 251 UNCHECKED; change
  `tasks.md` lines 35/41/46/49/52/54 all `- [ ]` UNCHECKED).
- No consumer workspace name in created content: grep `shorts-studio` → 0 hits
  across all rewritten/new files.
- Proof dir `/tmp/opencode/task025/` exists with `proof.sh`, `proof-output.txt`,
  `git-status.txt`. The tester **re-executed** `bash /tmp/opencode/task025/proof.sh`
  from the framework root → identical per-check PASS list → **`ALL PASS`**, exit 0
  (full output preserved in `.saa/evidence/TASK-025-testing-evidence.md`).

---

## Verdict

**PASS** — all C1–C8 pass, each with cited primary evidence. The rewritten
guidance matches the decided architecture ("the brain is consulted, never
read"), all five synced pairs are byte-identical, the three judge project copies
carry the mental-model basis in all six locations, and scope held (no plugin /
spec / registry / consumer / global-skill-copy change). The deterministic proof
(re-reviewed and re-executed by the tester) prints ALL PASS.

Evidence preserved in `.saa/evidence/TASK-025-testing-evidence.md` (including
the full executed proof output, so a `/tmp` reboot loss cannot destroy it).

## Notes / observations for the owner

- The synced global agent files require an opencode restart to take effect for
  live sessions.
- Live consumer-workspace skill deployment (whether a consumer workspace needs
  a global `video-editing` skill copy) is a group-5 / TASK-026 owner decision —
  recorded, not solved here (consistent with the task).
- `.saa/` files in `git status` are the tester/planning-side state from the
  TASK-023/024/025 verification work (evidence, plans, methodology decisions,
  prescribed-verification profiles, tool-registry profiles).