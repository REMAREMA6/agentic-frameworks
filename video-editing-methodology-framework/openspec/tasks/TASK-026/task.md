# TASK-026 — Domain-brain declared block, group 5: end-to-end verification

## What and why

Groups 1–4 built and installed the whole mechanism: the gate plugin hard-blocks
the video-agent from declared brain paths (TASK-022), the framework declared its
own brain (TASK-023), the decision sub-agent is global and read-only (TASK-024),
and every agent/skill/procedure/judge text now says "the brain is consulted,
never read" (TASK-025). What is left is to **prove the whole thing works
end-to-end, from a governed session's perspective, before the change is
confirmed** — `openspec/changes/domain-brain-declared-block/`, design D6
migration step 5, tasks.md 5.1–5.5.

This is a **verification-only** group. Nothing in the framework changes: no
plugin edit, no text rewrite, no spec edit, no registry tick. The deliverable is
a deterministic end-to-end proof that the live mechanism refuses brain access in
every phase, keeps the declaration file accessible, permits the decider where
the design says it must, and leaves the tooling validation green. When this
group's reports pass, the whole change is confirmed and the parent entry gets
ticked (moment three).

**The invariant this group proves:** a governed video-editing session can never
read or write declared brain paths (any phase, any tool), the declaration file
itself is always accessible, the decision sub-agent is the only brain reader and
is spawnable where the design requires, and workspace entry (T0) can scout and
declare a brain.

**Verified facts this group is built on (re-proven here, not re-implemented):**
- The plugin is loaded from the global path
  `~/.config/opencode/plugins/decision-gate.ts`; the repo copy
  `plugins/decision-gate.ts` is its byte-identical mirror.
- The hook (`tool.execute.before`, lines 692–746) runs the **declared-brain
  block BEFORE the read-only early-return and before every phase branch**, so
  read-only tools AND read-only bash (`tools/probe`, `tools/validate`) are
  refused when they target declared brain paths, in every phase.
- The **T0 carve-out** (lines 704–706) permits `write`/`edit` targeting exactly
  `$cwd/.opencode/domain-brain.json` in any phase; `resolveIntoDeclaredBrain`
  also exempts that file for read and write (lines 214–216).
- The **task spawn gate** (lines 724–733) returns early for read-only subagents
  (non-edit-capable), so `task` spawning the decider is permitted in ANY phase,
  not only acting.
- The framework's `.opencode/domain-brain.json` declares
  `methodology/intent/{mental-model,ontology,knowledge-base}`.
- The decision sub-agent is deployed globally and its permission profile denies
  edit, bash, and write.

## What to change — nothing; what to verify (tasks.md 5.1–5.5)

Build a deterministic proof under `/tmp/opencode/task026/` and run it; then run
the live behavior checks; then the tooling validations. The proof follows the
established TASK-022/023/024 pattern: **extract the real function bodies from
the LIVE loaded plugin, embed them verbatim, and assert against fixtures** — no
hand-written copies that could drift.

### Proof harness (deterministic)

1. **Extractor** (`/tmp/opencode/task026/extract.js`) reads the LIVE loaded
   plugin `~/.config/opencode/plugins/decision-gate.ts` and extracts the bodies
   of `loadDeclaredBrain`, `staticPrefixOfPattern`, `containsWholeComponent`,
   `resolveIntoDeclaredBrain`, `isReadOnlyBashCmd`, `readPermissionProfile`,
   `agentPermissionEditCapable` verbatim (brace-balanced, string/comment-aware —
   same technique as the TASK-022/023/024 extractors).
2. **Runtime** (`/tmp/opencode/task026/e2e-runtime.ts`) embeds those bodies
   between markers and, at run time, **re-extracts them from the live plugin and
   compares byte-identical** (self-check against drift, like TASK-024's
   COPY CHECK). It also prints a header asserting exactly which live plugin file
   it verified.
