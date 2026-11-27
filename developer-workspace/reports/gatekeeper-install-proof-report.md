# Gatekeeper install proof — all nine engines

Date: 2026-11-06
Scope: install every engine through a Gatekeeper-minted link, run its global `init`/`check`, prove
OpenCode loads the agent, and fix anything that breaks on the way.

## Result

- All nine engines installed from links minted by the deployed Gatekeeper page using `ADMIN_KEY`
  (read from `.env.local` by reference; no env value printed).
- All nine `init --global` and `check --global` pass with zero drift.
- OpenCode loads all nine agents (29 agents total from `/api/agent`).
- One real defect surfaced during the proof and was fixed: `architect init --global` nested
  OpenSpec's half at `~/.config/opencode/.opencode/`. Fixed in openspec-architect v1.0.5,
  published, reinstalled through Gatekeeper, and re-verified.
- The curl fallback works: the same Gatekeeper link downloaded a 4,334,020-byte tarball that
  installed globally and reported 1.0.5.
- Project scope still works: 13 OpenSpec files recorded (including `openspec/config.yaml` at the
  project root), agent present, no nested `.opencode`, data workspace present.

## Installed versions

| engine | CLI | version |
|---|---|---|
| openspec-architect | architect | 1.0.5 |
| product-management-agent | pman | 1.0.3 |
| ontology-manager | om | 1.0.4 |
| decision-agent | dcon | 1.0.3 |
| judge-traceability | jtrace | 1.0.3 |
| judge-cognitive-content | jcog | 1.0.3 |
| judge-domain-relevance | jdom | 1.0.3 |
| video-editing-agent | vedit | 1.0.3 |
| seo-agent | seo | 1.0.1 |

Every CLI resolves into the npm global prefix:

`~/.nvm/versions/node/v22.23.1/lib/node_modules/@lordwhitefire/<package>/...`

## What was fixed

`bin/architect.mjs` in `openspec-architect`:

- Global scope now runs `openspec init` in a scratch workspace and copies its `.opencode/*`
  contents directly into `~/.config/opencode/` (`skills/`, `commands/`), where OpenCode reads them.
  Previously it ran OpenSpec inside the config root, producing `~/.config/opencode/.opencode/`.
- `init` and `update` now migrate older global installs: they delete exactly the `.opencode/...`
  files recorded by the previous manifest, then prune the empty legacy directories. Files not
  recorded in the manifest are never deleted; the command warns and leaves the directory alone.
- Version bumped to 1.0.5; commit `581f059`, tag `v1.0.5`; GitHub Actions publish run completed
  successfully.

Migration was tested both on the real install and in a clean temp `HOME` seeded with a v1.0.4
manifest and nested files. Both ended with no `.opencode/.opencode` and a passing `check`.

## Evidence

- Registry packument confirmed `1.0.5` before minting.
- Gatekeeper mint: HTTP 200, link pointed at
  `https://gatekeeper-henna-one.vercel.app/download/openspec-architect-1.0.5.tgz`.
- `npm install -g "<link>"` → `changed 1 package`, `architect --version` → `1.0.5`.
- `architect init --global` → 102 our-half files, 12 OpenSpec files; `check --global` in sync.
- `~/.config/opencode/.opencode` absent; manifest OpenSpec files are flat (`commands/opsx-*.md`,
  `skills/openspec-*`), zero `.opencode/` entries.
- Installed agent frontmatter: valid YAML, `generatedBy: 1.0.5`, exactly one `generatedBy` line,
  not inside `permission`.
- `/api/agent` lists openspec-architect among 29 loaded agents; all nine engine names are present.
- Curl fallback: HTTP 200, 4,334,020 bytes, `npm install -g <file>.tgz` succeeded.
- Gatekeeper repository: clean, `HEAD 516b04a`, `main...origin/main`, no push needed this round.

## Not done / left behind

- The old engine copies under `~/.config/opencode/<engine>/` (decision, judge-*, ontology-manager,
  product-management-agent, video-editing-agent) remain on disk. They are no longer on PATH —
  the `~/.local/bin` links were repointed to the npm packages — but they were not deleted.
- Gatekeeper links were minted for 10 minutes; they are expired now.
- The earlier direct registry tarball 404 was a wrong npm URL shape (`/-/`). Gatekeeper already
  reads the packument's `dist.tarball`, which works. No Gatekeeper change was required.
