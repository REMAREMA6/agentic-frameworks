# Task 4 — the recipe and the pilot engine, assembled by hand

2026-11-01. Owner's Ruling 2 governs: the kit holds the materials and a written recipe; the agent builds
by hand; no function runs, nothing is pointed at the kit, no absolute path anywhere.

## What changed in the kits (hash-proved)

Baseline taken first, then re-hashed after:

| kit | before | after | exact delta |
|---|---|---|---|
| `ontology/` | `4a67b9319c388d9e` (590 files) | `b7facee74916b1c7` (591 files) | **one file added** — `BUILD.md` (the recipe) |
| `product-management/` | `ffe00635fa9f4139` (60 files) | `f8f0b040ff1b425b` (60 files) | **one file changed** — `live-global/agent/product-management-agent.md` |

- `product-management`: the stale Oct-2 copy replaced by the live Oct-7 identity, which is the version
  carrying "Plan first, always". The two files are now byte-identical (`cc3431687ef44ae5`). The superseded
  copy is snapshotted outside the kit at `developer-workspace/plans/snapshots/`, because that kit is
  untracked and git holds no history.
- **Repair 1 (rename `live-global/mental-model/` → `.mental-model/`) was NOT applied.** Under Ruling 2 no
  code reads that folder name — the recipe reads it, and names it where it actually is. The rename has
  nothing to fix, and applying it would be churn. It is listed for the owner to overrule.

## The recipe

