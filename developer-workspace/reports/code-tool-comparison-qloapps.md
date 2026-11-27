# QloApps tool comparison — RepoMapper vs ripgrep vs ast-grep

Date: 2026-11-10
Owner instruction: run the tools for real, report the files each surfaced, whether the shortlist is clean, and what it cost in tokens. Say plainly where a tool is wrong or noisy.
Status: measured. One repo, one query. No code executed.

---

## 1. Target and query

| | |
|---|---|
| Repo | `QloApps/QloApps` (OSL-3.0) |
| Commit | `e502b63f83a3b1d9d40caea4993a5fe817b96396` (2026-11-06) |
| Clone | depth 1, branch `develop`, 154 MB, 8,460 tracked files |
| Query | **"cancel booking"** |
| Tools | ripgrep 14.1.0; RepoMapper `pdavis68/RepoMapper` (MIT, Tree-sitter + PageRank); ast-grep 0.44.1 |

### What QloApps actually does (ground truth, found by reading the hits)

The capability lives in identifiers, not in the prose phrase:

- Admin entry point: `controllers/admin/AdminOrdersController.php:1221` — `ajaxProcessInitCancelRoomBookingModal()`; the modal's submit button is `submitCancelBooking` (lines 1291–1292).
- Admin click handler: `js/admin/orders.js:1640` — `.submitCancelBooking` → `CancelRoomBookingModal.submit()`.
- Refund/cancellation rules: `modules/hotelreservationsystem/classes/HotelOrderRefundRules.php:111` — `getBookingCancellationDetails()`; called from `modules/hotelreservationsystem/controllers/admin/AdminOrderRefundRequestsController.php:322`.
- Cancellation queries: `modules/hotelreservationsystem/classes/HotelBookingDetail.php:4567, 4627, 4638` — `getCancellations`, `getTotalCancellations`, `getDatewiseCancellations`.
- Front office: `themes/hotel-reservation-theme/js/order-detail.js:127` — `BookingRefundManager` (uses `#form-cancel-booking`); `order-detail.tpl:974, 1184`; `order-detail.css` class names.
- Label: `themes/hotel-reservation-theme/lang/en.php:1090` — `'Cancel Bookings'`.
- Changelog: `CHANGELOG.txt:339`.

This matters for the verdict: a tool that only finds the phrase "cancel booking" finds the label, not the logic.

---

## 2. Results at a glance

| Tool / run | Files surfaced | Clean? | Est. tokens | Wall time |
|---|---|---|---|---|
| **ripgrep** exact `"cancel booking"` | 3 files: `order-detail.tpl` (2 hits), `lang/en.php` (1), `CHANGELOG.txt` (1) | Clean but **shallow** — UI label and changelog only; no logic | 141 | 0.26s |
| **ripgrep** variant `cancel[ _-]?booking` | 7 files: `order-detail.js` (30), `order-detail.css` (9), `order-detail.tpl` (5), `AdminOrdersController.php` (2), `js/admin/orders.js` (1), `lang/en.php` (1), `CHANGELOG.txt` (1) | **Useful** — 5 of 7 relevant; noise is CSS and changelog | 1,661 | 0.24s |
| **RepoMapper** 2,048-token map | 15 file headings, mostly vendored; 2 booking hits in `ajax-cart.js`; **no cancellation files** | **No — off-target/noisy** | 1,897 (tool reports 2.0k) | 55.4s warm; 295s cold (crashed) |
| **ast-grep** string `'Cancel Bookings'` | 1 file: `lang/en.php` | Clean but shallow | 31 | 10.49s |
| **ast-grep** `ajaxProcessInitCancelRoomBookingModal` | 1 file: `AdminOrdersController.php` | Clean, exact | 27 | 9.80s |
| **ast-grep** `getBookingCancellationDetails` | 2 files: `HotelOrderRefundRules.php`, `AdminOrderRefundRequestsController.php` | Clean, exact | 86 | 9.28s |

Token estimate: output bytes ÷ 4 (ASCII). It excludes the tool's internal parsing cost — see §4.

---

## 3. Per-tool findings

### 3.1 ripgrep — fast, but the phrase is the wrong query

**Exact phrase, case-insensitive** (`rg -n -i "cancel booking"`):

- 4 matches in 3 files, 564 bytes, **0.26s**.
- `order-detail.tpl` — `{l s='Cancel Bookings'}` (2 hits)
- `lang/en.php` — the label
- `CHANGELOG.txt` — the bug-fix history
- **Verdict:** clean but misleading on its own. It finds the display string, not the controller, not the refund rules, not the JS that submits the cancellation.

