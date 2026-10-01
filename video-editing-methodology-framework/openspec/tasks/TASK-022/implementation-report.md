# TASK-022 Implementation Report — Domain-brain declared block, part 1: the gate plugin (declared-brain resolver + hard block)

## Status

Complete. The loaded decision-gate plugin
(`~/.config/opencode/plugins/decision-gate.ts`) now reads each workspace's
declared brain from `.opencode/domain-brain.json` (`mental_model`, `ontology`,
`knowledge_base`) and **hard-blocks** every video-editing session tool call —
read, glob, grep, list, write, edit, or a `bash` command string — whose
arguments resolve into a declared brain path, in every lifecycle phase,
independent of decision tags. The declaration file itself stays readable and
writable in any phase (the T0 carve-out). The repo copy is mirrored
byte-identically apart from its MIRROR header. The mandated `tsc` command exits
0, and a deterministic proof under `/tmp/opencode/task022/` prints
`BLOCK CHECK: ALL PASS`.

## Mechanism note

This job is a small coherent artifact set: one plugin change (plus its
byte-mirror step) and one executed proof. It was **not delegated in chunks** —
the work fit a single coordinated session, so the tiny-chunk procedure and its
50% checkpoint (TASK-017) did not fire.

## What changed

1. **`loadDeclaredBrain(cwd)`** (loaded plugin, ~line 149) — reads
   `$cwd/.opencode/domain-brain.json`, collects the **three brain-part keys**
   `mental_model`, `ontology`, `knowledge_base`, resolves each entry with
   `path.resolve(cwd, entry)` to normalized absolute paths, dedupes. Missing /
   unparseable file or empty declaration → `[]` (no blocked paths — today's
   unblocked behavior). `rules` / `skills` keys are **NOT** collected: they are
   domain-navigation keys and are explicitly out of the block per the change's
   design.

2. **`resolveIntoDeclaredBrain(tool, args, declared)`** (loaded plugin, ~line
   200) — the matcher. Whole-component path match only: candidates are resolved
   with `path.resolve` and compared against the declared absolute paths by
   equality or `declaredPath + path.sep` prefix, so a look-alike
   (`domain-brain/mental-model-notes` next to `domain-brain/mental-model`) is
   never blocked. Covered tools and argument rules, per the change design:
   - `read` / `write` / `edit` → the `filePath` argument;
   - `list` → the `path` argument;
   - `glob` / `grep` → the `path` argument if given, **plus the static prefix
     of the `pattern`** before its first glob metacharacter
     (`methodology/intent/mental-model/` from
     `methodology/intent/mental-model/**/*.md` — helper
     `staticPrefixOfPattern`, ~line 171);
   - `bash` → the command string, blocked when it **contains** a declared brain
     path in absolute form or cwd-relative form, whole-component on both sides
     (helper `containsWholeComponent`, ~line 181: the match must be preceded and
     followed by a non-path-name character / end, so `not-domain-brain` and
     `mental-model-notes` do not match `domain-brain` / `mental-model`).
   - Blocked only when an **argument** resolves into a declared path — a bare
     `grep` with no `path` is never blocked (implicit search scope).
   - The declaration file itself (exactly
     `$cwd/.opencode/domain-brain.json`) is exempt for read and write: it is the
     block's own configuration, not brain content.

3. **Block wired into `tool.execute.before` (loaded plugin, ~line 685) — before
   the read-only early-return, video-editing sessions only.** For every governed
   call the declaration is re-read from `process.cwd()` and the matcher is run;
   a hit throws
   `DECISION-GATE: <tool> of declared brain path "<target>" blocked — the
   video-editing agent never reads or writes the brain; consult the decision
   sub-agent`. The check sits **before** the `GOVERNANCE_TOOLS` /
   `READ_ONLY_TOOLS` early-return and is not guarded by any `s.phase`
   condition, so it fires in EVERY phase (idle, decision_declared, approved,
   acting, evaluating), independent of decision tags. The T0 carve-out is a
   separate early-return immediately before it: `write` / `edit` targeting
   exactly `$cwd/.opencode/domain-brain.json` is permitted in any phase —
   including idle, before any decision cycle exists — so the discovery write
   that declares the brain works at entry. `task` is unchanged (the decider
   stays spawnable in any phase); `webfetch` / `websearch` are external and out
   of scope.

4. **PDP untouched.** `declaredDomainBrainDirs` (~line 131), `brainResolves`
   (~line 249), `grepBrain`, and every `decide_*` tool are byte-for-byte
   unchanged. `git diff --stat` on the repo mirror is pure addition (129 added
   lines) plus the single import line made wider (`dirname` →
   `dirname, isAbsolute, relative, resolve, sep`); the diff contains no line
   touching either PDP function.

