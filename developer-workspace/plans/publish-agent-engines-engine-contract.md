# The engine folder contract (task 3)

Recorded 2026-11-01. `~/engines/` created; `git rev-parse` inside it fails — it is **not** a repository.
`find agentic-frameworks -maxdepth 3 -name .git -type d` returns exactly one path, the repo itself, so
nothing is nested. This file is the shape every engine folder holds, so all sixteen look the same.

## Layout

```
~/engines/<agent-name>/            the agent's name, matching the repo and the package
├── payload/                       the frozen, filtered product the kit produced
│   ├── agent/                     the identity file
│   ├── skills/                    the agent's skills, one directory each
│   ├── commands/                  only where the agent has commands
│   └── mental-model/              only where the agent has one — filtered
├── .github/workflows/publish.yml  publishes to GitHub Packages on a v* tag, with GitHub's own
│                                 GITHUB_TOKEN — no personal token, nothing written to a file
├── RECIPE.md                     how this engine was assembled, in relative paths — for an agent to
│                                 follow by hand (Ruling 2: no build function runs)
├── package.json                   name, version, bin, main, files, repository, license
├── README.md                      what the agent is, its version, and how it was built
└── STAMP.json                     written at install time — never by hand, never by the build
```

- **Branch `main`.** Every engine repo is initialised and pushed on `main` — the owner's convention, stated
  2026-11-01 ("i use origin main not master"). No engine repo ever uses `master`. The pilot already sits on
  `main` because this git defaults to it; the earlier handover command that said `git push -u origin master`
  was wrong and is corrected here so all sixteen follow `main` from the start.
- **`~/engines/` itself is never a repository.** Each `<agent-name>/` inside it is its own repo, so a push
  from one engine never carries another.
- **The payload is filtered, not a copy of the kit.** Identity, skills, engine code, the mental model where
  one exists, commands where they exist. Evidence, PDFs and eval artefacts stay in the kit.
- **`RECIPE.md` is the recipe in written form** — the same one the kit carries, so a fresh agent can rebuild
  the engine by reading it, with no absolute path and no runnable build code anywhere.
- **No credential appears anywhere in the folder**, including in git config, `.npmrc` files or the README.

## `package.json`

```json
{
  "name": "@lordwhitefire/<agent-name>",
  "version": "1.0.0",
  "private": false,
  "type": "module",
  "description": "…",
  "bin": { "<cmd>": "bin/<cmd>.mjs" },
  "main": "lib/master.mjs",
  "files": ["bin/", "lib/", "payload/"],
  "repository": { "type": "git", "url": "git+https://github.com/lordwhitefire/<agent-name>.git" },
  "license": "UNLICENSED"
}
```

- The **name is scoped and matches the folder, the repo and the package** — that ends the two mismatches
  found in the engine check (`video-editing-agent`/`video-editing`, `decision`/`decision-agent`).
- `private: false` is required for `npm publish`; `license: UNLICENSED` keeps it proprietary while staying
  publishable.
- `files` is the allowlist that keeps the package to identity + skills + engine code + model + commands —
  `bin/`, `lib/`, `payload/`. **Owner's ruling 2026-11-01:** the mental model ships (it is the
  currently-working material); evidence, PDFs and eval artefacts stay in the kit. The pilot's real
  numbers: 576 files, 20.0 MB tarball, 32.9 MB unpacked.
- **Version 1.0.0 for every agent in this pass**, overriding the local counters (1.0.1–1.0.15) deliberately;
  each README states that it was overridden and why.

## `STAMP.json` — the install stamp

Written by the engine the first time it installs, and updated only when the installed version changes:

```json
{ "version": "1.0.0", "installedAt": "2026-11-01T09:11:00.000Z", "engine": "<agent-name>" }
```

- Never hand-edited, never back-dated, never written by the build.
- Re-installing at the same version leaves the stamp's recorded state unchanged.
- The refresh verb reads this file, compares it to the published version, and refuses to overwrite a hand
  edit at the same version.

## The scope check (added after my own typo, 2026-11-04)

Every engine's `package.json` must carry **`@lordwhitefire/<agent-name>`** and a `repository.url` under
`github.com/lordwhitefire/`. A publish with a misspelled scope fails with **403 owner not found** — which
reads like a permissions problem and is not one. Before every push:

```bash
grep -c lordwhiteire <engine>/package.json   # must print 0
```

Same for the engine's `RECIPE.md` and `README.md`. The git committer name is set to `lordwhitefire` too;
existing history keeps whatever name it was written with, and rewriting pushed commits is worse than the
typo.

## What the pilot must prove before the loop starts

1. the folder exists with this shape and `git init` inside it succeeds;
2. `~/engines/` is still not a repository afterwards;
3. `npm pack --dry-run` lists exactly the allowlist — nothing from the kit's evidence bulk;
4. the README states the 1.0.0 override;
5. the kit's hash is unchanged from before the build.
