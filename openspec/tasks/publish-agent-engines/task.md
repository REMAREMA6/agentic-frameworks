# publish-agent-engines — Implementation Task (the whole pass)

You are making every agent installable. Today the agents live on this machine only — hand-copied, no
versions, no way onto a second PC. You will give each one a **kit** (already in agentic-frameworks, the
source), a built **engine**, its own **private GitHub repo**, a **private npm package on GitHub
Packages**, and an install that works on any machine of the owner's choosing with a version stamp and
per-workspace activation.

The architecture is decided: plan note `developer-workspace/briefs/all-agents-plan.md`, change
`openspec/changes/publish-agent-engines/` (proposal, five specs, design, tasks — validated). **You choose
the how inside that shape and tell the owner what you chose. Where the change leaves a decision open, the
owner answers it — never guess, never improvise a path.** Registry entries EPA-01 to EPA-05 carry the same
work in plain words.

**Scope ruling (2026-10-31): one pass, sixteen agents.** The twelve architecture agents plus Content
Creator, Designer, Developer and Scraper. **AlphaX Mini is excluded from this pass by the owner's ruling
— his live workspace at `~/alpha-mini/` is complicated and data-heavy; he stays untouched and running; he
is deferred to a later pass, not dropped.** Do not build a kit, an engine or a repo for AlphaX Mini, and
do not read or write `~/alpha-mini/` for this task's purposes beyond noting that he is excluded.

## What to do — exact scope, in order

### 1. Facts and the build contract

- Walk every agent's kit in agentic-frameworks and record, per agent (sixteen, with AlphaX Mini named as
  deferred and left untouched): identity source present, engine source present, skills listed,
  mental-model source present, README present, data-workspace shape present. One gap table, committed.
- Read the seven existing bakes (`~/.config/opencode/*/lib/bake.mjs` — ontology-manager,
  product-management-agent, decision, video-editing-agent, and the three judges) and record the common
  shape (what a build consumes, what it writes, where it stamps the version) and the per-engine
  differences. **Record, do not harmonize** — harmonizing is not yours to do.
- Create `~/engines/` — **not itself a git repo** — and write the build contract: what an engine folder
  holds (the frozen payload, the build that produced it, `package.json` with name/version/bin/main, the
  README), so every engine has the same shape. The seven existing engines' live folders are the reference
  — follow them, invent nothing new where they already do it.
- Write the kit-side build for **ontology-manager** (the pilot) and prove it runs from the kit alone and
  produces one engine directory.

### 2. The pilot, end to end — ontology-manager

- Build the pilot engine into `~/engines/ontology-manager/` and `git init` it. Confirm `~/engines/` is not
  itself a repo and that nothing appeared nested inside agentic-frameworks.
- **Stop for the owner:** creating the private GitHub repo is the owner's confirmation — the repo
  `<owner>/ontology-manager` is created by or with the owner, and the token stays in the environment, never
  in a file. Then push from `~/engines/ontology-manager/`.
- Publish the pilot to GitHub Packages as `@<owner>/ontology-manager@1.0.0` from the engine folder.
- On a scratch profile or second location on this machine, write `~/.npmrc` (the `@<owner>` registry line
  pointing at GitHub Packages plus the read token) **once**, then run
  `npm install -g @<owner>/ontology-manager` and prove the agent went live there: identity registered,
  skills present, engine runnable.
- Prove the stamp: the installed folder carries the package version and install date, written by the
  engine, never hand-edited.
- Activate the agent in a scratch workspace through its init-style command and prove the activation
  record exists and only the chosen agent's files were written.

### 3. One pass — the sixteen, in registry order

- For the remaining fifteen, in registry order (video-editing-agent, documentation-agent, cbr-agent,
  software-assurance-agent, product-management-agent, openspec-architect, mental-model-agent,
  decision-agent, judge-traceability, judge-cognitive-content, judge-domain-relevance, then Content
  Creator, Designer, Developer, Scraper): build from the kit, init the repo, push (stopping for the owner
  on repo creation, or proceeding on the standing permission the owner gave at the pilot — ask which),
  publish, install on the target location, stamp, activate. Where an agent has no build tooling yet, write
  it first following the pilot's shape and record what differed.