**Identifier variant** (`rg -n -i "cancel[ _-]?booking"`):

- 49 matches in 7 files, 6,642 bytes, **0.24s**.
- Relevant: `controllers/admin/AdminOrdersController.php`, `themes/hotel-reservation-theme/js/order-detail.js`, `order-detail.tpl`, `js/admin/orders.js`, `lang/en.php`.
- Noise: `order-detail.css` (9 hits — CSS class names such as `form-cancel-booking`, no logic) and `CHANGELOG.txt` (history).
- **Verdict:** the best discovery shortlist per unit of time and token on this test. The catch is that the user must generate the variant spellings; the literal phrase alone is insufficient.

### 3.2 RepoMapper — a repo map, not a search; and its CLI is broken

RepoMapper ranks files with Tree-sitter parsing and PageRank. It has no query argument, so the fair test is: does its 2,048-token map of QloApps contain the files that implement cancellation?

**Setup problems, all real:**

- Its `pyproject.toml` requires Python ≥ 3.13; this machine has 3.12. The README's `pip install -r requirements.txt` path works on 3.12, but the grammar stack conflicts: latest `tree-sitter` (0.26.1) breaks `tree-sitter-languages`; `grep_ast.tsl` then breaks against `tree-sitter-language-pack`. Working combination: `tree-sitter==0.25.2` + `tree-sitter-language-pack` + RepoMapper's PHP query file `queries/tree-sitter-languages/php-tags.scm`.
- **CLI bug:** `repomap.py:210` calls `repo_map.token_count(map_content)`, but `get_repo_map()` returns `(content, file_report)`. Result: `TypeError: a bytes-like object is required, not 'tuple'` in verbose mode; in non-verbose mode it would print the tuple instead of the map. The shipped CLI cannot produce a map.
- **Workaround:** a five-line driver (`/tmp/opencode/run_repomap.py`) calls `RepoMap.get_repo_map()` and prints the string. Same engine, bug bypassed.

**Runs:**

- Cold: **295.0s**, 1.44 GB RSS, 8,416 files considered, exit 1 at the token-count bug.
- Warm (tag cache): **55.4s**, 1.49 GB RSS, 157 lines, 7,588 bytes, 2.0k tokens.

**What the map contains (15 file headings):**

- Vendored/third-party: `tools/htmlpurifier/...` (4 files), `tools/smarty/...`, `tools/parser_sql/...`, `tools/mailer/psr/log/...`, `tools/mailer/symfony/polyfill-intl-idn/...`, `js/jquery/ui/jquery.ui.effect-slide.min.js`, `install-dev/...` (2 files).
- QloApps-specific: `controllers/front/SitemapController.php`, `modules/qlohotelreview/classes/QhrHotelReviewHelper.php`, `themes/hotel-reservation-theme/js/modules/blockcart/ajax-cart.js`.
- Booking-related hits: only `ajax-cart.js` — `add(... booking_product)` and `getBookingOccupancyDetails(...)`. Cart functions, not cancellation.
- **Missing:** `AdminOrdersController.php`, `js/admin/orders.js`, `order-detail.js`, `order-detail.tpl`, `HotelOrderRefundRules.php`, `HotelBookingDetail.php`.

**Verdict:** as a shortlist for "cancel booking" it is **wrong and noisy**. The mechanical reason is PageRank on a repo that vendors HTMLPurifier, Smarty, jQuery and PSR: files with many inbound references outrank the business logic. It could be improved by excluding `tools/`, `js/jquery/`, `install-dev/` and scoping to `controllers/ classes/ modules/ themes/`, but that is no longer the default tool — it is a hand-tuned run. It is not a search engine and should not be used as one.

### 3.3 ast-grep — precise verifier, weak discoverer

Structural search finds syntax, not meaning. On a natural-language query it only finds what you can already express as code.

- String literal `'Cancel Bookings'` in PHP: 1 hit, `lang/en.php`, 125 bytes, **10.49s**.
- Bare identifier `ajaxProcessInitCancelRoomBookingModal`: 1 hit, `AdminOrdersController.php`, 109 bytes, **9.80s**.
- Bare identifier `getBookingCancellationDetails`: 2 hits, `HotelOrderRefundRules.php` + `AdminOrderRefundRequestsController.php`, 342 bytes, **9.28s**.
- `cancelBooking`: 0 hits, 10.27s — QloApps uses different names.
- `submitCancelBooking` in JS: 0 hits, 1.90s — it is an HTML class/id, not a JS identifier.
- Parameterized patterns such as `public function cancelBooking($$$A)` and `function ajaxProcessInitCancelRoomBookingModal($$$A)` produced ast-grep's "Pattern contains an ERROR node" warning and matched nothing; `getBookingCancellationDetails($$$A)` also returned 0. Bare identifiers were the reliable mode.
- Every pattern rescans the whole tree; there is no index, hence ~10s per symbol even for one hit.

