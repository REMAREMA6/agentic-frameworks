# Gatekeeper — fix plan

**Target:** `/home/lordwhitefire/current-project/Gatekeeper` · **Written:** 2026-11-05
**Scope:** make Gatekeeper's hand-off a complete, verified install of an agent engine, and close
the four safety holes found in the audit. No engine changes.

## The one-line diagnosis

Gatekeeper is a **signed link + tarball proxy**, not an installer. It stops after
`npm install -g <link>`, which only puts the binary on PATH. The engine's payload — agent, skills,
stamp — arrives only when `<bin> init --global` runs, and Gatekeeper never says so. So every
install it "completes" leaves OpenCode seeing no agent.

Everything else is secondary. The plan fixes the hand-off first, then the safety issues.

## Decisions

| id | decision | why |
|---|---|---|
| D1 | The minted command is **three steps**: install, `init --global`, `check --global` | Gatekeeper cannot run anything on the recipient's machine; it can only hand over the correct commands |
| D2 | The minting form and CLI take a required **binary name** (`--bin seo`) | The link cannot know the bin; the operator does. A wrong bin fails loudly at step 2 |
| D3 | Do **not** add a `postinstall` to the engines | It would change 17 packages, break under `--ignore-scripts`, and make `npm install` in a project write to the global config |
| D4 | The minting page requires **`ADMIN_KEY`** and fails closed without it | The page is an unauthenticated proxy for the server's PAT |
| D5 | The download endpoint **verifies the tarball** against `dist.integrity` (or `dist.shasum`) and pins the tarball host | The HMAC signs the link, not the bytes; today a bad upstream response is streamed with the PAT attached |
| D6 | **Retire `installer/install.mjs`** | It copies payloads without writing the stamp, so `check` reports NOT RUN; it is unwired, its documented `payload/` does not exist, and the engine's own `init` is the installer |
| D7 | Keep links stateless and expiring | No database is a feature; the bin travels in the printed block, not the link |

## Changes, in order

Each step is independently verifiable. Steps 1–2 are prerequisites for the tests.

### 1. `lib/pkg.mjs` (new, ~25 lines)

Shared validation so the page, the CLI, and the download endpoint cannot drift:

- `NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/`
- `SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/`
- `BIN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/`
- `clampMinutes(n)` → 1..1440, rejects non-finite

Page and CLI use it today; the download endpoint gains the `NAME` check (see 3).

### 2. `api/download/[slug].ts` — safety and integrity

1. **Wrap `decodeURIComponent`** in try/catch → `400 bad path`. (line 31 can throw a 500 today)
2. **Validate `name`** with `NAME` → `400`. Today a decoded `%2F` can steer the metadata URL.
3. **Pin the tarball host**: after reading `entry.dist.tarball`, require `https:`, and
   `hostname === new URL(registry).hostname`. Otherwise `502 upstream tarball host not allowed` —
   and the PAT is never sent. This closes the token-exfiltration path (line 96).
4. **Verify the bytes** before returning them:
   - choose the strongest `dist.integrity` entry (`sha512`, then `sha256`, then `sha512-` style
     `sha1`), else `dist.shasum` (hex sha1);
   - if neither exists → `502 registry gave no integrity` (fail closed);
   - read the body with a **64 MB cap** (`content-length` first, then the actual bytes), digest with
     `crypto.subtle.digest`, compare constant-time;
   - on mismatch → `502 tarball failed integrity check`, no bytes returned.
   This replaces the stream-through at lines 107–114. Tarballs here are 70 KB–16 MB; the buffering
   cost is acceptable and is the price of verifying.
5. **Optional allowlist**: if `ALLOWED_PACKAGES` is set (comma-separated names), reject any other
   package with `403` — at both mint and download time.

### 3. `scripts/sign.mjs` — a command that actually works

1. **Require a base URL**: `--base-url`, else `GK_BASE_URL`, else fail. Delete the
   `https://gatekeeper.vercel.app` fallback (line 39) — it mints valid links for a domain you may
   not control.
2. **Validate** package, version, `--bin`, and cap `--minutes` at 1440 using `lib/pkg.mjs`.
3. **Quote the link** (line 58): `&sig=` currently splits the command in the shell.
4. Print the three-step block, not one line:

   ```
   npm install -g "<link>"
   <bin> init --global
   <bin> check --global
   ```

   stdout stays just the URL.

### 4. `api/page.ts` — keyed, POST, complete block

1. **`ADMIN_KEY` required.** Unset → `503` with a configuration message. GET renders the form;
   POST validates the key constant-time (`safeEqual`) → wrong key `401`.
