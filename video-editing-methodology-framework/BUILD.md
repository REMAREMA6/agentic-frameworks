# BUILD — how to build this engine

For an agent to follow **by hand**. No function runs. Every path below is relative to this file's
folder, so this recipe works on a fresh clone of agentic-frameworks on any machine. If you find an
absolute path in this file, it is a bug — fix it, do not use it.

## What this kit is

A workspace of materials. It is never run. The engine is assembled from it, by an agent, following
this recipe.

## The materials, by name

| material | where it is |
|---|---|
| identity | `live-global/agent/video-editing-agent.md` |
| the sixteen skills | `live-global/skills/video-*` — each a directory holding `SKILL.md`, some with `references/` |
| the ten commands | `live-global/commands/video-*.md` |
| the mental model | `live-global/mental-model/video-editing/` (8 files) |
| the engine's own runtime | `engine/bin/vedit.mjs`, `engine/lib/bake.mjs` |
| the working notes | `README.md` |

## How to build

1. Create the engine folder outside agentic-frameworks, named `video-editing-agent` (the engine
   contract says where; it is never inside this repo).
2. **Bump the patch version in `package.json`** — every change gets its own version, so a pushed
   version says what did what. The version is the only place it is written; nothing below hardcodes
   a number.
3. Assemble `payload/agent/` with the identity file, copied from `live-global/agent/`.
4. Assemble `payload/skills/`, one directory per skill, copied from `live-global/skills/` —
   **including each skill's `references/` subdirectory**, which several of them carry.
5. Assemble `payload/commands/`, the ten command files from `live-global/commands/`.
6. Assemble `payload/mental-model/` from `live-global/mental-model/video-editing/`.
7. Copy the runtime: `engine/bin/vedit.mjs` → `bin/`, and `engine/lib/bake.mjs` → `lib/`. **Every
   file in both** — `bin/vedit.mjs` imports `../lib/master.mjs` **and** `../lib/bake.mjs`; shipping
   one without the other gives an installed engine that cannot start.
8. Assemble the payload into `lib/master.mjs` from the materials. **This engine's payload shape is
   positional, not keyed** — `STAMPED` holds `IDENTITY`, `SKILLS` as an ordered array of
   `{name, body, extras[]}` (one per skill, each `body` the skill's `SKILL.md`; each extra is
   `{rel, content}` where **`rel` is the file's full installed path** —
   `.opencode/skills/<skill>/references/<file>` — because the engine reads `e.rel`, not a bare name),
   `COMMANDS` as an ordered array of `{name, body}`, and
   `MODEL` as `[relative-path, "utf8", content]` entries written **verbatim** — this engine does not
   append a generatedBy note to model files, because the gate verdicts cite their line numbers, so
   the payload must stay byte-for-byte.
9. Stamp the payload with **the version held in `package.json`** — the identity's frontmatter takes
   `metadata.generatedBy: "<version>"`. Never a version written by hand.
10. Add the install stamp, in the same shape the pilot carries: `init` writes
    `<workspace>/.opencode/.<engine>-stamp.json` = `{engine, version, installedAt}` at the end of a
    successful init; `--version` prints the installed stamp beside the program version; `check`
    reports agreement or DRIFT. Written by the engine, never by hand.
11. Copy this file in as `RECIPE.md`, unchanged.
12. Write `package.json`: scoped `@lordwhitefire/video-editing-agent`, `private: false`, `bin`
    `vedit`, `main: lib/master.mjs`, a `files` allowlist covering `bin/`, `lib/`, `payload/`,
    `publishConfig.registry` = GitHub Packages, `repository` pointing at the repo, `license:
    UNLICENSED`. **The package name matches the folder and the repo** — the live engine's
    `video-editing` name is retired by the owner's ruling.
13. Write `README.md`: what the agent is, its version, that it was assembled by an agent following
    this recipe, and that the name differs from the live engine by ruling.
14. **Do not write any stamp by hand.** The engine writes it at install.
15. Put **no credential anywhere** in the folder.

16. **Add the publish workflow.** Copy `.github/workflows/publish.yml` into the engine repo — the same
    file every engine carries: triggered on a `v*` tag or `workflow_dispatch`, `permissions: packages:
    write`, `setup-node` with `registry-url: https://npm.pkg.github.com`, and `npm publish` with
    `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`. **Without it, pushing a tag publishes nothing** — that
    is how the second engine's `v1.0.0` reached GitHub unpublished. No token is ever created by hand.

## What must NOT go in

Evidence, eval artefacts, run outputs, `.git`, anything that is not identity, skills, commands, the
model, or the engine's own runtime.

## How this is proved

- no step in this file names a location outside the kit itself (verified: no absolute path appears);
- this file contains no runnable code;
- reading this file on a fresh clone reproduces the same file list;
- the kit's hash before and after the build differs only by this file.
