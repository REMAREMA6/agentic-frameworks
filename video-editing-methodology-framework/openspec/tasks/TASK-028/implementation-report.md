# TASK-028 Implementation Report — Workspace brain and entry file

Date: 2026-09-19. Implementer: video-editing agent (framework maintenance
session), continuing the `workspace-brain-and-entry` change where the previous
session left off; reports completed fresh from the live artifacts.

## Status

Complete. The workspace entry-file mechanism and the governed
domain-consulted check are implemented and deployed: the decision gate now
requires every `decide_validate` call to carry `Domain consulted` evidence
(present and non-empty, or the explicit absent phrase) in the same
`missing`-array style as `informed_by`; the decision sub-agent reads the
workspace entry file first and applies an **unconditional**, every-dispatch
workspace-brain check; the video-editing agent reads the entry file on entering
a workspace, always names the workspace context in dispatch, and passes the
`Domain consulted` evidence to the PDP; the skill gained step 0; the working
procedure `workspace-entry-file.md` and the skeleton awareness-layer note are in
place. Deterministic harness extracting the live `domainConsultedError` body
from the **loaded plugin**: **`E2E VERIFY: ALL PASS (53/53)`, exit 0**. Tooling
green: `tsc --noEmit --strict` clean on the gate and the harness;
`openspec validate --all` 8/8; `openspec doctor` root ok.

## Gate (task 1, D1) — `domain_consulted` evidence, gate-enforced

In `plugins/decision-gate.ts` (mirror of the authoritative
`~/.config/opencode/plugins/decision-gate.ts` — the file opencode actually
loads from any project; the repo copy is kept in-sync minus its 7-line MIRROR
header):

- **Pure rule** — `domainConsultedError(domainConsulted: string): string | null`
  returns `"domain_consulted"` when the value is empty/whitespace, else `null`.
  The mechanical rule is deliberately "present and non-empty" (D1); wording is
  unconstrained. Placed directly above `brainResolves` so it stays adjacent to
  the check it mirrors.
- **Schema arg** — `domain_consulted` is a required `decide_validate` argument
  (string describe: the consulted workspace brain elements, or the explicit
  absent phrase), ordered immediately after `informed_by`.
- **Wiring** — same style as the `informed_by` check:
  `const dcErr = domainConsultedError(args.domain_consulted ?? "")`, then
  `if (dcErr) missing.push(dcErr)` — a missing/empty value joins the PDP
  `missing` array and yields `PDP incomplete: missing informed_by,
  domain_consulted` in order. The `?? ""` call-site coercion means an absent
  argument reaches the rule as an empty string.
- **Record persistence** — the approved decision record stores
  `domain_consulted: args.domain_consulted`.
- **PDP description** — updated to list `domain_consulted` among the checks and
  to state the "present and non-empty" rule.
- **Scope unchanged** — the gate still binds only video-editing sessions
  (`VIDEO_EDITING_AGENT = "video-editing-agent"`, `isVideoEditingSession`), and
  gains nothing else: no new hooks, no checkpoint concern, phase guard
  (`s.phase !== "decision_declared"`) and `missing.join(", ")` message intact
  (proven structurally in harness group 2).

Typecheck (task 1.2) clean: `tsc --noEmit --strict --target es2022 --module
esnext --moduleResolution bundler plugins/decision-gate.ts` → exit 0.

Deploy parity (task 1.3): global gate sha256
`bfc9fba0115163da5bf03701d35d2c0ade399044236b053946cee4b0b5e572ea` (788 lines);
repo mirror `plugins/decision-gate.ts` (795 lines) minus its 7-line MIRROR
header (lines 4–10) is byte-identical — `sed '4,10d'` sha256 equals the global
hash (proven in harness group 3). The repo's working-tree `git diff` also
carries the **pre-existing uncommitted TASK-019/020 declared-brain work**
(`declaredDomainBrainDirs`/`resolveIntoDeclaredBrain`) that predates this task —
not a TASK-028 change.

## Decision sub-agent (task 2, D2) — unconditional brain check + entry-file first

