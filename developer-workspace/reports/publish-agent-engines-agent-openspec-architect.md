# Agent 15 — openspec-architect, the composite engine (2026-11-04)

The only agent with no existing program: no engine folder, no bin, no package — the live setup was an
identity file plus one skill that was not even installed. Its kit was also the richest: 144 MB of reference
books, a 16 MB / 100-file mental model, one skill, and **no identity**.

## The owner's design, built

**Two halves, kept apart, and the difference is recorded.**

- **ours (102 files)** — identity, `architect-boundaries` (a skill openspec does not provide), the program,
  the 100-file mental model. From our private package.
- **openspec's (13 files here)** — skills and commands generated at install by running
  `openspec init <ws> --tools opencode --force`. **Never baked into our package.** The program *measures*
  what that run adds — the before/after file sets of the whole workspace — so the count and the list are
  openspec's, not ours. On this machine (openspec 1.8.0) that is 6 skills + 6 commands + `openspec/config.yaml`;
  a newer openspec generates its own set.

**The manifest** (`.opencode/.architect-manifest.json`) records every installed file with its half, plus
openspec's version and generated list. `check` and `update` read it, so every change is attributed to one
half.

## What the build proved

| check | result |
|---|---|
| init with openspec present | our half 102 files; openspec's half **13 files, v1.8.0**; manifest records both with counts |
| `check` after that install | `✓ … in sync with both halves (v1.0.0)` |
| init with openspec **off PATH** | install **succeeds**, our half lands, a named warning prints, the manifest records `found:false` + the error, and `check` reports `openspec: absent at install` |
| the stamp | `.opencode/.architect-stamp.json` = `{engine, version, installedAt}`, engine-written; `--version` inside the workspace prints both |
| package | 4.3 MB tarball / 16.3 MB unpacked, `lib/master.mjs` 16.3 MB, **no openspec file inside** |
| kit delta | `8abab8fb` → `8eee9ffb`, four files added (`BUILD.md`, `engine/bin/`, `engine/lib/`, the identity), nothing removed or changed |
| live hashes | unchanged (opencode config `0a2697c7358d94f6`, bin `4f8150938b7bd3c8`) |

## Three bugs the build caught and fixed

1. **`await` in a non-async function** — `cmdBuild` needed `async`; caught by `node --check` before anything ran.
2. **`check` read a version field the manifest didn't write** — it printed `vundefined` and reported a false
   DRIFT. The manifest now records openspec's `version` as its own field.
3. **The openspec snapshot watched only `.opencode/`** — so openspec's `openspec/config.yaml`, written at the
   workspace root, was missing from its half (12 files recorded instead of 13). The snapshot now walks the
   whole workspace. A half that isn't recorded can't be checked or updated, which is the manifest's whole job.

## What does not ship, and is said so

`intent/knowledge-base/` — **144 MB** of reference books — stays in the kit. The README names it and
`check` reports it as not shipped rather than letting the agent pretend it is present. The 16 MB working
model ships.

Release: repo `lordwhiteire/openspec-architect`, tag `v1.0.0`, package
`@lordwhiteire/openspec-architect@1.0.0`. Kit: `openspec-architect/BUILD.md` is the recipe, and
`engine/` holds the program and the builder.