3. **Structural source-order checks** against the live plugin's hook text (these
   prove the *wiring*, which extracted pure functions cannot):
   - `S-a` the T0 carve-out for `write`/`edit` of exactly
     `$cwd/.opencode/domain-brain.json` appears **before** the declared-brain
     block (5.2: declaration writable at T0 idle);
   - `S-b` the declared-brain block (`loadDeclaredBrain` +
     `resolveIntoDeclaredBrain` → throw) appears **before** the
     governance/read-only early return (5.1: read-only tools ARE blocked);
   - `S-c` the bash read-only return (`isReadOnlyBashCmd`) appears **after** the
     declared-brain block (5.1: a read-only bash command targeting the brain is
     still refused);
   - `S-d` the block is inside the governed-session guard
     (`isVideoEditingSession`) — only video-editing sessions are bound;
   - `S-e` the task spawn gate returns **before** the edit-capable phase gate for
     read-only targets (5.3: decider spawnable in non-acting phases);
   - `S-f` `resolveIntoDeclaredBrain`'s `intoDeclared` exempts the declaration
     file for read AND write (5.2);
   - `S-g` the edit-capable phase gate sits **after** the declared-brain block,
     so the block fires in every phase (5.1/5.2);
   - `S-h` the loaded global plugin and the repo mirror `plugins/decision-gate.ts`
     are byte-identical (`diff` empty / `sha256sum` equal).
4. **Behavioral checks** against the extracted bodies and fixtures:
   - **Framework workspace** (regression of TASK-022/023 coverage): from the
     framework root, all six covered tools (`read`/`write`/`edit`/`list`/
     `glob`/`grep`) plus `bash` (absolute path form AND cwd-relative whole
     component) block on `methodology/intent/**`; looks-alike components
     (`mental-model-notes`) do NOT block; the declaration file is exempt read
     and write. Expect the 16/16-style framework check to hold.
   - **Scratch workspace WITH a declared brain**
     (`/tmp/opencode/task026/scratch-declared/` — its own
     `.opencode/domain-brain.json` declaring paths that are NOT
     `methodology/intent/`, e.g. `brain-material/mm`, `brain-material/onto`,
     `brain-material/kb`, with those directories created): the block fires on
     that workspace's OWN declared paths only; its own declaration file stays
     readable/writable; paths outside the declaration are not blocked (5.4a).
   - **Scratch workspace WITHOUT a declaration**
     (`/tmp/opencode/task026/scratch-undeclared/`): no declaration → no blocked
     paths (the designed unblocked semantics, 5.4b baseline); after the fixture
     build writes the declaration there, `loadDeclaredBrain` immediately returns
     the new paths and the block fires on them (dynamic re-read, 5.4c).
   - **Decider spawnability (5.3)**: `agentPermissionEditCapable("decision-subagent")`
     is `false` from the framework cwd; a **masked walk** from a scratch cwd
     with no local `.opencode/agent/` resolves the GLOBAL copy first and parses
     it read-only (regression: unknown agent → edit-capable `true`
     deny-by-default; built-in `explore` → `false`).
   - Print `E2E VERIFY: ALL PASS (N/N)`, exit 0 (or list the failures and exit
     1). Save full output to `/tmp/opencode/task026/proof-output.txt`.

### Live behavior checks (do these in your working session)

1. **Decider spawn from the framework repo (5.3)**: using the `task` tool, spawn
   `decision-subagent` in a NON-acting phase with a scout dispatch naming a
   scratch directory. The spawn must succeed (the type is registered; no edit
   capability → no phase restriction) and the decider must return a scout report
   (brain parts found, or "no brain found"). Spawning the decider, a read-only
   reasoner, must itself never mutate anything.
2. **Scout finds an undeclared brain (5.4b)**: put real-looking brain material
   in `/tmp/opencode/task026/scratch-undeclared/` (e.g. a mental-model folder
   with one `.md`), leave it undeclared, and spawn the decider with a scout
   dispatch naming that directory. The decider must report the brain parts and
   the declaration content to write — it does NOT write it itself (the video
   agent writes at T0; the decider never mutates).
3. (Optional ground truth, when a governed session can be opened) In a
   video-editing session from the framework root, a `read` of
   `methodology/intent/…` is refused and a T0 `write` of
   `.opencode/domain-brain.json` is permitted — the deterministic proof above
   is the primary evidence; a live governed attempt by the owner is a bonus
   confirmation, never a requirement for PASS.

### Tooling validations (5.5)

- `openspec validate --all` in the framework repo: all items pass (8/8).
- `openspec doctor` in the framework repo: root ok.