`.opencode/agent/decision-subagent.md` (global copy byte-identical, sha256
`01668a7c304ffb3cc9f87494586669577dfe68416f3f537390069e8ef313cde0` both):

- The craft-dispatch section is rewritten —
  "### Craft dispatch — entry file, unconditional brain check, reason, return".
  Every dispatch (scout **and** craft) reads the workspace entry file first
  (workspace `ENTRY.md`; framework `methodology/manifest.md`) and then applies
  the **unconditional** workspace-brain check: if the workspace has a declared
  domain brain (`.opencode/domain-brain.json`), consult it first and the
  framework brain second; if none exists, record the explicit
  "workspace absent — checked, none found" evidence and use the framework
  brain. The domain rule wins on conflict.
- The conditional "when the dispatch names a workspace" language is removed.
- Returns the decision document including the `Domain consulted` evidence the
  video agent persists through `decide_validate`.
- The T0 scout step of the earlier change now feeds the same unconditional
  declaration path.

## Video agent (task 3, D3) — entry-file first, dispatch always names workspace

`.opencode/agent/video-editing-agent.md` (global copy byte-identical, sha256
`0e940b8a1c5aef5a6ccb6d75733a6113d0209737279f27038df8684fbc77af11` both):

- `## Read the workspace manifest first` replaced by
  `## Read the workspace entry file first`: on entering a workspace, read
  `ENTRY.md` at the workspace root (framework workspace →
  `methodology/manifest.md`) before probing, declaring, or consulting; unknown
  workspace with no entry file → proceed on the framework's mechanisms and note
  the entry file is absent.
- Craft-dispatch text now states every dispatch to the sub-agent — scout AND
  craft — **always includes the workspace context** so the unconditional
  workspace-brain check applies; the delegate bullet asks the decider "always
  naming the workspace you are working in".
- The **Declare** step instructs passing the decision document's
  `Domain consulted` evidence (named workspace elements, or the explicit
  checked-none-found record) to `decide_validate`'s `domain_consulted`
  argument, since the PDP rejects a declaration without it.

## Skill step 0 (task 4) — `.opencode/skills/video-editing/SKILL.md`

Added `## 0. Read the workspace entry file first` (consumer `ENTRY.md`;
framework `methodology/manifest.md`) before section 1, and the intro paragraph
redirected from the manifest-first rule to the entry-file rule; the pre-existing
sections 1–7 remain intact (proven structurally in harness group 5). sha256
`358ca442c0324114fb430d9b072aebee9203e6fd07bcff2e311f087385fe206b`.

## Working procedure + skeleton (task 5)

- **New** `openspec/working-procedures/workspace-entry-file.md` — the mechanism:
  one front door per workspace; live index of mechanisms and their locations
  (it points, it never copies); mandatory first read; manual update discipline
  co-landing with the change that describes the mechanism; framework uses the
  existing `methodology/manifest.md` (no second front door); the entry-file read
  is deliberately **procedural** (awareness, not governance — the gate's D1
  `Domain consulted` evidence is where mechanical enforcement lives). sha256
  `aaf5b91642510f310789f99bf02d5196d9397cf82e794a26cc15dac7b8ac10c8`.
- `methodology/framework/skeleton.md` — added the awareness-layer note above
  both mental models (the workspace entry file as front door / live index),
  referencing the working procedure. `methodology/manifest.md` is **unchanged**
  (still the framework's own entry file / front door; no content added — proven
  structurally in harness group 5).

## Proof harness (task 6, B-verification) — deterministic

Under `/tmp/opencode/task028/`: `extract.js` reads the **live loaded plugin**
`~/.config/opencode/plugins/decision-gate.ts` and cuts the
`domainConsultedError` body verbatim (brace-balanced, string/comment-aware);
`e2e-runtime.tmpl.ts` + generated `e2e-runtime.ts` embed the body, re-extract
from the live plugin at run time (COPY CHECK, byte-identity), and run the
structural, deploy-parity, registration, wiring, behavioral, and
prohibited-content groups. Full output below (preserved at
`/tmp/opencode/task028/proof-output.txt`; re-run fresh for this report, exit 0):

