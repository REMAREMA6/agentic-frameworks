# Working procedure — fetching blocked web pages (method-4 CDP attach)

## When this applies

Whenever a web fetch fails in this project: `webfetch` returns a 400/403/captcha page, a
headless browser is blocked, or any site shows an "Are you a robot?" / challenge page.
Do not retry with more tricks, more stealth, or Playwright-bundled Chromium. Use this
procedure (method 4 of the novel reader, verbatim mechanics).

## The rule (user directive, permanent)

- Use the established mechanics exactly as-is. Do not modify the logic, the flags, or
  the flow.
- Do not create anything: the `google-chrome-automation` profile must already exist.
  If it is missing, the method aborts (returns None) — never create it.
- Never use Playwright-bundled Chromium, headless, or fake user agents.
- Reference: `/home/lordwhitefire/piper/novel_reader.py`, `_fetch_with_playwright_profile`.

## Dedicated-window mode (project default — DO NOT touch the novel reader's window)

The shared Chrome window on CDP :9222 belongs to the novel reader (novellive.app).
This project's fetch scripts MUST open their own window and leave every existing page
untouched. Proven 2026-09-10 (`/tmp/opencode/test_dedicated_window_final.py`):
- `Target.createTarget(newWindow=True)` via CDP creates a real new window that appears
  in Playwright as a page; each script targets only its own window/page.
- Same profile (`~/.config/google-chrome-automation`), same running instance, same CDP
  port — no profile lock issue, both can work concurrently.
- The script opens its window, navigates, saves `page.content()`, then closes ONLY its
  own window (`Target.closeTarget` / closing that page) and detaches.
- Absolute rule: never navigate, touch, or close the novel reader's page. If
  unavoidable sharing is suspected, stop and ask.

## The full mechanics (match method 4 exactly)

1. `CHROME_PATH` = env `PLAYWRIGHT_CHROME_PATH`, else `/usr/bin/google-chrome`.
   `CDP_URL` = `http://127.0.0.1:9222`.
2. `profile` = `~/.config/google-chrome-automation` — the ONLY profile used.
3. Guard: if that directory does not exist → abort (return None). Never create it.
4. `_cdp_alive()`: GET `http://127.0.0.1:9222/json/version`, 2s timeout → HTTP 200.
5. **If the browser is NOT open: launch Chrome ourselves** — detached
   `subprocess.Popen(cmd, stdout=DEVNULL, stderr=DEVNULL, start_new_session=True)` with
   exactly these args:
   - `/usr/bin/google-chrome`
   - `--user-data-dir=<profile>`
   - `--remote-debugging-port=9222`
   - `--remote-debugging-address=127.0.0.1`
   - `--no-first-run`
   - `--no-default-browser-check`
   - `--no-sandbox`
   - `--disable-blink-features=AutomationControlled`
   - `--disable-infobars`
   - `--start-maximized`
6. Wait up to ~20s for CDP (poll `_cdp_alive()` every 0.5s, 40 tries). If it never comes
   up → abort (return None).
7. `browser = pw.chromium.connect_over_cdp(CDP_URL)` — attach to the running Chrome; one
   shared session, not a separate instance.
8. **Open a new dedicated window via CDP:**
   `target_id = browser.new_browser_cdp_session().send("Target.createTarget", {"url": "about:blank", "newWindow": True})["targetId"]`,
   then `page = next(p for p in browser.contexts[0].pages if p.url == "about:blank")`.
   Never use `pages[0]` (that is the novel reader's window).
9. `page.goto(url, wait_until="domcontentloaded", timeout=30000)`; navigation errors are
   swallowed.
10. Wait indefinitely, no deadline: infinite loop polling
    `page.wait_for_selector(content_selector, timeout=10000)`. **Do NOT key on the word
    "moment" in the title** — real chapter/article titles can contain it (proven bug:
    novellive chapter "Fellow Daoist, wait a moment!" hung forever). Instead treat the
    page as a challenge only while Cloudflare challenge elements exist: continue the
    loop while `page.locator("iframe[src*='challenges.cloudflare.com'], iframe[src*='turnstile'], #challenge-stage, .cf-turnstile, #challenge-running").count() > 0`; else break.
11. **Selector mismatch lesson (proven both ways):** the watcher selector list is
    site-specific. If a page is fully rendered but the loop never matches, check the
    target DOM and extend the selector list (e.g. Medium needed
    `article, .pw-post-body-paragraph`; novellive matched `.txt, span.chapter`).
12. `html = page.content()` → save it.
13. Detach AND close only your own window
    (`browser.close()` detaches; your own page close is optional since the window is
    yours — never close the novel reader's window). Chrome itself stays running.

## Abort conditions (the only ones that exist in the mechanics)

- Profile directory `~/.config/google-chrome-automation` missing → abort, ask the user
  (the method does not create it).
- CDP not alive after the ~20s post-launch wait → abort, ask the user.
- Any exception → return None.

## Operational notes (running it without losing the browser)

- The script must not die when a tool call times out: launch it detached, e.g.
  `setsid nohup /home/lordwhitefire/piper/venv/bin/python3 <script> > /tmp/<name>.log 2>&1 < /dev/null &`
  then return immediately and poll the log/output file in later calls.
- Keep the Chrome window open long enough for the user to see the material; only detach
  the CDP connection when done.

## Usage record

- First use: ScienceDirect article for M-12 —
  https://www.sciencedirect.com/science/article/abs/pii/S1746809420300501
  (Issa, Demirci & Yazici 2020, "Speech emotion recognition with deep convolutional
  neural networks", Biomedical Signal Processing and Control 59:101894).
  Works as written: webfetch → 400; headless → captcha; this procedure attached to the
  running Chrome, navigated through the Elsevier authorization redirect, matched the
  article, saved 336 KB HTML to /tmp/opencode/ser-issa5.html, detached. M-12 entry now
  grounded on this page's content.
- Proven 2026-09-10: dedicated-window mode over the SAME running Chrome while the novel
  reader was mid-session (novellive.app chapter 318) — novel reader's page untouched,
  its own window closed after capture. The novel reader's own "moment"-title hang was
  the same class of bug and is fixed in novel_reader.py (challenge-DOM check).
  Gap-28 round captured Medium + nikiforovall.blog pages with the extended selectors.