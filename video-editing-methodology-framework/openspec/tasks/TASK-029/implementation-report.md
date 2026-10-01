# TASK-029 Implementation Report — Non-editing chore machine + owner-gated entry-file creation skill

Date: 2026-09-21. Implementer: video-editing agent (framework maintenance
session). Planned under the change `openspec/changes/non-editing-chore-and-entry-file/`
(proposal, two delta specs, design, tasks; `openspec validate --all` 10/10 PASS).

## Status

Complete. The non-editing chore machine and the owner-gated entry-file
creation skill are implemented and deployed: the decision gate now carries a
second track (`chore_declared` → `chore_working` → judged by the three judges
with **no mental model** → shared `closed`), with its own record file, its own
work log, and a single planer-enforced lock against the editing track
(no new declare of either kind while any cycle is open; a new declare is
accepted only from the closed/idle state — `tasks.md` 1.4). The skill
`.opencode/skills/entry-file/SKILL.md` teaches create **and** update, always
asking the owner first. Deterministic harness extracting the chore gate logic
from the **loaded plugin** (`~/.config/opencode/plugins/decision-gate.ts`) and
re-extracting at run time (COPY CHECK): **`E2E VERIFY: ALL PASS (102/102)`,
exit 0**, re-executed fresh for this report. Tooling green: `tsc --noEmit
--strict` clean on the gate, the mirror, and the harness itself;
`openspec validate --all` 10/10; `openspec doctor` root ok.

## 1. Chore track in the gate plugin (tasks 1.1–1.8)

Edits to the authoritative `~/.config/opencode/plugins/decision-gate.ts` (the
file opencode actually loads), mirrored into `plugins/decision-gate.ts`.

- **1.1 — state (D2).** `GateState` gains `chore: ChoreState`
  (`{ status, sessionID, choreID, recordPath, submitted }`); `loadState()`
  defaults it to `idleChoreState()` in **both** the success and the catch
  branch, so existing per-project `state.json` files still load. The chore
  track never writes the editing `phase` (proven structurally + behaviorally,
  B4).
- **Pure gate functions (the testable core).** `choreOpen` (alive for work:
  declared/working **and not submitted**), `choreCycleOpen` (a chore cycle
  exists unless idle/closed — `submitted` does not matter — the predicate the
  single lock uses), `editingOpen`, `choreDeclareAllowed`,
  `choreOnFirstCall` (declared → working flip), `choreCycleEndStatus`
  (revise → `chore_working`, everything else → `closed`). The tools call
  exactly these (no private reimplementation — proven by the live-extract COPY
  CHECK).
- **1.2 — `chore_declare`.** Accepted only when `choreDeclareAllowed`
  (`!editingOpen && !choreCycleOpen`); records the chore's declaration
  (goal/scope/scope_spec) into the chore's **own** record file
  (`record_type: "chore"`), enters `chore_declared`. No PDP, no brain citation
  — declaring is the agent's access to the work.
- **1.3 — tool-permission OR-branch (D4).** In the boundary hook, an
  edit-capable call is allowed when EITHER the editing phase is approved/acting
  OR `choreOpen(s.chore)` (additive OR; the existing editing path is untouched,
  verified byte-for-byte). The chore OR-branch precedes the unchanged editing
  gate and flips `chore_declared → chore_working` on the first permitted call,
  mirroring editing's approved → acting flip.
