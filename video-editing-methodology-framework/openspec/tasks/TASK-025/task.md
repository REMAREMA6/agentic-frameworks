# TASK-025 — Domain-brain declared block, group 4: agent / skill / procedure / judge rewrites

## What and why

Groups 1–3 built the mechanism and installed it: the plugin hard-blocks the
video agent from every declared brain path (TASK-022), the framework declared
its own brain (TASK-023), and the decision sub-agent is registered globally
(TASK-024). What is still wrong: **the text that guides the agents still tells
the video agent to read the brain itself.**

- `.opencode/agent/video-editing-agent.md` still contains the
  **"Navigate the intent brain"** section (lines ~128–147) — the exact
  behavior the block now refuses at the tool boundary, and the behavior the
  decided architecture forbids ("orchestrator/executor, never a reasoner").
- `.opencode/skills/video-editing/SKILL.md` section 2 is still
  **"Brain navigation"** with the same direct-reading instructions.
- `.opencode/agent/decision-subagent.md` has **no scout step** — nothing tells
  the decider how to find a workspace's undeclared brain at T0, or how to
  return the declaration data for the video agent to write.
- The two working procedures (`domain-precedence.md`, `decision-subagent.md`)
  still describe the **old two-part brain format** (mental_model/rules/skills)
  and still say the framework's brain is hardcoded "because it IS the
  framework — that is fine" — both obsolete since TASK-023: the framework now
  declares its own brain like any workspace, and the format is the universal
  three-part one (mental model, ontology, knowledge base).
- The three judge agents have **no mental-model-basis wording** for the new
  world: they must evaluate the work against "the mental model that governs
  the decision — the workspace's declared domain brain when present, the
  framework brain otherwise" (delta spec `methodology/video-editing`,
  MODIFIED requirement).

This task is **group 4 of the `domain-brain-declared-block` change** —
`openspec/changes/domain-brain-declared-block/`, design D6, tasks.md 4.1–4.6.
It rewrites six areas of text so the framework's own guidance matches the
decided architecture: **the brain is consulted, never read** — the video agent
delegates every craft question to the decider, writes the declaration from the
decider's scout data, and never navigates brain paths itself.

**Deployment reality checks (verified before writing this task):**
- The **video-editing skill has NO global copy** — it lives only at
  `.opencode/skills/video-editing/SKILL.md`. tasks.md 4.3 requires no global
  sync; do not invent one.
- The **judge agents have NO project copies** — they exist only at
  `~/.config/opencode/agent/judge-*.md`. tasks.md 4.6 says "project copies and
  global"; the project copies do not exist, so 4.6 **creates** them
  byte-identical to the updated global files, matching the pattern of the
  other framework agents.
- The **global `video-editing-agent.md` is STALE** — it is the pre-TASK-019
  version (old lifecycle, no `decide_amend`, old judge text). 4.1's sync
  brings it up to the rewritten project copy — fixing the staleness as part of
  the task.

## Mirror discipline — read this first

For **agent / skill / procedure / judge files**, the discipline is the
**opposite of the plugin's**: the project copy is **canonical** and the global
copy is the **synced deployment** (this is the pattern already used for
`video-editing-agent.md` and proven by TASK-024 for `decision-subagent.md`).
So: **edit the project copy first, then sync the global copy byte-identical**
(`diff` empty, `sha256sum` equal). The plugin's global-first mirror rule does
**not** apply here — no MIRROR header, no divergence.

## What to change — six units (4.1–4.6)

### 4.1 — `.opencode/agent/video-editing-agent.md` (rewrite + sync global)

- **Remove** the "## Navigate the intent brain" section (project copy lines
  ~128–147) and any other instruction telling the video agent to read
  `methodology/intent/**` or a declared domain brain directly.
- **Add** a "The brain is consulted, never read" section: (a) **T0 scout** —
  on entering a workspace, before any edit work, spawn the decision sub-agent
  with a scout dispatch; if the decider reports brain material, write the
  returned declaration data to `.opencode/domain-brain.json` at the workspace
  root before proceeding; if it reports no brain, write nothing and proceed;
  (b) **delegate every craft question** — before declaring and again at Plan,
  spawn the decider with the observation and one question, receive its decision
  document, and use its cited brain elements as the declaration's `informed_by`
  (never invent citations); (c) **execute the returned decision** and raise
  disagreements to the user instead of overriding.
- **Keep** every process/tool path (`tools/probe`, `tools/edit`,
  `tools/validate`, `methodology/manifest.md`, `methodology/framework/…`) and
  the full decision lifecycle (declare → PDP → act within scope + `decide_amend`
  → submit to judges → raise disagreements). The existing "Craft judgment is
  consulted, not done" text (project copy lines ~71–126) is largely correct —
  keep it, tighten it to the spawn protocol, and fold the T0 flow into it.