5. **Mirror discipline.** The GLOBAL copy was changed first, then mirrored into
   `plugins/decision-gate.ts`. `diff ~/.config/opencode/plugins/decision-gate.ts
   plugins/decision-gate.ts` shows ONLY the MIRROR header comment block (the
   repo copy's 7 extra header lines) and nothing else.

## Benchmarks B1–B7

- **B1 — block fires on declared paths in every phase, every covered tool.** The
  deterministic proof's case (b) asserts the matcher returns true (blocked) for
  `read` (absolute + cwd-relative `filePath`), `glob` (`path` arg and
  pattern static prefix), `grep` (`path` arg, relative path arg, and a pattern
  static prefix), `list`, `write`, `edit`, and `bash` command strings in both
  the absolute form (`cat /tmp/…/fixture-workspace/domain-brain/…`) and the
  cwd-relative form (`cat domain-brain/knowledge-base/x.md`). The block sits
  before the read-only early-return in `tool.execute.before` with no phase
  guard, so it applies in every phase regardless of approval.
- **B2 — the declaration file is permitted in any phase.** The matcher exempts
  exactly `$cwd/.opencode/domain-brain.json` (case (c): read and write both
  pass, absolute and relative forms), and the hook's T0 carve-out lets
  `write` / `edit` of that exact file through in ANY phase — idle included — so
  the discovery write happens before any decision cycle exists.
- **B3 — dynamic, by declaration, never hardcoded.** The blocked set comes
  solely from `loadDeclaredBrain(process.cwd())`, re-read on every governed
  call (an edited declaration takes effect on the next call). Grep for a
  concrete consumer workspace name (`shorts-studio`) across both plugin copies
  returns **zero** matches. The only absolute path constant remains the
  plugin's pre-existing `FRAMEWORK_ROOT` (the framework itself).
- **B4 — no declaration = unblocked, PDP behaves exactly as before.** Case (a):
  with no declaration the matcher returns false for every tool. Case (f)
  re-runs the TASK-020 assertions against the unchanged `brainResolves`
  (framework ids resolve, domain ids do not, with no declaration; domain ids
  resolve too with the fixture declaration; mixed citations resolve together).
  Nothing about declaring / approving / acting / evaluating changed.
- **B5 — rules/skills and look-alikes are not blocked.** Case (d): the fixture
  declares `rules: ["domain-rules/AGENTS.md"]` and
  `skills: ["domain-skills"]`; reads / glob / bash on those paths are NOT
  blocked. Case (e): `domain-brain/mental-model-notes` (a whole-component
  sibling of the declared `…/mental-model`) is NOT blocked for read, grep, or
  bash — only whole-path-component matches refuse.
- **B6 — tsc passes; mirror parity.** From the repo root,
  `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution
  bundler plugins/decision-gate.ts` exits 0 with no output. (The repo root has
  no `node_modules`; I symlinked the gitignored `.opencode/node_modules`
  `@opencode-ai` and `@types` into the gitignored `node_modules/` so the
  mandated command resolves the plugin type and node types from the repo root
  — the same dependency store `.opencode/node_modules` already is. This adds no
  tracked files.) `diff` between the loaded copy and the repo mirror shows only
  the MIRROR header.
- **B7 — executed proof is real and prints ALL PASS.** `block-check.js`
  reads the LIVE loaded plugin
  (`~/.config/opencode/plugins/decision-gate.ts`), extracts
  `loadDeclaredBrain`, `staticPrefixOfPattern`, `containsWholeComponent`,
  `resolveIntoDeclaredBrain`, `declaredDomainBrainDirs`, `grepBrain`, and
  `brainResolves` **verbatim**, reassembles them in `block-check-runtime.ts`
  (imports only `node:fs` + `node:path`; the fixture constants), and runs with
  `node --experimental-strip-types`. Output for cases (a)–(f):
  `BLOCK CHECK: ALL PASS`. Fixture workspaces live under
  `/tmp/opencode/task022/` only — `fixture-workspace/` (a real declaration
  declaring the three brain parts + rules/skills, with real domain-brain files
  whose domain ids DEC-1 / CUE-3 / STRAT-1 / JC-2 feed case (f)) and
  `no-declaration/`.

## Scope held

Changed: the loaded plugin (`~/.config/opencode/plugins/decision-gate.ts`), the
repo mirror (`plugins/decision-gate.ts`) byte-identically apart from its MIRROR
header, and TASK-022 evidence under `/tmp/opencode/task022/`. NOT touched: the
decision-sub-agent files, the video-editing-agent file, the skill, working
procedures, judge files, specs, the framework's own `.opencode/domain-brain.json`
(confirmed absent — task group 2 owns it), any tool, the PDP / `decide_*`
behavior, the change's own `tasks.md` checkboxes, or any earlier artifact. The
registry entry `DOMAIN-BRAIN DECLARED BLOCK` and the change's tasks.md boxes
stay UNCHECKED — ticking is moment-three work, not this group's.

## Notes / open items for the owner

- The proof is deterministic by construction: it runs the plugin's own function
  bodies (the extractor cuts at the matching body brace after the parameter
  list and return type), so a future change to the resolver or matcher would
  surface in the check.
- The global copy's `@types/node` is not resolvable from `~/.config/opencode`
  at typecheck time (that directory's `node_modules` lacks `@types`); the
  mandated typecheck targets the repo mirror, which is byte-identical apart
  from the header, and opencode loads the plugin through its own bundler. No
  further action needed.
- Pre-existing workspace changes not part of this task (from `git status`):
  the `openspec/changes/domain-brain-declared-block/` proposal, the TASK-022
  task/testing files, the `openspec/tasks-registry.md` registry additions
  (entries still unchecked), and the untracked `framework-repomix-nokb.txt`.
  None were altered by this task beyond its own scope.
- Group 2 (framework `.opencode/domain-brain.json`) will make the framework
  workspace itself block `methodology/intent/**` through this same dynamic
  mechanism; until then the framework brain resolves reads but the mechanism
  is complete and proven on the fixture.