# Gatekeeper fix — report

**Implemented:** 2026-11-05 · **Project:** `/home/lordwhitefire/current-project/Gatekeeper`
**Plan:** `plans/gatekeeper-fix-plan.md` · Changes are **uncommitted**.

## What changed

- **`lib/pkg.mjs`** (new) — one validator for name, semver, bin, minutes, allowlist; used by the
  page, the CLI, and the download endpoint.
- **`lib/integrity.mjs`** (new) — verifies tarball bytes against `dist.integrity` (sha512 → sha256 →
  sha1) or `dist.shasum`; refuses when neither exists.
- **`api/download/[slug].ts`** — malformed `%` is 400 not 500; the name must match the package
  grammar before it enters a URL; the tarball host must equal the registry host and both fetches use
  `redirect: "error"` (a redirect cannot carry the PAT elsewhere); bytes are buffered to a 64 MB cap,
  verified, and only then returned; optional `ALLOWED_PACKAGES` is checked before any upstream call.
- **`scripts/sign.mjs`** — `--bin` required; base URL required and must be absolute http(s) (the
  `gatekeeper.vercel.app` default is gone); package/version/minutes validated and capped; the link is
  quoted; stderr prints the full three-step block.
- **`api/page.ts`** — `ADMIN_KEY` required (503 without it, 401 on a wrong key); form is POST so the
  key never lands in a URL; new required **Binary** field; emits the same three-step block; shares
  the validators; allowlist enforced.
- **`installer/` deleted** — it copied payload without the stamp, was unwired, and its documented
  `payload/` did not exist. The engine's `init` is the installer.
- **`README.md`, `.env.example`, `package.json`** — three-step flow documented, new env vars,
  `npm test` script.
- **`test/`** — 29 tests across signing/CLI, the download endpoint, and the page.

## Verified (actually run)

| check | result |
|---|---|
| `npm test` | 29 tests, 29 pass, 0 fail |
| download: valid link | 200, exact bytes, `application/octet-stream` |
| download: tampered bytes | 502 `integrity` |
| download: no integrity/shasum | 502 |
| download: shasum-only dist | 200 |
| download: expired / bad sig | 403 / 403 |
| download: tarball on another host | 502, **no request to the foreign host** |
| download: malformed escape | 400 |
| download: encoded `../` in the name | 400 |
| download: allowlist miss | 403, zero upstream calls |
| page: missing ADMIN_KEY | 503 |
| page: wrong key / right key | 401 / 200 with the block |
| page: quoted link + `init --global` + `check --global` | present |
| page: bad name / bad version / missing bin | 400 |
| page: minutes 99999 | clamped to 1440 |
| CLI: full run | link on stdout; quoted install, `init`, `check` on stderr |
| CLI: no bin / no base url / relative base url / bad semver | exit 1 with a named error |
| CLI: minutes 99999 | lifetime 1440 min |
| stale `installer` references | none |
| changes | 8 files modified, 2 added, installer removed; 243+/294− |

## Live verification (2026-11-05)

Passed end to end on the production deployment (`gatekeeper-henna-one.vercel.app`,
`nodejs24.x`, deployment `dpl_9gXE3jLNto3AHeTq99yvq4c7K4fC`):

- `npm install -g "<minted link>"` → added 1 package in 5s
- `seo init --global` → 13 files, 12 skills, stamp written
- `seo check --global` → `in sync ... 13 managed files, none drifted`

Two real defects were found and fixed by this run:

1. GitHub answers the registry tarball URL with a `302` to pre-signed storage
   (`pkg-npm.githubusercontent.com`). The first fix follows that hop by hand so the token stays on
   the registry host (`d111f25`).
2. The function runs on the **Node runtime, not Edge**, and Node fetch rejects `redirect: "error"`.
   That threw before any bytes arrived and produced the 502; the storage hop is now `manual` and a
   second redirect is refused (`3f98a85`).

The real registry does return `dist.integrity` (`sha512`), so the fail-closed path is proven
against GitHub Packages, not just a stub.

## Still not verified

- **A second package** through the same flow (`--package openspec-architect --bin architect`), to
  prove nothing in the hand-off is SEO-specific.
- **Token rotation** — owner action; the `.env.local` token was plaintext and live.

## Owner steps

1. In Vercel, set `ADMIN_KEY` and `GK_BASE_URL`, and rotate `GITHUB_TOKEN`; redeploy (Edge env is
   inlined at build time).
2. Mint one link: `node scripts/sign.mjs --package seo-agent --version 1.0.0 --bin seo`.
3. On a scratch prefix: run the three printed commands, with `HOME` pointing at a scratch dir so the
   real config is untouched; expect `check --global` to say `in sync`.
4. Repeat with `--package openspec-architect --version 1.0.2 --bin architect` to prove it is not
   SEO-specific.
5. If step 2/3 returns 502 `registry gave no integrity`, stop — that is the fail-closed assumption
   in the plan, and the fallback needs a decision.
