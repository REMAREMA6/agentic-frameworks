# Tasks — the generic Decision sub-agent

Applied by RECON-TASK-005-2. Each task states the change and how it was verified.

## 1. Generalise the agent definition

- [x] `~/.config/opencode/agent/decision-subagent.md` — `mode: subagent` → **`mode: all`**
- [x] Description rewritten: the **generic decision consultant for every agent**,
      not the video agent's senior editor
- [x] Field-specific wording removed — verified: no match for `video`, `ffmpeg`,
      `junior`, `senior editor`, `judge`, `ENTRY.md`, `domain-brain`, `artifact_writer`
- [x] Body rewritten around the rule: consult the relevant framework / mental
      model, check the question, hand the decision over
- [x] Read-only except the decision artifact: `edit: deny` / `write: deny` with a
      single allow for `.opencode/artifacts/**`, `bash: allow`
- [x] Mirror: none exists at `agentic-frameworks/.opencode/agent/decision-subagent.md`
      — the global copy is the only copy, so there is no byte-identity pair to keep

**Verified:** `rg -in 'video|ffmpeg|junior|senior editor|artifact_writer|domain-brain|ENTRY\.md|judge'`
on the file → no matches.

## 2. Create the Decision folder

- [x] `agentic-frameworks/decision/` created
- [x] `decision/openspec/config.yaml` — schema + context
- [x] `decision/openspec/README.md` — the register, states the rule
- [x] `decision/openspec/changes/generic-decision-consultant/proposal.md`
- [x] `decision/openspec/changes/generic-decision-consultant/design.md`
- [x] `decision/openspec/changes/generic-decision-consultant/tasks.md` (this file)
- [x] **No framework, no mental model, no knowledge base** inside `decision/` —
      there is no `specs/` directory here because there is nothing of the agent's
      own to promote into one

**Verified:** `ls -R decision/` shows `openspec/` only, containing `config.yaml`,
`README.md`, and the one change folder.

## 3. Record the rule

- [x] Rule stated verbatim in `decision/openspec/README.md`
- [x] Rule stated verbatim in `changes/generic-decision-consultant/proposal.md`
- [x] Rule restated as the design's governing constraint in `design.md`

## 4. Verify nothing else moved

- [x] `openspec validate --all` — 13 passed, 0 failed
- [x] No existing framework folder touched
- [x] No mental model created, moved, or edited by this task

## Not done here

- **Nothing outstanding.** The one consequence of the original read-only design —
  the video editing framework's decision-gate flow expecting a written
  `decision.md` artefact — was resolved by the follow-up on 2026-09-25: the agent
  may now write its decision artifact under `.opencode/artifacts/**`, so that flow
  works as described. The video framework's register was not touched.
