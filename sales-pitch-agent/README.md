# Sales Pitch agent — build kit

**This folder is reference material. It is never operated.**

The live setup is the source of truth:

- `~/.config/opencode/agent/sales-pitch-agent.md` — the identity
- `~/.config/opencode/skills/sales-pitch-*/SKILL.md` — the ten skills

This kit exists so someone starting from nothing can reconstruct the agent. Files are copied across by hand, in both directions. If the live setup and this kit ever disagree, **the live setup is right.**

## What is here

| Path | What it is |
|---|---|
| `live-global/agent/sales-pitch-agent.md` | copy of the live identity |
| `live-global/skills/sales-pitch-*/SKILL.md` | copy of the ten live skills |
| `data-workspace/README.md` | the empty data workspace, explained |

## No engine yet

The `spitch` engine — `build`, `init`, `update` — is not built. Until it is, a target project is set up by hand: copy the identity and skills into the project's `.opencode/`, and create `pitches/`. The engine, when it exists, belongs in `engine/` and is the only part ever run.

## The agent in one line

A sales pitcher: it diagnoses the pitch, selects one conversation method, one qualification check, and one pitch structure from nine framework skills, and writes the pitch itself to `pitches/`. No coaching, no outreach tools, no mental model.
