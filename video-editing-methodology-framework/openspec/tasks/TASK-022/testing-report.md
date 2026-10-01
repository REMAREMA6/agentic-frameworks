# TASK-022 Testing Report — Domain-brain declared block, part 1: the gate plugin (declared-brain resolver + hard block)

Tester: independent session (built: NOT by this session). Date: 2026-09-17.

## Verdict: ALL C1–C9 PASS — the change matches the task

## C1 — `loadDeclaredBrain` exists and reads the three brain parts — PASS

Loaded plugin `~/.config/opencode/plugins/decision-gate.ts`:

- Line 149: `function loadDeclaredBrain(cwd: string): string[]` — takes `cwd` (the hook passes `process.cwd()` at line 705), never a fixed path.
- Line 151: reads `readFileSync(\`${cwd}/.opencode/domain-brain.json\`, "utf8")`.
- Line 153: collects exactly `["mental_model", "ontology", "knowledge_base"]`.
- Line 158: resolves each entry with `resolve(cwd, item)` → normalized absolute path; dedupes (line 159).
- Lines 163–165: `catch { return [] }` — missing/unparseable file yields no blocked paths; empty declaration → `[]` (the `out` array stays empty).
- No `rules` / `skills` handling anywhere in the function (single key loop of the three brain parts only).

## C2 — `resolveIntoDeclaredBrain` matcher covers the six tools + bash — PASS

Loaded plugin `~/.config/opencode/plugins/decision-gate.ts` (lines 200–238):

- Line 203: covered tools exactly `read`, `write`, `edit`, `list`, `glob`, `grep`, `bash`; anything else → `false` (line 204).
- Lines 206–210 (`intoDeclared`): whole-component match — `abs === d || abs.startsWith(\`${d}${sep}\`)` on both sides resolved with `path.resolve` (call sites lines 224, 229, 232, 237); the exact declaration file `$cwd/.opencode/domain-brain.json` (line 206) is exempted inside the matcher (line 208).
- `read`/`write`/`edit` → `filePath` (lines 221–224); `list` → `path` (lines 226–229).
- `glob`/`grep` → `path` argument if given (lines 231–232), plus the `pattern` static prefix before the first glob metacharacter (`staticPrefixOfPattern`, lines 171–174; prefix check lines 234–237).
- `bash` → command string; blocked when it contains a declared path in absolute form or cwd-relative form, whole-component on both sides (`containsWholeComponent`, lines 181–185; bash branch lines 211–219). Pre/post non-path-name boundary so `mental-model-notes` never matches `mental-model`.
- Bare `grep` with no `path` (implicit search scope): line 231 requires a string `path`; a plain-text pattern (no glob metachar) resolves to `cwd/<pattern>`, which is not a declared path → not blocked. Confirmed by proof case (a)/(e) execution.
- The exemption for exactly `$cwd/.opencode/domain-brain.json` is inside the matcher (line 208), not bolted onto a phase check.

## C3 — The block fires before the read-only early-return, in every phase — PASS

Loaded plugin `tool.execute.before` (lines 685–739):

- Line 687: video-editing sessions only.
- Lines 692–699: T0 carve-out early-return (write/edit of the exact declaration file).
- Lines 701–710: the declared-brain block — `loadDeclaredBrain(process.cwd())` re-read on every governed call, `resolveIntoDeclaredBrain(...)` check, then `throw new Error(...)` — placed **BEFORE** the read-only early-return at line 712 (`if (GOVERNANCE_TOOLS.has(t) || READ_ONLY_TOOLS.has(t)) return`).
- Error text (line 708) starts with `DECISION-GATE:` and says the video-editing agent never reads or writes the brain and to consult the decision sub-agent.
- No `s.phase` condition and no decision-tag guard wraps the block (lines 701–710 reference no phase); it fires in every phase, idle through evaluating, regardless of approval.

## C4 — The declaration file is exempt (write included) — the T0 carve-out — PASS

