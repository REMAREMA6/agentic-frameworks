# Implementation Plan — publish-agent-engines (one pass, sixteen agents)

Decisions: `developer-workspace/briefs/publish-agent-engines-decisions.md` (the owner's rulings, 2026-11-01).
Task file is **read-only for me**: `openspec/tasks/publish-agent-engines/task.md`. Everything I write is
under `developer-workspace/`.
Scope: the twelve architecture agents + Content Creator, Designer, Developer, Scraper.
**AlphaX Mini is excluded by the owner's ruling** — no kit, no engine, no repo, no read of `~/alpha-mini/`.

## Overview

Make every agent installable. The kit stays a workspace of materials plus the recipe; the engine is the
functional filtered product; three copies of the engine exist at once (`~/engines/<agent>/` → GitHub →
installed). The owner pushes and publishes; I build, vet and hand over. One agent at a time, 1.0.0,
private, stop and show after each.

## Architecture decisions

- **Kit = materials, never functional.** Identity, skills, mental model, commands, PDFs and evidence stay in
  the kit. Three repairs only: the folder the build reads named where the build looks;
  `product-management`'s kit identity copy brought level with the live working version; the build recipe
  written into the kit. Hashed before and after each.
- **Engine = filtered product.** Identity + skills + engine code + the mental model (filtered) + commands.
  No evidence bulk. File list and size shown to the owner before the first push.
- **The agent builds by hand, from the kit (Ruling 2).** The kit carries the materials and a written
  recipe with relative paths only; the agent follows it and assembles the engine. No build function runs,
  nothing is pointed at the kit, no absolute path anywhere — because the repo is meant to be forked.
- **Credentials:** push by SSH (already works), publish by one `write:packages` token in the environment
  only, never in a file, never in `~/.npmrc`.
- **One commit per task**, path-scoped to my own files, nothing pushed.

## Task List

### Phase 1 — facts and the build contract (EPA-01)

- [ ] **1. The gap table** — walk all sixteen kits; per agent record: identity source, engine source,
  skills listed, mental-model source, README, data-workspace shape, git-tracked state. AlphaX Mini named
  deferred with his ruling. Committed under `developer-workspace/plans/`.
  *Accept:* one table, sixteen rows + AlphaX's deferred row; every cell verified by a listing, not memory.
- [ ] **2. The bake record** — the seven bakes' common shape and their per-engine differences, written
  down. **Record, do not harmonize.** *Accept:* each difference carries file:line; nothing changed.
- [ ] **3. `~/engines/` + the contract** — create `~/engines/`, prove it is not a git repo, write the
  engine-folder contract (frozen payload, the build that produced it, `package.json`
  name/version/bin/main, README, the `files` allowlist). *Accept:* `~/engines/` exists, no `.git`; the
  contract file names what every engine holds.
- [ ] **4. The recipe + the by-hand build** — write the recipe into the `ontology` kit (relative paths
  only), apply the three kit repairs, then follow it by hand into one engine directory.
  *Accept:* the recipe contains **no absolute path** (proved by search); the recipe contains no runnable
  code; following it on a fresh reading reproduces the same file list; the kit hashes before/after differ
  only by the three repairs.

**Checkpoint C1** — the contract and the pilot's build shown to the owner before any repo work.

### Phase 2 — the pilot, end to end (EPA-02)

- [ ] **5. The pilot engine repo** — build into `~/engines/ontology-manager/`, `git init`, commit.
  *Accept:* it is a standalone repo; `~/engines/` itself is not; zero `.git` dirs inside agentic-frameworks.
- [ ] **6. The pilot package** — scoped `@lordwhitefire/ontology-manager`, `private` dropped, README,
  `repository`/`license`/`files` allowlist, version 1.0.0, no credential anywhere. *Accept:* `npm pack
  --dry-run` lists exactly identity + skills + engine code + the filtered mental model; size shown to the
  owner; kit hash unchanged from task 4.
- [ ] **7. The owner pushes** — I hand over the ready command; the owner runs it. *Accept:* the private
  repo exists under `lordwhiteire`, the remote points at it, the contents are the engine and nothing else.
- [ ] **8. The scratch install + stamp** — the owner publishes; I install on the scratch target
  (`~/.npm-global` prefix, alternate HOME) after the one-line `~/.npmrc`. *Accept:* identity registered,
  skills present, engine on PATH and runnable, stamp carrying the package version **and the install
  date**, written by the engine; re-install at the same version changes nothing the stamp records.
- [ ] **9. Workspace activation** — activate the agent in a scratch workspace. *Accept:* only that
  agent's files written there; the activation record exists and is re-readable.

**Checkpoint C2 — the owner reviews the whole pilot chain and says go before the loop starts.**

### Phase 3 — the remaining fifteen, one at a time (EPA-03)

Order, as the task file sets it, one task per agent, each the same five steps (kit check → build → package
→ owner push + publish → install, stamp, activation, kit-unchanged proof):

| # | Agent | Note |
|---|---|---|
| 10 | video-editing-agent | first, richest and riskiest: bake-from-kit crashes today, package name ≠ folder |
| 11 | documentation-agent | no build tooling yet — write it in the pilot's shape |
| 12 | cbr-agent | no build tooling yet |
| 13 | software-assurance-agent | no build tooling yet |
| 14 | product-management-agent | rebuild the stale payload from the refreshed kit copy |
| 15 | openspec-architect | no build tooling yet |
| 16 | mental-model-agent | no build tooling yet |
| 17 | decision-agent | package name ≠ folder |
| 18 | judge-traceability | 2-file install; name alignment |
| 19 | judge-cognitive-content | 2-file install |
| 20 | judge-domain-relevance | 2-file install |
| 21 | Content Creator | kit authored in reverse from the live identity, then the same chain |
| 22 | Designer | same; two empty placeholder dirs to settle into |
| 23 | Developer | same |
| 24 | Scraper | same |

*Acceptance per agent (all five):* kit unchanged by hash; engine built from the kit; repo pushed by the
owner; package published at 1.0.0 and installed live on the scratch target; stamp present; activation
record written and re-readable; evidence file with command output.
*For the five without tooling:* the build is written first, following the pilot's shape, and what differed
is recorded.
*For the four extras:* the kit is authored in reverse from the live identity and **each kit carries inside
itself the note that it was authored in reverse**; a registry entry is added for each.

**Checkpoints** — after 10, after 14, after 18, after 24 (four stops, each shown to the owner).

### Phase 4 — refresh and the chooser (EPA-04)

- [ ] **25. The refresh verb** — read the installed stamp, compare to the published version, list what it
  would rewrite, wait for confirmation, refuse to overwrite a hand edit at the same version; a failed run
  leaves the previous version as the newest thing. *Accept:* three proofs by running them — diff shown,
  confirmation required, hand edit safe.
- [ ] **26. The chooser's per-workspace record** — a second workspace activates a different set,
  independently; neither sees the other's agents. *Accept:* two workspaces, two records, both readable.

### Phase 5 — close (EPA-05)

- [ ] **27. Evidence consolidation** — per agent: kit unchanged / repo pushed / package published / install
  live / stamp present / activation recorded, each with command output; NOT RUN and NOT CHECKED named.
- [ ] **28. The final report** — `developer-workspace/reports/publish-agent-engines-report.md`, stating the
  divergence from the task file's openspec path in its header. AlphaX Mini appears only as deferred, with
  his ruling.
- [ ] **29. Validate and hand to the tester** — `openspec validate --all` passes; `testing.md` handed to a
  separate tester agent, which runs its own checks independently.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| No npm auth until the owner is present | publish blocked | build and prep everything first; publish is the owner's step, and nothing else waits on it |
| Kit repairs change more than three things | owner's kits broken | hash before/after each repair; a git diff reviewed before commit |
| The pilot's 18 MB payload | heavy package / GPR limits | the `files` allowlist excludes evidence bulk; size shown to the owner before the first push |
| New installs disturb live agents | the owner's daily tools break | installs go to the scratch target only; nothing is installed into the live opencode config in this pass |
| The four extras' kits authored wrong | 4 agents unusable | authored in reverse from the live identity, with the note inside each kit; checked by the tester |
| Version counters disagree with 1.0.0 | confusion at install | the override is written into each engine's README |

## Open questions (settled at execution, not guessed)

- the pilot's exact package file list and size — shown to the owner before the push (task 6);
- the refresh verb's exact prompts — proved against a real version bump (task 25);
- which scratch target the owner prefers — `~/.npm-global` prefix or an alternate HOME (task 8).