## Benchmarks

- **B1 (5.1)** — After this change*, when a governed video-editing session — or
  the faithful deterministic re-enactment of the live hook — attempts
  `read`/`grep`/`glob`/`list` or a read-only `bash` command touching any
  `methodology/intent/**` path, the call is refused in every phase (idle,
  decision_declared, approved, acting, evaluating). The source-order checks
  S-b/S-c/S-g pass (block precedes the read-only early-return and all phase
  branches), and the behavioral harness blocks all six covered tools plus bash
  from the framework root.
- **B2 (5.2)** — After this change, when it attempts `write`/`edit` under
  `methodology/intent/**`, the call is refused in every phase (S-a/S-g + write/edit
  behavioral checks), while `.opencode/domain-brain.json` remains readable and
  writable in any phase (S-a/S-f + exempt checks).
- **B3 (5.3)** — After this change, when `decision-subagent` is spawned via
  `task` from the framework repo — and is resolvable from a workspace with no
  local `.opencode/agent/` — the spawn is permitted in a non-acting phase:
  `agentPermissionEditCapable` is `false` from both cwds, the masked walk
  resolves the GLOBAL copy first and read-only (S-e), and a live scout-dispatch
  spawn succeeds and returns a scout report.
- **B4 (5.4)** — After this change, in a scratch workspace with its own declared
  brain, the block fires on that workspace's declared paths only and its
  declaration file stays accessible; in a scratch workspace with an undeclared
  brain, no paths are blocked, a scout dispatch reports the brain parts (live),
  and a T0 declaration write succeeds and takes effect immediately (the next
  call blocks the newly-declared paths).
- **B5 (5.5)** — After this change, `openspec validate --all` and
  `openspec doctor` pass in the framework repo.
- **B6 (scope + proof)** — After this change, `git status` (framework repo)
  shows NO new modification beyond the pre-existing state from earlier groups
  and this task's own report/evidence files; the deterministic proof under
  `/tmp/opencode/task026/` runs and prints `E2E VERIFY: ALL PASS (N/N)`, exit 0,
  with the full output embedded in the implementation report and preserved in
  `.saa/evidence/TASK-026-compliance-report.md`.

*"After this change" means: after this verification group is complete and its
evidence is in place.

## Scope

- Change: NONE. Verification only. Proof artifacts under
  `/tmp/opencode/task026/` (`extract.js`, `e2e-runtime.ts`, the two scratch
  fixture workspaces, `proof-output.txt`). Reports + evidence:
  `openspec/tasks/TASK-026/implementation-report.md` and
  `.saa/evidence/TASK-026-compliance-report.md` on the implementation side (the
  tester separately writes `testing-report.md` + `TASK-026-testing-evidence.md`).
- Do NOT touch: the plugin (global or mirror), `.opencode/domain-brain.json`,
  any agent/skill/procedure/judge file, any spec (delta or main), the change's
  own `tasks.md` checkboxes, the registry (TASK-026 and the parent entry stay
  UNCHECKED until moment three / whole-change confirmation), any consumer
  workspace.
- The scratch workspaces live under `/tmp/opencode/task026/` (outside the
  framework, disposable). No consumer workspace name appears in any content.
- **Tiny-chunk procedure (TASK-017) applies if this job is delegated in
  chunks**: the natural 50% checkpoint is after the proof harness runs and the
  five behavioral check groups pass.

## Why this design (one paragraph for the reader)

End-to-end means the verification must trust neither this task's prose nor a
reimplementation of the plugin — so the proof extracts the real bodies from the
LIVE loaded plugin, checks the hook's wiring by source order (the parts pure
functions cannot express: block-before-read-only, block-before-phase,
carve-out-before-block, spawn-gate-before-phase), and exercises live decider
spawns that a scripted harness cannot fake. Every claim the change makes maps
to a check: brain paths refused in every phase for every covered tool (5.1),
the declaration file exempt at T0 and always (5.2), the decider spawnable from
any workspace in non-acting phases (5.3), dynamic blocks and the scout/T0 flow
in scratch workspaces (5.4), and the tooling validations still green (5.5).
Nothing in the framework changes; the change is confirmed on evidence alone.