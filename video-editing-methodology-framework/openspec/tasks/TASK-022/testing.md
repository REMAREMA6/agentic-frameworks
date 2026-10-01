# TASK-022 — Testing task: DOMAIN-BRAIN DECLARED BLOCK (gate plugin, group 1)

You are a **separate tester session**. You did NOT build this work. Your job is
to verify, from the files and evidence, that the change was actually made and
matches the task (read `openspec/tasks/TASK-022/task.md` first, and its
benchmarks B1–B7). Mark each check PASS/FAIL with the evidence you used — the
file, the line, the observed text. Do not rely on the implementation report's
word alone; verify each item yourself. Never build or fix anything here — you
only verify and report.

**The loaded plugin is the GLOBAL copy**: `~/.config/opencode/plugins/decision-gate.ts`.
The repo `plugins/decision-gate.ts` is a mirror. Check the GLOBAL copy for the
mechanism; check the mirror only for byte-parity.

## The central rule you are testing

The video editing agent is hard-blocked from the brain. Every workspace
declares its own brain (the three parts: mental model, ontology, knowledge
base) in `.opencode/domain-brain.json`; the gate plugin reads that declaration
from `process.cwd()` and refuses, at the tool boundary in every phase, any
video-editing session call whose arguments resolve into a declared brain path.
The declaration file itself stays accessible. Nothing else about the gate
changes.

## C1 — `loadDeclaredBrain` exists and reads the three brain parts

- In the loaded plugin (`~/.config/opencode/plugins/decision-gate.ts`) there is
  a `loadDeclaredBrain(cwd)` function that reads `$cwd/.opencode/domain-brain.json`
  and returns the declared paths for `mental_model`, `ontology`, and
  `knowledge_base` (each resolved to absolute, normalized paths).
- Missing / unparseable file returns no blocked paths (empty result).
- `rules` / `skills` keys, if present, are NOT collected by it.
- **How you'll know it passed if it's true**: you read the function in the
  loaded plugin; its declaration-read uses `process.cwd()` (or the passed cwd),
  never a fixed path; no `rules`/`skills` handling appears in it.

## C2 — `resolveIntoDeclaredBrain` matcher covers the six tools + bash

- In the loaded plugin there is a `resolveIntoDeclaredBrain(tool, args,
  declared)` function that returns true only on a **whole-component path
  match** (candidate equals a declared path or starts with `declaredPath` +
  path separator, resolved and normalized on both sides).
- It covers `read` (`filePath`), `write`/`edit` (`filePath`), `list` (`path`),
  `glob`/`grep` (`path` argument, plus the `pattern`'s static prefix before the
  first glob metacharacter), and `bash` (command string containing a declared
  path, absolute or cwd-relative form).
- It does NOT block when only an implicit search scope could reach a brain path
  (e.g. a bare `grep` with no `path` argument).
- **How you'll know it passed if it's true**: you read the matcher and find the
  covered tools, the `path.resolve` + normalized-separator comparison, and the
  exemption for exactly `$cwd/.opencode/domain-brain.json`.

## C3 — The block fires before the read-only early-return, in every phase

- In `tool.execute.before`, for video-editing sessions only, the brain-block
  check runs **BEFORE** the `READ_ONLY_TOOLS`/`GOVERNANCE_TOOLS` early-return.
- When the matcher returns true, the hook throws a plain-language error whose
  text starts with `DECISION-GATE:` and says the video-editing agent never
  reads or writes the brain and should consult the decision sub-agent.
- The check is independent of phase and decision tags (it is not guarded by any
  `s.phase` condition).
- **How you'll know it passed if it's true**: the hook code you read shows the
  block check before the early-return line (~line 592 area), the error text is
  clear, and no phase/tag guard wraps the refusal.

## C4 — The declaration file is exempt (write included) — the T0 carve-out

- `write`/`edit` (and `read`) targeting exactly `$cwd/.opencode/domain-brain.json`
  are permitted: the matcher treats that exact file as never into-the-brain.
- The exemption is not phase-gated (it works at `idle`, before any decision
  cycle exists).
- **How you'll know it passed if it's true**: you find the exemption inside
  the matcher/block logic, not bolted onto a phase check.

## C5 — PDP untouched — `brainResolves` / `declaredDomainBrainDirs` unchanged

