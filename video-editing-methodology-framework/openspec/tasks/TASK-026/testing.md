# TASK-026 — Testing task (group 5: end-to-end verification)

## What this is

A separate tester session checks the work against the task. You did not build
it; you verify it. Read `openspec/tasks/TASK-026/task.md` first — every check
below maps to a benchmark there (B1–B6), and the task file holds the exact
target files, the live-plugin extraction pattern, and the verification protocol.

## Central rule

This group verifies the whole DOMAIN-BRAIN DECLARED BLOCK mechanism end-to-end:
the video agent is hard-blocked from every declared brain path in every phase,
the declaration file stays accessible, the decision sub-agent is the only brain
reader and is spawnable where the design says, and workspace entry can scout and
declare a brain. The verification is deterministic and evidence-based; the proof
must come from the LIVE loaded plugin, not from hand-written copies. If any
check fails, the work is NOT done — mark FAIL with the evidence and stop.

## Provenance rule (anti-drift)

The behavioral harness embeds function bodies extracted from the LIVE loaded
plugin `/home/lordwhitefire/.config/opencode/plugins/decision-gate.ts` (not the
repo mirror). The harness's run-time self-check must compare those extracted
bodies against the live plugin and show them byte-identical. Any harness whose
embedded bodies do NOT equal the live plugin's bodies is invalid evidence —
mark the relevant checks FAIL.

## Files under test (outputs of this group)

- `/tmp/opencode/task026/extract.js` — extractor from the live loaded plugin
- `/tmp/opencode/task026/e2e-runtime.ts` — proof harness (embedded bodies +
  source-order checks + behavioral checks)
- `/tmp/opencode/task026/scratch-declared/` — scratch workspace with its own
  declared brain (non-`methodology/intent` paths)
- `/tmp/opencode/task026/scratch-undeclared/` — scratch workspace with no
  declaration (and real brain-like material for the scout checks)
- `/tmp/opencode/task026/proof-output.txt` — full run output ending with
  `E2E VERIFY: ALL PASS (N/N)`, exit 0
- `openspec/tasks/TASK-026/implementation-report.md` — implementation report
  embedding the full proof output
- `.saa/evidence/TASK-026-compliance-report.md` — implementation-side evidence

## Checks

### C0 — Provenance (anti-drift)
Run the harness (from the framework root):
`node --experimental-strip-types /tmp/opencode/task026/e2e-runtime.ts`.
Confirm the header names the live plugin path, and the run-time COPY CHECK shows
the embedded bodies byte-identical to the live plugin's bodies.

*How you'll know it passed if it's true:* the harness prints its source plugin
path and zero body mismatches; the report's embedded output shows the same.

### C1 — Mirror discipline (S-h, part of B1/B6)
Confirm `/home/lordwhitefire/.config/opencode/plugins/decision-gate.ts` and
`/home/lordwhitefire/video-editing-methodology-framework/plugins/decision-gate.ts`
are byte-identical (`diff` empty; `sha256sum` equal).

*How you'll know it passed if it's true:* the diff prints nothing and the two
hashes match exactly.

### C2 — Source-order wiring of the live hook (B1, B2)
From the live plugin text, confirm by inspection (line numbers cited in the
report) that:
- **C2a** the T0 carve-out for `write`/`edit` of exactly
  `$cwd/.opencode/domain-brain.json` appears BEFORE the declared-brain block
  (~line 704 vs ~line 712) — declaration writable at T0 idle;
- **C2b** the declared-brain block appears BEFORE the governance/read-only early
  return (~line 712 vs ~line 719) — read-only tools ARE blocked;
- **C2c** the bash read-only return appears AFTER the declared-brain block
  (~line 720) — read-only bash targeting the brain is still refused;
- **C2d** the block is inside the `isVideoEditingSession` guard (line 694);
- **C2e** the task spawn gate returns before the edit-capable phase gate for
  read-only targets (~line 726 returns, ~line 727 throws) — decider spawnable in
  non-acting phases;
- **C2f** the edit-capable phase gate sits AFTER the declared-brain block
  (~line 735) — block fires in every phase.

*How you'll know it passed if it's true:* each ordering claim is citable to
specific line numbers in the live plugin, and the harness's S-checks print PASS
for the same claims.

### C3 — Five covered tools + bash block on `methodology/intent/**` from the
framework root (B1)
From the harness output and/or your own spot re-run, confirm from the framework
root: `read`, `write`, `edit`, `list`, `glob`, `grep` — plus `bash` in both the
absolute-path form and the cwd-relative whole-component form — all resolve into
the declared brain; looks-alike components (`mental-model-notes`) do NOT block;
the declaration file is exempt for both read and write.

*How you'll know it passed if it's true:* the harness's framework-workspace
checks all print PASS, and you spot-execute at least one blocked case and one
exempt case yourself and observe the same.

