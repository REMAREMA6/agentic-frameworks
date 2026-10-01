## Why

The video editing agent has a governed lifecycle only for editing decisions. Non-editing work — registry upkeep, file maintenance, mirroring artifacts, writing an entry file — has no path, so it either rides the editing machine (which wrongly demands a mental-model citation) or happens with no record at all. Separately, there is no mechanism for the owner to leave important workspace context where the agent will read it first.

Both were decided with the owner across this session. They are one change because creating an entry file is itself non-editing work: the chore track is what makes the entry-file write legal and governed.

## What Changes

- **Non-editing chore track (two states).** The decision gate gains a second, minimal track for non-editing work:
  - `chore_declared` — declaring is how the agent gets access to work (mirrors editing's `approved`).
  - `chore_working` — entered on the first edit-capable tool call; tools ARE allowed here.
  - When the work is done the **three judges check it** — against the declaration and the work log, with **no mental model**. All three must pass; disagreement goes to the owner (unchanged rule).
  - A passed cycle moves to **`closed`**. **Without `closed`, no new declare can be done — editing or non-editing.** The `closed` state is the single lock shared by both machines.
- **Chore and editing machines do not clash.** Same plugin, same hook, same record/work-log machinery, but the two machines never share a phase value; the shared rule is simply that one open cycle must reach `closed` before another declare (of either kind) is accepted.
- **Owner-gated entry-file creation skill.** A new skill (`.opencode/skills/entry-file/SKILL.md`) held by the video editing agent teaches how to create and update a workspace `ENTRY.md`. The agent MUST ask the owner first and never creates one on its own. No workspace therefore gets an entry file automatically — including the framework repo.
- **One existing file is touched:** `decision-gate.ts` (the loaded global copy and its repo mirror) gains the chore track. This is unavoidable: it is the only component that can *allow* tools, and a second plugin cannot override its block. All other files are untouched.

## Capabilities

### New Capabilities
- `agent/non-editing-chore`: the two-state non-editing chore track — declare grants access, working allows tools, the three judges verify the work without a mental model, a passed cycle closes, and no new declare (editing or non-editing) is accepted until the open cycle is closed.
- `agent/entry-file-creation`: the owner-gated entry-file creation/update skill held by the video editing agent — what an entry file is (the owner's important notes, not a mechanism index), the create/update steps, and the mandatory owner approval before any file is created.

### Modified Capabilities
<!-- None. The existing `methodology/workspace-entry-file` spec still describes an older
     "live index" entry-file shape that the owner has since corrected; that spec is
     deliberately NOT modified by this change (owner ruling: touch no existing
     artifacts). The conflict is recorded in design.md as an open item for the owner. -->

## Impact

- **Existing file, additive change:** `~/.config/opencode/plugins/decision-gate.ts` (the loaded copy) plus the repo mirror `plugins/decision-gate.ts` — the chore track, the tool-permission OR-branch, and the `chore_declare` / `chore_close` / `chore_cycle` tools. Global-first, then mirror (existing discipline).
- **New files:** `.opencode/skills/entry-file/SKILL.md`; optionally one line in `~/.config/opencode/opencode.jsonc` `skills.paths` so the skill loads by itself (otherwise the agent reads it by path when the owner asks).
- **Untouched:** `methodology/manifest.md`, the three judge files, the video agent and decision sub-agent files, all existing specs, and every workspace — no `ENTRY.md` is created anywhere by this change.
- **Non-goals:** no editing-lifecycle change; no change to how editing decisions are declared, validated, or judged; no repo gains an entry file automatically.
