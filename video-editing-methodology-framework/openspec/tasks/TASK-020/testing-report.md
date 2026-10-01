# TASK-020 Testing Report — Domain-specific precedence: consult the current workspace's own intent layer, domain wins on conflict

Independent tester session. Did NOT build TASK-020; verified from files and evidence only.
Evidence log: `.saa/evidence/TASK-020-testing-evidence.md`.

## Verdict: ALL C1–C7 PASS — the change matches the task

### C1 — No hardcoded workspace anywhere in the framework — PASS
Grep for concrete workspace names/paths across the six framework artifacts:

| File | `shorts-studio` / `diffusion-studio` / consumer paths | `/tmp/opencode` / `fixture` / `task020` |
|---|---|---|
| `.opencode/agent/decision-subagent.md` | 0 matches | 0 matches |
| `.opencode/agent/video-editing-agent.md` | 0 matches | 0 matches |
| `.opencode/skills/video-editing/SKILL.md` | 0 matches | 0 matches |
| `openspec/working-procedures/domain-precedence.md` | 0 matches | 0 matches |
| `plugins/decision-gate.ts` (repo mirror) | 0 matches | 0 matches |
| `~/.config/opencode/plugins/decision-gate.ts` (loaded) | 0 matches | 0 matches |

The only absolute path appearing is the framework's own root
(`/home/lordwhitefire/video-editing-methodology-framework/...` = `FRAMEWORK_ROOT`) —
explicitly permitted ("the framework's own intent layer is hardcoded because it IS
the framework"). Task/report files under `openspec/tasks/TASK-020/` and proof files
under `/tmp/opencode/task020/` are excepted by the task. A pre-existing plugin
comment naming shorts-studio/diffusion-studio as consumer examples was rewritten to
"any consumer project" (required for this check; disclosed in the report).

### C2 — The discovery mechanism exists and is generic — PASS
- `openspec/working-procedures/domain-precedence.md` (90 lines):
  - Discovery (lines 26–51): `.opencode/domain-brain.json` at the workspace root,
    paths relative to that workspace; the gate finds it from `process.cwd()` (lines
    41–42), the sub-agent from the workspace named in its dispatch (line 43); absent
    a declaration → framework brain is the only brain (lines 45–48).
  - "Never hardcode" rule in plain words (lines 53–63): framework's own layer is
    hardcoded (fine); a workspace's brain is "discovered from the workspace itself —
    the directory the agent is working in — declared by that workspace, for any
    workspace."
- `.opencode/agent/decision-subagent.md` navigation (diff): step 1 now reads "Navigate
  the workspace's declared domain brain FIRST, then the framework brain" — reads the
  workspace's `.opencode/domain-brain.json`, navigates declared domain mental model →
  rules → skills, then the framework brain as the generic layer; "If the named
  workspace has no declaration, use only the framework brain (unchanged)."

### C3 — Precedence: domain wins on conflict, both cited when they agree — PASS
- Precedence rule in procedure lines 13–24: "On conflict, the domain rule wins — and
  the decision document says so explicitly: 'Domain rule X wins over framework pattern
  Y because the domain is specific to this workspace.'" / "When both say the same,
  consult both and execute — cite both."
- Sub-agent's decision-document template (decision-subagent.md diff) gains two fields:
  **Domain consulted** (each named + cited) and **Precedence** ("Domain rule X wins
  over framework pattern Y because …" / "both cited" / "framework brain fills the
  gap").
- `video-editing-agent.md` (Craft-judgment block): "If the current workspace declares
  its own intent layer (a `.opencode/domain-brain.json` at that workspace's root), the
  consulted decision comes from the domain-first navigation … and the domain rule wins
  on conflict"; Declare step: "those domain citations may appear in `informed_by` too
  (the PDP resolves them against the workspace's declaration)."
- `SKILL.md` diff (`git diff HEAD`): one wiring hunk in the Declare step — "The
  sub-agent navigates the current workspace's declared domain brain first when one
  exists … and the domain rule wins on conflict (process …domain-precedence.md)". No
  craft content added.

### C4 — The PDP resolves domain citations; absent declaration = unchanged — PASS
- `brainResolves` in the **loaded** plugin (`~/.config/opencode/plugins/decision-gate.ts`,
  function at lines 139–171): new `declaredDomainBrainDirs()` (lines 127–138) reads
  `${process.cwd()}/.opencode/domain-brain.json`, takes the declared `mental_model`
  array, resolves each dir relative to `process.cwd()`; any error → `null`. `brainResolves`
  now checks, for each `informed_by` entry, BOTH the framework dirs
  (`FRAMEWORK_ROOT/methodology/intent/{mental-model,ontology,knowledge-base}`) and the
  declared domain dirs, with the same resolution style (`existsSync` file/dir, then
  `grepBrain` id-in-`.md`). Resolution succeeds in EITHER brain. Absent declaration →
  `domainDirs ?? []` is empty → exactly today's behavior. Works from `process.cwd()`,
  never a fixed workspace path (only `FRAMEWORK_ROOT`, the framework's own).
- Repo mirror `plugins/decision-gate.ts` vs loaded copy: `diff` shows ONLY the MIRROR
  header comment (repo lines 4–10); code-identity check (`diff tail -n +11 repo
  < tail -n +4 global`) → **IDENTICAL (code)**.
- Deterministic gate check: `node /tmp/opencode/task020/gate-check.js` loads the REAL
  loaded plugin file, extracts `declaredDomainBrainDirs`/`grepBrain`/`brainResolves`
  verbatim, reassembles them in a runtime that imports only `node:fs`, and runs with
  `node --experimental-strip-types`. Output (exit 0):
  ```
  PASS (a) no declaration: framework ids resolve, domain ids do not (missing: ["DEC-1","CUE-3","STRAT-1","JC-2"])
  PASS (b) fixture declaration: framework ids resolve, domain ids resolve (missing: [])
  PASS (c) mixed citations (DEC-1, P001, CUE-3, V002) resolve together
  GATE CHECK: ALL PASS
  ```

### C5 — The executed proof is real, not fictional — PASS
- Fixture workspace `/tmp/opencode/task020/fixture-workspace/`:
  - `.opencode/domain-brain.json` declares `mental_model: ["domain-brain"]`,
    `rules: ["domain-rules/AGENTS.md"]`, `skills: ["domain-skills"]` — all relative
    to the fixture root.
  - Real domain brain `domain-brain/mental-model.md` (64 lines): DEC-1..3 (11–21),
    CUE-1..3 (23–34), STRAT-1..3 (36–47), JC-1..3 (49–58) — domain-style ids distinct
    from framework pattern ids; `domain-rules/AGENTS.md` (14 lines, precedence rules);
    `domain-skills/skills.md` (Reaction-moment assembly, Replay-state grading — lines
    7–12).
- Real sub-agent dispatch: `decision-document-fixture-dec013.txt` (122 lines, real
  dispatch 2026-09-17) on the dec-013 observation/question with the fixture named:
  - Domain consulted: fixture mental model / AGENTS.md:7-14 / skills.md:7-12 — cited
    with file + line ranges.
  - Decision follows the observation: replay node 247.0–249.0 at 0.75x, saturate→0.35
    hard step on the replay node only, ramp deleted, three freeze-zoom beats in
    eye-trace order with own boom + label and zoom reset to 1.0 on exit, stop
    conditions as named mechanical invariants.
  - Brain elements: domain citations FIRST (DEC-1..3, CUE-1..3, STRAT-1..3, JC-2/3,
    AGENTS.md, skills.md) + framework citations that agree/fill gaps (P001/P002/T001,
    TC003, TC076, V002, V026/V030, TC040/TC042, ontology).
  - Precedence section (lines 102–113): "Domain wins where authority overlaps the
    cut: CUE-3/STRAT-2 … and STRAT-1 … override any generic technique advice";
    "Both agree (cited both): emotion-first ordering (DEC-1 ↔ P001/T001) …";
    "Framework fills the gaps the domain is silent on: …". Exactly B3.
  - Contradictions: none hard; two trade-offs held.
- Citation spot-checks (tester-verified, all resolve to real content at the cited
  lines): fixture mental-model DEC/CUE/STRAT/JC + AGENTS + skills; framework P001
  (priorities.md:11-16), P002 (priorities.md:20-25), TC003 (technique-choice.md:29-36),
  TC076 (technique-choice.md:641-647), V002 (validation-thinking.md:19-24), V026
  (validation-thinking.md:211-217), V030 (validation-thinking.md:243-248), TC040
  (technique-choice.md:362-368), TC042 (technique-choice.md:371-377). Every heading
  matches the cited id at the cited range.
- The mechanism is proven on the fixture, not on a hardcoded workspace. The dec-013
  observation facts are read-only source (as in TASK-018/019).

### C6 — Scope stayed where the task said — PASS
- `git status --short` shows only scoped paths:
  ```
   M .opencode/agent/decision-subagent.md
   M .opencode/agent/video-editing-agent.md
   M .opencode/skills/video-editing/SKILL.md
   M plugins/decision-gate.ts
  ?? openspec/tasks/TASK-020/
  ?? openspec/working-procedures/domain-precedence.md
  ?? framework-repomix-nokb.txt   (pre-existing untracked, unrelated)
  ```
- Plugin change confined to the resolution logic: `git diff HEAD -- plugins/decision-gate.ts`
  has two hunks — (1) the comment rewrite removing concrete consumer example names
  (required by C1/B1), (2) `declaredDomainBrainDirs()` + `brainResolves` second
  resolution source. Nothing else. Loaded copy identical to repo mirror apart from the
  header (verified). The required two hunks affect only header comment + brainResolves
  area functionality.
- shorts-studio NOT modified: `git -C /home/lordwhitefire/shorts-studio status --short`
  shows no new files from this task; `find` for files modified in the TASK-020 build
  window (2026-09-17 07:24–09:33) returns **zero**; `rg` for `TASK-020|domain-brain`
  across shorts-studio returns **zero** fingerprints. The untracked `.opencode/` there
  is pre-existing (mtimes Aug 28 – Sep 16; `state.json` Sep 17 05:26, before the build).
- No spec, ontology, framework mental model, tool, other working procedure, judge step,
  or earlier built artifact changed.
- Registry entry `DOMAIN-SPECIFIC PRECEDENCE` at `openspec/tasks-registry.md:180` is
  still `- [ ]` UNCHECKED.

### C7 — Plain language — PASS
The procedure reads like an explanation to a smart newcomer ("a workspace's brain is
discovered from the workspace itself", the precedence rule in one sentence, the
never-hardcode rule stated simply). The sub-agent/agent/skill additions keep the same
tone. Framework terms used correctly throughout: declare / PDP / act / evaluate /
close; mental model; informed_by; precedence.

## Notes for the owner (non-failing)
- N1: Decision-document template typo — `.opencode/agent/decision-subagent.md:66` reads
  "domain mental model / rules / skills **a this workspace**" (should be "of this
  workspace"). Cosmetic; meaning is clear from context.
- N2: The plugin's consumer-comment rewrite (removing "shorts-studio, diffusion-studio"
  examples) is a functional-scope change only in the sense that C1/B1 demanded it; the
  report discloses it explicitly. No behavior change outside `brainResolves`.
- N3: `declaredDomainBrainDirs` reads only the `mental_model` array from the
  declaration (rules/skills are for the sub-agent's navigation, not the PDP's
  resolution) — consistent with the task's design (item 5).
- N4: The proof dispatch ran against the decision-sub-agent's (updated) definition as
  the dispatch contract (consistent with TASK-019's note about new file-based agent
  resolution after opencode reload).

## Files used as evidence
- `.opencode/agent/decision-subagent.md` (lines 31–88; diff HEAD)
- `.opencode/agent/video-editing-agent.md` (lines 71–82; diff HEAD)
- `.opencode/skills/video-editing/SKILL.md` (diff HEAD, +6)
- `openspec/working-procedures/domain-precedence.md` (lines 1–90)
- `plugins/decision-gate.ts` (diff HEAD; lines 50–170)
- `~/.config/opencode/plugins/decision-gate.ts` (lines 120–200)
- `/tmp/opencode/task020/{gate-check.js, gate-check-runtime.ts}` + run output (ALL PASS, exit 0)
- `/tmp/opencode/task020/fixture-workspace/{.opencode/domain-brain.json, domain-brain/mental-model.md, domain-rules/AGENTS.md, domain-skills/skills.md}`
- `/tmp/opencode/task020/decision-document-fixture-dec013.txt` (lines 1–122)
- `openspec/tasks/TASK-020/implementation-report.md` (lines 1–220)
- `openspec/tasks-registry.md` (line 180)
- `git status --short`, `git diff HEAD`, `git log --oneline -5`, `diff` loaded vs mirror
- `find`/`rg` results on `/home/lordwhitefire/shorts-studio` (no writes, no fingerprints)