**Verdict:** **clean and exact once a symbol is known** — 27–86 tokens per symbol. It is a good second step after ripgrep, not a discovery tool for "find me the code that cancels a booking". It cannot invent `ajaxProcessInitCancelRoomBookingModal` from the phrase.

---

## 4. Token and time cost — what the numbers mean

| Run | Output bytes | Est. tokens (÷4) | Time |
|---|---|---|---|
| ripgrep exact phrase | 564 | 141 | 0.26s |
| ripgrep variant regex | 6,642 | 1,661 | 0.24s |
| RepoMapper 2k map | 7,588 | 1,897 (tool: 2.0k) | 55.4s warm / 295s cold |
| ast-grep string literal | 125 | 31 | 10.49s |
| ast-grep modal identifier | 109 | 27 | 9.80s |
| ast-grep refund identifier | 342 | 86 | 9.28s |

These are **output** tokens. The hidden cost differs sharply:

- ripgrep reads 154 MB in 0.24s and emits 6.6 KB.
- RepoMapper parsed 8,416 files, held ~1.4 GB RSS, and needed 55s warm / 295s cold to emit 7.6 KB. Per output token it is the most expensive by far, and on this test the output did not contain the answer.
- ast-grep re-parses the tree for every pattern (~10s each); its output is tiny because the pattern is exact.

---

## 5. Verdict for the RE agent

1. **Start with ripgrep variant regexes.** Generate the phrase plus identifier spellings (`cancel booking`, `cancel_booking`, `cancelBooking`). On this test: 0.24s, ~1.7k tokens, 5 of 7 files relevant, including the admin controller and the front-office JS. Exact phrase alone is a trap — it returns the label, not the logic.
2. **Use ast-grep to confirm what ripgrep found.** Once the symbols are known (`ajaxProcessInitCancelRoomBookingModal`, `getBookingCancellationDetails`), ast-grep returns the definition and call sites per language with near-zero output tokens. Do not expect it to discover the symbol from the phrase.
3. **Do not use RepoMapper as a query search.** It is a repo map; its default ranking on a repo with vendored libraries puts third-party code first and misses the cancellation flow entirely. If used at all, exclude `tools/`, `js/jquery/`, `install-dev/` and scope to business directories — and bypass its broken CLI.
4. **None of the three returns a verified, ranked, license-bearing answer across repositories.** That is the gap the v1 `code-search` engine fills: GitHub code search with identifier variants, fetch, real-code verification, license and freshness on every result. The tool test confirms the same lesson at repo scale: the query must include identifier variants, and literal phrase search is not enough.

---

## 6. Caveats

- One repository, one capability, one commit. These are not general benchmarks.
- RepoMapper's warm time uses its on-disk tag cache; the cold run took 295s and crashed at the CLI bug before producing output.
- ast-grep times include a full-tree scan per pattern; a scoped path would be faster.
- Token counts are byte/4 estimates, not tokenizer counts, except where RepoMapper's own tiktoken output is quoted.
- No QloApps code was executed. Files were read and searched only.
- The RepoMapper dependency pin (`tree-sitter==0.25.2`) is a local test-environment fix in `/tmp/opencode/repomapper`; nothing was installed into the project or the RE agent.

---

## 7. Evidence

- Clone: `/tmp/opencode/qloapps` at `e502b63f83a3b1d9d40caea4993a5fe817b96396`.
- ripgrep: `/tmp/opencode/rg-cancel-booking.txt`, `/tmp/opencode/rg-variant.txt`, `*.time`.
- RepoMapper successful map: `/tmp/opencode/repomapper-qloapps2.txt`; failed CLI run: `/tmp/opencode/repomapper-qloapps.err`; driver: `/tmp/opencode/run_repomap.py`.
- ast-grep: `/tmp/opencode/astgrep-*.txt`, `/tmp/opencode/astgrep-*.time`.
- Plan/tracker: `developer-workspace/plans/code-search-engine-and-tool-test-plan.md`.
- Engine report: `developer-workspace/reports/code-search-v1-report.md`.
