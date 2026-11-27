# TASK-031 — testing task

For an independent testing session that did not build the engine.
Not used in the 2026-11-10 run because the owner instructed the Architect to test personally; recorded anyway.

Test against `developer-workspace/tools/code-search/code_search.py`.
Every check needs the command and the observed output. Descriptions do not count.

## Checks

1. **Clean-shell contract**
   - `python3 -m py_compile code_search.py` passes.
   - The script imports only the Python standard library (inspect the imports; no `requests`, no SDK).
   - With no `GITHUB_TOKEN`, no `GH_TOKEN`, and a temporary `HOME` without `github/token`, the script exits with one clear message and no traceback.

2. **Real results**
   - Run `python3 code_search.py "cancel booking" --lang php --top 5 --json`.
   - Parse the JSON. Every result must have: `repo`, `file`, `symbol`, `lines`, `snippet`, `license`, `last_push`, `stars`, `tests`, `source`, `checks`, `reasons`.
   - Open each returned file at the reported lines. The symbol must be a real definition and the query terms must occur together. Pass = at least 4 of 5.
   - Record the wall time; pass = under 60 seconds.

3. **Docs rejection**
   - Run a query that returns README/docs candidates (for example `"cancel booking"` without `--lang`).
   - `notes` must include a `docs-or-no-definitions=…` rejection count, and no returned result may be a `.md`, `.rst`, `.txt` or prompt file.

4. **License, freshness, archived**
   - Every result has a non-empty `license`; `NO LICENSE` and `NOASSERTION` are visibly flagged in `reasons`.
   - Every result has an ISO `last_push`; `checks.fresh` agrees with the 12-month window.
   - No result has `archived: true`.

5. **Sourcegraph fallback**
   - Run `--sourcegraph always`.
   - `sources_used` contains `sourcegraph`; if Sourcegraph is unreachable, the GitHub results still return and a note explains the failure — the run must not crash.

6. **Rate and error behaviour**
   - Run two queries back-to-back. Neither may fail with an unhandled 403/rate-limit error.
   - Confirm the search calls are paced (code inspection: at least 2 seconds between GitHub search calls).

7. **No execution**
   - Inspect the code: the only subprocess calls are `py_compile`, `node --check` and `php -l`.
   - No repository code is imported, sourced, or run.

## Pass

All seven checks pass. Any failure must name the check, the command, and the observed output.
