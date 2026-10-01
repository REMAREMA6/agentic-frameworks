## Why

The video editing framework's tools are meant to be consumer-agnostic (manager spec R17:
"Framework is domain-agnostic and consumable" — the framework SHALL NOT name any specific
consumer). But `tools/edit`'s `remotion-render` subcommand hardcodes the consumer project
path `/home/lordwhitefire/shorts-studio` as its default, and one captured doc names that
same consumer path. So the agent does not truly work "in any folder you point it at" — it
silently falls back to one specific folder unless `--project` is always passed explicitly.
This is the B5 defect the TASK-008 coherence gate recorded, and it is a real usability gap
for the agent.

## What Changes

- **`tools/edit` — `remotion-render` `--project` becomes an explicit, required argument.**
  Remove the hardcoded default project `/home/lordwhitefire/shorts-studio` and the
  auto-detect fallback. The agent (or the user, in whatever they tell the agent) always
  supplies `--project <folder>`, so the tool works in any folder. **BREAKING** for any
  caller that relied on the default; the tool already exits with a clear message if the
  given project directory or `package.json` is missing.
- **`methodology/tool-skill/remotion/official-docs.md`** — remove the consumer-specific
  line that names `/home/lordwhitefire/shorts-studio`; the doc keeps the installed Remotion
  version note without naming a concrete consumer path.
- **Spec discipline** — refine the "no consumer names" requirement so the tools take an
  explicit project argument rather than defaulting to a consumer path. This resolves the
  cross-task clash TASK-008 flagged (TASK-006 mandated the path; this change removes it).

## Capabilities

### New Capabilities
- `methodology/video-editing`: Refines the framework's consumer-agnostic discipline so the
  tools accept an explicit project argument and never hardcode a consumer path.

### Modified Capabilities
<!-- No main-spec capability is modified: the main `openspec/specs/` is empty and the prior
     framework spec still lives inside the un-archived `video-editing-methodology` change.
     This change adds the refined consumer-agnostic + explicit-project requirements directly. -->

## Impact

- **`tools/edit`** — `remotion-render` argument handling (`--project` becomes required; the
  auto-detect default block is removed; help text no longer names a consumer path).
- **`methodology/tool-skill/remotion/official-docs.md`** — one consumer-naming line removed.
- **Interaction with TASK-006/TASK-008** — resolves the B5 no-consumer-names defect;
  supersedes TASK-006's mandate that the tool default to `/home/lordwhitefire/shorts-studio`.
- **No change** to `tools/probe`, `tools/validate`, or the agent's core definitions.
