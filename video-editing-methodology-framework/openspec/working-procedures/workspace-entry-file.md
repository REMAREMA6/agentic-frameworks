# Working procedure — workspace entry file

## What this is

A workspace's `ENTRY.md` holds the **owner's important notes** for that
workspace: short, dated notes the owner wants the agent to know before it does
anything else there, plus an identity line saying what the workspace is. It is
**not** a catalogue or index of the workspace's mechanisms, databases,
procedures or plugins, and it replaces nothing. An entry file replaces nothing
and duplicates nothing — it is the owner's words for the agent.

## The rule

- **Ask the owner first.** The video editing agent creates or updates an entry
  file only after asking the owner, naming the exact workspace, and getting
  approval. **No workspace ever gets an entry file automatically** — ever,
  anywhere.
- **Read first if it exists.** If an `ENTRY.md` exists at a workspace root, the
  entering agent reads it first — the video editing agent, the decision
  sub-agent, everyone — before probing media, before declaring decisions,
  before consulting the brain. The read order is unchanged. If none exists, the
  agent proceeds on the framework's own mechanisms and notes the absence.
- **Writing/updating is a declared chore.** Creating or updating an entry file
  is non-editing work performed inside a declared chore; the how-to lives in
  `.opencode/skills/entry-file/SKILL.md`.

## Update discipline (manual, ask the owner)

The entry file is updated **by hand, on the owner's approval, when there is
something important the owner wants the agent to know** — a change made here, a
note the next session must not miss. Keep it short: a dated note per item. The
entry file is the owner's notes, not a mechanism index, so there is nothing to
co-keep in sync with mechanism changes.

## The framework workspace

The framework repo has **no entry file.** `methodology/manifest.md` is the
framework's own document — what the framework is, when it applies and when it
does not, how the layers are laid out, how an agent operates inside it. It is
a **different thing**, not an entry file.

## Enforcement

The entry-file read is **procedural, deliberately** — awareness, not
governance. It is enforced by instruction (video agent, decision sub-agent,
skill step 0), not by the decision gate. The governed brain check (the
decision gate's `Domain consulted` evidence, D1) is where mechanical
enforcement lives; the entry file is for awareness. If the entry file ever must
load mechanical guarantees, that is a separate future decision.

## Related

- Consumer workspaces create their own `ENTRY.md` in their own workspace cycle,
  only after the owner approves — nothing is configured from inside the
  framework repo.
- The decision sub-agent reads the entry file first on a dispatch when one
  exists — see `.opencode/agent/decision-subagent.md`.
- The video editing agent reads the entry file on entering a workspace — see
  `.opencode/agent/video-editing-agent.md`.
- The skill's step 0 states the read — see
  `.opencode/skills/video-editing/SKILL.md`.