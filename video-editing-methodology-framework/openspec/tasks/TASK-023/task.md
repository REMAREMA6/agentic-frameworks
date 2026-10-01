# TASK-023 — Domain-brain declared block, group 2: the framework declares its own brain

## What and why

Group 1 (TASK-022) built the enforcement mechanism: the gate plugin reads each
workspace's `.opencode/domain-brain.json` and **hard-blocks the video-editing
agent** from everything declared in it — read AND write, every phase. That
mechanism is built, tested, and proven on a fixture workspace.

But right now the **framework workspace itself has no declaration** — so the
framework's own intent brain (`methodology/intent/**` — the mental model, the
ontology, the knowledge base) is still directly readable by the video agent.
The whole change says the framework must **not be special-cased**: it is
blocked by the same dynamic mechanism as any consumer workspace, declared in
the same universal format.

This task is **group 2 of the `domain-brain-declared-block` change**
(`openspec/changes/domain-brain-declared-block/` — design D5; delta spec
"Workspaces declare their brain in a universal three-part format", scenario
"Framework declares its own brain"; tasks.md 2.1). It is deliberately small:
the lock already exists (TASK-022); this task **installs the lock on the
framework's own door** by declaring the framework's brain like any workspace
would.

## What to change

**Exactly one file:** `/home/lordwhitefire/video-editing-methodology-framework/.opencode/domain-brain.json`

Content (from design D5):

```json
{
  "mental_model": ["methodology/intent/mental-model"],
  "ontology": ["methodology/intent/ontology"],
  "knowledge_base": ["methodology/intent/knowledge-base"]
}
```

Rules:

- The paths are **relative to the framework root** — that is how
  `loadDeclaredBrain` resolves them (`path.resolve(cwd, entry)`).
- Exactly the **three brain-part keys**. `rules` / `skills` are optional
  domain-navigation keys; the framework does not declare them (D5 shows only
  the three parts).
- Valid, parseable JSON. No comments, no trailing commas, no absolute paths,
  no consumer workspace name (B3/B6 in the parent change).
- The gate re-reads the declaration on every governed call, so the block takes
  effect as soon as the file exists — **no plugin change needed**.
  Do NOT touch the plugin or anything else.

## Benchmarks

- **B1** — After this change, when anyone reads `.opencode/domain-brain.json`
  at the framework root, it is valid JSON declaring exactly `mental_model`,
  `ontology`, and `knowledge_base`, each pointing (`methodology/intent/…`) at a
  directory that exists.
- **B2** — After this change, when a governed video-editing session in the
  framework workspace calls `read` / `glob` / `grep` / `list` / `write` /
  `edit` or a `bash` command whose arguments resolve into any
  `methodology/intent/**` path, the tool boundary refuses it with a
  `DECISION-GATE:` error, in every phase — the framework brain is now blocked
  by the same mechanism TASK-022 proved, with **no hardcoded exception**.
- **B3** — After this change, when the video agent reads or writes exactly
  `.opencode/domain-brain.json`, it stays permitted in any phase (the T0
  carve-out still works; the declaration file itself is never in the blocked
  set).
- **B4** — After this change, the declaration is the **only** change: `git
  status` (framework repo) shows only the new file, no plugin / agent / skill /
  procedure / spec / judge file changed, and no consumer workspace name
  appears in the declaration.
- **B5** — After this change, a deterministic proof under
  `/tmp/opencode/task023/` embeds the **actual** `loadDeclaredBrain` /
  `resolveIntoDeclaredBrain` bodies from the loaded plugin
  (`~/.config/opencode/plugins/decision-gate.ts`), runs them against the
  framework root, and prints `ALL PASS` for: (a) the framework declaration
  resolves to exactly the three brain paths; (b) `methodology/intent/**`
  targets are blocked for all six tools + a `bash` command string; (c) the
  declaration file is exempt for read AND write; (d) regression — a workspace
  with no declaration stays unblocked.

## Scope

- Change: ONLY
  `video-editing-methodology-framework/.opencode/domain-brain.json` (+ TASK-023
  evidence under `/tmp/opencode/task023/`).
- Do NOT touch: the plugin (global or mirror), agent files, the skill, working
  procedures, judge files, specs, the change's own `tasks.md` checkboxes, or
  any consumer workspace (shorts-studio's declaration is its own
  workspace-side action, not configured from this repo).
- No consumer workspace name, no absolute path, in the declaration.
- The registry entry `TASK-023` stays UNCHECKED until moment three; the parent
  entry `DOMAIN-BRAIN DECLARED BLOCK` stays UNCHECKED until the whole change
  is confirmed.
- The tiny-chunk procedure and its 50% checkpoint (TASK-017) apply if this job
  is delegated in chunks, per their own rules.

## Why this design (one paragraph for the reader)

The plugin already reads `.opencode/domain-brain.json` from `process.cwd()` on
every governed call, so pointing it at the framework's own intent folders is
the smallest possible change that makes the framework obey its own rule. There
is no new mechanism and no new code to prove — group 1 built the lock, group 2
installs it on the framework's own door, exactly as any consumer workspace
would declare its own brain. The framework gets zero special treatment; the
decision sub-agent, as the only brain reader, keeps full access through its own
session.