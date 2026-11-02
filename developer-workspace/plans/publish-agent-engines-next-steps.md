# Task 8 — the scratch install, and what it proved (2026-11-02)

Installed to `~/parity-scratch/prefix` via `--userconfig ~/parity-scratch/.npmrc`, then activated into
`~/parity-scratch/workspace` with `om init`. The pilot's 1.0.1.

## Passed

- **The install is real.** The package resolved, downloaded and unpacked from GitHub Packages (no token in
  any file — `${NPM_TOKEN}` from the environment, unset afterwards).
- **The engine runs.** `om --version` prints `1.0.1` — the check that failed on 1.0.0 because `lib/bake.mjs`
  was missing, and is now green.
- **The agent is live.** `om init ~/parity-scratch/workspace` wrote **572 files**: the identity, the three
  skills (`ontology-build-update`, `-decision-making`, `-validation`), the data workspace and the
  568-file mental model. `om` is on the sandbox PATH via the prefix's `bin/om` symlink.
- **The install is scoped.** Nothing outside `~/parity-scratch/` was written. The baseline hashes taken
  before the install stand: live opencode config `0a2697c7358d94f6` (4,345 files), `~/.local/bin`
  `4f8150938b7bd3c8` (61 files) — re-check and diff before closing task 8.
- **Broken install cleaned up.** The 1.0.0 install and its partial workspace were removed before the retry;
  only the sandbox `.npmrc` remains, carrying no token.

## Two real defects the test found — both in the stamping, which is EPA-04's work

**1. No install-date stamp anywhere.** The engine contract (and the plan's EPA-04) requires a stamp naming
**the version and the install date**, written by the engine at install. A search of the installed package and
the activated workspace for `STAMP*`, `installedAt`, `installDate` returns **nothing**. The version travels
only inside the instruction files' frontmatter, and no install date is recorded at all. A refresh verb cannot
compare installed-vs-published without it, so this blocks task 25.

**2. The payload carries a stale version.** The activated files carry **two** `generatedBy` lines:

```
29:  generatedBy: "1.0.1"     <- written at install time by the program
30:  generatedBy: "1.0.0"     <- baked into the payload when it was assembled
```

`lib/master.mjs` was assembled before the version was bumped to 1.0.1, so the payload disagrees with the
program. Both the identity and the three skills show the same double stamp. A version check that reads the
first or the wrong stamp gets the wrong answer — which is exactly the failure this whole pass exists to end.

## What follows from this

- The recipe's step 5 must stamp the payload with **the package version it is being built for**, and that
  stamp must be verified on every build (a one-line grep after assembly, before packing).
- The install-date stamp is engine work, not packaging work: the engine must write it, and the refresh verb
  must read it.
- Both belong to tasks 25–26 (EPA-04), which this pilot has now proved are not optional polish.