- Matcher-level exemption for read AND write: `intoDeclared` returns `false` for `abs === declarationFile` (line 208) — applies to `read` (lines 221–224) and `write`/`edit` (same branch), so reads of the declaration file pass the matcher too.
- Hook-level carve-out (lines 697–699): `write`/`edit` targeting `resolve(cwd, ".opencode/domain-brain.json")` returns early before any phase check — works at `idle`, before any decision cycle exists.
- Both are inside matcher/block logic; neither is phase-gated.

## C5 — PDP untouched — `brainResolves` / `declaredDomainBrainDirs` unchanged — PASS

- `git diff HEAD -- plugins/decision-gate.ts` (framework repo): 128 insertions, 1 deletion (the one deletion is the import line `import { dirname } from "node:path"` widened to `dirname, isAbsolute, relative, resolve, sep`). All other changes are ADDITIONS: `loadDeclaredBrain`, `staticPrefixOfPattern`, `containsWholeComponent`, `resolveIntoDeclaredBrain`, `brainTarget`, and the hook wiring block.
- `declaredDomainBrainDirs` (line 131) and `brainResolves` (line 249) appear in the diff only as unchanged context lines — neither body is touched.
- Regression re-run: proof case (f) re-runs the TASK-020 assertions against the unchanged bodies and prints PASS (below).

## C6 — The executed proof is real and runs ALL PASS — PASS

- `/tmp/opencode/task022/block-check-runtime.ts` exists (251 lines) and embeds `loadDeclaredBrain`, `staticPrefixOfPattern`, `containsWholeComponent`, `resolveIntoDeclaredBrain`, `declaredDomainBrainDirs`, `grepBrain`, `brainResolves`; only difference from the plugin is the import lines and the fixture constants.
- Body parity verified mechanically: `/tmp/opencode/task022/block-check.js` (extractor) loads the LIVE plugin at `~/.config/opencode/plugins/decision-gate.ts`, extracts the seven functions verbatim, regenerates the runtime, and runs it. I diffed the regenerated runtime against the checked-in one: `IDENTICAL`. Then ran the regenerated copy itself: prints ALL PASS.
- Run command (as the report gives): `node --experimental-strip-types block-check-runtime.ts` from `/tmp/opencode/task022/`.
- Actual output:

```
PASS (a) no declaration -> nothing blocked (read/glob/grep/list/write/edit/bash all pass)
PASS (b) fixture declaration -> declared paths blocked for read/glob/grep/list/write/edit/bash
PASS (c) .opencode/domain-brain.json exempt for read AND write
PASS (d) rules/skills declared paths not blocked
PASS (e) resembling path (mental-model-notes sibling) not blocked -- whole-component match
PASS (f) regression: brainResolves unchanged (no decl -> framework only; fixture -> domain resolves too; mixed resolves together)

BLOCK CHECK: ALL PASS
```

- Case coverage vs the spec: (a) no declaration → matcher false for every tool; (b) fixture declaration → blocked for read (absolute + cwd-relative filePath), glob (path arg + static-prefix pattern), grep (path arg + relative path arg + pattern static prefix), list, write, edit, and bash (absolute + cwd-relative command); (c) declaration file exempt read AND write (absolute and relative); (d) rules/skills NOT blocked; (e) whole-component look-alike sibling NOT blocked; (f) regression assertions.
- Fixture workspaces under `/tmp/opencode/task022/`:
  - `no-declaration/` — empty dir, no `.opencode/` (case a).
  - `fixture-workspace/.opencode/domain-brain.json` (215 bytes): declares the three keys `mental_model: ["domain-brain/mental-model"]`, `ontology: ["domain-brain/ontology"]`, `knowledge_base: ["domain-brain/knowledge-base"]` plus `rules: ["domain-rules/AGENTS.md"]`, `skills: ["domain-skills"]`.
  - Real files: `domain-brain/mental-model/decisions.md`, `domain-brain/ontology/ontology.md`, `domain-brain/knowledge-base/notes.md`, `domain-rules/AGENTS.md`, `domain-skills/skills.md`; `grep` confirms domain ids `DEC-1`, `CUE-3`, `STRAT-1`, `JC-2` live in decisions.md/ontology.md (feed case f).

