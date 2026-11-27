# Ethical hacking and reverse-engineering engines — prep report

Date: 2026-11-11
Scope: prepare two new engine repos in `~/engines/` in the same shape as the nine published
engines, ready for the owner to push. Nothing was pushed.

## Prepared

| Engine | Package | Version | Bin | Payload | Project data dir |
|---|---|---|---|---|---|
| ethical hacking | `@lordwhitefire/ethical-hc-agent` | 1.0.0 | `eh` | 14 files (agent + 13 skills) | `pentest/` |
| reverse engineering | `@lordwhitefire/reverse-engineering-agent` | 1.0.0 | `re` | 6 files (agent + 5 skills) | `re/` |

Both repos contain `bin/`, `lib/bake.mjs`, baked `lib/master.mjs`, `payload/`, `package.json`,
`README.md`, `RECIPE.md`, `.gitignore`, and the GitHub Packages publish workflow. Both are committed
on `main` and tagged `v1.0.0`; remotes point at the intended GitHub repos. **Nothing was pushed.**

Commits:

- `ethical-hc-agent` — `620aadb`, 22 tracked files
- `reverse-engineering-agent` — `d65174f`, 14 tracked files

## Verified

- `eh build` / `re build` baked 14 and 6 files; `lib/master.mjs` reports the same counts.
- Project scope: `init <path>` wrote `.opencode/agent/...`, 13 / 5 skills, the stamp, and the data
  directory (`pentest/` / `re/`); `check` reported in sync with zero drift.
- Global scope in a temp `HOME`: `init --global` wrote `~/.config/opencode/agent/...` and skills,
  created no data workspace, and `check --global` passed.
- Every installed agent and skill has valid YAML frontmatter, exactly one `metadata.generatedBy`,
  and none inside `permission`.
- Packed tarballs (`npm pack`) install into a temp prefix; the installed `eh` / `re` binaries run,
  init, and check at 1.0.0.
- Package contents: 18 files / 71.3 kB for `eh`, 10 files / 30.6 kB for `re`; no kit, no absolute
  host paths, no credential patterns.

## Not done

- No push, no GitHub repo creation, no npm publish. The owner pushes `main` and the `v1.0.0` tag;
  GitHub Actions publishes from `GITHUB_TOKEN`.
- No permanent kit folder was added to `agentic-frameworks`. The engines were assembled from the
  live agent identity and `eh-*` / `re-*` skills; `RECIPE.md` describes the kit convention for a
  rebuild. If a checked-in kit is wanted, that is a follow-up.
- Bin names `eh` and `re` were chosen as the short forms. They can be renamed before the push
  (and the local commit amended) without touching the payload.

## After the push

Mint Gatekeeper links with `package=ethical-hc-agent version=1.0.0 bin=eh` and
`package=reverse-engineering-agent version=1.0.0 bin=re`. The form values file is updated:
`developer-workspace/notes/gatekeeper-form-values.md`.
