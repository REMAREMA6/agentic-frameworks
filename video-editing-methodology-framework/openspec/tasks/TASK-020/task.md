# TASK-020 — Domain-specific precedence: consult the current workspace's own intent layer, domain wins on conflict

## What and why

The owner's rule (2026-09-17): when the agent works in a different workspace
(project), it must check that domain's rules, skills, and mental model. Those
have **higher specificity** than the framework's generic ("generating
technique") mental model. On conflict the domain-specific one takes precedence;
when both say the same, consult both and execute.

**The hard rule on hardcoding (owner, emphatic):** the framework's own intent
layer is hardcoded because it IS the framework — that is fine. The intent layer
of the workspace the agent is currently working on must **never** be hardcoded
into the framework. The agent will work in different workspaces; baking in
one workspace's paths would lock the agent to that workspace forever. The
workspace's brain must be **discovered from the workspace itself** (the
directory the agent is currently working in), declared by that workspace, for
any workspace. `shorts-studio` appears nowhere in the framework's agent files,
skill, working procedure, or plugin — except as a read-only source in the
proof report (TASK-018/019 already prove reads are fine; writes there are not
this task's business).

**Evidence the rule responds to (shorts-studio, real):**
- The workspace has its own domain brain —
  `ranking/production/mental-model/mental-model.md` — decision spine DEC-1..5,
  11 cues (CUE-1..11), 22 strategies (STRAT-1..22), 9 judgment criteria
  (JC-1..9); plus its own rules (AGENTS.md) and domain skills
  (`ranking/production/skills/`).
- The PDP (`brainResolves` in `~/.config/opencode/plugins/decision-gate.ts`)
  only resolves `informed_by` against
  `FRAMEWORK_ROOT/methodology/intent/` — dec-013's informed_by
  (TC005/TC004/P001/V002) resolves to framework pattern IDs, never the domain
  model. The more specific domain judgment (CVM rules, freeze-zoom rules) is
  not consulted by the gate at all.
- Consequence: a declaration citing domain elements (e.g. `DEC-1`, `CUE-3`,
  `STRAT-15`, `JC-5`) would be REJECTED by the PDP as
  "uninformed entries do not resolve in the brain" — so the record can never
  carry the domain judgment, and the domain brain effectively does not exist
  to the gate.

## Design: discovery, not hardcoding

The gate already knows the current workspace dynamically:
`statePath()` = `${process.cwd()}/.opencode/decision-gate/state.json` (line
96–102). The same `process.cwd()` feeds the subagent classification (line
203–204). Domain-brain discovery uses exactly this: **a workspace declares its
own intent layer in a file at its own root; the framework reads that file from
the current working directory.** No framework artifact names any concrete
workspace.

What a workspace declaration looks like (the mechanism, not the only content —
any workspace declares its own): a small JSON file at the workspace root,
`.opencode/domain-brain.json`, whose paths are **relative to that workspace**:

```json
{
  "mental_model": ["<relative path to the domain mental model dir>"],
  "rules": ["<relative path to domain rules files, e.g. AGENTS.md>"],
  "skills": ["<relative path to domain skills dir>"]
}
```

No declaration present → today's exact behavior (framework-only resolution).
Declaration present → the framework consults it and the PDP can resolve
against it. Each workspace owns its declaration; the framework never knows any
workspace's name.

## What to change

**1. NEW working procedure `openspec/working-procedures/domain-precedence.md`**
— the operational rules in plain words:

- **The precedence rule**: the current workspace's rules/skills/mental model
  have higher specificity than the framework's generic mental model. On
  conflict, the **domain rule wins** and the decision document says so. When
  both say the same, **consult both and execute** (cite both in the decision
  document).
- **Discovery**: how a workspace declares its own intent layer
  (`.opencode/domain-brain.json`, paths relative to the workspace root);
  how the agent finds it (from the directory it is working in — `process.cwd()`
  for the gate, the named workspace in the dispatch for the sub-agent); and
  that absent a declaration the framework brain is the only brain (unchanged
  behavior).
- **Never hardcode**: one subsection stating the framework must never name a
  concrete workspace path in its definitions or plugin; a workspace's brain is
  discovered, never imported into the framework.
- **What the record must say**: the decision document carries the domain
  elements consulted (named + cited), and when the domain won over a framework
  pattern it says so explicitly ("Domain rule X wins over framework pattern Y
  because the domain is specific to this workspace").

**2. `.opencode/agent/decision-subagent.md` — navigate the workspace's brain
first.** When the dispatch names a workspace (TASK-019 already passes it), the
sub-agent:

- Reads that workspace's declaration (`.opencode/domain-brain.json`) if it
  exists; navigates the declared **domain mental model / rules / skills
  first**, then the framework brain (mental model → ontology → knowledge base)
  as the generic layer.
- Reasons with the **domain layer as the authority** on anything the domain
  covers; the framework brain fills gaps the domain does not cover.
- Returns the decision document with **both** kinds of citations: the domain
  elements (e.g. `DEC-1`, `CUE-3`) named + cited so they can feed
  `informed_by`, and the framework elements that agree or were used. When the
  domain won a conflict, the document records it ("Domain consulted: … Domain
  rule X wins over framework pattern Y because …").
- If the workspace has no declaration, behavior is unchanged from TASK-019
  (framework brain only).

**3. `.opencode/agent/video-editing-agent.md` — the acting agent checks the
workspace brain.** In the process section (the "Craft judgment is consulted,
not done" block from TASK-019): before declaring, note whether the current
workspace declares its own intent layer; when it does, the consulted decision
must come from the domain-first navigation (item 2) and the declaration's
`informed_by` may carry domain citations. The lifecycle is unchanged.

**4. `.opencode/skills/video-editing/SKILL.md` — process-only wiring.** In the
declare/Plan steps, one line: the decision sub-agent navigates the current
workspace's declared domain brain first when one exists, and the domain rule
wins on conflict. No craft content.

**5. The PDP must resolve domain citations — change the decision gate.**
`brainResolves` (decision-gate.ts:126–165) gains a second resolution source:
when the **current working directory** declares `.opencode/domain-brain.json`,
its declared `mental_model` dirs are checked the same way the framework dirs
are (file exists, or the id appears in a `.md` under the dir) — IN ADDITION to
`FRAMEWORK_ROOT/methodology/intent/`. Absent declaration → exactly today's
behavior. Resolution succeeds if the entry resolves in EITHER the framework
brain OR the domain brain; the PDP accepts domain citations; the record carries
them. Work from `process.cwd()`, never a fixed workspace path. The repo copy
`plugins/decision-gate.ts` is a MIRROR (per its header: "Change the GLOBAL
copy first, then mirror it here") — change `~/.config/opencode/plugins/decision-gate.ts`
first, mirror byte-identically into the repo copy.

**6. One executed proof.** In the implementation report, show the mechanism
works end-to-end on a **fixture workspace** under `/tmp/opencode/task020/`
(never shorts-studio):

- a fixture workspace with its own `.opencode/domain-brain.json` declaring its
  own small domain brain (a real mental-model doc with real domain ids, e.g.
  DEC/CUE/STRAT/JC-style ids, distinct from framework pattern ids);
- a **deterministic gate check**: a node script that loads the real changed
  `brainResolves` logic (from the actual plugin file) and asserts — with no
  declaration, framework ids resolve and domain ids do not; with the fixture
  declaration present, domain ids resolve too;
- a **real sub-agent dispatch** on the dec-013 observation and question with
  the fixture workspace named: the returned decision document cites the
  fixture's domain elements AND framework elements that agree, and records the
  precedence (domain consulted first; where the domain has a rule the domain
  wins; where both agree, both cited) — saved under `/tmp/opencode/task020/`,
  not fictional.

## Benchmarks

- **B1** — After this change, when someone greps the framework's agent files,
  skill, working procedure, and plugin for any concrete workspace name or
  workspace path, there are **zero** matches (proof/report content under
  `/tmp` and TASK-020 report files excepted — a report reader may mention the
  fixture). The workspace brain is discovered from the current directory, never
  hardcoded.
- **B2** — After this change, when the agent works in a workspace that declares
  its own domain brain, the decision sub-agent navigates that declared
  domain brain FIRST (mental model / rules / skills), then the framework brain;
  a decision document from that consult cites domain elements.
- **B3** — After this change, when the domain and the framework conflict, the
  decision document says the domain rule wins (and why), and when they agree it
  cites both — the record says so.
- **B4** — After this change, when a declaration is absent, the PDP behaves
  exactly as today (framework-only resolution); when the current workspace
  declares a domain brain, the PDP accepts `informed_by` entries that resolve
  against the domain brain. Proven by the deterministic gate check in the
  report.
- **B5** — After this change, the executed proof is real: fixture workspace,
  real gate check against the actual plugin logic, real sub-agent dispatch with
  a real returned decision document under `/tmp/opencode/task020/`.
- **B6** — Plain language consistent with the framework's terms (declare / PDP /
  act / evaluate / close; mental model / ontology / knowledge base;
  informed_by; precedence).

## Scope

- Change: the new working procedure, the decision-sub-agent file, the
  acting-agent definition, the skill's process-only steps, the decision gate
  (global copy first, then the repo mirror), and TASK-020 evidence.
- Do NOT touch: the shorts-studio workspace (read-only at most — the proof must
  work from a fixture workspace under `/tmp`), the specs, the ontology/mental
  model of the framework, any tool, any other working procedure, the judges'
  evaluation step, any built artifact from earlier tasks.
- No concrete workspace name or path may appear in any framework artifact this
  task creates or changes (B1).
- The registry entry `DOMAIN-SPECIFIC PRECEDENCE` stays UNCHECKED until the
  work is confirmed in moment three.
- The tiny-chunk procedure and its 50% checkpoint (TASK-017, Step 2.5) apply
  if this job is delegated in chunks, per their own rules.

## Why this design (one paragraph for the reader)

The framework is a container: it houses the intent of editing and the
mechanical edges. The domain brain belongs to the workspace, not to the
framework. So the framework discovers it (the workspace declares it; the gate
and the sub-agent read it from the current directory) instead of importing it.
That keeps the framework usable in any workspace — shorts-studio today, some
other workspace tomorrow — without a single framework change per workspace.