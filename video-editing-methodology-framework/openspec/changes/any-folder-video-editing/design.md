## Context

The framework's tools must be consumer-agnostic (see proposal.md — Why, and the 
`specifics` delta spec). Today `tools/edit`'s `remotion-render` subcommand has a built-in
default project path (`/home/lordwhitefire/shorts-studio`) injected at
`tools/edit:421-426`, and its `--project` help text names that path (`tools/edit:404-406`).
The captured doc `methodology/tool-skill/remotion/official-docs.md:16` also names the same
path. This is the B5 defect the TASK-008 coherence gate recorded; TASK-006's task.md had
mandated the path, so this change supersedes that mandate.

The `cmd_remotion_render` function already validates `args.project` (a real directory with
a `package.json`) via `tools/edit:281-286`, so removing the default is safe: misuse already
yields a clear non-zero exit.

## Goals / Non-Goals

**Goals:**
- Make `remotion-render --project` explicit and required — no built-in default path.
- Remove every concrete consumer path/name from the governed framework content
  (`tools/edit`, `methodology/tool-skill/remotion/official-docs.md`).
- Keep behavior identical for all other `tools/edit` subcommands (probe/validate unaffected).

**Non-Goals:**
- No change to `tools/probe`, `tools/validate`, or the agent/skill definitions.
- No change to how the agent navigates the intent brain or runs validation.
- No new CLI flags beyond making `--project` required.

## Decisions

**1. `--project` becomes `required=True` on the `remotion-render` parser (decision: make it
argparse-required).**
Remove the `default=None` and the auto-detect block at `tools/edit:421-426`, and add
`required=True` to the `--project` argument. Rationale: the framework's tools live in this
repo and the agent that uses them is defined here, so the tool correctly knows that a
consumer project is always external and must be named — `argparse required=True` is the
least code and gives a standard usage error on omission. Alternatives considered:
- *Keep `default=None` + a `die(...)` message* — same user-visible result but more code and
  leaves the fallback logic in place; rejected as it preserves the "default project" mental
  model we are removing.
- *Keep the shorthand-studio path as an optional convenience default* — directly conflicts
  with the no-consumer-names requirement; rejected.

**2. Help text names no consumer path (decision: describe an explicit argument).**
Rewrite the `--project` help to say "consumer project dir with Remotion installed. Required.
Point it at any project that has Remotion installed." Rationale: the spec delta requires the
help to name no consumer path while making the argument obvious.

**3. `official-docs.md:16` keeps the version note, drops the path (decision: redact the
filesystem path only).**
Change the line to state the installed Remotion version and that it is installed in the
consumer project the agent is pointed at, without `/home/lordwhitefire/shorts-studio`.
Rationale: the version note is useful tool-skill reference material; the violation is only
the concrete consumer path; the spec's second requirement permits an engine-version note
without naming a directory.

## Risks / Trade-offs

- **[Breaking change]** Any caller or agent run that invoked `remotion-render` without
  `--project`, relying on the shorthand-studio default, will now get a usage error.
  → Mitigation: the agent is the only intended caller and it is directed by the user's
  instruction to name the folder; the tool error message tells exactly what to pass. The
  existing `cmd_remotion_render` already validated the project dir, so real runs pass
  `--project` explicitly anyway.
- **[Spec path mismatch]** The framework spec for R17 lives in the not-yet-archived
  `video-editing-methodology` change, not in main `openspec/specs/`. This change's delta
  spec at `specs/methodology/video-editing/spec.md` will later need to be reconciled when
  that change is archived.
  → Mitigation: confirmed the main `openspec/specs/` is empty; the delta is written as a
  new capability and its requirements are explicit, so sync/archive can fold it in cleanly.

## Migration Plan

1. Edit `tools/edit`: make `--project` required, remove the auto-detect block, update help
   text.
2. Edit `methodology/tool-skill/remotion/official-docs.md:16` to drop the consumer path.
3. Verify with `rg -in "shorts|/home/lordwhitefire" methodology/ tools/
   .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md` → zero,
   and run `tools/edit remotion-render --help` + a `--project` business-as-usual render to
   confirm the required flag works.
4. Rollback: revert the two file edits (the tool keeps a one-line opening for `--project`
   on each real call, so nothing depends on the removed default).
