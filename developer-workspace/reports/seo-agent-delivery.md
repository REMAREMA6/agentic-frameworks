# SEO agent — kit and engine

**Built:** 2026-11-05 · **Engine:** `~/engines/seo-agent` · **Package:** `@lordwhitefire/seo-agent@1.0.0`
**Kit:** `~/agentic-frameworks/seo/`

## What was done

Steps 1–3 of `plans/seo-agent-plan.md`.

- **Kit created** at `seo/` as a plain folder (no `.git`, no submodule). The agent and its 12
  skills were **moved** out of `~/.config/opencode` into `seo/.opencode/` — 13 files. Global copies
  are now absent; the install test is therefore meaningful.
- **New live-config baseline** (the SEO move deliberately retires the old one):
  `~/.config/opencode` = 4356 files, `822bd355f5d160c1`; `~/.local/bin` unchanged, 61 files,
  `4f8150938b7bd3c8`.
- **Engine assembled by hand** from the kit: `bin/seo.mjs`, `lib/bake.mjs`, `lib/master.mjs` baked
  by `seo build --kit`, `payload/` (agent + 12 skills), `package.json`, `RECIPE.md` (= kit
  `BUILD.md`, byte-identical), `README.md`, publish workflow, `.gitignore`.
- **Git repo** initialised on `main`, one commit `602b017`, 21 tracked files. Not pushed.

## Design points worth knowing

- `lib/master.mjs` is imported **lazily**. A static import made the freshly assembled package
  unable to run its own `build` (the file it produces did not exist yet). This was found by
  running the binary, not by reading the code.
- The stamp is written under a real `metadata:` key (`metadata.generatedBy`). Appending an indented
  line to the last frontmatter key would have nested it inside `permission:` — the bug exists in
  the architect engine and was not copied.
- Two scopes, same payload: `<path>/.opencode` + `<path>/seo-audit/`, or `~/.config/opencode`.
  Global scope creates no `seo-audit/` — the audit folder belongs to a project.
- `MODEL = []` on purpose: the 12 skills are the knowledge.

## Verified (actually run)

| check | result |
|---|---|
| `node --check` bin + bake | pass |
| `seo build --kit seo/` (binary run directly) | 13 files, 12 skills, 71 KB |
| `seo init <scratch>` | 13 files + `seo-audit/`; stamp written |
| `seo check <scratch>` | in sync, 13 managed files, exit 0 |
| hand-edit a skill → `check` | `DRIFT — drifted skills/seo-geo/SKILL.md`, exit 1 |
| `seo update` → `check` | repaired, in sync |
| `seo init --global` with `HOME` overridden | 13 files + stamp, **no** `seo-audit/` |
| `seo check` on an uninstalled folder | `NOT RUN`, exit 2 |
| frontmatter of installed agent + skill | valid YAML, `metadata.generatedBy: "1.0.0"` |
| installed body vs kit body | identical |
| `npm pack` → `npm install -g --prefix` → run installed binary | works; tarball has bin, lib (master+bake), payload, README |
| installed binary `init --global` + `check --global` | in sync |
| scope typo count in package.json / RECIPE / README / kit docs | 0 |
| RECIPE ≡ BUILD | byte-identical |
| absolute paths in package.json / RECIPE / README | none |
| payload ≡ kit `.opencode` | identical |

## Not verified

- Publishing. Actions and package state are invisible from here; owner must push the tag.
- The real global install (needs the published package and an authenticated registry).
- OpenCode loading the agent from `~/.config/opencode/agent/` on this machine — only the file
  placement is proved, not the load.

## Owner commands

1. Create the **private** repo `seo-agent` on GitHub — empty: no README, no .gitignore, no licence.
2. Push:

   ```sh
   cd ~/engines/seo-agent
   git remote add origin git@github.com:lordwhitefire/seo-agent.git
   git push -u origin main
   git tag v1.0.0
   git push origin v1.0.0
   ```

3. Wait for the `publish` workflow to go green.
4. Install globally (private package — same registry/token path as the other engines):

   ```sh
   npm install -g @lordwhitefire/seo-agent --registry https://npm.pkg.github.com
   ```

5. Five-point proof:

   ```sh
   seo --version                     # 1.0.0
   ls ~/.config/opencode/agent/seo-agent.md
   ls -d ~/.config/opencode/skills/seo-*   # 12
   seo check --global                # in sync, 13 managed files
   cat ~/.config/opencode/.seo-stamp.json  # engine, version, scope, installedAt
   ```

The old global copy was moved, so after this install any working global SEO agent can only have
come from the package.
