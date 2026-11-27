# Procedure — publish the 5 prepared engines

Five engines are built, verified, committed, and tagged under `~/engines/`. They are **not pushed**
and **not published**. This is the exact procedure to publish them.

## The 5 engines

| Engine | Bin | Package | Version |
|---|---|---|---|
| sales-pitch-agent | `pitch` | `@REMAREMA6/sales-pitch-agent` | 1.0.0 |
| designer | `design` | `@REMAREMA6/designer` | 1.0.0 |
| content-creator-agent | `content` | `@REMAREMA6/content-creator-agent` | 1.0.0 |
| developer-agent | `developer` | `@REMAREMA6/developer-agent` | 1.0.0 |
| mental-model-agent | `mm` | `@REMAREMA6/mental-model-agent` | 1.0.0 |

Each repo has `main` (one commit), tag `v1.0.0`, and remote `https://github.com/REMAREMA6/<name>.git`.
Authentication is via `gh` (HTTPS, bot account REMAREMA6).

## Step 1 — create the 5 private repos

Use the GitHub web UI (or Copilot in the browser). For each engine:

1. Go to `https://github.com/new`
2. Name: the engine name (e.g. `sales-pitch-agent`)
3. Visibility: **Private**
4. Do NOT initialise with a README, .gitignore, or license — the local repo already has commits
5. Click **Create repository**

Repeat for all 5. No token is needed for this step.

## Step 2 — push each engine and its tag

Your SSH key already has access to `lordwhitefire` private repos. Run:

```sh
for p in sales-pitch-agent designer content-creator-agent developer-agent mental-model-agent; do
  echo "=== $p ==="
  git -C "$HOME/engines/$p" push -u origin main
  git -C "$HOME/engines/$p" push origin v1.0.0
done
```

Each `git push origin v1.0.0` triggers the GitHub Actions publish workflow (`.github/workflows/publish.yml`).

## Step 3 — confirm the Actions publish runs

For each engine, check:

```
https://github.com/lordwhitefire/<engine>/actions
```

The `publish` workflow should show a green check. It runs `npm pack --dry-run` then `npm publish`
to `https://npm.pkg.github.com` using the built-in `GITHUB_TOKEN` (no personal token needed).

If a run fails, read the log. Common causes:
- **403 "owner not found"** — the scope in `package.json` is misspelled. Check it is `@lordwhitefire`.
- **409 Conflict** — the version already exists in the registry. Bump the patch version, re-tag, re-push.

## Step 4 — verify the packages install from GitHub Packages

You need a **classic PAT** with `read:packages` scope (not a fine-grained token). Create one at
`https://github.com/settings/tokens/new` with only `read:packages` checked.

Then, for each engine:

```sh
export NPM_TOKEN=ghp_your_classic_pat_with_read_packages

npm install -g \
  --prefix ~/parity-scratch/prefix \
  --userconfig ~/parity-scratch/.npmrc \
  --registry https://npm.pkg.github.com \
  @lordwhitefire/<package>@1.0.0

~/parity-scratch/prefix/bin/<bin> --version
~/parity-scratch/prefix/bin/<bin> init ~/parity-scratch/workspace
~/parity-scratch/prefix/bin/<bin> check ~/parity-scratch/workspace

unset NPM_TOKEN
```

Make sure `~/parity-scratch/.npmrc` contains:

```
@lordwhitefire:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

Expected output:
- `<bin> --version` prints `1.0.0`
- `<bin> init` completes without error
- `<bin> check` prints "in sync"

## Step 5 — update the form-values file

Move the 5 rows from **Prepared locally** to **Published agents** in
`developer-workspace/notes/gatekeeper-form-values.md`.

## Step 6 — mint Gatekeeper links and install

For each engine, go to `https://gatekeeper-henna-one.vercel.app/api/page` and fill in:

| Field | Value |
|---|---|
| Package | the bare name (e.g. `sales-pitch-agent`) |
| Version | `1.0.0` |
| Bin | the bin name (e.g. `pitch`) |
| Minutes | `10` |
| Key | your `ADMIN_KEY` (type it yourself — never stored in any file) |

The page prints the install block. Run the global block:

```sh
npm install -g "<link>"
<bin> init --global
<bin> check --global
```

Then verify the agent loads in OpenCode:

```sh
opencode api get /api/agent
```

The agent name should appear in the list.

## What NOT to do

- Do NOT push a tag that already exists — bump the version instead.
- Do NOT print or commit `NPM_TOKEN`, `GITHUB_TOKEN`, `ADMIN_KEY`, or `SIGNING_SECRET`.
- Do NOT use a fine-grained token to create repos — it cannot create repos outside its scope.
- Do NOT initialise the GitHub repos with a README — the local repo already has commits and will
  conflict.