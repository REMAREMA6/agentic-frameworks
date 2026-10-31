# Plan note — every agent, one private repo each

**What this is:** the planning note for where all the agents live and how they are published.
It is **not a design** — the design comes after the open questions below are answered. Written down
2026-10-31 so the decisions do not live only in conversation.

## What is decided

1. **`agentic-frameworks` holds EVERYTHING.** Every agent's full kit lives here as the single source of
   truth, versioned in git: the identity file, the engine where one exists, the skills, the mental-model
   source where one exists, the README, and the registry that maps who exists. Seventeen live identities
   exist today — the twelve architecture agents plus AlphaX Mini, Content Creator, Designer, Developer and
   Scraper. **This pass is sixteen: AlphaX Mini is excluded by the owner's ruling (2026-10-31) — his
   workspace at `~/alpha-mini/` is live and data-heavy (backtest, data, market-intelligence,
   signal-intelligence, trade, his own openspec and .opencode), the owner called it complicated, and he
   stays exactly as he is — untouched, live, no kit built for him now. He is deferred to a later pass,
   not dropped.** Of the sixteen: the twelve have kits (seven with engines), and the four extras (Content
   Creator, Designer, Developer, Scraper) have identity files only and no kit — theirs are built in this
   pass, authored from their live identities in reverse and recorded as such.
2. **The private repos are separate — one per agent.** Sixteen private repos in this pass (AlphaX Mini's
   comes with his own, later), each holding one agent, published to GitHub privately.
   `agentic-frameworks` is the **source** each private repo is built
   from; the repos are how each agent is carried, shared and installed elsewhere. This mirrors how
   OpenSpec's own repo carries one tool (engine + skills + schemas) that installs into projects — except
   ours is private and one agent per repo instead of one tool for many projects.
3. **The OpenSpec shape is the model for publishing** (confirmed from Fission-AI/OpenSpec, MIT,
   openspec.dev):
   - an installer from the repo puts an agent live on a machine (identity → `~/.config/opencode/agent/`,
     skills → the skills folder, engine → `~/.config/opencode/`), the way `openspec init` wires a project;
   - **two updates**: upgrade the repo/install machine-wide (the engine tier — the equivalent of
     `npm install -g @fission-ai/openspec@latest`), then refresh a workspace's installed files
     (the project tier — the equivalent of `openspec update` run inside a project).
4. **This machine's OpenSpec** is an npm global install at v1.8.0 on Node v22.23.1 — the npm/Homebrew-style
   upgrade path is the one we already know works here.

## Decided 2026-10-31 — the shape, settled

1. **Private npm packages, one per agent.** The install is the private equivalent of
   `npm install -g @fission-ai/openspec@latest`: `npm install -g @<owner>/<agent-name>@latest`, published
   to and installed from **GitHub Packages** (`npm.pkg.github.com`) — the registry decision settled
   2026-10-31 (the alternatives were npm's paid private packages and self-hosting Verdaccio; GitHub
   Packages costs nothing beyond the existing account and sits beside the private repos). Each machine's
   `~/.npmrc` carries the registry line and a GitHub token with package-read permission, written once;
   every install after that is automatic.
2. **Each per-agent repo carries the full build kit** — identity + engine + skills + mental-model source
   + README + an empty data-workspace template. A fresh clone is a complete kit; the repo can rebuild a
   machine from nothing. This is the same bar the twelve already clear here.
3. **Live installs carry stamped versions.** Every install records the version it was written from, so an
   update can diff installed against published and rewrite only what changed — no drift, no guessing.
4. **Global install plus a per-workspace chooser.** The package installs the agent on the machine once;
   each workspace then picks which agents it uses, the way `openspec init` lets you pick tools per
   project. One machine, a different agent set per workspace.
5. **One pass, sixteen agents — no phase split (owner ruling, 2026-10-31).** The earlier decision —
   the twelve first, the extras after the pipeline is proven — is superseded: the owner wants everything
   done once. In one pass: build the four extras' kits, then build → publish → install the engines of all
   sixteen in registry order, then the refresh path. AlphaX Mini is not in this pass (see the ruling
   above); his pass is its own, later.
6. **One owner, sixteen private repos in this pass, named by agent** — e.g. `lordwhitefire/ontology-manager`,
   `lordwhitefire/decision-agent`. Flat, findable, private. AlphaX Mini's repo is created when his pass
   runs, not before.

## What this note deliberately is not

Not a design, not a proposal, not tasks. With the shape now settled above, this becomes an OpenSpec
change (proposal → specs → design → tasks) and the registry gets its entries — the same way
`rebuild-runtime-parity` ran. The design still to settle there: the registry mechanics (which registry
the packages publish to, and how the token is held), the install command's exact verbs and flags, the
version-stamp file format, and what the chooser writes into a workspace.
