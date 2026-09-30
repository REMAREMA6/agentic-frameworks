# RECON-TASK-005-2 — Implementation Task (second recon, user architecture decisions)

Two user decisions change TASK-005's outputs:

1. **The mental model belongs INSIDE the documentation framework** — nothing may live outside the framework. **The Documentation Agent is NOT allowed to touch its own framework folder** (`agentic-frameworks/documentation/`) — not the design files, not the knowledge base, not the mental model, and not even its own docs inside the framework folder.
2. **The Documentation Agent IS allowed to document in other workspaces** — it writes its docs per workspace (the workspace it runs in), just never in its own framework folder.
3. **The Decision sub-agent becomes generic** (`mode: all`), no longer limited to the video agent. Every agent uses it to consult mental models. **Rule: no agent consults its own framework directly — only the Decision sub-agent consults frameworks and hands the decision over.** The Decision agent gets its own folder with its openspec design but **no framework and no mental model** of its own.

This is a **move + lock + generalise** recon, not a rebuild. Framework design, mental-model content, and behavior rules stay as they are; you are relocating files, tightening permissions, and generalising one agent.

**Sequence note:** if RECON-TASK-005 (part 1 — paperwork + `bash: allow` flip) is not done yet, all recon tasks touch agent files. Apply part 1 first, then this one, and keep byte-identical copies byte-identical at every step.

## What to do — exact scope

### A. Mental model inside the framework, agent blocked from its framework folder

1. **Move the mental model into the framework.** Move the entire `mental-models/memp/` folder (all model-kind files + `build-report.md`, content byte-for-byte, no edits) to **`documentation/mental-model/`** — inside the documentation framework folder, beside the knowledge base. Then **delete the old `mental-models/memp/` folder** so nothing of the MemP mental model remains outside the framework. (If the now-empty `mental-models/` parent remains and holds only that, remove it; if it holds other content or is used by another task, leave it and say so in the report.)
1b. **Fix the two path pointers the move breaks.** The framework's own index and README point at the old location. Update exactly these two lines, path-only, no other change to those files:
    - `documentation/index.md:33` → `mental-models/memp/` becomes `documentation/mental-model/`
    - `documentation/README.md:71` → `mental-models/memp/` becomes `documentation/mental-model/`
    These two edits are **deliberate scope exceptions** — they keep the framework's own map truthful after the move, they are not documentation content authorship. List both lines explicitly in the implementation report so the tester can see them.
2. **Point the agent at the new location.** In **both** byte-identical copies of the Documentation Agent (`~/.config/opencode/agent/documentation-agent.md` + `agentic-frameworks/.opencode/agent/documentation-agent.md`), change every mental-model reference from `mental-models/memp/` to **`documentation/mental-model/`**, and adjust wording that says the mental model sits "beside `documentation/`" or in a "memory folder of the workspace" so it says the mental model lives **inside the documentation framework**.
3. **Block the agent from its own framework folder.** In both copies, make sure the `write` and `edit` permission blocks give the agent **NO** write access under the framework folder path — every `documentation/` path in **the framework's own workspace** (`agentic-frameworks/documentation/`) is denied: not the design files, not the knowledge base, not the mental model, not `index.md`, not `docs/`.
4. **The agent's write zone = per-workspace docs in OTHER workspaces.** The agent documents in the workspace it runs in (its per-workspace `documentation/` folder) — that stays allowed. It is only the **framework's own workspace folder** that is blocked. If the permission block needs the framework-workspace path explicitly denied (e.g. `agentic-frameworks/documentation/**` denied while the general per-workspace allow stays), set it so; verify the pattern works live (the toolchain anchors path patterns — use the `**/` prefix form verified in TASK-004; probe it).
5. **Body text.** Update the agent's body text so it plainly states: the agent documents in the workspace it runs in, and it never writes in its own framework folder.

### B. Decision sub-agent generalised

6. **Generalise the Decision sub-agent.** Edit `~/.config/opencode/agent/decision-subagent.md` (and its mirror if one exists in `agentic-frameworks/.opencode/agent/` — keep them byte-identical): change `mode` to **`all`** and rewrite the description so it is **no longer video-agent-only**. It is now the **generic decision consultant for every agent**: when any agent needs a decision, it spawns the Decision sub-agent, who **consults the relevant framework / mental model and hands the decision over**. Remove video-editing-specific wording; keep it read-only (edit/write deny), bash allowed only as the platform requires. The agent checks the framework and returns the decision — it does not decide on its own and does not modify anything.
7. **Create the Decision agent's folder with its openspec design.** Create `agentic-frameworks/decision/` with an `openspec/` design architecture (e.g. `decision/openspec/` containing a README and an openspec change skeleton: `proposal.md` + `design.md` + `tasks.md` describing the generic decision consultant). **No framework content and no mental model** go in this folder — the Decision agent deliberately has none of its own; its job is to consult everyone else's.
8. **Rule recorded.** State the rule explicitly in `decision/openspec/README.md` and the change's proposal: *no agent consults its own framework directly — only the Decision sub-agent consults frameworks / mental models; it checks and hands the decision over.*
9. **Verify.** `openspec validate --all` still passes (13/13). All byte-identical copies stay identical (`cmp` clean).

## Do NOT touch

Framework design content, mental-model content (moved whole, never edited), knowledge bases, change specs, other workspaces. In agent files: only the changes listed above.

## Where to save your report (IMPORTANT)

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/RECON-TASK-005-2/implementation-report.md
```

State: the move (old → new path, file list), that content is byte-identical after the move, the deleted folder, the exact permission blocks after the change (framework folder denied, per-workspace docs still allowed), the live probe result, the Decision sub-agent's new description/mode, the created `decision/` folder contents, and the `openspec validate --all` result.

## Benchmarks

- **B1** — the MemP mental model exists at `documentation/mental-model/`, byte-identical to what was in `mental-models/memp/`, and nothing of it remains outside the framework.
- **B2** — both Documentation Agent copies are byte-identical; their write/edit blocks deny the **framework's own** `documentation/` folder (design, KB, mental model, index.md, docs/ all unwritable there) while **per-workspace docs in other workspaces stay allowed**; verified live.
- **B3** — the Documentation Agent can still document in other workspaces (its per-workspace docs folder is allowed and probe-verified); only its own framework folder is blocked.
- **B4** — the Decision sub-agent is `mode: all`, reads as the generic consultant for every agent (no video-editing-only wording), read-only permissions, and `agentic-frameworks/decision/` exists with its openspec design and **no** framework or mental model inside.
- **B5** — the rule "no agent consults its own framework directly — only the Decision sub-agent consults and hands the decision over" is written in the decision folder's design.
- **B6** — `openspec validate --all` passes; nothing else changed.

Never guess — if a move would break something or an old folder is used by another task, stop and ask the user.