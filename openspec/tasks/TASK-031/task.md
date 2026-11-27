# TASK-031 — code-search engine v1

Status: built and tested 2026-11-10 by the Architect, per owner instruction. No Builder or tester was involved.
Plan/tracker: `developer-workspace/plans/code-search-engine-and-tool-test-plan.md`
Report: `developer-workspace/reports/code-search-v1-report.md`

## Why

The RE agent needs its own search-engine mechanic: given a capability (“cancel booking”, “take a screenshot”), find real executable code across many GitHub repositories — not only Reversa/REA — and return exact repo/file/symbol with license and freshness. It must separate real code from product procedure (READMEs, prompts, docs).

## What to build

- One small client script at `developer-workspace/tools/code-search/code_search.py`, Python standard library only.
- CLI: `code_search.py "<capability>" [--lang X] [--repo owner/repo] [--path P] [--top 5] [--scan N] [--json]`.
- GitHub REST API primary, token from `GITHUB_TOKEN` or `~/github/token`; Sourcegraph public stream as fallback.
- Pipeline: search → list candidates → fetch the actual file → verify → return top 5.
- Verification:
  - at least one real function/class definition; reject docs, prompts, READMEs, config-only files;
  - repo has tests (test files/dirs in the tree);
  - pushed within 12 months (date always shown);
  - stars ≥ 10, or answered issues when stars are low; archived repos rejected;
  - SPDX license on every result; no license flagged “not safe to study”;
  - compile/lint only (`py_compile`, `node --check`, `php -l`). Never execute repository code.
- JSON output is the contract the RE agent consumes.

Out of scope: package registries, local repositories, installing products, semantic/embedding search, executing repo code.

## Benchmarks — after this change

1. When the owner runs `code_search.py "cancel booking" --lang php --top 5`, five results come back within 60 seconds, each with repo, file, symbol, lines, snippet, license, last push, stars, tests, source, checks and reasons. At least 3 of the 5 have the query terms together (same line or enclosing symbol).
2. When the owner runs `code_search.py "drawtext" --lang python --json`, the command exits 0 and emits valid JSON with the contract fields, using no third-party Python packages.
3. When a broad query is run without `--lang`, at least one README/docs candidate is rejected, and the rejection count is visible in `notes`.
4. When `--sourcegraph always` is used, `sources_used` contains `sourcegraph`.
5. Two back-to-back runs do not crash on GitHub rate limits; transient GitHub errors are retried, and one failed candidate does not kill the run.
6. A missing token exits with one clear message, not a traceback.
