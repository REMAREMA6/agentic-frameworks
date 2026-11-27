# Code search engine v1 + code-tool comparison — plan and tracker

Date: 2026-11-10
Owner instruction: the Architect writes the tasks **and executes both pieces personally**. The Builder and tester are not involved; the developer does not get this work.
Tracker is the table in §5. It is updated as each step finishes.
Task records: `openspec/tasks/TASK-031/` (engine, task + testing) and `openspec/tasks/TASK-032/` (tool comparison, task + testing).

---

## 1. What is being built

### Part A — `code-search` v1

One small client script the RE agent calls. Scope: search → list → fetch → verify → return top 5.

- **Invocation:** `python3 code_search.py "<capability>" [--lang X] [--top 5] [--json]`.
- **Sources:** GitHub REST API with our token (primary); Sourcegraph public streaming API (fallback).
- **Search:** GitHub code search; candidate list of repo/file/path.
- **Fetch:** the actual file through the GitHub contents API.
- **Verify:**
  - real code — parsed definitions (functions/classes), rejects docs, prompts, config-only files;
  - repo has tests — test files/dirs in the repo tree;
  - pushed recently — 12-month flag, date always shown;
  - real activity — stars ≥ 10, or answered issues when stars are low; archived repos rejected;
  - license + last push attached to every result; no license is flagged "not safe to study";
  - cheap check only — syntax-check (`py_compile`, `node --check`, `php -l`). Repo code is never executed on this host; execution belongs in an isolated VM/sandbox and is out of v1.
- **Output:** top 5 with repo, file, symbol, lines, snippet, license, last push, stars, tests, source, checks, reasons.
- **Limits:** GitHub search 30/min, core 5,000/hr; pace and cache.

Out of scope v1: package registries, local repos, installing products, running untrusted code.

### Part B — real tool comparison (after Part A)

Run, do not describe:

- **RepoMapper** — `pdavis68/RepoMapper` (MIT, Tree-sitter + PageRank; CLI and MCP). Note: it maps/ranks a repo, it does not take a query.
- **ripgrep** — installed at `/usr/bin/rg`.
- **ast-grep** — installed (`ast-grep`, `sg`). Lower priority.
- **Repomix** — dropped (overlaps RepoMapper).

Test case: clone `QloApps/QloApps` (OSL-3.0, default branch `develop`), find the files for **"cancel booking"**.

Per tool report: files surfaced, shortlist cleanliness (name the noisy/wrong hits), token cost (output chars ÷ 4, plus lines/bytes and wall time).

---

## 2. Acceptance criteria

Part A is done when:

1. The script runs from a clean shell with no third-party Python packages.
2. A real query returns 5 results, each with a real file, license, last push, and checks.
3. Docs/prompts/README hits are rejected, demonstrably.
4. Rate limiting is respected; errors fall back to Sourcegraph instead of crashing.
5. The JSON contract is stable enough for the RE agent to consume.

Part B is done when:

1. QloApps is cloned and the query is run through every listed tool.
2. Each tool has a file list and a clean/noisy judgment backed by opening the files.
3. Token cost is measured, not estimated by feel.
4. The report says plainly where a tool failed or was noisy.

---

## 3. Evidence rule

E3 = proven by running it in this session: command, output, file. Descriptions of a tool are not evidence. Repo descriptions are E0.

---

## 4. Risks and limits

- GitHub code search is literal token matching, not semantic; weak queries return weak candidates. The engine must show its query.
- GitHub code search covers default branches only.
- RepoMapper ranks the whole repo; a query term may not appear in its map at all — that itself is the finding.
- QloApps is ~135 MB; `--depth 1` clone only. RepoMapper may be slow on the full tree; cap its token budget.
- Installing RepoMapper's Python deps happens in `/tmp/opencode/repomapper`, never in the project and never into the RE agent.

---

## 5. Tracker

| ID | Step | Status | Evidence |
|---|---|---|---|
| P1 | Plan + tracker written | DONE | this file |
| A1 | Scaffold `developer-workspace/tools/code-search/` + README | DONE | `developer-workspace/tools/code-search/` |
| A2 | GitHub client: code search, repo meta, tree, contents | DONE | `code_search.py`; live runs |
| A3 | Verifier: real code, tests, freshness, activity, license, syntax | DONE | run5; 10 docs rejected in sg2 |
| A4 | Sourcegraph fallback | DONE | sg2: `sources: [github, sourcegraph]`, 7 kept |
| A5 | Ranking, top 5, JSON + human output | DONE | `/tmp/opencode/code-search-drawtext.json`, `code-search-sg2.json` |
| A6 | Live test: `cancel booking` (php) | DONE | run5: 5/5 coherent, 29.4s |
| A7 | Live test: `drawtext` (python) | DONE | 5 returned, 21.7s |
| A8 | Evidence recorded in report | DONE | `developer-workspace/reports/code-search-v1-report.md` |
| B1 | Clone QloApps (depth 1) | DONE | `/tmp/opencode/qloapps`, commit `e502b63`, 154 MB, 8,460 files |
| B2 | ripgrep run + measurements | DONE | exact: 4 hits/3 files/0.26s; variant: 49 hits/7 files/0.24s |
| B3 | RepoMapper locate, install in /tmp, run | DONE | CLI bug proven; driver used; 2.0k map, 55.4s warm, 1.4 GB RSS |
| B4 | ast-grep run (lower priority) | DONE | string + identifier patterns; ~9-10s per whole-repo scan |
| B5 | Shortlist cleanliness assessment | DONE | comparison report §3 |
| B6 | Token-cost table | DONE | comparison report §4 |
| B7 | Tool-comparison report written | DONE | `developer-workspace/reports/code-tool-comparison-qloapps.md` |

Status values: TODO / DOING / DONE / BLOCKED.

---

## 6. Log

- 2026-11-10: plan written; environment checked (python 3.12, rg, ast-grep, php, node present). RepoMapper identified as `pdavis68/RepoMapper`. QloApps metadata confirmed: OSL-3.0, 14,476 stars, pushed 2026-11-06, branch `develop`.
- 2026-11-10: Part A built and run. Defects found and fixed: 2m49s -> 29s (parallel verification + tree timeout cap); scattered-term junk filtered by a coherence rule; docblock symbol attribution fixed; query variants added (`cancel_booking`, `cancelBooking`, quoted phrase); second scan window when the first does not fill the top 5. Live evidence: `cancel booking` (php) 5/5 coherent; `drawtext` (python) 5 returned; broad query with Sourcegraph 5 returned, 10 docs rejected.
- 2026-11-10: Part B done on QloApps commit `e502b63`. ripgrep variant regex gave the best shortlist (7 files, 5 relevant, 1,661 tokens, 0.24s); exact phrase was shallow (label only). RepoMapper's CLI is broken (tuple passed to token_count); its 2.0k-token map missed every cancellation file and was dominated by vendored code. ast-grep was exact once a symbol was known (`ajaxProcessInitCancelRoomBookingModal`, `getBookingCancellationDetails`) but cannot discover from the phrase. Full report: `developer-workspace/reports/code-tool-comparison-qloapps.md`.
