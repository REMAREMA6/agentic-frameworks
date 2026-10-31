## Why

The agents are the system, and today they exist on one machine only — hand-copied, no backup, no versions, no way onto a second PC. The OpenSpec pattern, which this machine already runs (public `@fission-ai/openspec` v1.8.0), is the proven shape: a repo holds the tool, the tool is published as a package, it installs anywhere, and each project refreshes its own copy. The owner wants exactly that — private — for every agent: kits stay at home, each agent is built into its engine, each engine lives in its own private repo, and any machine of the owner's choosing installs it.

## What Changes

- **agentic-frameworks becomes the kit home.** It holds, per agent, the **source material**: identity, engine source, skills source, mental-model source, README, and the empty data-workspace shape, plus the registry. Nothing moves out of it and nothing in it changes; it gains a written definition of what a kit is and what must be true of one.
- **A new local home, `~/engines/<agent-name>/`** — one folder per agent, each its own git repo, each holding the **built engine** (the runnable, versioned artifact that installs the agent onto a machine). It sits outside agentic-frameworks — no nested repos.
- **Sixteen private GitHub repos, one per agent**, named by agent (`ontology-manager`, `decision-agent`, …), all under one owner, pushed from `~/engines/<agent-name>/`. **AlphaX Mini is excluded from this pass by the owner's ruling (2026-10-31): his workspace at `~/alpha-mini/` is live and data-heavy (backtest, data, market-intelligence, signal-intelligence, trade, his own openspec and .opencode), the owner called it complicated, and he stays untouched and running. He is deferred to a later pass, not dropped — his repo and kit come with it.**
- **Each engine is published to GitHub Packages** as a private npm package (`@<owner>/<agent-name>`). Install on any machine is `npm install -g @<owner>/<agent-name>@latest`, with the registry line and a GitHub token written once into that machine's `~/.npmrc`.
- **Live installs carry version stamps.** An installed engine records the version it was written from, so a later refresh can diff installed-against-published and rewrite only what changed — no drift, no guessing.
- **Global install, per-workspace activation.** The engine installs on the machine once; each workspace then picks which agents it activates and the engine writes that agent's files there — the way `openspec init` lets a project pick tools.
- **One pass, sixteen agents — everything done once (owner ruling, 2026-10-31).** The earlier "twelve first, extras after" split is superseded: in one pass, the four extras' kits are built in agentic-frameworks, then all sixteen engines are built, published and installed in registry order, then the refresh path. AlphaX Mini is the only agent not in this pass.
- Scope is **agents and their skills only**; nothing else is touched.

## Capabilities

### New Capabilities

- `agent-kits`: the kit home in agentic-frameworks — what a kit must contain, the registry's part in it, the one-pass-sixteen order (with AlphaX Mini excluded by owner ruling), and the rule that nothing moves out.
- `agent-engines`: building an engine from its kit, the `~/engines/<agent-name>/` layout, one engine per agent, and the stamped version on every build.
- `engine-repos`: the private GitHub repo per engine — where it lives, what it holds (the engine, not the kit), and how it is pushed from `~/engines/<agent-name>/`.
- `engine-publishing`: GitHub Packages as the private registry — package naming, the per-machine `~/.npmrc` token setup, and publishing an engine from its repo.
- `engine-install`: install on any machine, the engine writing the agent live into that machine's agent folder and skills folder, per-workspace activation, and the refresh-diff update path.

### Modified Capabilities

- (none — no capability in this repo's specs governs publishing or engines today; `roles-boundaries`' Architect boundary is unaffected because building engines is implementation work under tasks, not architecture decisions.)

## Impact

- New local folder `~/engines/` with one git repo per agent — **outside this repo, so no nested repos**.
- Sixteen private GitHub repos, one per agent (created during implementation, not planning).
- **Fact-finding recorded up front:** seventeen live identities exist; this pass is sixteen (AlphaX Mini excluded by owner ruling). Of the sixteen, seven have working bake tooling today (ontology-manager, product-management-agent, decision, video-editing-agent, and the three judges); five of the twelve (cbr-agent, documentation-agent, software-assurance-agent, mental-model-agent, openspec-architect) have kits but no engine tooling yet; and the four extras (Content Creator, Designer, Developer, Scraper) have identity files only — their kits are built in this pass, authored from their live identities in reverse and recorded as such. The existing seven engines' build pattern is the reference the rest follow.
- Live identities, live skills and the kits in agentic-frameworks are unchanged by planning; agents continue running exactly as they do today until an engine installs somewhere else.
- No standalone skill outside an agent's own folder is touched — the scope is agents and their skills.
