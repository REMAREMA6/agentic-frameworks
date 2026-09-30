# TASK-005 — Implementation Report

**Change:** `documentation-framework-memp`
**Built:** 2026-09-25
**Deliverable:** the MemP documentation framework + the global Documentation Agent. **No documentation content.**

> **State note (added 2026-09-25, after the recons):** the agent-state details in
> this report describe the agent **as built**, and were superseded the same day by
> RECON-TASK-005 and RECON-TASK-005-2, whose reports are authoritative for the
> current state. Current state in brief: the Documentation Agent runs `bash: allow`
> (flipped from deny); the MemP mental model lives at
> `documentation/mental-model/` (moved from `mental-models/memp/`); the agent's
> write/edit block now also denies `**/agentic-frameworks/documentation/**` (its own
> framework folder) while per-workspace `documentation/` in other workspaces stays
> writable; both agent copies are byte-identical at 13,130 bytes. The build report
> itself was also corrected on this date (date, KB count, disagreement count).

---

## 1. What was built, file by file

### 1.1 The framework design — `agentic-frameworks/documentation/` (7 files)

Design first; the folder structure follows the design.

| File | What it holds |
|---|---|
| `documentation/skeleton.md` | the **skeleton layer** — the three layers, MemP Build/Retrieve/Update in full, the five rules (R1–R5), the two artifact kinds, the engine/data split, and what the framework does not do |
| `documentation/intent/README.md` | the **intent layer** — the five intent artifacts as a table (question answered / written by / lives in), each described, plus the memory ladder: **documentation is the procedural door after the 1st failure**, case bank after the 2nd, the user after the 3rd, and the six-step reading order |
| `documentation/tools.md` | the **tool layer map** — the tool surface table, the seven-step tool walk for each of Build / Retrieve / Update, and the judge tool |
| `documentation/README.md` | the framework's front door — what it is, the three layers, the methodology, the five rules, the engine, and the explicit "what is not here" |
| `documentation/index.md` | the **small index** — 13 rows of "problem → where to look", read-then-stop instructions, and the honest "not yet documented" row for `docs/` |
| `documentation/docs/README.md` | the empty-by-design marker: `docs/` holds the full documentation and currently holds none |
| `documentation/intent/knowledge-base/` | the framework's own knowledge base — **8 files**, see 1.3 |

### 1.2 The framework's own openspec register — `documentation/openspec/` (5 files)

