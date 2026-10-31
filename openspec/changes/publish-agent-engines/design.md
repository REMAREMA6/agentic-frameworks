## Context

Owner's settled decisions (2026-10-31, recorded in `developer-workspace/briefs/all-agents-plan.md`):
agentic-frameworks holds the **kits** and the facts; the **engines** — built from the kits — live in
`~/engines/<agent-name>/`, one folder and one private git repo per agent, outside agentic-frameworks;
each engine is published as a private npm package (`@<owner>/<agent-name>`) on **GitHub Packages**
(`npm.pkg.github.com`); live installs carry **version stamps**; installs are **global with per-workspace
activation**; the **twelve publish first**, the five extras after their kits exist. Scope is **agents and
their skills only** — the owner was explicit that anything else is out of bounds.

Facts read before this design: seventeen live identities exist (the twelve architecture agents plus AlphaX Mini, Content Creator, Designer, Developer, Scraper); **this pass is sixteen — AlphaX Mini is excluded by the owner's ruling of 2026-10-31 and stays untouched in his live workspace at `~/alpha-mini/`**. Of the sixteen: seven have working engines with a bake tool today —
`~/.config/opencode/{ontology-manager,product-management-agent,decision,judge-traceability,judge-cognitive-content,judge-domain-relevance,video-editing-agent}/lib/bake.mjs` — with matching `engine/` folders in their kits here; five of the twelve (cbr-agent, documentation-agent, software-assurance-agent, mental-model-agent, openspec-architect) have kits without engine tooling; and the four extras have identity files only. The registry convention this repo already abides by: the kit is never a build product's source of truth twice — the engine is the frozen truth, the kit is where it is built from.

## Goals

- `~/engines/` exists with one folder per agent, each a standalone git repo, none nested.
- A pilot engine — **ontology-manager** — built from its kit, pushed to its private repo, published, and installed live on a machine, with the stamp present.
- **One pass, all sixteen**: the four extras' kits built in the same pass, then every engine of the sixteen built, published and installed in registry order, under one owner.
- An update path that diffs stamps and refreshes without silent overwrite.

## Non-Goals

- Moving or restructuring anything in agentic-frameworks (the kits stay put; ownership ruling).
- Touching any skill that is not an agent's own.
- Creating GitHub repos, packages or tokens during planning — repos and packages are implementation steps.
- Rewriting the seven existing engines' internals: they already bake; the pipeline adapts to them, not the reverse.
- Any change to how agents run live on this machine today.

## Decisions

1. **Kit stays home; engine is a build product.** An engine is produced by running the kit's build; the
   output lands at `~/engines/<agent-name>/`. The engine contains the frozen payload plus the build that
   produced it. The kit is read for development and never published.
2. **One folder, one repo, outside anything.** `~/engines/<agent-name>/` is a standalone git repo;
   `~/engines/` itself is NOT a repo (it holds the sixteen as siblings — AlphaX Mini's folder comes with his later pass — avoiding nested repos by
   design). Pushes go from the agent's folder only. **Verified 2026-10-31:** `~/engines/` does not exist
   yet — the whole engine home is created by this change's task 1.3, not pre-existing.
3. **Naming.** Repo and package both `@<owner>/<agent-name>` — the live engine folder's name under
   `~/.config/opencode/` is the same name, so the three (live engine folder, repo, package) agree. The
   agents whose live folder is `*-agent` keep that form (`decision-agent`, `video-editing-agent`); the
   registry entry is the tie-breaker where they differ. **Verified 2026-10-31:** the live engine folders
   that exist today are `ontology-manager`, `product-management-agent`, `decision`, `video-editing-agent`
   and the three `judge-*` folders; the agent folders with no engine yet (`cbr-agent`,
   `documentation-agent`, `software-assurance-agent`, `mental-model-agent`, `openspec-architect`) have
   identity files at `~/.config/opencode/agent/` and take their engine names from those identities.
4. **Registry: GitHub Packages.** Per machine, `~/.npmrc` carries
   `@<owner>:registry=https://npm.pkg.github.com` and the token line, written once. The token has
   package read (and write on the publishing machine) and lives only in the environment.