## C7 — Mirror discipline — PASS

- `diff ~/.config/opencode/plugins/decision-gate.ts plugins/decision-gate.ts` (framework repo) shows ONLY the 7 MIRROR header comment lines added to the repo copy (`3a4,10`, all `//` comment lines: MIRROR notice, global-path note, sync note, TASK-015 correction note) — no code lines differ.
- Line counts consistent: global 769, mirror 776 (769 + 7 header lines).
- Global copy mtime 19:17, mirror mtime 19:18 — global changed first, then mirrored (matches the mirror rule).

## C8 — tsc passes, scope stayed where the task said, no hardcoded workspace — PASS

- From the framework repo root: `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler plugins/decision-gate.ts` → exit 0, no output.
- `git status` (framework repo) shows only: `M plugins/decision-gate.ts`, `M openspec/tasks-registry.md` (change-proposal registry additions, pre-existing), `?? openspec/tasks/TASK-022/`, `?? openspec/changes/domain-brain-declared-block/` (proposal, pre-existing), `?? framework-repomix-nokb.txt` (pre-existing). No agent files, no skill, no working procedure, no spec changed.
- Framework root has NO `.opencode/domain-brain.json` (task group 2's artifact, must not exist yet) — confirmed absent; `.opencode/` contains only agent/commands/node_modules/package.json/package-lock.json/plugins/skills.
- `grep "shorts-studio"` on BOTH plugin copies → zero matches (exit 1). Only absolute-path constant remains the pre-existing `FRAMEWORK_ROOT` (line 46).
- Registry entry `openspec/tasks-registry.md` line 251: `- [ ] **DOMAIN-BRAIN DECLARED BLOCK …` — UNCHECKED (moment three ticks it, not this task).
- Change's own `openspec/changes/domain-brain-declared-block/tasks.md`: all checkboxes `- [ ]` (1.1–1.5, 2.1, 3.1, 4.1–4.6, 5.1–5.5) — untouched.

## C9 — Plain language — PASS

- Error text (loaded plugin line 708): "DECISION-GATE: `<tool>` of declared brain path "`<target>`" blocked — the video-editing agent never reads or writes the brain; consult the decision sub-agent" — states what is blocked and what to do instead. Readable aloud without decoding.
- The task's design section (task.md lines 32–70) and "Why this design" (lines 178–188) describe the block semantics (choke point before the read-only escape hatch, declaration-driven, T0 carve-out, PDP untouched) in plain words.

## Evidence files

- `~/.config/opencode/plugins/decision-gate.ts` (loaded, 769 lines) — functions/hook at lines cited above.
- `plugins/decision-gate.ts` (repo mirror, 776 lines) + `git diff HEAD` (128 insertions / 1 deletion, additions only) + `git status --porcelain`.
- `/tmp/opencode/task022/block-check.js`, `/tmp/opencode/task022/block-check-runtime.ts` (checked-in + regenerated byte-identical), `/tmp/opencode/task022/fixture-workspace/**`, `/tmp/opencode/task022/no-declaration/` — output `BLOCK CHECK: ALL PASS` on both direct run and extractor-regenerated run.
- `openspec/tasks-registry.md` line 251 (UNCHECKED), `openspec/changes/domain-brain-declared-block/tasks.md` (all UNCHECKED).
- tsc exit 0 (no output).

## Non-failing notes

- N1: `git status` also shows pre-existing unrelated changes in the OTHER workspace repo (shorts-studio) when commands are run without explicit `-C`/`cd`; all framework-repo checks above used explicit absolute paths.
- N2: The framework repo has no committed change for TASK-022 (diff vs HEAD is the expected working-tree change); committing was not part of the task.
- N3: The `bash` match is containment-based (any position in the command string), whole-component — matches the task's "contains a declared brain path (absolute form, or the cwd-relative form, whole-component)" design.