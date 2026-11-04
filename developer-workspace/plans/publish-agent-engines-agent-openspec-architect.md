# Plan — agent 15, openspec-architect (the connected engine)

Date: 2026-11-03 · Task: 15 of the publish-agent-engines pass
Owner rulings this plan follows: **Ruling 2** (the kit holds materials + a recipe; the agent builds by hand;
no function runs, no absolute path) and the pass's standing decisions (private repo + package on GitHub
Packages, 1.0.0, version bumped per change by the builder, owner pushes and publishes, install proven after).

## What this agent is, and why it is different

`openspec-architect` is the first engine whose value is a **connection to another tool**, not a frozen copy
of material. Its kit carries identity and **one skill of its own** (`architect-boundaries`) — and that skill
exists nowhere else on this machine.

The openspec skills are **not** copied into the engine. They are **generated at install time by the openspec
CLI installed on the machine**, so the agent always carries exactly the skills that machine's openspec
version provides.

Why not copy: this machine has openspec **1.8.0**, which produces a **smaller set (6)** than the current
**1.16.0 (13)**. A frozen copy would be stale the day openspec moves — the exact drift this pass exists to
end.

## The design

| part | what it is |
|---|---|
| `payload/agent/` | the identity, from `live-global/agent/openspec-architect.md` |
| `payload/skills/architect-boundaries/` | its own skill, the kit's only skill |
| openspec skills | **generated at `init`**, by running the machine's openspec, into the workspace's skills folder |
| runtime | `engine/bin/architect.mjs` + `engine/lib/bake.mjs`, copied from the kit |
| the stamp | `init` writes `.opencode/.architect-stamp.json` (engine, version, install date); `--version` and `check` read it |
| package | `@lordwhitefire/openspec-architect@1.0.0`, `publishConfig` → GPR, `files` = `bin/`, `lib/`, `payload/` |
| workflow | `.github/workflows/publish.yml`, publishing on a `v*` tag with GitHub's own token |

**Missing-openspec behaviour (owner's ruling):** the agent **installs and warns loudly** — it does not refuse.
`init` prints a named line saying openspec was not found and its skills were not generated, and `check`
reports the same. It never silently ships an architect missing its openspec skills, and it never blocks a
machine that only wanted the architect's own skill.

## The steps

1. **Prove the connection** — run this machine's openspec into a scratch folder; record what it generates,
   how many skills, and where it writes them. This decides the engine's wiring, so it happens first.
2. **Write the recipe** into `openspec-architect/BUILD.md`: materials, the generation step (openspec found on
   PATH, never a hardcoded path), the missing-openspec behaviour, the stamp, the workflow, the proofs.
3. **Kit before-hash** — the proof of what changed.
4. **Build the engine** in `~/engines/openspec-architect/`, following the recipe by hand.
5. **Verify from a copy, as it would install** — install into a scratch workspace, watch the skills generate,
   count them, confirm the count matches step 1's number exactly, confirm the stamp and `check`.
6. **Record** the agent's chain and any difference from the pilot.
7. **Hand over** — the owner creates the private repo, pushes, tags, waits for the Actions run green, then
   installs and pastes the output.

## Acceptance criteria

- [ ] The engine's install on a machine with openspec produces **exactly the skills that openspec generates
      there** — the count matches step 1, not a number I chose.
- [ ] The engine contains **no openspec skill files** of its own — a grep for `openspec-` skill bodies in
      `payload/` returns nothing.
- [ ] With openspec absent, the install **succeeds** and prints a named warning; `check` reports it.
- [ ] The stamp exists, is engine-written, and `--version` prints it beside the program version.
- [ ] `BUILD.md` has no absolute path and no runnable code; the kit hash changes only by that file.
- [ ] The workflow is in the repo **before** the tag is pushed (agent 2's lesson).
- [ ] The install is proven by the owner from GitHub Packages, with the live-config hashes unchanged.

## Risks

| risk | mitigation |
|---|---|
| openspec's generator writes outside the workspace | prove in step 1 where it writes; the engine resolves the workspace path and passes it explicitly |
| openspec's skill set changes again | that is the point — the agent follows the tool, and the recipe says so |
| openspec missing on a machine | install-and-warn, by ruling |
| the generator needs a flag we get wrong | proved in step 1 before anything is built |

## Files touched

- `developer-workspace/plans/publish-agent-engines-agent-openspec-architect.md` (this plan)
- `openspec-architect/BUILD.md` (new)
- `~/engines/openspec-architect/**` (new, its own repo)
- `developer-workspace/reports/publish-agent-engines-agent-openspec-architect.md` (new)
- `developer-workspace/plans/publish-agent-engines-todo.md` (task 15 ticked)