5. **Stamps.** A `version` + `installed` line pair written by the engine into the agent's installed
   folder — the same shape as the engine folders' existing version stamps (`package.json` `version`
   plus a stamp the bake writes), so nothing new is invented where the seven already do this.
   **Verified 2026-10-31:** the seven live engines are stamped in `package.json` (`version` fields read
   from the live folders) and each carries the stamp the bake writes; the install writes the same pair
   into the installed folder. The install does **not** re-bake — it copies the frozen payload and
   records what version it copied.
6. **Activation per workspace.** The engine ships an `init`-style verb per workspace: a command that
   lists the machine's installed agents, takes the chosen ones, and writes a recorded activation into the
   workspace plus those agents' files. The record is what makes the second refresh honest.
7. **Pilot: ontology-manager.** First to run the whole path (kit → build → repo → package → install →
   activate), because its kit is the reference implementation the other two finished agents were copied
   from. Failures on the pilot are pipeline findings, not agent findings — fix the pipeline, rebuild,
   continue.
8. **Publish order — one pass, sixteen, registry order:** ontology-manager, video-editing-agent,
   documentation-agent, cbr-agent, software-assurance-agent, product-management-agent, openspec-architect
   (this repo's Architect), mental-model-agent, decision-agent, judge-traceability, judge-cognitive-content,
   judge-domain-relevance, then the four extras — Content Creator, Designer, Developer, Scraper — each with
   its kit built in the same pass, before its engine. Pilot first, then the rest. **AlphaX Mini is absent
   from this order by owner ruling**: he is named as deferred, not forgotten.
9. **The four extras get kits built in this pass, from their live identities.** They have identity files
   only — no workspace, no skills, no engine — so the kit is authored in reverse from the live identity and
   recorded as authored-in-reverse in the kit's own note, so the record is honest about where it came from.
   AlphaX Mini would have been the same from `~/alpha-mini/`; his pass is later, not lost.
10. **Update path, last.** Only after the engines publish does the refresh verb get built — it needs a
    real published version and a real older install to diff against.

## Risks / Trade-offs

- **Seven engines already baked; five agents have no tooling.** Building the missing tooling is
  discovery work — the pilot's bake is the reference, but each agent's skills set differs (one agent's
  file set is not another's). Budget for per-agent surprises; record them.
- **One pass raises the stakes of a late failure.** A pipeline fault found at agent thirteen re-runs
  through every agent after it — mitigated by the pilot proving the path first and each publish being
  re-runnable on its own.
- **Private registry access.** GitHub Packages quotas and token scopes bite quietly; a failed publish
  mid-run must leave the previous version the newest thing that exists — the same refusal-first rule the
  existing engines already carry.
- **Two truths again.** Once engines live in `~/engines/`, a kit here and an engine there can drift.
  The mitigation is the existing rule, kept: the build reads the kit; no engine is ever hand-edited —
  edits go to the kit and rebuild. The registry records both states.
- **The pilot may expose that the seven engines' bakes disagree with each other small ways.** Record the
  differences rather than harmonizing silently; harmonize only if the owner asks.

## Migration Plan

1. Fact-check every agent's kit against the registry (identity? engine source? skills? README? data
   shape?) and record gaps per agent — sixteen in scope, AlphaX Mini named as deferred.
2. Create `~/engines/`, write the build contract (what an engine folder contains), pilot on
   ontology-manager.
3. Pilot end to end: build → `git init` → private repo → package → install on a second location or a
   scratch profile → stamp → activate in a scratch workspace.
4. Build the four extras' kits and then all sixteen engines in registry order, recording each publish.
5. Build and prove the refresh verb; final report; owner confirmation.

## Open Questions

- None for the owner — the shape was settled question by question. For the design's own build work:
  which existing bake is the cleanest template for the five agents without tooling (fact-finding inside
  task 1), and whether the video engine's command-shaped payload changes the pilot's packaging shape
  (recorded when seen).
