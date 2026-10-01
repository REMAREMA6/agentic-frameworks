# TASK-022 — Domain-brain declared block, part 1: the gate plugin (declared-brain resolver + hard block)

## What and why

The owner's ruling (2026-09-17): the video editing agent is an
**orchestrator/executor, not a reasoner**. It must be **hard-blocked** from the
brain — the framework's intent brain included — and the decision sub-agent is
the only brain reader. Every workspace declares its own brain; the block is
**dynamic** (read from the current workspace's declaration), never hardcoded.

This task is **task group 1 of the `domain-brain-declared-block` change**
(`openspec/changes/domain-brain-declared-block/` — proposal, design D1–D4,
tasks 1.1–1.5). It builds the enforcement mechanism in the decision-gate
plugin. The other groups (framework self-declaration, global decider, agent
rewrites, end-to-end verification) are separate tasks.

**What exists today (TASK-019/020):**
- `declaredDomainBrainDirs()` (decision-gate.ts, ~lines 138–148) already reads
  `.opencode/domain-brain.json` from `process.cwd()` — but only the
  `mental_model` key, and only to give the PDP (`brainResolves`) a second
  resolution source. There is **no block**.
- `tool.execute.before` early-returns for every read-only tool (`read`, `glob`,
  `grep`, `list`, …) at the top of the hook (~line 592), so the video agent can
  still open brain files directly. This task closes that door.

**The mirror rule (from the plugin header, non-negotiable):** opencode loads
this plugin from the GLOBAL path `~/.config/opencode/plugins/decision-gate.ts`.
The repo copy `plugins/decision-gate.ts` is a byte-mirror for source
visibility, kept identical apart from its MIRROR header comment. **Change the
GLOBAL copy first, then mirror it into the repo.**

## Design: block by declaration, one choke point, no behavior change elsewhere

- **`loadDeclaredBrain(cwd)`** reads `$cwd/.opencode/domain-brain.json` and
  returns the declared brain paths for the **three brain parts** — `mental_model`,
  `ontology`, `knowledge_base` — each resolved to absolute, normalized paths.
  Missing or invalid file → no blocked paths (unblocked, today's behavior).
  The `rules` and `skills` keys are domain-navigation keys and are **NOT part
  of the block** (the change's design says so explicitly).
- **`resolveIntoDeclaredBrain(tool, args, declared)`** decides whether a tool
  call's arguments resolve into a declared brain path. Whole-component path
  match only: resolve both sides with `path.resolve`, compare normalized
  absolute components with a trailing separator — a candidate is "into the
  brain" when it equals a declared path or starts with `declaredPath + sep`.
  No substring false positives: `mental-model-notes` next to `mental-model` is
  NOT blocked. Covered tools and argument rules:
  - `read` → `filePath`; `write` / `edit` → `filePath`; `list` → `path`
  - `glob` / `grep` → the `path` argument if given; plus the **static prefix**
    of the `pattern` (the part before the first glob metacharacter,
    e.g. `methodology/intent/mental-model/` in
    `methodology/intent/mental-model/**/*.md`)
  - `bash` → the command string: blocked when it contains a declared brain
    path (absolute form, or the cwd-relative form, whole-component)
  - Block only when an **argument** resolves into a declared path — never
    because an implicit search scope *could* reach one (e.g. a bare
    `grep pattern` with no `path` is not blocked).
- **Block placement:** inside `tool.execute.before`, for video-editing
  sessions only, **BEFORE** the read-only early-return. Any covered call that
  resolves into a declared brain path is refused with a `DECISION-GATE:`
  error — in **EVERY phase** (`idle`, `decision_declared`, `approved`,
  `acting`, `evaluating`), independent of decision tags. `webfetch` /
  `websearch` are external and out of scope; `task` is unchanged.
- **The declaration file is exempt:** exactly `$cwd/.opencode/domain-brain.json`
  stays readable AND writable in any phase — it is the block's own
  configuration, not brain content. This is also the **T0 carve-out**: the
  video agent can write the file before any decision cycle exists (the
  discovery write that `domain-brain-declared-block` mandates).
- **PDP untouched:** `declaredDomainBrainDirs` / `brainResolves` keep working
  exactly as today. This task only ADDS the block; it does not change
  declaring, approving, acting, or evaluating.

## What to change

**1. The loaded plugin — `~/.config/opencode/plugins/decision-gate.ts`:**

1.1 Add `loadDeclaredBrain(cwd: string): string[]` — reads
`$cwd/.opencode/domain-brain.json`, collects the three brain-part keys
(`mental_model`, `ontology`, `knowledge_base`), resolves each entry with
`path.resolve(cwd, entry)`, returns the normalized absolute paths. Missing /
unparseable file or empty declaration → `[]` (nothing blocked).

1.2 Add `resolveIntoDeclaredBrain(tool: string, args: Record<string, unknown>, declared: string[]): boolean`
— the matcher described under Design, covering `read`, `glob`, `grep`, `list`,
`write`, `edit`, and `bash` command strings, with whole-component prefix
matching and the declaration-file exemption (a candidate equal to
`$cwd/.opencode/domain-brain.json` is never treated as into-the-brain).

1.3 Wire the block into `tool.execute.before` **before** the
`GOVERNANCE_TOOLS/READ_ONLY_TOOLS` early-return: load the declaration for the
session's `process.cwd()`, and if `resolveIntoDeclaredBrain(...)` is true,
throw a plain-language error, e.g.
`DECISION-GATE: <tool> of declared brain path <path> blocked — the video-editing agent never reads or writes the brain; consult the decision sub-agent`.
The declaration is re-read on every governed call, so an edited declaration
takes effect immediately.

1.4 The T0 carve-out falls out of 1.2's exemption: `write`/`edit` targeting
exactly `$cwd/.opencode/domain-brain.json` is permitted in any phase (the
exemption is checked for read AND write).

1.5 Leave `declaredDomainBrainDirs`, `brainResolves`, and every decide_* tool
unchanged. The only behavioral difference on existing paths: reads/writes
that resolve into declared brain paths are now refused.

**2. Mirror into `plugins/decision-gate.ts`** — byte-identical to the loaded
copy except the MIRROR header comment, which stays.

**3. Verify with the change's command (from tasks.md 1.5):**
`tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler plugins/decision-gate.ts`
must exit 0.

**4. Executed proof — deterministic block check under `/tmp/opencode/task022/`**
(fixture workspaces only, never a real consumer workspace), reusing the
TASK-020 proof pattern (`/tmp/opencode/task020/gate-check-runtime.ts`):
a `block-check-runtime.ts` that embeds the **actual function bodies copied
verbatim from the loaded plugin** (`loadDeclaredBrain`,
`resolveIntoDeclaredBrain`, and, as a regression, `declaredDomainBrainDirs` +
`brainResolves`) and asserts — run it, it must print `ALL PASS`:

- (a) no declaration → nothing blocked (matcher returns false for every tool)
- (b) fixture declaration present → declared paths blocked for `read`, `glob`
  (path arg and static-prefix pattern), `grep` (path arg), `list`, `write`,
  `edit`, and a `bash` command string containing a declared path
- (c) the declaration file itself is exempt for read and write (a `read` and a
  `write` of `.opencode/domain-brain.json` pass the matcher → not blocked)
- (d) `rules`/`skills` declared paths are NOT blocked
- (e) a resembling path (e.g. `<declared>/..` sibling like
  `mental-model-notes`) is NOT blocked — whole-component match
- (f) regression: `brainResolves` unchanged — no declaration → framework ids
  resolve, domain ids do not; fixture declaration → domain ids resolve too
  (re-run of the TASK-020 assertions against the new bodies)

## Benchmarks

- **B1** — After this change, when a workspace declares a brain (all three
  parts or a subset) in `.opencode/domain-brain.json`, any video-editing
  session tool call — `read`/`glob`/`grep`/`list`/`write`/`edit` or a `bash`
  command string — whose arguments resolve into a declared brain path is
  refused at the tool boundary with a `DECISION-GATE:` error, in every phase
  (idle through evaluating), regardless of decision approval.
- **B2** — After this change, when the tool call targets exactly
  `.opencode/domain-brain.json`, it is permitted in any phase for both read
  and write — the T0 discovery write works before any decision cycle exists.
- **B3** — After this change, the block is driven solely by the declaration
  read from `process.cwd()`; editing the declaration changes the blocked set on
  the next call; no concrete workspace path is hardcoded anywhere in the
  plugin (grep for a consumer workspace name returns zero matches).
- **B4** — After this change, a workspace with no declaration has no blocked
  paths, and the PDP resolves `informed_by` exactly as today (framework brain,
  plus the declared domain `mental_model` when a declaration exists) —
  nothing about declaring/approving/acting/evaluating changed.
- **B5** — After this change, `rules`/`skills` declared in the file are not
  blocked, and a path that merely resembles a declared path (substring look-
  alike) is not blocked — only whole-path-component matches refuse.
- **B6** — After this change, the tsc command from the change's tasks.md 1.5
  exits 0, and the repo mirror differs from the loaded global copy only in the
  MIRROR header comment.
- **B7** — After this change, the executed proof is real: `block-check-runtime.ts`
  under `/tmp/opencode/task022/` embeds the actual plugin function bodies,
  runs, and prints `ALL PASS` for cases (a)–(f).

## Scope

- Change: the loaded plugin (`~/.config/opencode/plugins/decision-gate.ts`),
  the repo mirror (`plugins/decision-gate.ts`), and TASK-022 evidence under
  `/tmp/opencode/task022/`.
- Do NOT touch: the decision-sub-agent files, the video-editing-agent file,
  the skill, working procedures, judge files, specs, the framework's own
  `.opencode/domain-brain.json` (that is task group 2 — do not create it),
  any tool, the PDP / decide_* behavior, the change's own `tasks.md`
  checkboxes, or any earlier artifact.
- No concrete workspace name or path may appear in the plugin (B3). The proof
  uses fixture workspaces under `/tmp/opencode/task022/`.
- The registry entry `DOMAIN-BRAIN DECLARED BLOCK` stays UNCHECKED until the
  whole change is confirmed in moment three.
- The tiny-chunk procedure and its 50% checkpoint (TASK-017) apply if this job
  is delegated in chunks, per their own rules.

## Why this design (one paragraph for the reader)

The block lives in the one hook that already governs every video-editing tool
call, reads the same per-workspace declaration the PDP already understands, and
fires before the read-only escape hatch — so it is deterministic,
phase-independent, and impossible to talk around. It is driven entirely by
`process.cwd()`'s declaration, so no workspace (the framework included) is
hardcoded. And it touches nothing else: the PDP, the lifecycle, and the judges
behave exactly as before, so the only new observable behavior is the door to
the brain being locked for the video agent — with the decision sub-agent
holding the key.