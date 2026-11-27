# publish-agent-engines — task list

Plan: `developer-workspace/plans/publish-agent-engines-plan.md` · Decisions:
`developer-workspace/briefs/publish-agent-engines-decisions.md`
One commit per task, path-scoped, nothing pushed. AlphaX Mini excluded by owner ruling.

## Phase 1 — facts and the build contract (EPA-01)
- [x] 1. The gap table — sixteen kits + AlphaX's deferred row
- [x] 2. The bake record — common shape + per-engine differences, nothing harmonized
- [x] 3. `~/engines/` created (not a repo) + the engine-folder contract written
- [ ] 4. The pilot's kit-side build — three kit repairs, builds from the kit alone
- [ ] **Checkpoint C1** — the pilot engine is built and repo-initialised; shown to the owner before any push (pending the model question below)

## Phase 2 — the pilot, end to end (EPA-02)
- [ ] 5. The pilot engine repo at `~/engines/ontology-manager/`, no nesting
- [ ] 6. The pilot package — scoped, publishable, 1.0.0, file list + size shown
- [x] 7. The owner pushed — repo and tag verified by `git ls-remote` (remote main + v1.0.0 = local `6fe8d35`)
- [x] 8. Scratch install + stamp — install PASSES; the install-date stamp is MISSING (found by the test, recorded as a defect for tasks 25–26)
- [x] 9. Workspace activation — 572 files written, sandbox hashes prove nothing outside it was touched
- [x] **Checkpoint C2** — the pilot chain is green end to end (2026-11-02), owner-installed 1.0.2

## Phase 3 — the remaining fifteen, one at a time (EPA-03)
- [x] 10. video-editing-agent — 1.0.0 published, installed, 42 files, stamp present, live hashes unchanged (2026-11-02)
- [ ] 11. documentation-agent — HELD: needs the MemP mental model, knowledge base, and framework scaffold (2026-11-11)
- [ ] 12. cbr-agent — HELD: needs its mental model, working procedure, and two specs (2026-11-11)
- [ ] 13. software-assurance-agent — HELD: missing `ask_uncertainty_*` tools and deterministic controller (2026-11-11)
- [x] 14. product-management-agent — 1.0.3 published and installed (2026-11-11)
- [x] 15. openspec-architect — 1.0.5 published and installed, global nesting fix (2026-11-11)
- [x] 16. mental-model-agent — 1.0.0 built and verified, local tag v1.0.0, not pushed (2026-11-11)
- [x] 17. decision-agent — **1.0.3 published and installed**
- [x] 18. judge-traceability — **1.0.3 published and installed**
- [x] 19. judge-cognitive-content — **1.0.3 published and installed**
- [x] 20. judge-domain-relevance — **1.0.3 published and installed**
- [x] 21. Content Creator — 1.0.0 built and verified, local tag v1.0.0, not pushed (2026-11-11)
- [x] 22. Designer — 1.0.0 built and verified, local tag v1.0.0, not pushed (2026-11-11)
- [x] 23. Developer — 1.0.0 built and verified, local tag v1.0.0, not pushed (2026-11-11)
- [ ] 24. Scraper — HELD: its prompt contains two absolute host paths; needs sanitizing (2026-11-11)
- [x] 24b. Sales Pitch — 1.0.0 built and verified, local tag v1.0.0, not pushed (2026-11-11)
- [x] 24c. Ethical hacking — 1.0.0 published, Gatekeeper-served, verified (2026-11-11)
- [x] 24d. Reverse engineering — 1.0.0 published, Gatekeeper-served, verified (2026-11-11)
- [ ] **Checkpoint C3** after 10 · **C4** after 14 · **C5** after 18 · **C6** after 24

## Phase 4 — refresh and the chooser (EPA-04)
- [ ] 25. The refresh verb — diff shown, confirmation required, hand edit safe
- [ ] 26. The chooser's per-workspace record — two workspaces, independent

## Phase 5 — close (EPA-05)
- [ ] 27. Evidence consolidation per agent + NOT RUN / NOT CHECKED
- [ ] 28. The final report in `developer-workspace/reports/`
- [ ] 29. `openspec validate --all`; `testing.md` handed to a separate tester
