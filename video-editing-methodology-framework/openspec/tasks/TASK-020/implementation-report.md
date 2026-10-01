# TASK-020 Implementation Report — Domain-specific precedence: consult the current workspace's own intent layer, domain wins on conflict

## Status

Complete. The framework now discovers a workspace's declared intent layer from
the current working directory (never a fixed workspace path), the decision
sub-agent navigates the declared domain brain FIRST, the acting agent and skill
route judgment through that navigation, the PDP resolves `informed_by` against
a declared domain brain as a second resolution source, and the mechanism is
proven deterministically on a fixture workspace under `/tmp/opencode/task020/`.

## Mechanism note

This job is a few coherent artifacts (a working procedure, three process
wiring edits, one plugin change with a mirror-step, one proof). It was **not
delegated in chunks** — the work fit a single coordinated session, so the
tiny-chunk procedure and its 50% checkpoint (TASK-017) did not fire. The
executed proof uses a sub-agent dispatch; that single dispatch is not a
chunked-corpus job, and the fixture it runs on is tiny by design.

## What changed

1. **NEW `openspec/working-procedures/domain-precedence.md`** — the operational
   rules in plain words:
   - **The precedence rule**: the current workspace's rules / skills / mental
     model have higher specificity than the framework's generic mental model.
     On conflict the **domain rule wins** and the decision document says so, in
     the explicit form "Domain rule X wins over framework pattern Y because …".
     When both say the same, **consult both and execute** (cite both).
   - **Discovery**: a workspace declares its own intent layer in
     `.opencode/domain-brain.json` at its own root, paths relative to that
     workspace. The gate finds it from `process.cwd()`; the sub-agent from the
     workspace named in its dispatch. No declaration present → the framework
     brain is the only brain (unchanged).
   - **Never hardcode**: one subsection — the framework's own intent layer is
     hardcoded because it IS the framework; a consumer workspace's brain is
     discovered, never imported; no concrete workspace name or path appears in
     the framework's artifacts.
   - **What the record must say**: the decision document carries the domain
     elements consulted (named + cited), plus the explicit "Domain rule X wins
     over framework pattern Y because …" line when the domain won.
   - A precedence table (domain layer vs framework layer) and a Related section.

2. **`.opencode/agent/decision-subagent.md` — navigate the workspace's brain
   first.** The navigation section now leads with the **workspace's declared
   domain brain** (`.opencode/domain-brain.json` at the root of the workspace
   named in the dispatch; navigate domain mental model → domain rules → domain
   skills), then the framework brain (mental model → ontology → knowledge base)
   as the generic layer that fills gaps the domain does not cover. The reason
   step says the domain layer is the authority on anything the domain covers.
   The decision-document template gains two fields: **Domain consulted**
   (domain elements named + cited) and **Precedence** (explicit
   "Domain rule X wins over framework pattern Y because …" when the domain won;
   "both cited" when they agree; "framework brain fills the gap" when the
   domain has no rule). If the workspace has no declaration, framework-brain-only
   behavior is unchanged.

3. **`.opencode/agent/video-editing-agent.md` — the acting agent checks the
   workspace brain.** In the "Craft judgment is consulted, not done" block:
   if the current workspace declares its own intent layer
   (`.opencode/domain-brain.json`), the consulted decision comes from the
   domain-first navigation and the domain rule wins on conflict (referencing
   `openspec/working-procedures/domain-precedence.md`). The Declare step now
   says domain citations may appear in `informed_by` when the sub-agent cited
   the workspace's domain brain (the PDP resolves them against the
   declaration). The lifecycle is unchanged.

