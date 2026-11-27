# Gatekeeper form values — agent install links

Copy these into the Gatekeeper page (`https://gatekeeper-henna-one.vercel.app/api/page`). The page
mints a short-lived signed tarball link and prints the install blocks underneath it. Values below
come from `package.json` on disk; versions were **not** re-verified against the registry at write
time (registry check returned unauthenticated) — if you bump a version locally before filling the
form, use the local version, not this table.

## Fields

- **Package**: bare name, e.g. `openspec-architect` (the page strips `@lordwhitefire/` if you include it).
- **Version**: semver, e.g. `1.0.5`. Must match a tag that was pushed to `main` — Gatekeeper serves
  whatever the registry has for that version.
- **Bin**: the command name installed by the package, e.g. `architect`.
- **Minutes**: how long the link lives. Default `10`.
- **Key**: your `ADMIN_KEY`. Type it yourself each time — **this file intentionally contains no
  secrets** (`ADMIN_KEY`, `SIGNING_SECRET`, `GITHUB_TOKEN`).

If the page returns **"not on the allowlist"**, the deployment has `ALLOWED_PACKAGES` set and this
package isn't in it — notify the owner, don't add it yourself.

## Published agents — one row per agent

| Agent | Package field | Version | Bin field |
|---|---|---|---|
| openspec-architect | openspec-architect | 1.0.5 | architect |
| product-management-agent | product-management-agent | 1.0.3 | pman |
| ontology-manager | ontology-manager | 1.0.4 | om |
| decision-agent | decision-agent | 1.0.3 | dcon |
| judge-traceability | judge-traceability | 1.0.3 | jtrace |
| judge-cognitive-content | judge-cognitive-content | 1.0.3 | jcog |
| judge-domain-relevance | judge-domain-relevance | 1.0.3 | jdom |
| video-editing-agent | video-editing-agent | 1.0.3 | vedit |
| seo-agent | seo-agent | 1.0.1 | seo |
| ethical-hc-agent | ethical-hc-agent | 1.0.0 | eh |
| reverse-engineering-agent | reverse-engineering-agent | 1.0.0 | re |
| sales-pitch-agent | sales-pitch-agent | 1.0.0 | pitch |
| designer | designer | 1.0.0 | design |
| content-creator-agent | content-creator-agent | 1.0.0 | content |
| developer-agent | developer-agent | 1.0.0 | developer |
| mental-model-agent | mental-model-agent | 1.0.0 | mm |

> **Note:** All 16 are published under the bot account `REMAREMA6` (scope `@REMAREMA6`). Gatekeeper
> must be configured with `REMAREMA6` as the package owner, not `lordwhitefire`. The original
> `lordwhitefire` repos remain as backup.

## Agents installed but not yet packaged — no form values yet

These agents exist on this machine but have no published package, so Gatekeeper cannot serve them.
There is no `package`, `version`, or `bin` to enter until each is built and pushed.

Held for a reason, not forgotten:

| Agent | Why it is not packaged yet |
|---|---|
| cbr-agent | Needs its mental model, working procedure, and two specs shipped as engine materials; the case bank is per-workspace. |
| documentation-agent | Needs the MemP mental model, knowledge base, and framework scaffold (`index.md`, `skeleton.md`, `tools.md`, `docs/`) shipped. |
| scraper-agent | Its prompt contains two absolute host paths (`/home/lordwhitefire/piper/...`); the package payload must contain none. Needs a sanitized prompt or an install-time path mechanism. |
| software-assurance-agent | Its core loop references `ask_uncertainty_*` tools and a deterministic controller that do not exist in the repo. Packaging the agent alone would install a broken loop. |

Also installed but not packaged and not real engines: `alpha-mini` (owner ruling), and the test
dummies `round2-noperm-agent`, `tester-edit-agent`, `tester-readonly-agent`.

To make one fillable:
1. Build `~/engines/<name>/` with `package.json` name `@lordwhitefire/<name>`, a version, and a `bin`.
2. Push the repo to `lordwhitefire/<name>` and tag `v<version>`; confirm the Actions publish run.
3. Add a row to the published table above with that package/version/bin.

## What the page prints back (copy-paste ready)

For each row, after submitting, the page prints:

```
Global:
npm install -g "<link>"
<bin> init --global
<bin> check --global

Project:
npm install -g "<link>"
<bin> init /path/to/project
<bin> check /path/to/project

Curl fallback (npm refuses remote tarballs):
curl -fsSL "<link>" -o <name>-<version>.tgz
npm install -g ./<name>-<version>.tgz
<bin> init --global   (or: <bin> init /path/to/project)
<bin> check --global   (or: <bin> check /path/to/project)
rm <name>-<version>.tgz
```

Replace `<link>` with the signed link the page returns, `<bin>` with the bin column above, and
`<name>-<version>` with e.g. `openspec-architect-1.0.5.tgz`.

## Verification you should see

`<bin> --version` prints the table's version, `<bin> init --global` completes without error,
`<bin> check --global` prints "in sync", and `opencode api get /api/agent` lists the agent name.

<!-- No ADMIN_KEY, SIGNING_SECRET, or GITHUB_TOKEN values appear in this file. -->