- **1.4 — the single lock (owner rule).** `decide_declare` is the only editing
  tool touched — it gained the 8-line refusal block for an open chore (proven:
  live `decide_declare` == baseline + that block only). The harness caught a
  real gap on the first run: a chore declared and submitted was still
  "closed" to `choreOpen`, so a new declare could sneak in while the three
  judges were pending. Fixed by adding `choreCycleOpen` (cycle exists unless
  idle/closed) and using it in **both** declare guards — a chore in
  `chore_working`, submitted or not, refuses every new declare until the cycle
  actually closes (design: "a new declare is accepted only from the
  closed/idle state"). Now proven behaviorally in group 5(b).
- **1.5 — `chore_close`.** Marks the chore submitted (a MARKER, not a third
  state — status stays `chore_working`), stamps `submitted_at`, and while
  submitted the edit-permission OR-branch refuses further edit calls so the
  judges run unmolested.
- **1.6 — `chore_cycle`.** Records the three judge verdicts (existing verdict
  shape: judge + verdict + evidence + basis) into the chore's own record; all
  three PASS → `closed`; disagreement or any failure / user-ruled-* path
  requires the owner's `user_decision` text, with `user-ruled-revise`
  returning to `chore_working`. **No mental model** — judges are checked
  against the chore's declaration and its work log, no `informed_by`, no brain
  citation. The editing `decide_cycle` still resets its own phase
  (closed → idle); the chore settlement writes only the chore track.
- **1.7 — separate records and work logs (D2/D3).** After-hook writes
  `${chore.recordPath}.worklog.json` tagged `choreID`; editing entries keep
  `decisionID`. At most one track is open at a time (the single lock) and each
  writes into its own files — closing one track leaves the other's state
  byte-unchanged (group 5(e)).
- **1.8 — typecheck.** `tsc --noEmit --strict --target es2022 --module esnext
  --moduleResolution bundler` clean on the gate **and** the repo mirror (exit 0)
  and on the harness runtime itself.

**Editing lifecycle unchanged (B7):** `decide_validate`, `decide_close`,
`decide_amend`, `decide_compare`, `decide_cycle` tool bodies are byte-identical
to the pre-change baseline snapshot
(`/tmp/opencode/task029/baseline/global-before.ts`); `decide_declare` is the
baseline body plus exactly the mandated 8-line single-lock block (proven by
byte-removal comparison, group 3).

## 2. Entry-file creation skill (tasks 2.1–2.4)

`.opencode/skills/entry-file/SKILL.md` (new):

- **2.1** — frontmatter `name: entry-file` (matches the directory) and a
  description covering **create and update** of a workspace entry file.
- **2.2** — body: an entry file (`ENTRY.md` at the workspace root) is the
  **owner's important notes** plus enough identity to orient the agent — not a
  catalogue of mechanisms; it replaces nothing; `methodology/manifest.md` is a
  different thing.
- **2.3** — asks the owner first, naming the exact workspace; without approval,
  do nothing; never for the framework workspace or any unapproved workspace; no
  workspace gets an entry file **automatically**.
- **2.4** — how to create (minimal template: identity line +
  dated owner's notes) and how to update (short dated note); states the write
  happens **inside a declared non-editing chore** — which is why no separate
  gate carve-out is needed.
- **2.5 (optional)** — registering the skill path in
  `~/.config/opencode/opencode.jsonc` `skills.paths` was **rejected by the
  owner** when proposed and is therefore **not done** (optional per the task;
  fallback is reading the skill file by absolute path when the owner asks).

## 3. Mirror and parity (tasks 3.1–3.2)

`plugins/decision-gate.ts` re-synced byte-for-byte to the global copy with its
existing 7-line MIRROR header (lines 4–10) preserved. Parity:

```
$ sed '4,10d' plugins/decision-gate.ts | sha256sum
140808f048e258e1aef842c22a38ff809cde05cde4f0610b5856f990911e42ea  -
$ sha256sum ~/.config/opencode/plugins/decision-gate.ts
140808f048e258e1aef842c22a38ff809cde05cde4f0610b5856f990911e42ea  ...
```

Global is 1068 lines; mirror 1075 (= global + 7 header lines). Proven again in
harness group 4.

## 4. Verification artifacts (task 4) + proof harness

Harness under `/tmp/opencode/task029/` following the TASK-023/024/026/027
precedent: `extract.js` reads the **live loaded plugin** and cuts the chore
gate bodies verbatim (brace-balanced, string-aware); the generated
`e2e-runtime.ts` embeds them (JSON-quoted), and at run time **re-extracts** the
same bodies from the live plugin, byte-compares (COPY CHECK), then runs the
behavioral groups against fresh live-extracted bodies compiled into an imported
module. The plugin's **baseline** pre-change snapshot and the mirror snapshot
sit in `/tmp/opencode/task029/baseline/` (separating provenance from drift
evidence). Idempotent; re-run fresh for this report, exit 0. Full output
preserved at `/tmp/opencode/task029/proof-output.txt` and embedded below:

```
(proof-output.txt — reproduced verbatim)

1. COPY CHECK — copied bodies (embedded) vs loaded plugin (byte-identity)
  PASS: copy choreOpen:  — (117 bytes / 117 bytes live)
  PASS: bodies/choreOpen.body.txt round-trip: 
  PASS: copy choreCycleOpen:  — (117 bytes / 117 bytes live)
  PASS: bodies/choreCycleOpen.body.txt round-trip: 
  PASS: copy editingOpen:  — (95 bytes / 95 bytes live)
  PASS: bodies/editingOpen.body.txt round-trip: 
  PASS: copy choreDeclareAllowed:  — (129 bytes / 129 bytes live)
  PASS: bodies/choreDeclareAllowed.body.txt round-trip: 
  PASS: copy choreOnFirstCall:  — (146 bytes / 146 bytes live)
  PASS: bodies/choreOnFirstCall.body.txt round-trip: 
  PASS: copy choreCycleEndStatus:  — (141 bytes / 141 bytes live)
  PASS: bodies/choreCycleEndStatus.body.txt round-trip: 
  PASS: copy idleChoreState:  — (135 bytes / 135 bytes live)
  PASS: bodies/idleChoreState.body.txt round-trip: 
  PASS: CHORE_OPEN_STATUSES literal live == embedded
  PASS: no leftover embed placeholder
  PASS: live-bodies module importable (fresh re-extraction)

2. STRUCTURAL source-order checks (live gate text)
  PASS: chore gate logic defined, in order
  PASS: state interface adds chore field
  PASS: loadState defaults chore to idle (existing files still load)
  PASS: idle default present in the catch branch
  PASS: GOVERNANCE_TOOLS adds the three chore tools
  PASS: chore_declare / chore_close / chore_cycle tools registered
  PASS: chore_declare decides via choreDeclareAllowed
  PASS: chore_declare enters chore_declared and writes its own chore record
  PASS: chore_cycle terminates via choreCycleEndStatus
  PASS: chore_cycle body never writes s.phase (B4)
  PASS: decide_cycle body never writes s.chore (B4)
  PASS: after-hook writes chore worklog on the chore's own path
  PASS: after-hook tags chore entries choreID, editing entries decisionID
  PASS: edit-capable gate text: OR-branch precedes the unchanged editing gate
  PASS: OR-branch flips chore_declared → chore_working
  PASS: editing gate message unchanged
  PASS: editing approved → acting flip intact
  PASS: decide_declare carries the single-lock refusal (B2)
  PASS: edit-capable set still { bash, edit, write }

3. EDITING LIFECYCLE UNCHANGED (baseline vs live tool bodies)
  PASS: decide_validate body byte-identical to baseline — 4642 bytes
  PASS: decide_close body byte-identical to baseline — 1214 bytes
  PASS: decide_amend body byte-identical to baseline — 2947 bytes
  PASS: decide_compare body byte-identical to baseline — 2916 bytes
  PASS: decide_cycle body byte-identical to baseline — 4638 bytes
  PASS: decide_declare = baseline byte-for-byte + the 8-line single-lock block only — baseline 1154B / live 1593B / lock at line 14
  PASS: decide_declare still idle-only and tail intact
  PASS: decide_validate still demands informed_by + domain_consulted
  PASS: decide_cycle still ends editing cycles closed→idle

4. DEPLOY parity — repo mirror minus MIRROR header == global
  PASS: mirror carries the 7-line MIRROR header (global path rule)
  PASS: stripped mirror == global (sha256) — 140808f048e258e1…
  PASS: global/mirror line counts (mirror = global + 7) — 1068 / 1075

5. BEHAVIORAL checks

(a) B1 — a chore declares and its work is permitted
  PASS: declare from idle accepted (choreDeclareAllowed)
  PASS: declareChore enters chore_declared
  PASS: chore_declared is OPEN (access granted)
  PASS: first edit-capable call permitted via the chore
  PASS: first call flips to chore_working — status=chore_working
  PASS: chore_working is OPEN (tools ARE allowed)

(b) B2 — the single lock: no new declare while a cycle is open; accepted after close
  PASS: chore declare refused while an editing cycle is open
  PASS: editing declare refused while a chore is open
  PASS: chore declare refused while a chore is open
  PASS: chore_close submits (marker, not a third state)
  PASS: submitted chore no longer permits edit calls
  PASS: choreCycleOpen stays true while submitted — the cycle is still open (judges run)
  PASS: declare refused while the chore is submitted (still open until judges settle)
  PASS: after an all-pass cycle the chore is closed
  PASS: choreCycleOpen false once closed (lock released)
  PASS: closed chore is NOT open (lock released)
  PASS: a declare after close is accepted

(c) B3 — the three judges run on a chore with no mental model
  PASS: judged-pass → closed
  PASS: user-ruled-continue → closed
  PASS: user-ruled-revise → chore_working
  PASS: user-ruled-discard → closed
  PASS: chore_cycle enforces all-three-PASS
  PASS: chore_cycle routes disagreement/failure to the user
  PASS: chore_cycle judges with NO mental model (declaration + work log)
  PASS: chore_cycle reuses the existing verdict shape
  PASS: after user-ruled-revise the chore returns to chore_working and the single lock still holds

(d) B6 — an entry-file write is refused outside a chore, permitted inside one
  PASS: write to ENTRY.md with editing idle + chore idle → REFUSED
  PASS: write to ENTRY.md in an approved editing decision → permitted (editing path unchanged)
  PASS: write to ENTRY.md inside chore_working → PERMITTED via the chore
  PASS: write to ENTRY.md blocked again once the chore is submitted (judging)

(e) B4 — closing one track leaves the other unchanged; records separate
  PASS: a full editing cycle leaves the chore track byte-unchanged — {"status":"chore_working","sessionID":"","choreID":"chore-004","recordPath":"/tmp/opencode/task029/records/chore-004.json","submitted":false}
  PASS: closing the chore leaves the editing phase unchanged — phase=idle
  PASS: chore record is its own (record_type chore + own state)
  PASS: chore record written to its own record_path by chore_declare

(f) B7 — the editing flow still works with no chore open
  PASS: editingOpen pure path intact
  PASS: an editing declare is accepted from both-idle (no chore involved)

6. SKILL — entry-file (B5)
  PASS: skill file exists at .opencode/skills/entry-file/SKILL.md
  PASS: frontmatter name: entry-file (matches the directory)
  PASS: description covers create and update
  PASS: teaches creating an entry file
  PASS: teaches updating an entry file
  PASS: asks the owner first, naming the exact workspace
  PASS: no approval → do nothing
  PASS: never for the framework workspace or any unapproved workspace
  PASS: no workspace gets an entry file automatically
  PASS: entry file is the owner's important notes (+ identity), not a mechanism catalogue
  PASS: it replaces nothing, and methodology/manifest.md is a different thing
  PASS: creation template = identity line + dated owner notes
  PASS: the write happens inside a declared non-editing chore (no gate carve-out)
  PASS: skill directory = <framework>/.opencode/skills/entry-file

7. NO PROHIBITED CONTENT
  PASS: decision-gate.ts has no consumer workspace name
  PASS: decision-gate.ts has no consumer workspace name
  PASS: SKILL.md has no consumer workspace name
  PASS: harness sources carry no consumer workspace name

E2E VERIFY: ALL PASS (102/102)
plugin verified: 1068 lines sha256 140808f048e258e1…
```

## Tooling validations (B8)

- `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution
  bundler` — **clean, exit 0** on the global gate, the repo mirror, and the
  harness runtime (`--typeRoots <framework>/node_modules/@types`).
- `openspec validate --all` (framework repo) → **10 passed, 0 failed (10
  items)** — includes `change/non-editing-chore-and-entry-file`. Exit 0.
- `openspec doctor` (framework repo) → **OpenSpec root: ok**, references none.
  Exit 0.
- `sed '4,10d' plugins/decision-gate.ts | sha256sum` == global `sha256sum`
  (both `140808f048e258e1…`, given in full above). MIRROR header intact.

## Benchmarks

- **B1 (chore declares and works)** — group 5(a): declare → `chore_declared`;
  first edit-capable call → `chore_working` AND permitted. **PASS**.
- **B2 (the lock)** — group 5(b): both directions refused while open
  (editing-open blocks a chore declare; chore-open blocks chore and editing
  declares), still refused while the chore is **submitted** (judges pending),
  accepted after `closed`; also proven via `decide_declare`'s structural
  refusal text. **PASS**.
- **B3 (judges, no mental model)** — group 5(c): judged against declaration +
  work log, no `informed_by`, existing verdict shape; all-PASS → `closed` and
  disagreement/failure → owner ruling (continue/revise/discard). **PASS**.
- **B4 (no clash)** — group 5(e) + structural: chore record/work log are its
  own (`record_type: "chore"`, own `record_path`); full editing cycle leaves
  the chore track byte-unchanged; closing the chore leaves the editing phase
  unchanged; `chore_cycle` never writes `s.phase`, `decide_cycle` never writes
  `s.chore`. **PASS**.
- **B5 (skill exists, owner-gated)** — group 6: file + frontmatter, create and
  update taught, ASK THE OWNER FIRST + name the workspace, no automatic
  creation, framework/any-unapproved excluded, owner's-notes definition.
  **PASS**.
- **B6 (write governed via the chore path)** — group 5(d): an entry-file write
  is refused with both tracks idle, permitted in `chore_working`, blocked again
  once submitted; the editing path (approved) is unchanged. **PASS**.
- **B7 (editing lifecycle unchanged)** — group 3 (five editing tool bodies
  byte-identical to baseline; `decide_declare` = baseline + only the 8-line
  lock block; `decide_validate`'s `informed_by` + `domain_consulted`
  requirements intact) + group 5(f). **PASS**.
- **B8 (scope + tooling)** — only the plugin (global + mirror) and the new
  skill changed this session; typechecks green (gate/mirror/harness); validate
  10/10; doctor ok; no consumer workspace name in any created artifact;
  `methodology/manifest.md`, the agent files, the judge files, and the main
  specs untouched (see Scope held). **PASS**.

## Scope held

Session touch-set: the authoritative global
`~/.config/opencode/plugins/decision-gate.ts`; the repo mirror
`plugins/decision-gate.ts` (re-synced byte-identical apart from the MIRROR
header); the new `.opencode/skills/entry-file/SKILL.md`. The `~/.config/opencode/
opencode.jsonc` edit (2.5) was proposed and **rejected by the owner** — not
applied. Officially out of scope and untouched: `methodology/manifest.md`, the
three judge files, `.opencode/agent/*`, `.opencode/skills/video-editing/SKILL.md`,
`openspec/specs/*` main specs, the change's delta specs (lifecycle at moment
three), the editing lifecycle itself (proven), `openspec/plugins/decision-gate.ts`
(pre-existing out-of-scope duplicate copy — not touched), and any consumer
workspace name (the only occurrences of the example word in this task are in the
planner's `task.md` / `testing.md`, where the prohibition rule itself is stated —
none appear in any created artifact). The framework repo's working tree carried
substantial pre-existing uncommitted work from earlier tasks (TASK-022–028,
checkpoint-50, brain/entry-file wiring); this session's delta is exactly the
mirror plus the new skill (plus the two report/evidence files).

## Open items for the owner

- The **independent tester session** per `openspec/tasks/TASK-029/testing.md`
  (checks C0–C10) is due; its verdict + evidence land in
  `.saa/evidence/TASK-029-testing-evidence.md`.
- Moment three — ticking the change's `tasks.md` checkboxes, the two registry
  entries (NON-EDITING CHORE MACHINE, ENTRY-FILE CREATION MECHANISM), and
  archive — belongs to the change-confirmation step after the tester's
  verification, mirroring how TASK-026 and the `domain-brain-declared-block`
  change were closed.
- Live-run note: a real chore through a live video-editing primary session was
  impractical from this maintenance session (the boundary hook binds
  video-editing sessions only); per the task's protocol, the deterministic
  harness is the primary evidence, as TASK-026/027 established.