- **Sync**: `~/.config/opencode/agent/video-editing-agent.md` ← byte-identical
  copy of the rewritten project copy (this replaces the stale global version).

### 4.2 — `.opencode/agent/decision-subagent.md` (scout step + sync global)

- **Add the scout step** at the top of the work section. When dispatched with a
  **scout request (T0)**: search the current workspace (the directory named in
  the dispatch) for brain material **in any folder** — the three parts of the
  universal brain format (mental model, ontology, knowledge base; a workspace
  may have a subset). If found, return **the declaration data** — each found
  part named with its path **relative to the workspace root**, plus the exact
  `.opencode/domain-brain.json` content to write. If none found, say
  **"no brain found"** — the workspace gets no declaration.
- **Then** the craft flow (unchanged in intent, tightened): navigate the
  declared domain brain first, framework brain as fallback, domain rule wins on
  conflict, return the decision document with citable brain elements.
- **Sync**: `~/.config/opencode/agent/decision-subagent.md` ← byte-identical
  copy of the updated project copy.

### 4.3 — `.opencode/skills/video-editing/SKILL.md` (rewrite section 2)

- **Replace section 2 ("Brain navigation")** with the **delegate protocol and
  the T0 discovery flow**: the video agent never navigates brain paths itself;
  on entry it runs T0 (scout dispatch → write the declaration from the
  decider's returned data, or write nothing if no brain); every craft question
  is delegated to the decision sub-agent (before declaring and at Plan); the
  decider is the only brain reader.
- **Keep** the workflow, tool, validation, and artifact sections (probe →
  discover shots → declare → plan → edit → validate → judge → report all
  intact), and keep the "consult, don't decide" wiring already present in
  section 4 step 3 — tighten it to the spawn protocol and remove any remaining
  instructions for the agent itself to open brain paths.
- Project-local only: **no global skill copy** exists and tasks.md 4.3 requires
  none — do not create one. Note: the skill header currently calls itself "a
  global skill, usable from any project" (line ~10); make that claim truthful
  (the skill is hosted by the framework repo) and record the deployment note
  in the report — whether a consumer workspace needs a global skill copy is a
  group-5 / owner decision, not this task's scope.

### 4.4 — `openspec/working-procedures/domain-precedence.md` (rewrite)

- **Three-part brain format**: a brain comprises mental model + ontology +
  knowledge base (not the old mental_model/rules/skills shape); a workspace may
  declare a subset; paths are relative to that workspace.
- **Discovery and declaration flow**: T0 — the decider scouts the workspace,
  returns the declaration data, the video agent writes
  `.opencode/domain-brain.json` before edit work (when a brain exists; no brain
  → no declaration).
- **Dynamic block semantics**: declared brain paths are hard-blocked from the
  video agent at the tool boundary in every phase; the declaration file itself
  stays accessible; no workspace's paths are hardcoded.
- **The framework declares its own brain**: remove the "the framework's brain
  is hardcoded because it IS the framework — that is fine" special case
  (current lines ~55–56) — the framework now declares
  `methodology/intent/**` in its own `.opencode/domain-brain.json` like any
  workspace (TASK-023); never hardcode any workspace's brain, the framework's
  included.

### 4.5 — `openspec/working-procedures/decision-subagent.md` (update)

- Add the **scout dispatch** and **T0 flow** (scout request → return declaration
  data / "no brain found"; the video agent writes the declaration).
- Keep and update the **domain-first navigation** and the **decision document**
  contract; add the **block relationship** — the video agent is hard-blocked
  from declared brain paths, so the decider (read-only, in its own subagent
  session) is the only reader; the acting agent never navigates the brain.

### 4.6 — judge agents: mental-model basis (update globals + create project copies)

- Update the **three global judge files**
  (`~/.config/opencode/agent/judge-cognitive-content.md`,
  `~/.config/opencode/agent/judge-domain-relevance.md`,
  `~/.config/opencode/agent/judge-traceability.md`) so each one's
  **mental-model basis** wording states: the work is evaluated against **"the
  mental model that governs the decision — the workspace's declared domain
  brain when present (the domain mental model is the authority), the framework
  brain otherwise"** — matching the delta spec
  (`specs/methodology/video-editing/spec.md`, MODIFIED requirement). Keep each
  judge's single-question design and read-only permission block intact.
- **Create the project copies** `.opencode/agent/judge-cognitive-content.md`,
  `.opencode/agent/judge-domain-relevance.md`,
  `.opencode/agent/judge-traceability.md` byte-identical to the updated global
  files (the repo currently houses no judge files; the plan says "project
  copies and global", so this task establishes the project copies like every
  other framework agent).

## Benchmarks

- **B1 (4.1)** — After this change, when the video-editing agent definition is
  opened, it contains the "brain is consulted, never read" protocol: the T0
  scout + declaration write, the spawn-the-decider-for-every-craft-question
  rule, and the execute-and-raise disagreements rule — and it contains **no**
  "Navigate the intent brain" section and no instructions for the video agent
  to read `methodology/intent/**` or any declared brain path directly. The
  project copy and `~/.config/opencode/agent/video-editing-agent.md` are
  byte-identical, and all process/tool paths and lifecycle steps are intact.
- **B2 (4.2)** — After this change, when the decision sub-agent receives a
  **scout dispatch**, it searches the named workspace for the three brain parts
  in any folder and returns the declaration data to write (relative paths +
  exact file content), or "no brain found"; when it receives a **craft
  dispatch**, it navigates the declared domain brain first, the framework brain
  as fallback, and returns the decision document. Project and global copies are
  byte-identical, and the read-only permission block is intact.
- **B3 (4.3)** — After this change, when the video-editing skill is consulted,
  section 2 is the delegate protocol + T0 discovery flow (no "Brain
  navigation"), and the workflow / tool / validation / artifact sections are
  preserved. The skill is project-local only (no global copy created).
- **B4 (4.4/4.5)** — After this change, when the domain-precedence procedure is
  read, it documents the three-part format, the T0 discovery/declaration flow,
  the dynamic block semantics, and the framework's own self-declaration (no
  "framework is hardcoded because it IS the framework" special case). When the
  decision-subagent procedure is read, it documents the scout dispatch, the T0
  flow, domain-first navigation, and the block relationship.
- **B5 (4.6)** — After this change, when a judge agent evaluates a decision,
  its mental-model basis is the declared domain brain when present, the
  framework brain otherwise — that wording is present in each of the three
  global judge files AND in the three new project copies, byte-identical
  within each pair, with the single-question read-only design intact.
- **B6 (no stale navigation)** — After this change, when anyone greps the
  video agent's own guidance (its agent file, SKILL section 2, and the two
  working procedures) for direct brain-reading instructions, there are none —
  no "Navigate the intent brain", no instruction for the video agent to open
  `methodology/intent/**` or a declared domain path itself. (The decider's own
  file legitimately references the framework brain fallback path — it is the
  reader; that is expected and unchanged.)
