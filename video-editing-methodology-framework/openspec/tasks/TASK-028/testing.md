# TASK-028 testing — Workspace brain + entry file (verify the builder's claims)

## Setting

You are a SEPARATE tester session. You did not build this change. The builder
claims their work satisfies benchmarks B1–B5 of
`openspec/tasks/TASK-028/task.md`. Your job: verify those claims against the
live system and report PASS/FAIL per check. Where the builder says the harness
passed, you re-run it fresh (or, where a re-run is impractical, replay the
builder's exact command and confirm its output reproduces). Never take the
builder's word alone — take the builder's word PLUS primary evidence you
obtained yourself.

Leave the task registry entry UNCHECKED and unedited. Ticking it is the
Architect's moment-three call, not yours.

## Environment facts (ground truth — use these, do not re-derive)

- The loaded gate plugin is the GLOBAL copy
  `~/.config/opencode/plugins/decision-gate.ts` (authoritative). The repo copy
  `plugins/decision-gate.ts` is a MIRROR with a 7-line header (lines 4–10)
  stating "Change the GLOBAL copy first, then mirror it here." Parity proof:
  `sed '4,10d' plugins/decision-gate.ts | sha256sum` ==
  `sha256sum ~/.config/opencode/plugins/decision-gate.ts` (before this change
  both were `5e4b8557…`; after the change both must be a NEW equal sha).
- Agent files: `.opencode/agent/decision-subagent.md` and
  `.opencode/agent/video-editing-agent.md` are repo-authoritative; global
  copies `~/.config/opencode/agent/decision-subagent.md` and
  `~/.config/opencode/agent/video-editing-agent.md` must be byte-identical
  (`diff` empty).
- Skill `.opencode/skills/video-editing/SKILL.md` is project-local ONLY — no
  global copy.
- The checkpoint-50 plugin (TASK-027) is already done; it must be untouched
  by this work.
- The gate binds only video-editing sessions
  (`isVideoEditingSession`, guards at lines ~694/748) — non-video sessions
  pass untouched.

## What the builder should have touched (scope check)

- Gate: `~/.config/opencode/plugins/decision-gate.ts` FIRST (the loaded one),
  then mirrored into `plugins/decision-gate.ts` keeping the MIRROR header.
- Sub-agent + video agent: repo copies, then global copies byte-identical.
- Skill: `.opencode/skills/video-editing/SKILL.md`.
- NEW `openspec/working-procedures/workspace-entry-file.md`.
- Mechanism note in `methodology/framework/skeleton.md`.
- `methodology/manifest.md` must be UNTOUCHED (it already is the framework's
  entry file).

Anything else changed (specs, procedures, registries, the checkpoint-50
plugin, consumer workspace config) is a violation unless the builder flags it
here and you accept the flag with the user.

## Checks (run in order; stop at first FAIL)

### C0 — Provenance / protect-against-what-you-validate

1. Locate where the builder's claimed evidence lives. It must be
   `.saa/evidence/TASK-028-*` (inside the repo, non-/tmp). If it is only in
   /tmp or only in a chat, note it as a provenance concern (not automatically
   a FAIL — the harness rip is the authority).
2. Confirm the gate was edited GLOBAL-first, then mirrored: the MIRROR header
   in `plugins/decision-gate.ts` is intact, and `sed '4,10d'` of the repo copy
   equals the global file byte-for-byte (sha equal). If the repo copy differs
   from the global in any body line, FAIL.
3. If the builder's evidence files live-mount or embed the live files' data,
   record that they refresh at read time. If evidence embeds a copy, check the
   embedded data vs the live files NOW — if the live file and the embedded
   copy disagree, FAIL (stale evidence).

### C1 — Harness re-run (the authority for the gate logic)

Re-run the builder's harness fresh (the exact command the report cites; if the
builder left a run script under /tmp/opencode/task028/, use it) and confirm:

- Output line `E2E VERIFY: ALL PASS` and exit 0.
- Any `COPY CHECK`/provenance line that states the EMBED markers were
  re-extracted from the LIVE global gate at run time and match the claimed
  hashes.
- No `SPOT CHECK: FAIL`, no skipped checks (a check skipped is a FAIL until
  you verify it an equivalent way and record that verification).

### C2 — Gate: Domain consulted enforcement (matches B1)

From primary evidence (reading `~/.config/opencode/plugins/decision-gate.ts`
yourself, plus the harness output):

1. `decide_validate`'s schema accepts a `domain_consulted` arg (string), next
   to `informed_by`.
2. The check logic rejects when `domain_consulted` is missing/empty, with a
   reason naming the field; accepts the explicit phrase "workspace absent —
   checked, none found"; accepts a non-empty wording that names workspace
   elements. Confirm the harness drives the extracted pure function with those
   four cases (missing, empty, absent-phrase, named-elements) and all four
   behave as required.
3. The missing-field check is wired into the `missing` array (the same
   mechanism that rejects a missing `informed_by`), NOT a separate early
   return that could skip the rest of the PDP.
