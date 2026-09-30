# TASK-001 — Give the openspec-architect agent access to all tools (including web browsing)

## Why

The Architect (the `openspec-architect` agent) is currently locked down by machine-enforced permissions: it cannot write or edit files, cannot run general shell commands, cannot delegate with `task`, and cannot browse the web. That lockout is blocking real work — the Architect needs to research online (it must look up the real MOBMAS methodology before the Orchestrator is built), and right now it keeps telling the user "I can't browse."

Decision: give the Architect access to ALL of opencode's standard tools. The specialized `architecture_*` tools stay installed and keep working. If the user later sees the Architect doing something they don't want, they will place a restriction then — nothing is restricted upfront after this change.

## What to change

One file: `~/.config/opencode/agent/openspec-architect.md`

1. **Permission block (frontmatter):** remove the hard denies for `write`, `edit`, `bash`, `task`, `webfetch`, and `websearch` so those tools are permitted. Keep the `allow` entries for `todowrite`, `glob`, `grep`, `list`, and all `architecture_*` tools (they must keep working). General `bash` must work (the `"*": deny` must go; the `"openspec *": allow` may stay or go — either way general bash works).

2. **Description and body text:** update the frontmatter `description` and the "Your permissions" section so the text agrees with the new reality: the Architect may use all opencode tools (write, edit, bash, task, web browsing) plus the `architecture_*` tools. Remove statements like "You cannot use write, edit, or bash", "Browse the web" (under cannot), and "Your only write access … inside openspec/". Do NOT redesign the rest of the document — keep the role, the three moments, the skill table, and the behavior sections as they are. The user will revise the overall architecture separately.

3. **Restart note:** the user will restart the opencode session to load the change. You do not need to do anything for that.

## Benchmarks — how the user will know this worked

- After this change, when the user starts the openspec-architect agent and asks it to search the web for the MOBMAS methodology, the agent performs a real web search and reads what it finds — no "permission denied", no tool refusal.
- When the Architect needs to write or edit a file, opencode permits it (no hard deny).
- When the Architect needs to run a normal shell command, opencode permits it.
- When the Architect needs to delegate (the general `task` tool), opencode permits it.
- All `architecture_*` tools still load and work exactly as before.
- A fresh session of the openspec-architect agent does NOT tell the user "I cannot browse / I cannot write" — its own description matches the new permissions.