- **The four extras get their kits in this pass.** Content Creator, Designer, Developer and Scraper exist
  as identity files only — author each kit in agentic-frameworks from its live identity (identity source,
  engine source where one is warranted, own skills, README, data-workspace shape) and record **inside the
  kit** that it was authored in reverse from the live identity. Add the registry entry for each.
- AlphaX Mini: nothing. No kit, no engine, no repo, no read of `~/alpha-mini/`. He appears in the report
  only as deferred, with the ruling named.
- After each publish, prove the kit in agentic-frameworks is byte-for-byte unchanged by the build —
  nothing moves, nothing is restructured, not one wrapper.

### 4. Refresh and the chooser

- Build the refresh verb: read the installed stamp, compare it to the published version, show the diff
  list, rewrite only what changed **on confirmation**, and refuse to silently overwrite a hand edit at the
  same version. A failed run must leave the previous installed version as the newest thing that exists.
- Build the chooser's per-workspace record: a second workspace on the same machine activates a different
  set independently, and neither sees the other's agents.

### 5. Evidence, report, close

- Evidence the whole path per agent (sixteen): kit unchanged, repo pushed, package published, install
  live, stamp present, activation recorded — each with the command output, not a claim.
- Write the final report: what published, what failed, what was NOT RUN, what was NOT CHECKED, per agent.
  AlphaX Mini appears only as deferred, with his ruling named.
- `openspec validate --all` passes; the registry ticks only on the owner's confirmation, and where an
  agent was only checked at file level, say so beside the tick.

## Do NOT touch

AlphaX Mini's workspace at `~/alpha-mini/` — excluded by owner ruling. Any skill that is not an agent's
own — the scope is agents and their skills. Anything in agentic-frameworks except the four extras' new
kits — nothing moves, nothing is restructured. Tokens in any file — the environment only. The twelve's
existing engine internals: they already bake; the pipeline adapts to them, not the reverse. Any live
agent's behaviour on this machine — it keeps running exactly as it does today.

## Where to save your report (IMPORTANT)

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/publish-agent-engines/implementation-report.md
```

State, per phase: the gap table, the bake-shape record (with the per-engine differences untouched), the
build contract, the pilot's full evidence chain, each of the sixteen agents' chain, every owner stop you
hit and how it was answered, the extras' kits with their authored-in-reverse note, and the final report
with its NOT RUN / NOT CHECKED lists.

## Benchmarks

- **B1** — `~/engines/` exists and is not a git repository; `~/engines/ontology-manager/` is a
  self-contained git repository; no git repository exists anywhere inside agentic-frameworks.
- **B2** — with no token in the environment, the pilot's publish refuses and leaves the previous version
  (or nothing) as the newest thing that exists; with the token, the publish succeeds and no credential
  appears in the repo, the package, or agentic-frameworks.
- **B3** — the pilot installs on a scratch profile through `npm install -g @<owner>/ontology-manager`
  after the one-line `~/.npmrc` setup, and the agent is live there: identity registered, skills present,
  engine runnable.
- **B4** — the installed pilot carries a stamp naming the package version and install date, written by
  the engine; re-running the install at the same version changes nothing the stamp records.
- **B5** — a workspace activating one agent of several installed writes only that agent's files there,
  and a second workspace activates a different set with both records readable and independent.
- **B6** — a kit is byte-for-byte unchanged after its engine is built and published — proven per agent,
  all sixteen, by hash or `cmp`, not by assertion.
- **B7** — the four extras have kits in agentic-frameworks with the authored-in-reverse note inside each,
  and registry entries for each; AlphaX Mini appears in the registry only as deferred with his ruling.
- **B8** — after all sixteen, a refresh against a newly published version reports the difference, lists
  what it would rewrite, waits for confirmation, and refuses to overwrite a hand edit at the same version.
- **B9** — the final report exists listing, per agent, kit unchanged / repo pushed / package published /
  install live / stamp present / activation recorded, with command output as evidence, plus what was NOT
  RUN and NOT CHECKED; `openspec validate --all` passes at close.
