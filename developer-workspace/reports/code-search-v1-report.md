# code-search v1 — build and live-test report

Date: 2026-11-10
Owner instruction: Architect writes the task and executes it personally. Builder/tester not involved.
Status: v1 built, run, and tested live. Part B (tool comparison) is separate.

---

## 1. What exists

| File | Purpose |
|---|---|
| `developer-workspace/tools/code-search/code_search.py` | the engine (Python 3.12, standard library only) |
| `developer-workspace/tools/code-search/README.md` | usage, flags, JSON contract, limits |

Flow: search (GitHub code search, with identifier/phrase variants) → merge Sourcegraph matches when needed → fetch the actual file → verify → rank → return top 5.

Verification: real definitions (functions/classes), docs/config rejection, repo tests signal, freshness, stars-or-answered-issues, SPDX license, compile/lint-only syntax check. Repository code is never executed.

---

## 2. Live runs (E3 — commands and results)

### Run 1 — `cancel booking`, PHP

```bash
python3 code_search.py "cancel booking" --lang php --top 5 --scan 12
```

- 77 candidates, 5 returned, 5 of 5 coherent (`terms_together=true`), **29.4s**.
- Results:
  1. `CoverGenius/xcover-php` — `src/XCover.php`, `cancelBooking`, MIT, pushed 2023-11-15, tests yes.
  2. `TourCMS/tourcms-php` — `src/TourCMS.php`, `cancel_booking`, MIT, pushed 2026-08-10, fresh.
  3. `cosmocode/dokuwiki-plugin-booking` — `action.php`, `handle_ajax_call_unknown`, GPL-2.0.
  4. `yhyasadig/booking` — `Booking.php`, `cancelBooking`, NO LICENSE (flagged).
  5. `tareq1988/meetup` — `includes/ajax.php`, `__construct`, NO LICENSE (flagged).
- Rank 1's symbol was corrected from `updateBooking` to `cancelBooking` after docblock handling was fixed.

### Run 2 — `drawtext`, Python, JSON contract

```bash
python3 code_search.py "drawtext" --lang python --top 5 --scan 10 --json
```

- Exit 0, **21.7s**, 10 verified, 5 returned.
- Contract fields present: `queries_used`, `sources_used`, `candidates_found`, `verified`, `returned`, `notes`, and per-result `license`, `last_push`, `stars`, `tests`, `checks`, `reasons`, `score`.
- Results included `Viliami/agario` (GPL-2.0), `James-QiuHaoran/Othello` (MIT), `EmanuelRiquelme/ComfyUI_essentials` (MIT), and no-license repos flagged.

### Run 3 — broad query, docs rejection + Sourcegraph

```bash
python3 code_search.py "cancel booking" --scan 8 --top 5 --sourcegraph always --json
```

- 87 candidates; Sourcegraph returned 7 matches, all GitHub-hosted; **6 verified, 5 returned**.
- **10 candidates rejected as `docs-or-no-definitions`** — the hard filter working on real data.
- Notes: `kept 6 coherent matches; scattered-term matches dropped`.
- 41.5s.

---

## 3. Defects found in the first build, and fixed

| Defect | Evidence | Fix |
|---|---|---|
| 2m49s runtime | first `cancel booking` run | parallel verification (8 workers), tree timeout capped at 10s, no retries on tree, 2× scan cap |
| Unrelated mall files ranked 2–5 | first run: `api.php` with `booking()` | coherence rule: query terms must occur on one line or in one symbol; scattered matches penalised and dropped when enough coherent matches exist |
| Wrong symbol for docblock matches | `updateBooking` reported for `cancelBooking` | doc-comment matches search downward for the definition |
| Only 2 results on a broad query | no-language run | second scan window when the first does not fill the top 5 (capped at 2×) |
| `RemoteDisconnected` crashed the run | parallel run | transient retries in the HTTP client; per-candidate error isolation |
| Single spelling missed identifier variants | `"cancel booking"` vs `cancel_booking` | query variants: base, snake_case, camelCase, PascalCase, quoted phrase |

---

## 4. Acceptance criteria

| Criterion | Result |
|---|---|
| Runs from a clean shell, no third-party Python packages | PASS — stdlib only; `py_compile` clean |
| Real query returns 5 results with file, license, last push, checks | PASS — run 1 and run 2 |
| Docs/prompts/README rejected, demonstrably | PASS — 10 rejected in run 3 |
| Rate limiting respected; fallback works | PASS in practice — 30/min pacing; Sourcegraph used in run 3. GitHub-search-hard-failure path is implemented but was not forced |
| JSON contract stable for the RE agent | PASS — run 2 parsed, all fields present |

---

## 5. Honest limits

- GitHub code search is literal token matching, not semantic. The engine returns `queries_used` so a weak result set is explainable.
- GitHub code search covers default branches only.
- Verification requires the candidate to be GitHub-hosted. Sourcegraph matches from other hosts are dropped.
- A broad query can produce mixed-language results (run 3 returned Python and JavaScript for "cancel booking"); `--lang` fixes that.
- Many relevant repos have **no license**; they are returned but flagged "not safe to study".
- No repository code is executed. The "run a tiny sample" idea is reduced to compile/lint only; real execution needs an isolated VM/sandbox and is out of v1.
- Worst-case runtime is about 40s; typical is 20–30s.

---

## 6. Evidence locations

- `/tmp/opencode/code-search-run5.log` — `cancel booking` PHP, 5/5 coherent.
- `/tmp/opencode/code-search-drawtext.json` — JSON contract run.
- `/tmp/opencode/code-search-sg2.json` — broad query, docs rejection, Sourcegraph.
- `developer-workspace/plans/code-search-engine-and-tool-test-plan.md` — tracker.