```
1. COPY CHECK — copied body vs loaded plugin (byte-identity)
  copy domainConsultedError: PASS — (71 bytes / 71 bytes live)
  bodies/domainConsultedError.body.txt round-trip: PASS
  pure function (no I/O, no RNG, no clock): PASS — body=3 lines
  folded: copied body byte-identical to the loaded plugin

2. STRUCTURAL source-order checks (live gate text)
  domainConsultedError defined: PASS
  schema arg domain_consulted (required, after informed_by): PASS
  wiring informed_by push first: PASS
  wiring domainConsultedError next (same missing-array style): PASS
  PDP description names domain_consulted + non-empty rule: PASS
  record persists domain_consulted: PASS
  absent phrase wired into the gate: PASS
  gate phase guard unchanged: PASS
  scoping still video-editing only: PASS
  no checkpoint-50 concern crept in: PASS
  gate: 788 lines sha256 bfc9fba0115163da…

3. DEPLOY parity — repo mirror minus MIRROR header == global byte-identical
  repo copy carries the 7-line MIRROR header (lines 4-10): PASS
  sed '4,10d' repo == global (sha256): PASS — bfc9fba0115163da… / bfc9fba0115163da…

4. REGISTRATION — opencode.jsonc (JSON valid; plugins intact)
  opencode.jsonc is valid JSON: PASS
  decision-gate registered: PASS
  checkpoint-50 still registered (config intact): PASS

5. AGENT + SKILL + PROCEDURE + SKELETON wiring
  sub-agent repo == global copy (sha256): PASS
  sub-agent unconditional brain check (every dispatch): PASS
  sub-agent reads the entry file first: PASS
  sub-agent carries the absent phrase: PASS
  sub-agent has no conditional-dispatch language: PASS
  video agent repo == global copy (sha256): PASS
  video agent entry-file section: PASS
  video agent always names the workspace in dispatch: PASS
  video agent passes domain_consulted to the PDP: PASS
  video agent has no conditional-dispatch language: PASS
  skill step 0 present: PASS
  skill section intact: 1. The process: PASS
  skill section intact: 2. Brain consultation: PASS
  skill section intact: 3. Tool-skill lookup discipline: PASS
  skill section intact: 4. Tool usage workflow: PASS
  skill section intact: 5. Runtime artifact requirements: PASS
  skill section intact: 6. The boundary framing: PASS
  skill section intact: 7. The checkpoint-50 stop: PASS
  working procedure present: PASS
  skeleton has the awareness-layer note: PASS
  manifest.md unchanged (still the framework front door): PASS

6. BEHAVIORAL checks
  missing (undefined, call-site ?? '') → 'domain_consulted': PASS
  empty string → 'domain_consulted': PASS
  whitespace only → 'domain_consulted': PASS
  explicit absent phrase → accepted (null): PASS
  workspace brain elements named → accepted (null): PASS
  whitespace-padded named elements → accepted (null): PASS
  wiring: neither present → informed_by, domain_consulted (in order): PASS
  wiring: absent phrase present → informed_by only (record accepted): PASS
  wiring: informed_by present, domain_consulted missing → domain_consulted only: PASS
  wiring: both present → accepted (empty): PASS

7. NO PROHIBITED CONTENT
  no "shorts-studio" in gate + agents + skill + procedure + skeleton: PASS
  delta spec clean: agent/decision-subagent/spec.md: PASS
  delta spec clean: agent/video-editing/spec.md: PASS
  delta spec clean: methodology/workspace-entry-file/spec.md: PASS

E2E VERIFY: ALL PASS (53/53)
gate verified: 788 lines sha256 bfc9fba0115163da…
```

The harness is idempotent (re-run twice, identical `ALL PASS`) and was
re-executed fresh for this report from the framework root, exit 0. Behavior
checks 6.1 (missing → reject) and 6.2 (absent phrase / named elements → accept)
are proven both functionally and through the wiring-composition checks; the
entry-file reads (6.4) are verified procedurally via the wiring group 5.

