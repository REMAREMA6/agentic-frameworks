# TASK-032 — testing task

For an independent testing session that did not run the comparison.
Not used in the 2026-11-10 run because the owner instructed the Architect to run and check it personally; recorded anyway.

Test against `/tmp/opencode/qloapps` and the saved outputs under `/tmp/opencode/`.
Every check needs the command and the observed output.

## Checks

1. **Target is the real thing**
   - `git rev-parse HEAD` in `/tmp/opencode/qloapps` equals `e502b63f83a3b1d9d40caea4993a5fe817b96396`.
   - `git ls-files | wc -l` equals 8,460.

2. **ripgrep counts**
   - Re-run the exact phrase: `rg -n -i --no-heading "cancel booking" .` — 4 lines, 3 files.
   - Re-run the variant: `rg -n -i --no-heading "cancel[ _-]?booking" .` — 49 lines, 7 files.
   - The file lists must match the report: exact = template, lang, changelog; variant = order-detail.js, order-detail.css, order-detail.tpl, AdminOrdersController.php, lang, js/admin/orders.js, changelog.

3. **RepoMapper**
   - Run its CLI with `--verbose`; confirm the tuple/`TypeError` bug or a tuple printed instead of a map.
   - Confirm the report's map came from the driver `/tmp/opencode/run_repomap.py`.
   - Inspect the map output: no `AdminOrdersController`, no `order-detail.js/tpl`, no `HotelOrderRefundRules`, no `HotelBookingDetail`; the only booking hits are in `ajax-cart.js`.
   - Confirm the map is dominated by vendors/install files (HTMLPurifier, Smarty, jQuery UI, PSR, parser_sql).

4. **ast-grep**
   - `ast-grep run --pattern "'Cancel Bookings'" --lang php .` — 1 hit, `lang/en.php`.
   - `ast-grep run --pattern 'ajaxProcessInitCancelRoomBookingModal' --lang php .` — 1 hit, `AdminOrdersController.php`.
   - `ast-grep run --pattern 'getBookingCancellationDetails' --lang php .` — 2 hits, `HotelOrderRefundRules.php` and `AdminOrderRefundRequestsController.php`.
   - Confirm each pattern takes roughly 9–10 seconds (whole-tree scan).

5. **Ground truth**
   - Open the reported lines: `AdminOrdersController.php:1221`, `js/admin/orders.js:1640`, `HotelOrderRefundRules.php:111`, `HotelBookingDetail.php:4567/4627/4638`, `order-detail.js:127`, `lang/en.php:1090`.
   - Each symbol must exist at or near the reported line.

6. **Cost math**
   - Recompute bytes ÷ 4 from `wc -c` on each saved output and compare with the report's token table.
   - Times must match the saved `.time` files or the measured command output.
   - RepoMapper's own count (2.0k tokens) and the output size (7,588 bytes) must agree within rounding.

7. **Verdicts are supported**
   - The report must not call RepoMapper clean: its map misses every cancellation file.
   - The report must not call the exact phrase sufficient: it returns only the label/template/changelog.
   - The report must note that ast-grep needs a known symbol and failed on parameterized PHP patterns.

## Pass

All seven checks pass. Any mismatch must name the check, the command, and the observed output.
