## Context

See proposal.md — Why. The agentic-frameworks workspace is the overseer: every framework gets its own openspec, and a top-level openspec oversees the whole. The mental-model framework (CTA) and ontology framework (Uschold & King) already exist. Software assurance already demonstrated the "one engine + per-workspace data" pattern. This change adds the documentation framework (MemP) and its agent to the same family, without touching the video-editing framework, gates, or validators.

## Goals / Non-Goals

**Goals:**
- Standalone documentation framework (MemP) — one global engine, per-workspace data, mode: all (sub-agent + primary).
- Global Documentation Agent definition, portable to any workspace.
- Design-before-folders: the framework's layer design (skeleton / intent / tool) is the guide.
- The MemP mental model is built by the Mental Model Agent before the agent is operational.
- The framework and agent are built and validated; **no documentation content is written in this change**.

**Non-Goals:**
- Writing actual documentation content (later, by the Documentation Agent).
- Changing the video-editing framework, the gates, the validators, or software assurance.
- Building any other agent's one-engine migration (separate changes, one per agent).

## Decisions

1. **MemP as the methodology.** The documentation framework uses MemP's Build / Retrieve / Update for procedural memory — turning verified runs into step-by-step instructions. Alternative: a hand-rolled notes system — rejected because MemP is a proven research framework with a defined lifecycle, and it complements CBR (CBR records errors; MemP distills working runs into instructions).
2. **Procedural only.** Documentation teaches mechanics, never judgment. Judgment stays in mental models. This keeps the documentation framework safe to share — it cannot drift into deciding things.
3. **Human sign-off on updates.** The framework proposes (from verified experience); a human approves. No auto-edit. This reuses the established sign-off discipline used by the CBR gates.
4. **Small index.** The agent carries one small index mapping "problem → where to look" — matching the memory architecture (procedural = docs door after the 1st failure; agent knows where to find, not everything).
5. **MemP's knowledge base before its mental model.** Per the iron rules: the KB exists first (MemP research material), then the Mental Model Agent builds the MemP mental model, then the Documentation Agent is operational.
6. **One global engine + per-workspace data.** Same pattern as OpenSpec and software assurance: global agent file, per-workspace documentation folder. No field-specific words inside the framework.
7. **Layer structure.** The framework is described in layers — skeleton (structure/rules), intent (mental model, ontology, knowledge base, case bank, documentation), tool (tools used). The design guides; folder structure follows.
8. **Per-workspace data folder name: `<workspace>/documentation/`** (decided 2026-09-25). Mirrors the family pattern: CBR uses `<workspace>/case-bank/`, the mental-model agent uses `<workspace>/mental-models/`, ontology uses `<workspace>/ontology/`. The folder is named after what it holds, visible like the other memory folders. It holds `index.md` (the small "problem → where to look" index) plus a `docs/` subfolder for the full documentation. The agent's declared write scope is `**/documentation/**` (after the catch-all deny — the TASK-004-proven permission formulation). In agentic-frameworks the framework's design and its own data share this folder.
9. **Mental model subject slug: `memp`** (decided 2026-09-25). The mental model build writes under `mental-models/memp/`, matching the short-methodology slug convention already used for `cbr` in the video-editing framework. Not `documentation-framework` (names what it builds, not what it is), not `memp-documentation-framework` (redundant — the subject is the methodology).

## Risks / Trade-offs

- **MemP is research material, not a product** → the framework definitions must be written from the paper/code understanding, and the mental model gates them for cognitive content before use.
- **A documentation framework invites "document everything" scope creep** → Non-Goal is explicit: content is written later by the Documentation Agent, not in this change.
- **Global agent file + per-workspace data can drift apart** → the established mirror discipline (global + project copy byte-identical, as used by cbr-subagent) applies.
- **Judgment leaking into procedural docs** → the procedural-only rule and the human sign-off gate both enforce it.

## Migration Plan

1. Deploy the framework design + agent definition (global file). The agent is not yet operational as a content writer — it is operational as a framework.
2. Build the MemP knowledge base, then the MemP mental model (Mental Model Agent), then mark the Documentation Agent operational.
3. No content is written in this change; nothing existing is migrated or touched.

## Open Questions

- None. Naming decisions are recorded in Decisions 8–9 (per-workspace data folder `documentation/`; mental model slug `memp`). Remaining deferrable details (exact doc file naming inside `docs/`, index format details) will be settled by the Documentation Agent's operational tasks and are recorded in tasks.md, not the specs.