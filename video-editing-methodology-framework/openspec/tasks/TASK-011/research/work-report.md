# TASK-011 Mental Model Build — Work Done Report

This report summarizes the complete TASK-011 mental model build, written at the end of the build for review.

## 1. What was built

A **mental model of the video editing craft** — the reasoning layer of the intent brain that tells the editing agent *how an expert thinks* while making an edit: what to prioritize, what to give up, which technique fits which situation, and how to check the work.

The deliverable is **291 reasoning patterns** (not tool manuals) organized into four category files, plus an entry-point README, under `methodology/intent/mental-model/`:

| File | Patterns | What it holds |
|---|---|---|
| `priorities.md` | 61 (P001–P061) | What comes first, what matters most, what to do before something else |
| `tradeoffs.md` | 53 (T001–T053) | What to give up to get something else, where the balance lies |
| `technique-choice.md` | 90 (TC001–TC090) | Which tool, method, or approach to pick in a given situation |
| `validation-thinking.md` | 87 (V001–V087) | How to check whether the work is good, what to trust, the caveats |
| `README.md` | — | Entry point: structure, navigation (mental model → ontology → knowledge base), usage, benchmark compliance |

Every pattern is traced to a specific source line in a knowledge-base material (Source trace + Source excerpt). The model is fully derived from the 288-material corpus — it extracts the reasoning the materials teach, not their facts — and the navigation mental model → ontology → knowledge base still works.

## 2. How it was built

A three-stage, distributed pipeline run by a coordinating session that dispatched, relayed, and gated — it never read a material, wrote a file, or ran a command itself. Scout and Explore read and returned findings; only General wrote files.

**Stage A — Scout (external grounding).** The Scout subagent researched the external documents, specs, tool docs, and papers the materials cite, so the model's "how much to trust this" reasoning is grounded in correct identities. It returned findings on **17 targets: 15 confirmed**, **1 corrected** (Mallen et al. is ACL 2023, not ICLR 2024 as the KB said), **2 open**. Findings persisted as `research/scout-findings.md`.

**Stage B — Explore E1–E18 (reasoning extraction).** One Explore call per material group (18 groups covering **all 288 knowledge-base materials** — the original craft set, the shot-boundary / dailies / takes / verification / frame-extraction / QC / quality-metrics / review / tool-wiring / retrieval-triggers families, and the 7 orphan files). Each returned per-material reasoning patterns (priorities, trade-offs, technique-choice considerations, validation-thinking points), the material's Reliability tag where the header carries one, and the source file name. Extractions persisted as `research/extraction-E1.md` … `extraction-E18.md`.

**Stage C — General (assembly, the only writer).** General read the captured notes and the PHASE 2A ontology (read-only, for cross-reference), and proposed **291 candidates C001–C291**, written in three batches (`candidates-part1/2/3.md`) before being merged into the single `research/candidates.md`.

**The gates.** Every candidate passed through **three independent judge subagents**, each given only the pattern plus its source excerpt (isolated context, one question each):
- `judge-traceability` — does it trace to a specific line in the source?
- `judge-cognitive-content` — is it real expert cognition, or a restated fact?
- `judge-domain-relevance` — is it about the expert's actual editing task?

Candidates were admitted when **all three judges passed**. Where judges disagreed, the disagreement was recorded with each judge's reason and left to the user — never resolved by vote (see section 3). After assembly, a **final gate ran over the assembled model**: 43/43 sampled patterns passed traceability, 53/53 passed cognitive content, 40/40 passed domain relevance. **No final-gate disagreements. Build complete.**

## 3. The user's craft-vs-tool-skill clarification

During gating, **64 candidates were flagged** with judge disagreements across eight clusters (A–H), mostly domain-FAIL verdicts on patterns derived from AI-verification, retrieval, and agent-architecture materials (the E8/E9/E17 families) plus a few cognitive-FAIL verdicts on pattern-restating candidates. Rather than drop them, the disagreement was brought to the user.

**The user's decision:** video editing craft is the reasoning of **transforming input footage into output video** — knowing *what* to do and *when* to apply what — **not merely tool skill** (knowing how to use a tool). Reasoning patterns that guide that transformation — organizing footage, deciding retrieval, verifying the agent's own work, validating output, technique selection by situation — are core to the task even when the underlying methodology is AI-verification, retrieval, or agent architecture.

This reading of the subject admitted **all 64 flagged candidates** (clusters A–H) and **shaped the final gate standard**: the judges judged patterns against the clarified craft definition at the final gate, and all sampled patterns passed under it.

## 4. Key numbers

- **288** knowledge-base materials (M-1..M-278 + 7 orphans) — full-set coverage; none left without a derived pattern.
- **291** candidates proposed (C001–C291), all admitted and written to the model.
- Category counts: **Priorities 61 · Tradeoffs 53 · Technique Choice 90 · Validation Thinking 87**.
- **64** candidates initially flagged across clusters A–H; admitted by the user's craft-vs-tool-skill clarification.
- Judge gates: 3 judges × 291 candidates in four batches; **final gate: all three judges PASS** (traceability 43/43, cognitive-content 53/53, domain-relevance 40/40 sampled).
- **6/6 benchmarks verified** (BM1 coverage, BM2 traceability, BM3 four categories, BM4 sequential numbering, BM5 reliability tags preserved, BM6 Gap-5 wiring — pattern P002, watch-before-working, traced to `wikipedia-rhythm.md` and connected to the perception/shot-discovery materials).

## 5. Files produced

**Research notes** — under `openspec/tasks/TASK-011/research/`:
- `scout-findings.md` — Stage A external-grounding results
- `extraction-E1.md` … `extraction-E18.md` — Stage B per-group reasoning extractions (18 files)
- `candidates-part1.md`, `candidates-part2.md`, `candidates-part3.md` — Stage C batch candidate lists
- `candidates.md` — merged candidate list, C001–C291
- `build-report.md` — the build's internal record (gates, disagreements, user decision, final gate, benchmarks)
- `work-report.md` — this report

(Input to the build, listed for completeness: `explore-groups.md`, the E1–E18 group manifest.)

**The mental model** — under `methodology/intent/mental-model/`:
- `README.md` — entry point, structure, usage, benchmark compliance
- `index.md` — the folder index and navigation contract
- `priorities.md` — P001–P061
- `tradeoffs.md` — T001–T053
- `technique-choice.md` — TC001–TC090
- `validation-thinking.md` — V001–V087
- `implementation-report.md` — General's build record
- `build-artifacts/source-map.md` — the source-trace map of the build

## 6. Gaps / open items

Nothing outstanding. The only open items are the two Scout flags carried through the build and recorded in `scout-findings.md`:
- **MeMAD** — unverified; no paper/system of that name found (closest match MMAD, LREC 2024).
- **HIVE "EMNLP 2025"** — plausible (arXiv:2507.02790v2, accepted by the EMNLP 2025 Industry Track) but not independently confirmed.

Both are external-identity caveats on the KB's sourcing, not gaps in the model itself. All six benchmarks hold and the build is complete.