| File | What it holds |
|---|---|
| `openspec/config.yaml` | `schema: spec-driven` + framework context; states the register's relationship to the top-level overseer |
| `openspec/README.md` | the register's readme — layout, the two specs, where changes are proposed |
| `openspec/specs/documentation-framework/spec.md` | 6 requirements / 15 scenarios: layers, MemP, procedural-only, standalone+portable, one-engine+per-workspace-data, sign-off, small index |
| `openspec/specs/documentation-agent/spec.md` | 5 requirements / 12 scenarios: global engine + mirror, scope+KB-then-model, the three functions, propose-then-apply, procedural+portable+small context |
| *(tasks-registry.md — written with this report's completion, see §5)* | — |

Non-empty and mirroring the sibling frameworks' layout, as Check 2 requires.

### 1.3 The MemP knowledge base — `documentation/intent/knowledge-base/` (8 files, built FIRST)

| File | Content |
|---|---|
| `index.md` | what the KB is, the reading order, the four reading rules (cited not paraphrased, locatable, explicit about citation strength, not judgment), and its boundaries |
| `memp-paper.md` | **primary source** — arXiv 2508.06433, read in full: the three functions, the four Build conditions, the three retrieval keys, M(t+1)=U(M,E,τ) and Add ⊖ Del ⊕ Update, the validation-only-successful and reflexion-in-place results, the two benchmarks, the transfer result; plus an explicit "what it does not take" |
| `memp-repository.md` | the code release — layout, the two entry points (offline/online), the declared runtime incl. the separate embedding endpoint, and the methodology-vs-program boundary |
| `reflexion.md` | arXiv 2303.11366 — the act/reflect/retry loop, and what may not be taken (automatic retry, in-context memory) |
| `auto-manual.md` | arXiv 2405.16247 — the script-like form defined: hint-oriented, hierarchised, generated from evidence |
| `procedural-memory-theory.md` | Cohen & Squire 1980; Gupta & Cohen 2002 — the four findings (dissociation, acquisition characteristics, schemata not recordings, staged repertoire) and what may not be taken |
| `related-memory-systems.md` | the neighbours (Voyager, Memory Bank, Mem0, A-MEM, AWM, existing skill documents) — the five distinctions that decide the design, and the honest statement that the framework is a **governance layer over known patterns**, not a novel memory architecture |
| `extraction.md` | **the load-bearing claims, traced** — 30 claims in three tiers (T1 nature / T2 the three functions / T3 results), each with a file + locator, ending on the gap the sources leave open |

### 1.4 The MemP mental model — `mental-models/memp/` (7 model kinds, 1123 lines)

Built by the **Mental Model Agent** (CTA rebuilt as a framework methodology), on the KB above, with the three judge gates.

| Model kind | File | Notes |
|---|---|---|
| Source Map | `source-map.md` | 104 lines |
| Extraction Log | `extraction-log.md` | 233 lines, E01–E13, every item tagged to a quotable source line, excluded candidates recorded |
| Cue/Strategy Model | `cue-strategy-model.md` | CS1–CS7, S-strategies |
| Decision Model | `decision-model.md` | D1–D5 |
| Judgment Criteria Model | `judgment-criteria-model.md` | J1–J9 incl. the two reworked items (J2, J5) |
| Mental Model | `mental-model.md` | six assembled cognitive demands |
| Build Report | `build-report.md` | 300 lines — every gate and verdict, all disagreements, owner rulings, source ranges, open gaps |

**Build Report result:** 159 judge evaluations across P1–P4; the final P4 gate passed all six cognitive demands on all three judges. Gates run: **traceability, cognitive-content, domain-relevance** — the three required by Check 4.

**Judge disagreements — 4 failed items, 2 owner rulings; flagged, not majority-voted:**

1. **SM-01, Build admission** — domain-relevance FAILed it, saying Build admission is not part of the expert's post-run task. Traceability PASS, cognitive-content PASS. **Owner ruled: admit** — for a practitioner of procedural memory, "should this go in?" *is* the post-run task. The objection is recorded **verbatim** in the build report with the ruling.
2. **SM-08, memory-type boundary** — traceability FAILed it for carrying a file+line pointer **without quoting the line**. **Owner ruled: re-extract** — a mechanical defect, not a wrong conclusion. Re-extracted with the source line quoted verbatim; re-gate passed unanimously.

**A second gate pause, owner-ruled (P3, cognitive-content):**

- **J2 (evidence provenance)** and **J5 (scope and artifact type)** both FAILed cognitive content for stating a rule or criteria rather than making a decision. **Owner ruled: re-extract both as in-the-moment decisions.** Both were reworked (decision + cue + traced basis + yes/no outcomes) and passed all three judges on one re-gate each. No new facts were introduced; the change was of framing.

**Open material gaps recorded in the Build Report (not guessed):** no universal quality weighting, no fixed successful-repetition count, no retirement timer or confirmation count, no retrieval *k* or cosine cutoff, no universal tie-breaker for multiple eligible procedures, no complete workspace-specific import decision table.

### 1.5 The global Documentation Agent — `~/.config/opencode/agent/documentation-agent.md` (11,912 bytes)

- **Runs the framework** — MemP Build / Retrieve / Update as the three functions, with the step walk for each.
- **Two modes** — `mode: all`; a sub-agent section and a primary-agent section, with "same rules, same mental model, same sign-off; the only difference is who stated the scope."
- **Consults its mental model** — `mental-models/memp/` named as the authority for decisions; the knowledge base named as the authority for external facts, in a table that states the order and *why* neither is a substitute for the other.
- **Declared scope, never widened** — writes/edits only `<workspace>/documentation/`; read access is deliberately wider than write access; "if the requested work is outside the scope, you say so and stop."
- **Never touches the other intents** — an explicit "you write into neither" for the knowledge base and the mental model, and a table of what the case bank / facts / workflows are *not*.
- **Propose for sign-off** — "you never auto-edit documentation"; a proposal nobody answers leaves no file behind; a refusal is a normal outcome.
- **Small index** — the four-step Retrieve with "index, one document, answer. Stop.", and the ban on reading all of `docs/`.
- **Judges before the human** — the three read-only judges, each given only the proposal and its run, never another verdict; "a disagreement between them is not resolved by counting — you bring the disagreement to the human"; one re-gate allowed for a mechanical fix only.
- **Procedural-only, portable** — the one-sentence test ("what to *do*, or what to *think is worth doing*"), and a ban on field vocabulary in both the agent's text and the documents it writes.
- **Permission block** — `read/glob/grep/list/task: allow`; `bash/webfetch/websearch: deny`; `write` and `edit` as `{"*": deny, "**/documentation/**": allow}`. The body explains **why** the double-star form and not the bare one, and instructs against "tidying" it.

### 1.6 The mirror — `agentic-frameworks/.opencode/agent/documentation-agent.md`

Byte-identical, verified: `cmp` exit 0, both files md5 `c5d05329f2cb15feee10be783eb14918`. The directory `.opencode/agent/` was created for it.

---

## 2. Benchmarks B1–B7

| | Benchmark | Status | Evidence |
|---|---|---|---|
| **B1** | invoked in a workspace, runs as one engine, reports its scope, operates on that workspace's documentation data — and **no documentation content exists anywhere yet** | **PARTIAL — scope report unverified at runtime** | The agent is registered and its permission block resolves (below). The scope *report* could not be exercised: the `task` tool validates against a fixed agent list, and a nested `opencode run --agent documentation-agent` is refused by the provider — `Error: OpenCode's free tier can only be used from within OpenCode`. Recorded as an open gap, not claimed. The no-content half is fully verified — see §4. |
| **B2** | spawned as a sub-agent, same engine, same rules; identical as a primary agent | **Met by construction, not exercised** | `mode: all`; the "Two ways you run, one engine" section. Not exercised in this environment (same provider restriction). |
| **B3** | faces a decision → consults the MemP mental model instead of guessing | **Met** | Agent § "Your two sources, and the order between them"; the model exists at `mental-models/memp/` (7 artifacts, gate-passed). |
| **B4** | derives a new step-by-step instruction from a verified run → proposes and waits | **Met** | Agent § "Build" steps 3 and 7 (no evidence → no proposal; propose and wait) and § "The human, and what you owe them". |
| **B5** | cannot answer from context → uses the small index rather than holding documentation in context | **Met** | `documentation/index.md` exists (13 rows); agent § "Retrieve" is the four-step read-then-stop. |
| **B6** | inspection finds the layers, MemP, the rules, its own openspec — and no field-specific words | **Met — verified** | §5 checks 1, 2, 3. |
| **B7** | the mental model is complete with a Build Report showing source lines and gate results, and the KB existed first | **Met — verified** | §5 check 4: KB mtimes 12:32–12:33, model files 13:03–13:25. |

---

## 3. Operational checks (task step 5)

| Check | Result |
|---|---|
| **5.1 The agent loads** | **Verified.** `opencode debug config` resolves `agent["documentation-agent"].permission` to exactly the intended block: `read/glob/grep/list/task: allow`, `bash/webfetch/websearch: deny`, `write` and `edit` each `{"*": "deny", "**/documentation/**": "allow"}`. The config loader accepts the object form for `write`/`edit` (the SDK's `AgentConfig` type declares `edit` as a plain string, so this was tested rather than assumed). |
| **5.2 The agent reports its scope without writing** | **Not verified — blocked.** Two attempts: the `task` tool rejects an unknown agent type (`Unknown agent type: documentation-agent is not a valid agent type`), and a nested `opencode run --agent documentation-agent` fails immediately with the provider error quoted in B1. The agent's scope text is verified by inspection only. **Left open for the tester.** |
| **5.3 The framework's index exists** | **Verified.** `documentation/index.md`, 13 rows, read-then-stop instructions, with the `docs/` row honestly marked "not yet documented". |
| **5.4 No documentation content written** | **Verified.** See §4. |

---

## 4. Explicit confirmation: no documentation content was written

**This change wrote zero tool guides, zero how-tos, and zero step-by-step content.**

- `documentation/docs/` contains **exactly one file**: `docs/README.md`, the marker that the folder is empty **by design** and that its contents arrive later from the Documentation Agent's Build function, gated and signed off.
- Every other file under `documentation/` is either framework design (layers, methodology, rules, readmes, tool map), the framework's own specifications, or cited external material in the knowledge base.
- No step-by-step instruction for any tool exists anywhere in this change. Where the framework *describes* how a document is built — `tools.md` § Build — it describes the machinery and its order, and it names no tool of any field, because the framework holds no field-specific content by rule R4.
- The index states the same thing in its own voice: "An index that claims entries it cannot honour is worse than an index that admits a gap."

---

## 5. Checks run by the implementation (mirroring the testing task)

| Check | Result | Evidence |
|---|---|---|
| **1 — framework design exists** | PASS | 7 files; `skeleton.md` covers layers + MemP + R1–R5; `intent/README.md` covers the five artifacts and the ladder (documentation = procedural door after the 1st failure); `tools.md` maps Build/Retrieve/Update |
| **2 — own openspec register** | PASS | `documentation/openspec/` with `config.yaml`, `README.md`, `tasks-registry.md`, and two non-empty specs |
| **3 — procedural only, standalone** | PASS | `grep -rniE "\b(ffmpeg\|remotion\|ffprobe\|concat\|cut\|trim\|render\|rendering\|clip\|clips\|video\|audio\|shot\|scene\|timeline\|playback\|encoder\|mux\|overlay\|transcode\|keyframes?\|fps\|aspect ratio)\b"` over `documentation/` and both agent copies → **zero matches** outside the knowledge base (whose AutoManual entry names its own source's medium, as an explanation of what is *not* taken) |
| **4 — KB before mental model** | PASS | KB files 12:32:05–12:33:50; model files 13:03:51–13:25:45. Seven model kinds present; Extraction Log items carry source lines; the Build Report records the three judge gates, 4 failed items across 2 owner-ruling groups with the disagreements and rulings verbatim, and the three authorized re-gates |
| **5 — global agent + mirror** | PASS | File exists with all seven required properties; `cmp` exit 0, md5 identical |
| **6 — no content written** | PASS | §4 |
| **7 — validation** | PASS | `openspec validate documentation-framework-memp --strict` → `Change 'documentation-framework-memp' is valid`; `openspec validate --all` → **13 passed, 0 failed (13 items)**. The change artifacts' specs were **not** modified by this implementation (their 12:43 mtimes predate every write in this build, which began at 12:29 and wrote only the locations below) |
| **8 — nothing else touched** | PASS by mtime inspection | The workspace is not a git repo, so scope was verified by mtime. Files written by this build: `documentation/**` (18), `mental-models/memp/**` (7), `.opencode/agent/documentation-agent.md` (1), and the global agent file. **Zero** files under `video-editing-methodology-framework/plugins/`, `.../methodology/`, or `software-assurance/` have an mtime at or after the build's start. Two notes for the tester: (a) the Mental Model Agent's judge sub-agents wrote their verdict artifacts to `.opencode/artifacts/SM-*/judge-*.md` (12:39–12:56) — the Mental Model Agent's own artifact location, part of building the required mental model, not a modification of any other framework; (b) files at 12:42–12:44 (`video-editing-methodology-framework/.opencode/agent/*.md` mirrors, all six change folders' artifacts, `openspec/tasks-registry.md`) were written **before** the implementation's own work and not by it. |

---

## 6. Open gaps and decisions

**Open gap (blocking nothing, but it is unverified):** the runtime scope report of the Documentation Agent (B1/B2, step 5.2) could not be exercised in this environment. Both available routes are refused — the `task` tool's fixed agent list, and the provider's nested-CLI restriction. The tester should run it directly.

**Owner decisions during this build (2 ruling groups, both recorded in the mental model's Build Report):**

1. **SM-01 admitted**, with the domain-relevance objection recorded verbatim — the judge's premise contradicted the declared subject.
2. **SM-08, J2, and J5 re-extracted and re-gated once each** — SM-08 after a traceability failure, and J2/J5 after cognitive-content judged them restated facts. Framing changed; no new facts.

**Material gaps in the mental model** (recorded by the Mental Model Agent, not guessed): no universal quality weighting, no fixed repetition count, no retirement timer, no retrieval *k*, no universal tie-breaker, no complete import decision table. These need new cited evidence before they can become model rules.

**A note on citation strength in the KB**, stated because the framework's own rules demand it: `memp-paper.md`, `reflexion.md`, `auto-manual.md`, and `procedural-memory-theory.md` were read in full and are cited at that level. `related-memory-systems.md` is cited at abstract/standard-summary level and says so in its own header — it is used only for scope and boundary, not for internal results.

---

## 7. Validation output

```
$ openspec validate documentation-framework-memp --strict
Change 'documentation-framework-memp' is valid

$ openspec validate --all
✓ spec/architect-moments          ✓ change/cbr-standalone-agent
✓ spec/architect-toolbox          ✓ change/documentation-framework-memp
✓ spec/mental-model-agent         ✓ change/mental-model-agent-one-engine
✓ spec/mental-model-judges        ✓ change/ontology-agent-mental-model
✓ spec/ontology                   ✓ change/software-assurance-agent-mental-model
✓ spec/roles-boundaries           ✓ change/video-editing-agent-one-engine
✓ spec/validation-tool
Totals: 13 passed, 0 failed (13 items)
```