4. **`.opencode/skills/video-editing/SKILL.md` — process-only wiring.** In the
   Declare step's "Consult, don't decide" block, one process-only addition: the
   sub-agent navigates the current workspace's declared domain brain first when
   one exists (`.opencode/domain-brain.json` at that workspace's root), then the
   framework brain, and the domain rule wins on conflict (referencing the new
   process). No craft content added — verified by diff against the committed
   version (all hunk changes are wiring language).

5. **The PDP now resolves domain citations — the decision gate changed.**
   `brainResolves` in the **loaded** plugin
   (`~/.config/opencode/plugins/decision-gate.ts`), which the PDP's
   referential check calls (line 376), gains a second resolution source:
   - New `declaredDomainBrainDirs()` reads `.opencode/domain-brain.json` from
     `process.cwd()` (the same current-directory source the gate already uses
     for its per-project state via `statePath()`), takes its declared
     `mental_model` arrays, and resolves each as a path relative to the cwd.
     Absent or malformed declaration → `null` (framework-only, unchanged).
   - `brainResolves` now checks, for each entry, BOTH the framework dirs
     (`FRAMEWORK_ROOT/methodology/intent/{mental-model,ontology,knowledge-base}`)
     AND the declared domain mental-model dirs, with the same resolution style
     (file exists, or the id appears in a `.md` under the dir via `grepBrain`).
     Resolution succeeds in EITHER brain. No declaration → exactly today's
     behavior.
   - **The repo copy `plugins/decision-gate.ts` is the MIRROR**: the change was
     made in the GLOBAL copy first, then mirrored byte-identically into the repo
     copy. Verified by diff: the two files are identical apart from the repo
     copy's MIRROR header comment (allowed to differ) — global line ≥4 equals
     repo line ≥11.
   - Work is from `process.cwd()`, never a fixed workspace path. No concrete
     workspace name appears anywhere in either plugin file.

6. **Executed proof — end-to-end on a fixture workspace** (never
   shorts-studio), under `/tmp/opencode/task020/`:
   - **`fixture-workspace/`** — a fixture workspace with its own
     `.opencode/domain-brain.json` declaring `mental_model: ["domain-brain"]`,
     `rules: ["domain-rules/AGENTS.md"]`, `skills: ["domain-skills"]` (paths
     relative to the fixture root), plus a real small domain brain: a domain
     mental model with domain-style ids distinct from the framework's pattern
     ids (DEC-1..3 decision spine, CUE-1..3 cues, STRAT-1..3 strategies,
     JC-1..3 judgment criteria), a domain rules file (AGENTS.md), and domain
     skills. All paths relative to the fixture root, as the declaration
     mechanism requires.
   - **`gate-check.js`** (+ `gate-check-runtime.ts`) — the deterministic gate
     check. It extracts the REAL `declaredDomainBrainDirs`, `grepBrain`, and
     `brainResolves` functions verbatim from the actual loaded plugin file
     (`~/.config/opencode/plugins/decision-gate.ts`), reassembles them in a
     small TypeScript runtime importing nothing but `node:fs`, and runs with
     `node --experimental-strip-types`. Output:
       - `PASS (a) no declaration: framework ids resolve, domain ids do not`
       - `PASS (b) fixture declaration: framework ids resolve, domain ids resolve`
       - `PASS (c) mixed citations (DEC-1, P001, CUE-3, V002) resolve together`
     `GATE CHECK: ALL PASS`.
   - **`decision-document-fixture-dec013.txt`** — a REAL sub-agent dispatch on
     the dec-013 observation and question (the same real clip_1 / scream
     segment 247.0–249.0 / v6 rejection facts used in TASK-019), with the
     fixture workspace named and the decision-sub-agent's (updated) definition
     as the dispatch contract. The returned document:
       - **Domain consulted** cites the fixture's domain elements with real
         locations: DEC-1..3 (`domain-brain/mental-model.md:10-21`), CUE-1..3
         (`:23-34`), STRAT-1..3 (`:36-47`), JC-1..3 (`:49-58`), rules
         (`domain-rules/AGENTS.md:7-14`), skills (`domain-skills/skills.md`).
         Spot-checked against the fixture files — every cited element exists at
         the cited lines.
       - **Decision** follows the observation facts: direct-switch gray
         saturate→0.35 on the replay node only, ramp dropped, three freeze-zoom
         beats in eye-trace order each with own boom + label, zoom reset 1.0 on
         exit, stop conditions stated as named invariants.
       - **Brain elements** carry BOTH domain citations (first) and framework
         citations that agree or fill gaps (P001, P002, T001, TC003, TC076,
         V002, V026, V030, TC040, TC042, ontology concepts) — every framework
         citation spot-checked to a real heading at the cited file:line.
       - **Precedence** records the rule: "Domain wins where authority overlaps
         the cut: CUE-3/STRAT-2 … and STRAT-1 … override any generic technique
         advice …"; "Both agree (cited both): emotion-first ordering
         (DEC-1 ↔ P001/T001) …"; "Framework fills the gaps the domain is
         silent on: …". The domain consulted first, the domain won where it has
         a rule, both cited where they agree — exactly B3's requirement, in the
         record.
       - **Contradictions found**: none hard, with two trade-offs held
         (matching the decision-sub-agent's shape).

## Benchmarks B1–B6

- **B1 — zero hardcoded workspace anywhere.** `grep -in` for concrete workspace
  names/paths (`shorts-studio`, `diffusion-studio`, `task020`, `fixture-workspace`,
  `/tmp/opencode`) across `.opencode/agent/decision-subagent.md`,
  `.opencode/agent/video-editing-agent.md`, `.opencode/skills/video-editing/SKILL.md`,
  `openspec/working-procedures/domain-precedence.md`, `plugins/decision-gate.ts`,
  AND the loaded `~/.config/opencode/plugins/decision-gate.ts` returns **zero**
  matches in all six. (One pre-existing comment in the plugin naming
  shorts-studio/diffusion-studio as examples of consumer projects was rewritten
  to "any consumer project" as part of this task's gate change — B1 required
  the plugin to grep clean.) The fixture lives under `/tmp` and appears only in
  the proof files under `/tmp/opencode/task020/` and in this TASK-020 report,
  which B1 explicitly excepts.
- **B2 — domain-first navigation.** The decision sub-agent's navigation section
  leads with the workspace's declared domain brain (mental model → rules →
  skills), then the framework brain. The executed proof's returned document
  opens with "Domain consulted:" and cites domain elements — the real dispatch
  navigated the fixture's declared domain brain first.
- **B3 — record says so.** The procedure, the sub-agent definition, and the
  executed proof's returned document each carry the explicit wins/agrees
  language: "Domain rule X wins over framework pattern Y because …" (shown as
  "CUE-3/STRAT-2 … and STRAT-1 … override any generic technique advice …"),
  "both cited" when they agree, "framework fills the gaps" when the domain is
  silent.
- **B4 — absent declaration = unchanged, present = accepted.** The gate-check
  script runs the REAL `brainResolves` from the loaded plugin and PASSes both
  assertions (a) framework ids resolve and domain ids do not with no
  declaration, (b) domain ids resolve with the fixture declaration (and
  framework ids still resolve). The plugin identity check shows only the
  MIRROR-header difference between global and repo copies.
- **B5 — executed proof is real.** Fixture workspace with its own declaration
  and real domain brain under `/tmp/opencode/task020/fixture-workspace/`; a
  gate check that loads actual plugin logic and prints PASS; a real sub-agent
  dispatch with a real returned decision document saved under
  `/tmp/opencode/task020/`. All citations spot-checked to real content.
- **B6 — plain language.** The procedure, agent files, skill wiring, and report
  use the framework's terms correctly (declare / PDP / act / evaluate / close;
  mental model / ontology / knowledge base; informed_by; precedence) and read
  as explanation to a smart newcomer.

