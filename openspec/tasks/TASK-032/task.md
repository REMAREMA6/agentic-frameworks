# TASK-032 — QloApps tool comparison

Status: run and reported 2026-11-10 by the Architect, per owner instruction. No Builder or tester was involved.
Plan/tracker: `developer-workspace/plans/code-search-engine-and-tool-test-plan.md`
Report: `developer-workspace/reports/code-tool-comparison-qloapps.md`

## Why

The RE agent needs to know which code-discovery tool actually helps on a real repository, and what it costs. The owner asked for a real comparison — not a description of the tools — on QloApps for the capability “cancel booking”.

## What to do

- Clone `QloApps/QloApps` (depth 1) and record the commit.
- Run each tool for real:
  - **ripgrep** — exact phrase and identifier-variant regex;
  - **RepoMapper** (`pdavis68/RepoMapper`) — it maps/ranks a repo, it has no query argument, so test whether its map contains the cancellation files;
  - **ast-grep** — lower priority; string and symbol patterns.
- **Repomix is dropped** (overlaps RepoMapper).
- For every tool: save the output, count lines and bytes, measure wall time.
- Open the top hits and establish where “cancel booking” actually lives in QloApps.
- Report per tool: files surfaced, shortlist cleanliness (name the noisy/wrong files), token cost. Say plainly if a tool is wrong or noisy.

Out of scope: installing Repomix; tuning RepoMapper until it produces a good answer; executing QloApps; treating one repo/one query as a general benchmark.

## Benchmarks — after this change

1. QloApps is cloned at a recorded commit and file count.
2. Each tool/run has a command, an output file, a line/byte count, and a wall time.
3. A table lists the files each run surfaced.
4. Each tool has a cleanliness verdict that names both the relevant and the noisy files.
5. Token cost is computed as output bytes ÷ 4 (and RepoMapper's own token count is quoted), with a note on the tool's internal cost.
6. Failures are stated plainly: a tool that misses the target files, a tool that needs a known symbol, a tool whose CLI is broken.
