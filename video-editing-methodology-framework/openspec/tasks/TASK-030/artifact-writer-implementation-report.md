# TASK-030 — Artifact-writer role architecture implementation report

Implemented 2026-09-24, directly per owner instruction, as the second half of the
demo-enabler work (the first half — the chore-open spawn enabler — is recorded in
`gate-enabler-implementation-report.md`). The chore-demo (`chore-demo.md`) could
not produce a genuine governed record while the decision sub-agent and the three
judges were read-only chat reactors and the video agent re-spawned the senior on
every question. This change makes the judgment trail durable on disk, sessions
resumable, and failures fail-stop. Planning artifacts were updated and validated
(`openspec validate --all` 10/10 PASS): change `cbr-error-case-bank` proposal.md
bullets + impact, design.md Decision 10 + goals, tasks.md task 4.4, and the
change's `specs/agent/video-editing/` delta (spawn-once/resume + judge-verdict
requirements).

## What changed

### 1. The decision sub-agent (senior) became an artifact-writer

`.opencode/agent/decision-subagent.md` + global mirror
`~/.config/opencode/agent/decision-subagent.md` (byte-identical) rewritten:

- He now **writes his own declaration** during a scout (`.opencode/domain-brain.json`
  content) instead of returning it for the junior to write.
- On a craft consult he **writes the decision document** to
  `<workspace>/.opencode/artifacts/<decision-id>/decision.md` — split into
  **FOR THE JUDGE** (reasoning, citations, precedence — the judges' basis) and
  **FOR THE VIDEO AGENT** (the self-contained instruction).
- He **returns only the minimal fields**: the `informed_by` entries, the
  `Domain consulted` evidence, and the directive verbatim.
- Sessions are **resumable** (Sessions section): spawn once, resume the same
  session for later dispatches.
- Permission profile: `edit: deny`, `write: allow` (thinking artifacts only),
  `bash: allow` (platform requirement for custom subagents), plus the
  `artifact_writer: true` marker in the frontmatter description.

### 2. The three judges became artifact-writers

`judge-traceability.md`, `judge-domain-relevance.md`, `judge-cognitive-content.md`
in both mirrors (framework `.opencode/agent/` + `~/.config/opencode/agent/`,
byte-identical) rewritten:

- Each judge **writes its verdict artifact** to
  `<workspace>/.opencode/artifacts/<decision-id>/judge-<name>.md` (verdict, reason,
  evidence used, basis) — per-judge files avoid write races.
- Each returns a **one-line confirmation**:
  `Verdict: PASS|FAIL — written to <path>`.
- Sessions resumable; permission profiles now `edit: deny` + `write: allow`
  + `bash: allow` with the `artifact_writer: true` frontmatter marker.

### 3. The video agent (junior) flow updated

`.opencode/agent/video-editing-agent.md` in both mirrors:

- **Scout = spawn once.** The senior is spawned once on entry; the senior writes
  the declaration itself.
- **Consult = resume the same session** (`task_id` + `subagent_type` preserved,
  so the gate classifies the resume identically).
- **Judges:** each writes and returns a verdict artifact; the junior reads the
  three verdict artifacts; **all PASS → judged-pass; any FAIL → stop and raise
  to the owner** before closing anything.

### 4. The gate learned the artifact-writer carve-out (both plugin copies)

`~/.config/opencode/plugins/decision-gate.ts` (loaded global, edited first) and
`plugins/decision-gate.ts` (repo mirror, byte-identical apart from the 7-line
MIRROR header):

- `readPermissionProfile` previously parsed only permission-block keys. It now
  also scans the **whole frontmatter** for the `artifact_writer: true` substring
  and sets `profile["artifact_writer"] = "true"`.
- `agentPermissionEditCapable` now returns **non-edit-capable** when `edit: deny`
  AND the artifact-writer marker are both present — even with `write: allow`.
  These agents write only thinking artifacts, never edit-work, so they are
  spawnable/resumable in any phase.
- The chore-open OR-branch (Decision 9 / task 4.3) is untouched; the CBR agent
  stays edit-capable by profile (spawnable in a chore via that branch).

### 5. Schema correction found live (the config error and its fix)

First attempt put `artifact_writer: true` inside the `permission:` block. On
launch, opencode refused the files:

```
Configuration is invalid at /home/lordwhitefire/.config/opencode/agent/judge-cognitive-content.md
↳ Expected PermissionRuleConfig, got true permission.artifact_writer
```

Root cause: opencode's config schema accepts only allow/deny rule values per
permission key; a boolean key is invalid there. Fix (applied to all eight agent
files + both gate copies): the marker moved into the frontmatter **description
text** (a plain string, schema-safe), and the gate detects it by scanning the
frontmatter block. Permission blocks now contain only valid values
(`edit: deny`, `write: allow`, `bash: allow`, etc.).

### 6. Consequential edits

- `methodology/framework/artifacts.md`: label renamed to "informed by (brain
  element — cited for the judge)".
