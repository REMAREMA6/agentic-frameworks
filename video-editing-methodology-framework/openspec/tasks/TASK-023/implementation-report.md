# TASK-023 Implementation Report — Domain-brain declared block, group 2: the framework declares its own brain

Date: 2026-09-18. Implementer: primary agent (framework maintenance session).

## Status

Complete. The framework workspace now declares its own intent brain through the
same universal three-part format any consumer workspace uses —
`.opencode/domain-brain.json` at the framework root with `mental_model`,
`ontology`, `knowledge_base` pointing at `methodology/intent/…`. The lock
TASK-022 built is now installed on the framework's own door. No plugin change,
no agent/skill/procedure/spec change, no consumer workspace touched, no registry
or tasks.md checkbox ticked.

## What changed — exactly one file

`/home/lordwhitefire/video-editing-methodology-framework/.opencode/domain-brain.json`:

```json
{
  "mental_model": ["methodology/intent/mental-model"],
  "ontology": ["methodology/intent/ontology"],
  "knowledge_base": ["methodology/intent/knowledge-base"]
}
```

- Exactly the three brain-part keys. No `rules` / `skills` (domain-navigation
  keys the framework does not declare), no extra keys.
- All paths cwd-relative — `loadDeclaredBrain` resolves them with
  `path.resolve(cwd, entry)` against the framework root. No absolute path, no
  consumer workspace name in the file.
- The gate re-reads the declaration on every governed call
  (`loadDeclaredBrain(process.cwd())` in `tool.execute.before`), so the block
  took effect the moment the file appeared — no plugin change needed, and the
  loaded plugin (`~/.config/opencode/plugins/decision-gate.ts`) and its repo
  mirror were NOT touched (mtimes 19:17/19:18 predate this task; work ran
  ~16:08).

## Benchmarks

- **B1** — `python3 -m json.tool .opencode/domain-brain.json` parses; exactly
  the three keys, each pointing at a directory that exists
  (`methodology/intent/{mental-model,ontology,knowledge-base}` verified).
- **B2** — covered by B5's executed proof, case (b): `read`, `glob`, `grep`,
  `list`, `write`, `edit`, and a `bash` command string resolving into any
  `methodology/intent/**` path all refuse via the verbatim matcher. The block
  sits before the read-only early-return with no phase guard, so it applies in
  every phase, with no hardcoded exception for the framework.
- **B3** — proof case (c): exactly `.opencode/domain-brain.json` is exempt for
  read AND write (the T0 carve-out keeps working).
- **B4** — `git status --porcelain`: the only new entry from this task is
  `?? .opencode/domain-brain.json`. Every other entry (modified
  `plugins/decision-gate.ts`, `openspec/tasks-registry.md`, untracked
  TASK-022/changes/evidence files) was already present at session start
  (pre-existing TASK-022 state). No plugin / agent / skill / procedure / spec /
  judge file changed; no consumer workspace name appears in the declaration.
- **B5** — deterministic proof under `/tmp/opencode/task023/`:
  - `extract.js` reads the LIVE loaded plugin
    (`~/.config/opencode/plugins/decision-gate.ts`) and cuts the four function
    bodies (`loadDeclaredBrain`, `staticPrefixOfPattern`,
    `containsWholeComponent`, `resolveIntoDeclaredBrain`) at the matching body
    brace, writing `framework-block-check-runtime.ts`.
  - Verbatim check: the runtime's embedded bodies are byte-identical to plugin
    lines 149–165 (loadDeclaredBrain), 171–173 (staticPrefixOfPattern), 181–184
    (containsWholeComponent), 200–237 (resolveIntoDeclaredBrain).
  - Run: `node --experimental-strip-types framework-block-check-runtime.ts`
    (script `process.chdir`s to the framework root before every assertion).
    Output: (a) declaration resolves to exactly the three brain paths; (b) all
    six tools + bash blocked on `methodology/intent/**` (read abs+rel, write,
    edit, list, glob path + pattern prefix, grep path + pattern prefix, bash
    abs+rel; look-alike sibling `mental-model-notes` not blocked); (c) the
    declaration file exempt for read AND write; (d) regression — a workspace
    with no declaration stays unblocked. Prints
    `FRAMEWORK BLOCK CHECK: ALL PASS`.

  Note on the two-spot "FAIL" during the first run: those were bugs in the
  proof's own case labels, not the plugin — `glob`/`grep` with
  `path: "methodology/intent"` points at the *parent* of the declared dirs, so
  it correctly does NOT resolve into a declared path (the block only fires when
  an argument resolves INTO a declared path). Corrected the cases to
  `methodology/intent/mental-model` (glob) and `methodology/intent/ontology`
  (grep); re-run is all pass.

## Why this design

The plugin already reads `.opencode/domain-brain.json` from `process.cwd()` on
every governed call, so installing the declaration at the framework root is the
smallest possible change that makes the framework obey its own rule. No new
mechanism, no new code to prove — TASK-022 built the lock, this group installs
it on the framework's own door, exactly as any consumer workspace would declare
its own brain. Zero special treatment for the framework.

## Scope held

Repo change: ONLY `.opencode/domain-brain.json` (+ evidence under
`/tmp/opencode/task023/`). NOT touched: the loaded plugin or its mirror, agent
files, the skill, working procedures, judge files, specs, the change's own
`tasks.md` checkboxes (`- [ ] 2.1` verified still unchecked), the registry
entry `TASK-023` (`- [ ]` verified still unchecked), or any consumer
workspace. `shorts-studio` does not appear in the declaration.

## Open items for the owner

- The governed-session refusal (B2's live experience) is proven by the executed
  deterministic proof (verbatim matcher against the framework root); a
  walk-through from an actual governed video-editing session is the separate
  tester's step (see `openspec/tasks/TASK-023/testing.md`, C4).
- Moment three (ticking tasks.md 2.1 / the registry entry and archiving) belongs
  to the change-confirmation step, not this group.