`ontology/BUILD.md` — plain steps, relative paths only. Proven: **zero absolute paths** (search for `/home`
and `~` returns nothing), **no runnable code**, and a fresh reading reproduces the same file list.
It records, rather than hides, that `engine/lib/master.mjs` is not stored material: the payload is
**built at every build** (the owner's ruling 2026-11-01), because storing it would let it drift the way
the identity copy did.

## The pilot engine — `~/engines/ontology-manager/`

Assembled by hand following that recipe:

| part | how |
|---|---|
| `payload/agent/` | the identity file, copied |
| `payload/skills/` | the three skills, copied |
| `payload/mental-model/` | 568 files, copied |
| `lib/master.mjs` | **assembled**, not copied — 4 stamped entries (identity + 3 skills, `generatedBy: 1.0.0` injected) and 568 model entries (565 text with an appended note, 3 base64). 18.0 MB, and it parses: `STAMPED` and `MODEL` both import cleanly. |
| `bin/om.mjs` | copied from the kit's `engine/bin/` (byte-identical to the live engine) |
| `RECIPE.md`, `package.json`, `README.md` | written per the engine contract |

**Proven:** the engine folder is its own git repo (`1f8254f`); `~/engines/` is still **not** a repository;
the only `.git` under agentic-frameworks is the repo itself — nothing nested.

**Package (npm pack --dry-run, before anything was pushed): 8 files, 10.1 MB tarball, 18.1 MB unpacked** —
README, `bin/om.mjs`, `lib/master.mjs`, `package.json`, and the identity + three skills.

## The one open question, and it is the owner's

**The mental model is not in the package.** The engine contract's `files` allowlist lists
`bin/`, `lib/`, `payload/agent/`, `payload/skills/` — the model's 568 files (17 MB of the 18.1 MB) sit in
the engine folder but are excluded from the tarball. That was my contract, written before this pilot.

- **If the model ships** (`payload/mental-model/` added to the allowlist): the installed agent has its full
  brain, matching what the live engine installs today (572 files).
- **If it does not**: the package stays ~10 MB but the installed agent is missing its brain — it would be a
  shell, and the "install is real" benchmark (B3) fails.

The owner's own rule was "identity skills plus engine code… the mental model… What will be in the engine is
the filtered, the one that is currently working." The model *is* the currently-working material; the
evidence PDFs are the bulk that should not ship. So my recommendation is **add `payload/mental-model/` to
the allowlist and keep everything else out** — but it changes the package from 10 MB to ~18 MB, and that
number is the owner's to accept before the first push.

## Not done, by design, in this task

- nothing was pushed and nothing was published (both are the owner's steps);
- the scratch install and the stamp (task 8) and the activation record (task 9) have not run yet;
- `STAMP.json` was deliberately not written — the engine writes it at install.

## The open question, answered by the owner (2026-11-01)

**"add it"** — the mental model ships. The allowlist became `["bin/", "lib/", "payload/"]` and the package is
now **576 files, 20.0 MB tarball, 32.9 MB unpacked**, with all 568 model files inside. Evidence, PDFs and
eval artefacts still stay in the kit. The engine repo's second commit (`74d81f2`) carries the change, and
the contract and this report state the ruling.

## Where the pilot stands now

| step | state |
|---|---|
| kit recipe written, absolute-path-free, code-free | done |
| kit repairs 2 and 3, hash-proved | done |
| repair 1 (folder rename) | **not applied** — no code reads that name under Ruling 2; overrule if you want it |
| engine assembled by hand from the kit | done |
| engine folder is its own git repo (`1f8254f`, `74d81f2`) | done |
| `~/engines/` not a repo, nothing nested | proven |
| package contents and size | shown, model included at your ruling |
| repo pushed to GitHub | **yours — commands below** |
| package published at 1.0.0 | **yours — token + command below** |
| scratch install, stamp, activation | tasks 8 and 9, next |

## What the owner did, and what that proves (2026-11-02)

- **Private repo created and pushed — proven.** `git ls-remote git@github.com:lordwhitefire/ontology-manager.git`
  returns `refs/heads/main` and `refs/tags/v1.0.0`, both at `6fe8d356635521e18fbea1c52a49e20543962a67` — the
  same commit as local `main` and the `v1.0.0` tag here. The repo page 404s to an anonymous visitor, which is
  what a private repo should do.
- **The package published — owner-attested, not independently verified.** GitHub Packages requires a token to
  query (`npm view … --registry https://npm.pkg.github.com` returns **E401**), the public repo and Actions
  pages 404 anonymously, and this machine holds **no** GitHub credential by the owner's own ruling — both the
  `gh` CLI and the GitHub API return 401. So the publish cannot be confirmed from here. It is recorded as the
  owner's attestation, and the real proof is the install in task 8, which only succeeds if the package is live.

This is written down rather than smoothed over: "reported published" is not the same as "verified published",
and the task's own rule is that anything not checked is listed, not omitted.

## The pilot chain, green (2026-11-02) — every link proven, none assumed

| link | proof |
|---|---|
| kit → engine | `ontology/BUILD.md` followed by hand; zero absolute paths, zero runnable code |
| engine repo | `~/engines/ontology-manager/`, branch `main`, 4 commits, `v1.0.2` |
| GitHub repo | `git ls-remote` returns `main` and the tags at the local commits |
| package | `@lordwhitefire/ontology-manager@1.0.2`, downloaded from GitHub Packages with no token in any file |
| install | 577 files, 568-file brain, `lib/bake.mjs` present, `om` on the sandbox PATH, `om --version` → `1.0.2` |
| stamp | `.opencode/.om-stamp.json` — `{engine, version, installedAt}`, engine-written; `om check` reports "stamp agrees"; `om --version` inside the workspace prints both the program version and the installed stamp |
| activation | `om init` wrote 572 files into `~/parity-scratch/workspace` |
| **no clash** | live opencode config `0a2697c7358d94f6` (4,345 files) and `~/.local/bin` `4f8150938b7bd3c8` (61 files) — **both UNCHANGED** after two installs and two activations |
| one version | grep for the stale `generatedBy: "1.0.0"` in the installed payload returns **zero** |

The three defects this pilot found — missing `lib/bake.mjs`, no install-date stamp, stale payload version — were
all closed in 1.0.2 and re-proven by the owner's own install. The recipe now carries all three lessons: copy
`engine/lib/` in full, the version lives in `package.json` only, and every change bumps it.