- `openspec/tasks/TASK-030/chore-demo.md` A.1 (senior writes the decision doc,
  spawn once/resume) and A.5 (judges write verdict artifacts, junior reads them,
  FAIL → stop).

## Where

| Thing | Path |
|---|---|
| Decision sub-agent (senior) | `.opencode/agent/decision-subagent.md` + `~/.config/opencode/agent/decision-subagent.md` |
| Three judges | `.opencode/agent/judge-{traceability,domain-relevance,cognitive-content}.md` + `~/.config/opencode/agent/` mirrors |
| Video agent (junior) | `.opencode/agent/video-editing-agent.md` + `~/.config/opencode/agent/` mirror |
| Gate plugin | `~/.config/opencode/plugins/decision-gate.ts` (edited first) + `plugins/decision-gate.ts` (repo mirror) |
| Artifacts label | `methodology/framework/artifacts.md` |
| Runbook | `openspec/tasks/TASK-030/chore-demo.md` (A.1/A.5) |

## Verification

All checks run and recorded:

- **Mirror parity:** `DECISION-PARITY-OK`, `TRACE-PARITY-OK`, `DOMAIN-PARITY-OK`,
  `COGNITIVE-PARITY-OK`, `JUNIOR-PARITY-OK` (agent files byte-identical between
  framework `.opencode/agent/` and `~/.config/opencode/agent/`), and
  `GATE-PARITY-OK` (`tail -n +4` global == `tail -n +11` repo — the only difference
  is the documented 7-line MIRROR header).
- **Marker placement:** grep shows zero indented `artifact_writer` keys inside any
  permission block (the invalid shape), and exactly one marker phrase per agent
  file (in the description text, all four agents).
- **Plugin syntax:** `node --check decision-gate.ts` → `GATE-SYNTAX-OK`.
- **Gate classification simulation:** a Node harness replicating
  `readPermissionProfile` + `agentPermissionEditCapable` against the real files
  returns non-edit-capable for all four artifact-writers:
  `decision-subagent → true`, `judge-traceability → true`,
  `judge-domain-relevance → true`, `judge-cognitive-content → true`.
- **Resume safety:** resumes carry `subagent_type` (a required task param), so
  `target` is non-empty on resume and the carve-out applies in any phase — a
  bare resume with an empty target never reaches the phase check.
- **`openspec validate --all`:** 10 passed, 0 failed (10 items).

Read-back of the edited files confirmed the full expected content (head, tail,
line counts) after every write.

## What was NOT done here

- The chore-demo itself was NOT run — correctly. Only a governed
  `video-editing-agent` primary session can produce the genuine chore record
  (`chore-001.json` + worklog); running it from this session would be refused at
  `chore_cycle`. The demo is the next step, in a fresh governed session, with
  cwd `/tmp/opencode/cbr-chore-fixture/`.
- No real `case-bank/` was created or touched anywhere.
- The CBR agent's classification was not changed (stays edit-capable; spawned in
  a chore via Decision 9).

## Next step

Relaunch `opencode` (config now loads cleanly), then run
`openspec/tasks/TASK-030/chore-demo.md` end to end in a fresh
`video-editing-agent` session (fixture `/tmp/opencode/cbr-chore-fixture/`), then
the tester re-runs check 19 + checks 22–24.