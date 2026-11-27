# BUILD — how to build this engine

For an agent to follow **by hand**. No function runs. Every path below is relative to this file's
folder, so this recipe works on a fresh clone of agentic-frameworks on any machine. If you find an
absolute path in this file, it is a bug — fix it, do not use it.

## What this kit is

The materials for the SEO agent, held **project-scoped**: the agent and its skills live in
`.opencode/` at this folder's root, so OpenCode loads them whenever it works inside this folder.
This is deliberate — it is the live, project-scoped copy, not a `live-global/` snapshot.

The kit is never run. The engine is assembled from it, by an agent, following this recipe.

## The materials, by name

| material | where it is |
|---|---|
| the agent's identity | `.opencode/agent/seo-agent.md` |
| the twelve skills | `.opencode/skills/seo-*/SKILL.md` — one per source |
| the engine's own runtime | `engine/bin/seo.mjs`, `engine/lib/bake.mjs` |
| the working notes | `README.md` |

No mental model — the twelve skills are the agent's knowledge, and `MODEL` is empty on purpose.
No commands directory — this agent has none.

## How to build

1. Create the engine folder outside agentic-frameworks, named `seo-agent`.
2. **Bump the patch version in `package.json`** — every change gets its own version. It is the
   only place the version is written.
3. Copy `.opencode/agent/seo-agent.md` → `payload/agent/seo-agent.md`.
4. Copy each `.opencode/skills/seo-*/SKILL.md` → `payload/skills/seo-*/SKILL.md` (twelve).
5. Copy the runtime: `engine/bin/seo.mjs` → `bin/seo.mjs`, and `engine/lib/bake.mjs` → `lib/bake.mjs`.
   **Every file in both** — the program imports `../lib/master.mjs` **and** `../lib/bake.mjs`;
   shipping one without the other gives an installed engine that cannot start.
6. Bake the payload into `lib/master.mjs`:

   ```
   seo build --kit <path-to-this-folder>
   ```

   This is the only way `lib/master.mjs` is written. It exports `STAMPED` with `IDENTITY` and a
   `SKILLS` map keyed by skill directory name, and `MODEL = []`. The program stamps each file with
   `metadata.generatedBy: "<version from package.json>"` at write time — one version, one source.
7. The binary must start with `#!/usr/bin/env node` and be executable. **Run it directly, never as
   `node bin/seo.mjs`** — the shell runs the shebang, and a missing one is the bug that looks like
   a syntax error.
8. `init` writes the install stamp `<target>/.seo-stamp.json` = `{engine, version, scope,
   installedAt}`; `--version` reads it; `check` reports agreement or DRIFT. Written by the engine,
   never by hand.
9. `init` targets a project (`<path>/.opencode`) or `--global` (`~/.config/opencode`). The payload
   is identical in both; only the destination changes.
10. Copy this file in as `RECIPE.md`, unchanged.
11. **Add the publish workflow** — `.github/workflows/publish.yml`, `v*` tag or `workflow_dispatch`,
    `permissions: packages: write`, `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`.
12. **Check the scope before pushing** — compare the scope in `package.json` byte for byte with the
    login GitHub greets you with (`ssh -T git@github.com`). A misspelled scope publishes as 403
    "owner not found", which reads like a permissions problem and is not one.
13. Write `package.json`: `@lordwhitefire/seo-agent`, `private: false`, `type: module`, bin `seo`,
    `main` `lib/master.mjs`, `files` = `bin/`, `lib/`, `payload/`, `publishConfig.registry` = GitHub
    Packages, `repository`, `license: UNLICENSED`. **The git committer name is set from GitHub's own
    greeting** (`ssh -T git@github.com`), never typed by hand.
14. Write `README.md`: what the agent is, its version, the two scopes, the twelve skills, and that
    it was assembled by an agent following this recipe.
15. **Do not write any stamp by hand.**
16. Put **no credential anywhere** in the folder.

## What must NOT go in

Evidence, eval artefacts, audit outputs, `.git`, a second copy of the `.opencode/` materials, or
anything that is not the agent, the skills, or the engine's own runtime.

## How this is proved

- no step names a location outside the kit itself (verified: no absolute path appears);
- this file contains no runnable code;
- reading this file on a fresh clone reproduces the same file list;
- the kit's hash before and after the build differs only by this file and these two engine files.
