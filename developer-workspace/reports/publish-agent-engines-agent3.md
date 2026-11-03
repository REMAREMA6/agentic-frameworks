# Agent 3 — decision-agent, 1.0.0 (2026-11-03)

The third agent. The fastest build of the pass: the pilot's keyed payload shape, two skills, and no mental
model by design.

## The chain, proven

| step | proof |
|---|---|
| kit recipe | `decision/BUILD.md` — 71 lines, zero absolute paths, zero runnable code; kit hash `bbdf0d8e28a889ae` (18 files) before, `BUILD.md` the only addition |
| engine | `~/engines/decision-agent/`, git repo, `main`, commit `0e2d478`, tag `v1.0.0` |
| workflow | `.github/workflows/publish.yml` in the pushed commit — added because agent 2's first tag published without it |
| publish | the first tag push produced **no Actions run**; a fresh tag push (`git push origin :refs/tags/v1.0.0 && git push origin v1.0.0`) fired it and the package appeared |
| install | from GitHub Packages, 2 s, 8 files / 26.5 KB, `dcon --version` → `1.0.0` |
| activation | `dcon init` wrote **3 files** — identity + two skills, **no mental model, by design** (`MODEL = []` is this engine's contract, not an omission) |
| stamp | `.opencode/.dcon-stamp.json` = `{engine, version, installedAt}`; `check` agrees; `--version` inside the workspace prints both |
| no clash | live opencode config `0a2697c7358d94f6` (4,345) **UNCHANGED**; `~/.local/bin` `4f8150938b7bd3c8` (61 readable) **UNCHANGED** |

## Two things worth recording

1. **A pushed tag does not always publish.** The repo, `main`, the tag and the workflow were all present
   and correct by SSH-verified `ls-remote`, and the Actions tab was still empty. Deleting and re-pushing the
   tag fired it. The lesson is a step for every recipe: *after pushing the tag, confirm a run appeared in
   Actions before believing the package exists — the repo and the tag being on GitHub proves nothing about
   the publish.*
2. **A hash snapshot must count the same way twice.** My second `~/.local/bin` hash looked "CHANGED" only
   because it counted two dangling symlinks the first snapshot had skipped. Re-hashed the same way, the
   digest is identical. Recorded so a false alarm is not later read as a real one.

Release: repo `lordwhiteire/decision-agent`, tag `v1.0.0`, package
`@lordwhiteire/decision-agent@1.0.0`.