- **B7 (scope + proof)** — After this change, `git status` (framework repo)
  shows exactly: the modified project copies (video-editing-agent.md,
  decision-subagent.md, SKILL.md, the two working procedures), the **three NEW
  judge project copies**, and TASK-025's own files — plus the pre-existing
  state from earlier groups. The global copies (`video-editing-agent.md`,
  `decision-subagent.md`, three judges) are synced byte-identical. No plugin,
  no spec, no registry tick, no consumer workspace touched. A deterministic
  proof under `/tmp/opencode/task025/` embeds the sha256/diff checks for every
  synced pair and the grep-based no-navigation checks, runs, and prints
  `ALL PASS` (full output embedded in the implementation report).

## Scope

- Change (repo): the six 4.x files' project copies + the three NEW judge
  project copies; sync the three global agent copies (video-editing-agent,
  decision-subagent, judges). Evidence under `/tmp/opencode/task025/` (full run
  output also embedded in the report).
- Do NOT touch: the plugin (global or mirror), `.opencode/domain-brain.json`,
  specs (delta or main — they are synced at change confirmation), the change's
  own `tasks.md` checkboxes, the registry, any consumer workspace.
- No new global skill copy (4.3 is project-local; the skill deployment question
  is noted for group 5 / the owner, not solved here).
- No consumer workspace name in any created content.
- Registry entry `TASK-025` stays UNCHECKED until moment three; the parent
  `DOMAIN-BRAIN DECLARED BLOCK` entry stays UNCHECKED.
- **Tiny-chunk procedure (TASK-017) applies if this job is delegated in
  chunks**: the natural 50% checkpoint is after units 4.1–4.3 (three of six).

## Why this design (one paragraph for the reader)

The enforcement already exists (groups 1–3); what makes it a coherent system is
that the framework's own guidance stops telling the video agent to do the one
thing the tool boundary now refuses — read the brain. Each rewrite is the same
rule restated in the right file: the video agent consults (T0 scout → write the
declaration → spawn the decider for every craft question → execute, never
derive), the decider reads (scout first, then domain-first navigation), the
skill and procedures document the protocol, and the judges check the work
against the mental model that actually governed the decision — the declared
domain brain when present, the framework brain otherwise. Nothing about the
lifecycle or the tooling changes; only the words that direct who reads what.