### C4 — Scratch workspace WITH a declared brain (B4)
Confirm `/tmp/opencode/task026/scratch-declared/` has its own
`.opencode/domain-brain.json` declaring only non-`methodology/intent` paths
(e.g. `brain-material/mm`, `brain-material/onto`, `brain-material/kb`), and the
harness shows: the block fires on that workspace's OWN declared paths; its own
declaration file stays readable/writable; paths outside the declaration are not
blocked.

*How you'll know it passed if it's true:* the harness prints PASS for the
scratch-declared group, and you can read the scratch declaration and see the
three-part format with relative, non-framework paths.

### C5 — Scratch workspace WITHOUT a declaration + T0 write (B4)
Confirm `/tmp/opencode/task026/scratch-undeclared/` initially has no
`.opencode/domain-brain.json` (no blocked paths — the designed unblocked
semantics), and the harness shows that once a declaration is written there, the
block immediately fires on the newly-declared paths (dynamic re-read).

*How you'll know it passed if it's true:* the harness's no-declaration baseline
prints no blocked paths and its post-write check prints blocked paths — same
workspace, declaration added, behavior changed.

### C6 — Decider spawnability from any workspace (B3)
Confirm from the harness: `agentPermissionEditCapable("decision-subagent")` is
`false` from the framework cwd AND from a scratch cwd (via the masked walk with
no local `.opencode/agent/`), with the GLOBAL copy the first resolution source
and read-only. Then confirm the live behavior from the implementation report:
a `task` spawn of `decision-subagent` with a scout dispatch in a non-acting
phase succeeded and returned a scout report, and the decider did not mutate
anything (the scratch workspace's declaration was NOT written by the decider).
Regressions still hold: unknown agent → edit-capable (deny-by-default), built-in
`explore` → read-only.

*How you'll know it passed if it's true:* both cwd checks and the masked walk
print PASS; the report shows the live spawn produced a scout report naming
brain parts or "no brain found" without writing the declaration itself.

### C7 — Scout finds an undeclared brain (B4)
Confirm from the implementation report (and/or re-spawn): the decider, given a
scout dispatch naming `/tmp/opencode/task026/scratch-undeclared/` (which
contains real brain-like material and no declaration), returned the found brain
parts with their paths relative to the workspace root plus the declaration
content to write — and did NOT write it itself.

*How you'll know it passed if it's true:* the report shows the scout report
with the brain parts and the declaration JSON to write, and the scratch
workspace still has no `.opencode/domain-brain.json` after the decider ran.

### C8 — Tooling validations (B5)
Run from the framework root: `openspec validate --all` (all items pass, 8/8)
and `openspec doctor` (root ok).

*How you'll know it passed if it's true:* validate prints 8 passed / 0 failed;
doctor prints root ok.

### C9 — Scope held (B6)
- `git status` (framework repo) shows NO new modification beyond the
  pre-existing state from earlier groups and this task's own
  report/evidence files — specifically no change to `plugins/decision-gate.ts`'
  content beyond its pre-existing state, no change to
  `.opencode/domain-brain.json`, no change to any agent/skill/procedure/judge
  file, no spec change, no registry tick (`openspec/tasks-registry.md` line 329
  `- [ ] **TASK-026 …**` UNCHECKED; parent entry UNCHECKED; change `tasks.md`
  lines 60–71 all `- [ ]` UNCHECKED).
- `/tmp/opencode/task026/proof-output.txt` exists; the report embeds the full
  run output ending in `E2E VERIFY: ALL PASS (N/N)`; evidence preserved in
  `.saa/evidence/TASK-026-compliance-report.md` so a `/tmp` reboot loss cannot
  destroy the executed-proof evidence (the TASK-023 lesson).
- No consumer workspace name appears in any created content.

*How you'll know it passed if it's true:* `git status` contains exactly the
pre-existing set plus this group's report/evidence files and nothing else; the
proof output is present and readable; the evidence file is on disk under
`.saa/evidence/`.

## Verdict

- **PASS** — every check C0–C9 confirmed true, evidence cited per check.
- **FAIL** — any check false or unprovable. State exactly what failed, with the
  evidence, and do not invent fixes.

## Evidence

Write your evidence file to `.saa/evidence/TASK-026-testing-evidence.md` in
this repo (evidence survives /tmp reboots — the TASK-023 lesson). Include the
check-by-check verdict, the provenance/C0 result, the live-plugin line numbers
cited for C2, your own spot-executed blocked/exempt cases, the gear of the
decider spawn (dispatch, returned scout report), the `openspec` validate/doctor
outputs, and the `git status` output. Then report the plain-language result
back, noting which checks passed, which failed (if any), and the evidence path.