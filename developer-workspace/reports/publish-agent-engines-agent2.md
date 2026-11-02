# Agent 2 — video-editing-agent, 1.0.0 (2026-11-02)

The second agent of the pass, and the one the plan marked riskiest: the richest payload, a positional
shape different from the pilot's, and two name/naming decisions the owner ruled on.

## Owner rulings this agent needed

- **Package name `video-editing-agent`**, matching folder and repo — the live engine's `video-editing`
  retired. Bin stays `vedit`.
- **Commands ship.** This agent has 10; `om`'s command layer was empty, so this is the first engine to
  carry them.

## What was assembled

| | |
|---|---|
| identity | 1 file |
| skills | 16, of which 2 carry `references/` — 7 reference files in total, shipped so an installed skill is self-contained |
| commands | 10 |
| mental model | 8 files, **verbatim** — this engine's gate verdicts cite model line numbers, so no generatedBy note is appended |
| runtime | `bin/vedit.mjs` + `lib/bake.mjs` copied from the kit (both byte-identical to the live engine), `lib/master.mjs` assembled from the materials |
| package | `@lordwhitefire/video-editing-agent@1.0.0`, 47 files, 307 KB |
| workflow | `.github/workflows/publish.yml` — added after the first tag push published nothing, and now a required step in every recipe |

## What this agent taught the pass

1. **Extras are objects, not tuples, and `rel` is the full installed path.** My first payload used
   `[rel, content]` pairs; the engine reads `e.rel`/`e.content` with `rel` as
   `.opencode/skills/<skill>/references/<file>`. Caught by running the assembled engine from a copy before
   anything shipped — the second time that test paid for itself.
2. **The payload must not be stamped, here.** The pilot injects `generatedBy` into its payload; this engine
   writes the stamp at install and its model must stay byte-for-byte. The version travels in `package.json`
   and the install stamp only. Recorded as a per-engine difference in the recipe, not harmonised.
3. **The publish workflow is part of the engine, not an afterthought.** Its first `v1.0.0` tag reached GitHub
   and published nothing because only the pilot carried the workflow. Both recipes and the contract now
   require it as a step.

## The chain, proven by the owner's own install

- pushed: `git ls-remote` returns `main` and `v1.0.0`
- published: `npm install` from GitHub Packages, 13 s, no token in any file
- installed: 47 files, 8 model files, 10 commands, `lib/bake.mjs` present
- `vedit --version` → **1.0.0**
- `vedit init` → **42 files — the same count the live engine writes**, so the assembled engine is equivalent
  to the one in daily use
- stamp: `.opencode/.vedit-stamp.json` = `{engine, version, installedAt}`; `check` reports agreement;
  `--version` inside the workspace prints both
- **no clash**: live opencode config `0a2697c7358d94f6` (4,345 files) and `~/.local/bin` `4f8150938b7bd3c8`
  (61 files) — both **UNCHANGED** after two agents' installs

Release: repo `lordwhitefire/video-editing-agent`, tag `v1.0.0`, package
`@lordwhitefire/video-editing-agent@1.0.0`.
