## 1. Facts and the pilot contract

- [ ] 1.1 Walk every agent's kit in agentic-frameworks and record, per agent: identity source present, engine source present, skills listed, mental-model source present, README present, data-workspace shape present. Sixteen agents in scope; AlphaX Mini is named in the table as deferred by owner ruling and left untouched. Output: one gap table committed under this change's folder.
- [ ] 1.2 Read the seven existing bakes (`~/.config/opencode/*/lib/bake.mjs`) and record the common shape — what a build consumes, what it writes, where it stamps the version — and the per-engine differences, without harmonizing them yet.
- [ ] 1.3 Create `~/engines/` (not a git repo) and write the build contract: what an engine folder contains (the frozen payload, the build that produced it, bin, package.json, README), so every engine has the same shape.
- [ ] 1.4 Write the kit-side build for ontology-manager (the pilot) and prove the build runs from the kit alone and produces one engine directory.

## 2. The pilot, end to end — ontology-manager

- [ ] 2.1 Build the pilot engine into `~/engines/ontology-manager/` and `git init` it; confirm `~/engines/` is not itself a repo and nothing nested appeared.
- [ ] 2.2 Create the private GitHub repo `<owner>/ontology-manager` and push from `~/engines/ontology-manager/` (owner confirms the repo creation; the token stays in the environment).
- [ ] 2.3 Publish the pilot to GitHub Packages as `@<owner>/ontology-manager@1.0.0` from the engine folder.
- [ ] 2.4 On a scratch profile or second location on this machine, write `~/.npmrc` (registry line + read token) once and run `npm install -g @<owner>/ontology-manager` — the agent goes live there: identity registered, skills present, engine runnable.
- [ ] 2.5 Prove the stamp: the install's folder carries the package version and install date, written by the engine.
- [ ] 2.6 Activate the agent in a scratch workspace through its init-style command and prove the activation record exists and only the chosen agents' files were written.

## 3. One pass — the sixteen, in registry order

- [ ] 3.1 For each of the remaining fifteen agents in registry order (video-editing-agent, documentation-agent, cbr-agent, software-assurance-agent, product-management-agent, openspec-architect, mental-model-agent, decision-agent, judge-traceability, judge-cognitive-content, judge-domain-relevance, then the four extras — Content Creator, Designer, Developer, Scraper): build from the kit, init the repo, push, publish, install on the target location, stamp, activate. Where an agent has no build tooling yet, write it first following the pilot's shape and record what differed.
- [ ] 3.2 For each of the four extras, build its kit in the same pass from its live identity — identity source, engine source where one is warranted, own skills, README, data-workspace shape — and record inside the kit that it was authored in reverse from the live identity. Add the registry entry for each.
- [ ] 3.3 AlphaX Mini is not in this pass: no kit, no engine, no repo, and `~/alpha-mini/` is untouched. The registry carries him as deferred by owner ruling, not missing.
- [ ] 3.4 After each publish, confirm the kit in agentic-frameworks is byte-for-byte unchanged by the build (ownership ruling: nothing moves, nothing is restructured).

## 5. Refresh and the chooser

- [ ] 5.1 Build the refresh verb: read the installed stamp, compare to the published version, show the diff list, rewrite only what changed on confirmation, and refuse to silently overwrite a hand edit at the same version.
- [ ] 5.2 Build the chooser's per-workspace record so a second workspace activates a different set independently.

## 6. Evidence, report, close

- [ ] 6.1 Evidence the whole path per agent (sixteen): kit unchanged, repo pushed, package published, install live, stamp present, activation recorded — each with the command output, not a claim. AlphaX Mini appears in the report only as deferred, with his ruling named.
- [ ] 6.2 Write the final report: what published, what failed, what was NOT RUN and what was NOT CHECKED, per agent.
- [ ] 6.3 Tick the registry entries only on the owner's confirmation and, where an agent's behaviour was only checked at file level, say so beside the tick.
- [ ] 6.4 `openspec validate --all` passes at close.
