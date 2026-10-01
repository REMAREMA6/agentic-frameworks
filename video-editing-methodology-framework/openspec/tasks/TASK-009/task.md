# TASK-009 — Implementation: make the video editing agent work in any folder

You are the Builder for TASK-009. This task implements the planned change
**`any-folder-video-editing`** (planning artifacts at
`openspec/changes/any-folder-video-editing/` — read proposal.md, the spec delta under
`specs/methodology/video-editing/`, design.md, and tasks.md before you start).

## Why

The framework's tools claim to be consumer-agnostic, but `tools/edit`'s
`remotion-render` subcommand secretly defaults to one specific consumer folder
(`/home/lordwhitefire/shorts-studio`) when the user does not pass `--project`. That means
the video editing agent does not truly work "in whatever folder the user points it at" —
it silently falls back to that one path. The TASK-008 coherence gate recorded this as the
B5 defect. This task removes the hidden default so the agent always works in the folder
the user names.

## What to build

Two small, surgical edits — nothing else.

**1. `tools/edit` — `remotion-render` `--project` becomes required.**
- Add `required=True` to the `--project` argument of the `remotion-render` subparser
  (currently `p.add_argument("--project", default=None, ...)` around line 404).
- Delete the auto-detect fallback block (currently around lines 421-426) that sets
  `args.project = "/home/lordwhitefire/shorts-studio"` when `--project` was omitted.
- Rewrite the `--project` help text so it **names no consumer path** and tells the caller
  to point it at any project that has Remotion installed.

The function that uses the project (`cmd_remotion_render`) already validates that the
project directory exists and has a `package.json`, exiting non-zero with a clear message —
do not change that validation; it is what makes a wrong `--project` a clean error.

**2. `methodology/tool-skill/remotion/official-docs.md` — drop the consumer path.**
- Line ~16 names `/home/lordwhitefire/shorts-studio`. Remove that filesystem path while
  keeping the installed Remotion version note (the "Remotion 4.0.495 / `@remotion/cli`"
  fact). The doc should say the version is the one installed in whatever consumer project
  the agent is pointed at — with no concrete path.

## Benchmarks — how you know it worked

- **BM1** — After this change, when the user runs
  `tools/edit remotion-render --help`, the output documents `--project` as required and
  contains neither `shorts-studio` nor `/home/lordwhitefire`.
- **BM2** — After this change, when the user runs `tools/edit remotion-render` without
  `--project`, the tool exits non-zero with an argparse usage error stating `--project` is
  required. It does NOT fall back to any hidden default path.
- **BM3** — After this change, when the user runs `tools/edit remotion-render --project
  /some/folder ...` and the folder does not exist, the tool exits non-zero with the
  existing clear message ("consumer project directory not found: ..."). This proves
  `--project` is still accepted and validated the same way as before.
- **BM4** — After this change, from the repo root,
  `rg -in "shorts|/home/lordwhitefire" methodology/ tools/
  .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md` returns
  **zero** matches.
- **BM5** — After this change, `methodology/tool-skill/remotion/official-docs.md` still
  tells the reader which Remotion version the tool-skill captures describe, but names no
  consumer directory.
- **BM6** — After this change, nothing changed except the two files above plus the ticked
  boxes in `openspec/changes/any-folder-video-editing/tasks.md` (tasks 1.1–3.4).

## Constraints

- Edit **only** `tools/edit` and `methodology/tool-skill/remotion/official-docs.md`, and
  tick the checkboxes in `openspec/changes/any-folder-video-editing/tasks.md` (1.1–3.4).
  Do not modify `tools/probe`, `tools/validate`, the agent definition, the skill, or any
  other file.
- No installs, no network. `tools/edit` already wraps the installed engines; the
  verification greps and `--help` runs need nothing new.
- Do not rename the `--project` flag and do not change what a successful render does —
  only remove the default and the consumer naming.
- The planning files under `openspec/` (this task, the change, the registry) legitimately
  contain the consumer token in prose; the requirement governs the framework's own content
  (`methodology/`, `tools/`, the agent definition), not the planning files. Do not "fix"
  planning files.

## Done

You finish when the two edits are on disk, boxes 1.1–3.4 are ticked, and all six
benchmarks hold. Report what you changed and the evidence for each benchmark in the
standard implementation report at `openspec/tasks/TASK-009/implementation-report.md`.
Do not print the report in chat — write the file.