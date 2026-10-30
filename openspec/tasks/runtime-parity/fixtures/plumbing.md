# Plumbing — parity fixtures

The declared, project-wide list of build-only plumbing. It is applied to the build tree before
pairing and is never a pairing key.

| # | Entry (exact selector) | What it is | Reference matches |
|---|---|---|---|
| 1 | `script[src^="/_next/"]` | Next.js runtime chunk | 0 |
| 2 | `next-route-announcer` | Next.js route announcer element | 0 |

Rules:

- Every entry is an exact selector: a custom-element tag with a dash, or an attribute predicate
  using `=` / `^=`. No bare tags, no `[attr]` presence tests.
- Every entry matches **zero** reference nodes. A matched subtree is set aside whole and every
  set-aside node is listed by path.
- Each entry's match count is printed. Growth between runs is a FAIL. An entry that matches 0 on
  the build is shown as stale.
