# SEO agent — delivery plan

**Status: discussion done on the sequence; nothing built or moved yet.**

The agent itself is settled and is **input to this plan, not its subject**:
`~/.config/opencode/agent/seo-agent.md` plus the 12 `seo-*` skills, as they exist today. Their
protocol, permissions, skills and never-list are not reopened here.

This plan delivers that agent: kit folder → project-scoped move → engine → publish → global install.

**The point of the order:** the private install is global. Moving the existing copy out of global
first means that after the install, any working global copy can only have come from the package.
End state, deliberately: **the same agent twice** — one project-scoped in the kit folder, one
global from the private registry.

---

## Step 1 — the kit folder

Create `agentic-frameworks/seo/` — a **plain folder** in the existing `agentic-frameworks` repo.
No `.git`, no nested repo, no submodule.

```
seo/
  .opencode/
    agent/seo-agent.md          project-scoped
    skills/seo-*/SKILL.md       the 12, project-scoped
  engine/
    bin/seo.mjs                 written by hand
    lib/bake.mjs                bakes the payload from .opencode/
  BUILD.md                      the recipe — relative paths only, no runnable code
```

## Step 2 — move, not copy

- `~/.config/opencode/agent/seo-agent.md` → `seo/.opencode/agent/seo-agent.md`
- `~/.config/opencode/skills/seo-*` (12 dirs) → `seo/.opencode/skills/seo-*/`

After the move the global config no longer holds the SEO agent or its skills. The old live-config
hash baselines (`0a2697c7358d94f6`, `4f8150938b7bd3c8`) are retired and a **new baseline is taken
and recorded** — this change to the live config is deliberate.

## Step 3 — build the engine

`~/engines/seo-agent/`:

- `package.json` — `@lordwhitefire/seo-agent`, `private: false`, `type: module`, bin `seo`,
  `main: lib/master.mjs`, `files: ["bin/","lib/","payload/"]`, `publishConfig` → GitHub Packages,
  `repository`, `license: UNLICENSED`.
- `bin/seo.mjs` — shebang `#!/usr/bin/env node`; `init`, `update`, `check`, `build`; install stamp
  `.opencode/.seo-stamp.json`; `init` targets a project, `init --global` targets `~/.config/opencode`.
- `lib/master.mjs` — `STAMPED` with the 13 files baked as strings; **no `MODEL`** (no brain).
- `lib/bake.mjs`, `payload/agent/seo-agent.md`, `payload/skills/seo-*/SKILL.md` (12).
- `RECIPE.md` (copy of BUILD.md), `README.md`, `.github/workflows/publish.yml`, `.gitignore`.
- Payload baked **from the kit folder and nothing else**.

## Step 4 — publish (owner)

Private repo `lordwhitefire/seo-agent`, branch `main`; commit; `git push origin main`;
`git push origin v1.0.0`; Actions publishes with `GITHUB_TOKEN`. I never push.

## Step 5 — install and prove

1. `seo --version` — run **directly**, no `node` prefix.
2. `seo init --global` → writes into `~/.config/opencode/` — the agent is global again, **from the package**.
3. `seo init <project>` → project-scoped in a scratch project.
4. `seo check` → in sync, no drift; the install stamp reads the right version.
5. Compare the two copies — package-installed global vs project-scoped in the kit folder — same content.

---

## Decisions

| id | decision | date |
|---|---|---|
| D1 | Kit is `agentic-frameworks/seo/`, a plain folder — not a nested repo | 2026-11-05 |
| D2 | The agent + 12 skills are **moved** out of global into the kit as project-scoped, before any build | 2026-11-05 |
| D3 | The global install is the test: after the move, global can only come from the package | 2026-11-05 |
| D4 | The engine's payload comes from the kit folder only | 2026-11-05 |
| D5 | `init` supports a project target and `--global` for `~/.config/opencode` | 2026-11-05 |
| D6 | No mental model — the 12 skills are the knowledge | 2026-11-05 |

## Settled during the build

1. **Bin name** — `seo`.
2. **Version** — `1.0.0`.
3. **Scope** — explicit: plain `init` = project, `init --global` = `~/.config/opencode`. No default
   that silently chooses global.
4. **`init` creates `seo-audit/`** — project scope only; global scope creates none.
5. **Global target** — `~/.config/opencode/agent/` (singular) and `~/.config/opencode/skills/`,
   matching where the moved copy came from.

## Status

- Steps 1–3 done: kit created, files moved, engine built and verified. See
  `reports/seo-agent-delivery.md` for the evidence and the owner's push/install commands.
- Steps 4–5 wait on the owner: create the private repo, push, tag `v1.0.0`, publish, install.

## Change log

- **2026-11-05** — plan rewritten as a **delivery plan**. The agent's design (protocol, 12 skills,
  permissions) is settled input and is no longer restated here.
- **2026-11-05** — D1 corrected: kit is a folder, not a repo. D2–D6 recorded from the owner's order.
- **2026-11-05** — open questions answered by the build; status recorded.
