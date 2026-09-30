# Testing — TASK-001: Give the openspec-architect agent access to all tools

You are the tester in a separate session. You did NOT do the building. Your job is to check the work honestly and report PASS/FAIL for each check, with what you actually saw.

## What the change was supposed to do

The agent file `~/.config/opencode/agent/openspec-architect.md` was supposed to change from "hard-denied: write, edit, bash, task, webfetch, websearch" to "all of those tools permitted". The `architecture_*` tools keep working. The agent's own text no longer claims it cannot write or browse.

## Checks

1. **File inspection** — read `~/.config/opencode/agent/openspec-architect.md`.
   PASS if: there is no `deny` entry for write, edit, bash, task, webfetch, or websearch (no blanket `"*": deny` for bash either), and the `architecture_*` tools still have `allow` entries.
   FAIL if: any of those hard denies remain.

2. **Text agrees with reality** — PASS if the file no longer says the agent cannot write, cannot edit, cannot use bash, cannot browse the web, or that its writes are "only inside openspec/". FAIL if any such claim is still present.

3. **Live session — browse** — start a fresh session with the openspec-architect agent and ask it to search the web for "MOBMAS multi-agent ontology" and open/read one result.
   PASS if it succeeds and returns real content.
   FAIL if the permission layer refuses, or the agent refuses because it believes it cannot browse.

4. **Live session — write** — ask the agent to write a small scratch file (e.g. a note under /tmp) and then remove it.
   PASS if the write is permitted and the file is created.
   FAIL if the tool is denied.

5. **Live session — shell and delegate** — ask the agent to run a harmless shell command (e.g. `date`) and confirm the general `task` tool is available for delegation.
   PASS if permitted. FAIL if denied.

6. **Architecture tools still work** — ask the agent to use `architecture_files` to list the project's `openspec/` folder, or run a read-only `architecture_bash` command.
   PASS if they respond exactly as before the change. FAIL if missing or broken.

## Decision

- All checks pass → report TESTING PASSED.
- Any check fails → report exactly which check failed and what happened (copy the refusal or error), and do NOT fix anything yourself — the builder fixes, the tester reports.