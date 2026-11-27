# Method and sources

Date: 2026-11-08
Owner: Victor
Author: Architect
Companion plan: `developer-workspace/plans/reverse-engineering-mechanics-survey-plan.md`

## 0. How this survey was performed

This is a **read-only** survey of two repos, Reversa and REA. No repo code was run, installed, cloned into this project, or copied into the agent. Nothing was executed.

Findings are written **file by file, as each file is read**, in the reading logs (`02-rea-log/` for REA, `05-reversa-log/` for Reversa). There is deliberately no compression pass at the end: the reading logs are the record, and the mechanic registers are assembled from them. If a file was read and its finding is not in the log, it was not read.

Evidence levels, from the plan:

- **E0 — Claim only.** The README or docs say it exists; the code has not been traced.
- **E1 — Code-read.** The code was traced and it appears to do what is claimed.
- **E2 — Coherent.** Code-read plus clear inputs, outputs, and assumptions; no obvious break in the logic.
- **E3 — Proven in our work.** Only from later, when the engineering agent uses the mechanic on a real target.

This survey stops at **E2**. Every entry states its level and its unknowns.

## 1. Sources actually read

Everything below records the exact URL and the exact state of the repo at read time.

| Repo | URL | Branch | Commit / date read | Notes |
|---|---|---|---|---|
| Reversa | `https://github.com/sandeco/reversa` | `main` | commit `0d4e01d9f28926ae1379cfc68f4588ce8e1026b0`, 2026-10-21; package version `1.3.6`; tree has 819 entries | Site `https://sandeco.github.io/reversa/`. MIT. Node `>=18.20.2`. |
| REA | `https://github.com/morluto/rea` | `main` | tree read 2026-11-08; package version `6.8.0`; tree has 8,171 entries | Site `https://rea.tools/`. MIT. Node `^22.23.4 \|\| ^24.22.1 \|\| >=26.12.1`. GitHub HTML page intermittently returns 504; raw files and the git/trees API answered normally. |

Reading method: raw.githubusercontent.com files and the GitHub `git/trees` API, plus the GitHub contents API (base64) for one file whose raw response triggered a browser download. One browser attach was used (CDP `127.0.0.1:9223`, automation profile `google-chrome-automation-2`); it failed for the target file and was detached with the process count unchanged at 1. No screenshots were taken and the owner's tabs were not touched.
