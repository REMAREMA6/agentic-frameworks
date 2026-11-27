# Remaining agents — five engines prepared

Date: 2026-11-11. Scope: package the self-contained agents in the same contract as
`ethical-hc-agent` and `reverse-engineering-agent`. Local build only — nothing pushed.

## Built

Five engines under `~/engines/`:

| Agent | Package | Version | Bin | Payload | Data dir | Packed tarball |
|---|---|---|---|---|---|---|
| sales-pitch-agent | `@lordwhitefire/sales-pitch-agent` | 1.0.0 | `pitch` | agent + 10 `sales-pitch-*` skills | `pitches/` | 19,607 B |
| designer | `@lordwhitefire/designer` | 1.0.0 | `design` | agent only | `design-workspace/` (+ `DESIGN.md` at project root) | 17,789 B |
| content-creator-agent | `@lordwhitefire/content-creator-agent` | 1.0.0 | `content` | agent only | `content-workspace/` | 10,554 B |
| developer-agent | `@lordwhitefire/developer-agent` | 1.0.0 | `developer` | agent only | `developer-workspace/` | 16,829 B |
| mental-model-agent | `@lordwhitefire/mental-model-agent` | 1.0.0 | `mm` | agent + `mental-model-gates` | `mental-models/` | 9,989 B |

Each repo has `main`, one commit, tag `v1.0.0`, and the GitHub remote set. **Not pushed.**

## Contract

- Same three-step install: link → `init` → `check`.
- `--global` writes only to `~/.config/opencode/` (agent, skills if any, stamp) and creates **no**
  data workspace.
- Project scope writes `<path>/.opencode/` plus a data workspace at `<path>/<data-dir>/`.
- `--help` shows both scopes and a file tree for each. The tree indentation was corrected after
  the first verification run, and all five were re-verified.
- Agent Markdown is stamped at write time with exactly one `metadata.generatedBy`; the installer
  strips any existing stamp at any indentation before inserting the new one.
- No `postinstall`, no absolute host paths, no credential-like strings in `bin/`, `lib/`, or
  `payload/`.

## Verification run

For each of the five:

- `init` + `check` pass at project scope; the data workspace is created.
- `init --global` + `check --global` pass with an isolated `HOME`; no data workspace is created.
- Drift detection: appending a byte to an installed agent makes `check` exit 1 with `DRIFT`;
  `update` rewrites the file and `check` returns to `in sync`.
- `npm pack` contains only the expected payload, `bin/`, `lib/`, `package.json`, and README — no
  `.git`, no kit, no RECIPE.
- The packed tarball installs into a clean prefix; the installed bin reports `1.0.0`, and
  `init`/`check` pass at both scopes from the installed copy.
- Installed agent and skill frontmatter parse as YAML with one `metadata:` block, one
  `generatedBy: "1.0.0"`, and no duplicate top-level keys.
- No absolute host paths (`/home/...`) and no `NPM_TOKEN`/`GITHUB_TOKEN`/`SIGNING_SECRET`/
  `ADMIN_KEY`/token patterns in the package.

All five passed. The verification script is transient under `/tmp/opencode/`; the evidence is the
commands and the engines on disk.

## Not packaged — four held

| Agent | Blocker |
|---|---|
| cbr-agent | Owns a mental model (5 files), a working procedure, and two specs. The model is not under `.mental-model/`; the per-workspace `case-bank/` is runtime, not payload. Needs a model-aware engine, not the flat template. |
| documentation-agent | Owns the MemP mental model (7 files), the knowledge base (8 files), and the framework scaffold (`index.md`, `skeleton.md`, `tools.md`, `docs/`). Needs a scaffold-aware engine. |
| scraper-agent | Its prompt contains two absolute host paths (`/home/lordwhitefire/piper/novel_reader.py` and the venv Python). The payload is required to contain none. Needs a sanitized prompt (ask the owner for the path) or an install-time path mechanism. |
| software-assurance-agent | Its core loop references `ask_uncertainty_*` tools and a deterministic controller that do not exist in the repo. Packaging the agent alone would install a loop that cannot run. |

The test dummies (`round2-noperm-agent`, `tester-edit-agent`, `tester-readonly-agent`) and
`alpha-mini` (owner ruling) are not engine candidates.

## Next

1. Push the five repos and tags:
   ```sh
   for p in sales-pitch-agent designer content-creator-agent developer-agent mental-model-agent; do
     git -C ~/engines/$p push -u origin main
     git -C ~/engines/$p push origin v1.0.0
   done
   ```
2. Confirm the five Actions publish runs.
3. Mint Gatekeeper links with the rows now in
   `developer-workspace/notes/gatekeeper-form-values.md` (Prepared section).
4. Decide on the four held agents: sanitize scraper's paths, and choose whether cbr/documentation
   get model/scaffold-aware engines; software-assurance should wait for its controller and tools.