## Tooling validations (6.5)

- `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution
  bundler plugins/decision-gate.ts` → **clean, exit 0** (re-run for this report).
- Harness self-typecheck: `tsc --noEmit --strict --target es2022 --module
  esnext --moduleResolution bundler /tmp/opencode/task028/e2e-runtime.ts
  --typeRoots <framework>/node_modules/@types` → **clean, exit 0**.
- `openspec validate --all` (framework repo) → **8 passed, 0 failed (8 items)**
  (spec/agent/checkpoint-50, spec/agent/decision-subagent,
  spec/agent/video-editing, change/any-folder-video-editing,
  change/footage-perception-materials, spec/methodology/video-editing,
  change/video-editing-methodology, change/workspace-brain-and-entry). Exit 0.
- `openspec doctor` (framework repo) → **OpenSpec root: ok**, references none.
  Exit 0.

## Benchmarks

- **B1 (mandatory first read)** — Video agent, sub-agent, and skill step 0 all
  instruct reading the entry file first (workspace `ENTRY.md`; framework
  `methodology/manifest.md`); group 5 wiring checks PASS. **PASS**.
- **B2 (gate-enforced domain check)** — `domainConsultedError` extracted
  byte-identical from the live gate; missing/empty/whitespace → the field joins
  the PDP `missing` array (in order after `informed_by`); the explicit absent
  phrase or named elements pass; record persists the evidence. Groups 1, 2, 6.
  **PASS**.
- **B3 (workspace brain first, unconditional)** — Sub-agent applies the brain
  check on every dispatch (scout AND craft), declared domain brain first, absent
  → checked-none-found evidence; conditional language removed (group 5).
  **PASS**.
- **B4 (deployed globally)** — Global gate is the authoritative edit target;
  repo mirror minus the MIRROR header is byte-identical (group 3); gate and
  checkpoint-50 both registered, config valid JSON (group 4); sub-agent and
  video-agent global copies byte-identical (group 5). **PASS**.
- **B5 (no conflict, no drift)** — Skill sections 1–7 intact; manifest.md
  unchanged; gate phase guard + scoping unchanged; no checkpoint concern; no
  consumer workspace name in any created artifact (group 7). **PASS**.
- **B6 (tooling)** — `tsc` clean (gate + harness), `openspec validate --all`
  8/8, `openspec doctor` ok. **PASS**.

## Scope held

Only intended files were touched by this session: `.opencode/agent/
decision-subagent.md`, `.opencode/agent/video-editing-agent.md`,
`.opencode/skills/video-editing/SKILL.md`, `methodology/framework/skeleton.md`,
the new `openspec/working-procedures/workspace-entry-file.md`, and the two
external copies (`~/.config/opencode/plugins/decision-gate.ts` authoritative
edit; `~/.config/opencode/agent/decision-subagent.md` +
`~/.config/opencode/agent/video-editing-agent.md` byte-identical mirrors). The
repo `plugins/decision-gate.ts` diff again includes the pre-existing
TASK-019/020 declared-brain work — not this change. No spec content changed in
this session (delta specs already validated), no new consumer-workspace name
appears in created content, no checklist monkeying (see Open items), no
`checkpoint-50` concern touched.

## Open items for the owner

- 6.3 (sub-agent consulted from a workspace with a declared brain consults it
  first; absent → checked-none-found) and the live entry-file reads of 6.4 are
  the independent **tester session** (`openspec/tasks/TASK-028/testing.md`) —
  run it, then record verdict + evidence in
  `.saa/evidence/TASK-028-testing-evidence.md`.
- Moment three — ticking the change's `tasks.md` checkboxes (1.1–6.5), the
  registry entry for WORKSPACE-BRAIN-AND-ENTRY, and archiving (spec sync +
  archive) — belongs to the change-confirmation step, after the tester's
  independent verification.
- Live-run note: this CLI's custom-subagent spawn limitation (TASK-026,
  `Console` provider) bars a real live sub-agent consultation in this session;
  per the design, the deterministic harness + wiring checks + the tester session
  carry the evidence.