## Scope held

Changed: the new `openspec/working-procedures/domain-precedence.md`,
`.opencode/agent/decision-subagent.md`, `.opencode/agent/video-editing-agent.md`
(process section), `.opencode/skills/video-editing/SKILL.md` (process-only
wiring), the decision gate — GLOBAL copy first
(`~/.config/opencode/plugins/decision-gate.ts`), then the repo mirror
(`plugins/decision-gate.ts`) byte-identically — and TASK-020 evidence.
The shorts-studio workspace was NOT touched (proof ran on the fixture; reads of
the dec-013 observation facts were from existing files, no new files written
there). No spec, no ontology, no framework mental model, no tool, no other
working procedure, no judge step, no earlier built artifact changed. The
registry entry `DOMAIN-SPECIFIC PRECEDENCE` remains UNCHECKED — ticking is the
architect's moment-three work, not the builder's.

## Notes / open items for the owner

- The determinism of the gate check is real: it reads the LIVE loaded plugin
  file, extracts the three resolution functions intact (the extractor walks
  parameter-list parens, skips the return type, and cuts at the matching body
  brace — so object return types like `{ ok: boolean; missing: string[] }` do
  not break it), and runs them as-is with only `node:fs` imported. A future
  change to `brainResolves` would surface in this check, by construction.
- The sub-agent's returned document cites several framework patterns the fixture
  domain is silent on (TC003 timing, TC076 validate-before-render, V026/V030
  verification, TC040/TC042) — this is the intended division: domain as
  authority on the cut, framework filling the verification/time-calibration
  gaps.
- Pre-existing workspace changes not part of this task (from `git status`):
  `TASK-019/` evidence and `framework-repomix-nokb.txt` (untracked). None were
  altered here beyond this task's own scope.