4. The decision record JSON written by `decide_validate` persists
   `domain_consulted` alongside `informed_by` (the record path it writes must
   contain the field — check the function's record-writing code).
5. The record-structure/brain checks still run (the change did not disable
   `brainResolves` or the judges' criteria).

### C3 — Sub-agent: unconditional check + entry-file read (matches B2)

From `.opencode/agent/decision-subagent.md` (and its global copy):

1. The document opens with the unconditional FIRST step: check for a
   workspace-specific mental model (workspace `.opencode/domain-brain.json`
   per the dispatch's workspace context), and for EVERY decision — no
   dispatch condition may skip it.
2. When present: consult the workspace brain FIRST (domain mental model →
   domain ontology → domain knowledge base), framework brain SECOND, citing
   workspace elements before framework elements.
3. When absent: record "workspace absent — checked, none found" and use the
   framework brain.
4. The conditional language is REMOVED: the parenthetical "(when the dispatch
   names a workspace and that workspace has a declaration)" is gone, and the
   line "If the named workspace has no declaration, use only the framework
   brain (unchanged)." is gone.
5. The entry-file read step precedes brain navigation (workspace `ENTRY.md`;
   framework workspace → `methodology/manifest.md`).
6. The `Domain consulted:` field remains in the decision document template
   with the absent-case phrase as the recorded evidence.
7. Global copy is byte-identical (C0 already implied it; state it explicitly
   here).

### C4 — Video agent: entry-file first read + always-named dispatch (matches B3)

From `.opencode/agent/video-editing-agent.md` (and its global copy):

1. Entering a workspace: BEFORE probing media, declaring decisions, or
   consulting the brain, read the workspace entry file (`ENTRY.md` at root;
   framework → `methodology/manifest.md`).
2. Every dispatch to the decision sub-agent (scout AND craft) includes the
   workspace context, so the unconditional check applies.
3. The manifest-first instruction is consistent with the entry-file rule (one
   rule, not two: framework's entry file IS manifest.md).
4. Global copy byte-identical.

### C5 — Skill step 0 (matches B3)

From `.opencode/skills/video-editing/SKILL.md`:

1. An explicit step 0 exists: read the workspace entry file before anything
   else (consumer workspace → `ENTRY.md`; framework → `methodology/manifest.md`).
2. The rest of the skill (sections 1–7, Consumers) is coherent with step 0 —
   no contradictions with the video agent.
3. No global skill copy exists (the skill is project-local).

### C6 — Working procedure + skeleton + manifest (matches B4)

1. `openspec/working-procedures/workspace-entry-file.md` exists and describes
   the mechanism: `ENTRY.md` at the workspace root, a live index of the
   workspace's mechanisms and their locations (brain paths, databases/
   catalogues, working procedures, plugins, rules), mandatory first read,
   manual update discipline co-landing with any mechanism change; the
   framework's entry file is `methodology/manifest.md`; an entry file points —
   it never copies mechanism content.
2. `methodology/framework/skeleton.md` carries the mechanism note (entry file
   as front-door/awareness layer above both mental models).
3. `methodology/manifest.md` content is UNCHANGED (`git diff` shows no edit).
4. Existing procedure files (`tiny-chunk-delegation.md`,
   `templates/checkpoint-50.md`) are untouched.

### C7 — Regressions / tooling (matches B5)

1. The gate still binds only video-editing sessions: `isVideoEditingSession`
   and its guards are intact (structural check — the new field cannot break
   non-video tester/SAA flows).
2. The decision lifecycle, the judges, the declared-brain block, and the
   checkpoint-50 plugin are untouched (`git status`/`git diff` scoped to the
   intended files).
3. `tsc --noEmit --strict` is clean on the gate (compile the global gate
   against the SDK types, as prior tasks did: the global SDK is
   `~/.config/opencode/node_modules/@opencode-ai/sdk` — if types are missing,
   point `typeRoots` at the project's `node_modules/@types/node` whose global
   version is the SDK's dependency source; report the exact command and its
   exit 0).
4. `openspec validate --all` passes (expect 8/8) and `openspec doctor` passes
   (root ok).
5. `git status` in the repo shows only intended files plus pre-existing state
   (attach a copy of `git status` to the report).
6. NO consumer workspace name appears in any created content (the prohibited
   example is the shorts workspace — `shorts-studio` must not appear in specs,
   procedures, task files, or reports; mention in the report why the name was
   present in `openspec/changes/workspace-brain-and-entry/` narrative is fine,
   but NOT in created content).

### C8 — Report

1. The implementation report (`openspec/tasks/TASK-028/implementation-report.md`)
   exists and maps every benchmark B1–B5 to evidence.
2. The evidence files are present under `.saa/evidence/TASK-028-*` with the
   harness output and the failure-mode outputs (the four rejected/passed
   cases) captured.
3. The builder's report states the exact harness command and its exit code so
   you could re-run it — and you did (C1).

## Verdict

- PASS if C0–C8 all pass. Write the verdict and the evidence to
  `.saa/evidence/TASK-028-testing-evidence.md` (non-/tmp), with the harness
  re-run output appended.
- FAIL at the first failing check — say which check, what you observed, and
  the exact proof (command + output). No partial credit; a FAIL goes back to
  the builder for revision and the chain re-tests.

Do NOT tick any registry entry. Do NOT modify any file outside
`.saa/evidence/TASK-028-testing-evidence.md` and (optionally) this testing
report's own notes. Your testing report
(`openspec/tasks/TASK-028/testing-report.md`) goes to the user, who carries it
to the Architect for the final gate.