- `git diff HEAD -- plugins/decision-gate.ts` shows only ADDITIONS (the new
  functions and the hook wiring); no modification to `brainResolves` or
  `declaredDomainBrainDirs`.
- The deterministic block check's regression case (f) re-runs the TASK-020
  assertions and passes (see C6).
- **How you'll know it passed if it's true**: the diff shows the two PDP
  functions untouched, and the regression assertions print PASS.

## C6 — The executed proof is real and runs ALL PASS

- Under `/tmp/opencode/task022/` there is `block-check-runtime.ts` whose
  `loadDeclaredBrain` / `resolveIntoDeclaredBrain` / `declaredDomainBrainDirs`
  / `brainResolves` bodies match the loaded plugin's verbatim (diff the copied
  bodies against the plugin file — only the import line and the fixture
  constants may differ).
- Run it (e.g. `npx tsx /tmp/opencode/task022/block-check-runtime.ts`, or the
  exact command the report gives). It prints `ALL PASS` for:
  (a) no declaration → nothing blocked;
  (b) fixture declaration → declared paths blocked for all six tools + bash
  command string;
  (c) the declaration file itself exempt for read AND write;
  (d) `rules`/`skills` paths not blocked;
  (e) a resembling path (substring look-alike) not blocked;
  (f) regression — `brainResolves` behaves as in TASK-020 (no declaration:
  framework ids resolve, domain ids do not; fixture declaration: domain ids
  resolve too).
- The proof works from fixture workspaces under `/tmp/opencode/task022/`
  (a no-declaration dir, and a fixture with its own `.opencode/domain-brain.json`
  declaring real paths for at least the three parts, plus `rules`/`skills` for
  the (d) case).
- **How you'll know it passed if it's true**: the files exist, the copied
  bodies match the plugin, the run prints ALL PASS, and you spot-check that the
  fixture declaration contains the three keys (plus rules/skills) the cases
  need.

## C7 — Mirror discipline

- `diff ~/.config/opencode/plugins/decision-gate.ts plugins/decision-gate.ts`
  shows ONLY the MIRROR header comment (the repo copy's extra header lines) and
  nothing else — the code is identical.
- **How you'll know it passed if it's true**: the diff output contains no code
  lines.

## C8 — tsc passes, scope stayed where the task said, no hardcoded workspace

- Run:
  `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler plugins/decision-gate.ts`
  from the repo root — exit 0, no output.
- `git status` shows changes only to: `plugins/decision-gate.ts`, the loaded
  `~/.config/opencode/plugins/decision-gate.ts` (global file — you cannot see
  its git status from this repo; compare against the repo mirror instead, and
  note the global copy's mtime), and TASK-022's task/testing/report files.
  Nothing else in the framework changed (no agent files, no skill, no working
  procedure, no spec, no `.opencode/domain-brain.json` at the framework root —
  that belongs to another task and must NOT exist yet).
- Grep the loaded plugin and the repo mirror for a concrete consumer workspace
  name (e.g. `shorts-studio`) — zero matches. No hardcoded workspace or brain
  path beyond the plugin's existing `FRAMEWORK_ROOT` constant.
- The registry entry `DOMAIN-BRAIN DECLARED BLOCK` in
  `openspec/tasks-registry.md` is still **UNCHECKED** (moment three ticks it —
  this task does not); the change's own `tasks.md` checkboxes are untouched.
- **How you'll know it passed if it's true**: tsc exits 0, status/diff show
  only the scoped paths, the framework root has no `domain-brain.json`, greps
  for the consumer workspace name are empty, and the registry/change boxes have
  no tick.

## C9 — Plain language

- The new error message reads like an explanation to a smart newcomer (states
  what is blocked and what to do instead — consult the decision sub-agent).
  The task's rationale and the block semantics are described in plain words
  somewhere in the changed files or the report.
- **How you'll know it passed if it's true**: you can read the error text and
  the task's design section aloud and paraphrase them without decoding.

## Verdict

- All C1–C9 PASS → the change matches the task; record the verdict and the
  evidence in `openspec/tasks/TASK-022/testing-report.md` and
  `.saa/evidence/TASK-022-testing-evidence.md`.
- Any FAIL → write exactly what failed and where (file + what you observed),
  and mark the task NOT done.
- You do not build or fix anything. You only verify and report.