2. Switch the form to `method="post"` so the key and inputs do not land in the URL/history.
   Read `await request.formData()` on POST.
3. Add a **Binary** field (placeholder `seo`), required; validate with `BIN`.
4. Emit the same three-step block as the CLI, link quoted.
5. Validation goes through `lib/pkg.mjs`; keep the 1440-minute cap.
6. Replace the "No password" note (line 139) with the key requirement.
7. Optional: show the `ALLOWED_PACKAGES` restriction when it is active.

### 5. Delete `installer/` (D6)

Remove `installer/install.mjs` and `installer/README.md`. Nothing imports them. If a payload
copier is ever needed again, it must run the engine's `init` (or write the engine's stamp), never
copy files and call it done.

### 6. `README.md` and `.env.example`

- Document the three-step install and why step 2 exists.
- New env vars: `ADMIN_KEY` (required for the page), `ALLOWED_PACKAGES` (optional);
  `GK_BASE_URL` no longer has a default.
- `.env.example`: remove the guessed domain, add `ADMIN_KEY`, `ALLOWED_PACKAGES`.
- **Rotate the PAT** currently in `.env.local` and move real values to Vercel's environment. The
  file is gitignored and mode 600, but it holds a live token in plaintext; treat it as exposed.
- Replace "No login" and "No package allowlist" under *What this deliberately does not do* with
  what is now true.

### 7. Tests (new, `node --test`)

Node 22 imports the `.ts` handlers directly (verified: `import('./api/page.ts')` works). Add a
`"test": "node --test"` script and:

- `test/sign.test.mjs` — canonical string, deterministic HMAC, `safeEqual`.
- `test/download.test.mjs` — stub `globalThis.fetch` and `process.env`; cover:
  valid link → exact bytes; tampered bytes → 502; missing integrity → 502; expired → 403; bad
  signature → 403; tarball URL on another host → 502 **and no tarball fetch**; malformed `%` → 400;
  unpinned package with `ALLOWED_PACKAGES` set → 403.
- `test/page.test.mjs` — no `ADMIN_KEY` → 503; wrong key → 401; right key → 200 and the block
  quotes the link and contains `init --global` and `check --global`; bad name/semver/bin → 400;
  minutes > 1440 clamps.

## Verification

1. `npm test` — all of the above.
2. `node scripts/sign.mjs --package seo-agent --version 1.0.0 --bin seo --base-url https://x.test`
   → link on stdout, three-step block on stderr, link quoted, no default domain.
3. Local: start nothing; the handlers are covered by the tests. Then, once deployed, the real
   acceptance test on a scratch machine/prefix:
   - mint a link for `seo-agent@1.0.0`, `--bin seo`;
   - `npm install -g "<link>"` into a scratch prefix (no token, no `.npmrc`);
   - `HOME=/tmp/gk-home <prefix>/bin/seo init --global`;
   - `HOME=/tmp/gk-home <prefix>/bin/seo check --global` → `in sync`, 13 files;
   - repeat with a second engine (`openspec-architect`, bin `architect`) to prove the flow is not
     SEO-specific.
4. Negative: tamper the downloaded bytes in the test stub → the endpoint refuses; confirm no token
   is sent to a non-registry host.

## Risks

- **Integrity fail-closed** assumes GitHub Packages returns `dist.integrity` or `dist.shasum`. It
  does for npm-format registries; if this deployment's metadata omits both, installs return 502
  until we choose a documented fallback. Check with one real mint before relying on it in anger.
- **`ADMIN_KEY` rollout** makes the page unavailable until the variable is set — deliberate.
- **`--bin` friction** is real but small, and a wrong value fails visibly at step 2.
- **Deleting the installer** removes an unused capability; it was never correct enough to keep.
- **Serverless limits**: no rate limiting is added. The key and the allowlist are the gate; a real
  limiter needs shared state, which this app deliberately does not have.

## Not in scope

- Engine-side `init` behaviour, and the engines' hardcoded `~/.config/opencode` vs `XDG_CONFIG_HOME`
  (the retired installer honoured XDG; the engines do not). Worth a separate look.
- A UI for revoking links; links remain reusable until expiry.

## Status

- **2026-11-05** — implemented in `/home/lordwhitefire/current-project/Gatekeeper`; uncommitted.
  29 tests pass. Evidence and the owner's deploy/verify steps: `reports/gatekeeper-fix-report.md`.
- One addition beyond the plan: both upstream fetches use `redirect: "error"`, so a redirect cannot
  carry the PAT to another host either.
