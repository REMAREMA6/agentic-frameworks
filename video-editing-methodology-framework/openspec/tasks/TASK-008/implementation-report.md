# TASK-008 — Coherence Report (spec↔task coverage + full repo discipline verification)

Builder: TASK-008 (video-editing-methodology change, closing gate). This task built nothing:
one report, two ticked boxes. Read-only on `methodology/`, `tools/`, `.opencode/`.

**Scoping decisions applied (per task 9.1/9.2 BM4):**
1. **`openspec/` planning files may mention the example consumer.** The no-consumer-names
   discipline governs the framework's own content (`methodology/`, `tools/`, the agent's
   definition) — not the change's planning artifacts (`openspec/tasks/*/task.md` and reports
   legitimately name the consumer token in quotes and test descriptions). This task's own
   `task.md` does so (task 9.2 text, TASK-006 references).
2. **Benign meta-hits are not violations.** A hit that is itself the meta-statement of a
   discipline rule (e.g. editing-core.md:8 "no engine syntax (no ffmpeg/Remotion commands)")
   is evidence of the rule, not a violation. Tool-kind/capability-edge documentation that
   must name the engines a tool binds to (task 7.5's required table) is not tool syntax.
   Technical wording in a help string (e.g. "quality control" for an encode bitrate knob) is
   not craft judgment.

---

## Part A — Coverage matrix (task 9.1)

Counts verified with real commands (they match the task's ground truth):
- `rg -c "^### Requirement:" specs/methodology/video-editing/spec.md` → **17** requirements
- `rg -c "^### Requirement:" specs/agent/video-editing/spec.md` → **8** requirements
- `rg -c "^\- \[.\] [0-9]+\." changes/video-editing-methodology/tasks.md` → **35** tasks

### A.1 — Requirement → task (all 25, each mapped to ≥1 task)

**Methodology spec (17):**

| # | Requirement (exact title) | Fulfilling task(s) |
|---|---|---|
| R1 | Framework is a container, not an instruction manual | 1.1 (workspace as container), 1.2 (container-houses-intent model), 2.1 (skeleton, no commands), 2.2 (vocabulary-only, no craft rules) |
| R2 | Framework is built by an explicit method | 2.1 (parts traced to Gregor & Jones anatomy), 2.4 (design.md construction + evaluation record), 4.1 (Uschold & King named), 5.1 (construction method named) |
| R3 | Purpose and scope are stated | 1.1 (workspace), 1.2 (manifest: purpose + scope front door) |
| R4 | Three layers are strictly separated | 1.1 (three containers), 1.2 (manifest layers), 2.2 (framework layer: no craft/syntax), 3.10 (intent layer index), 4.1+5.1 (ontology/mental model live in intent), 6.3 (tool-skill layer index), 6.4 (explicit separation verification) |
| R5 | Intent is a brain of three parts | 1.1 (KB/ontology/mental-model containers), 1.2 (manifest brain), 3.10 (intent index: three parts + navigation) |
| R6 | Ontology is a derived map, not a rewrite | 4.1 (container: DERIVED label + traceability rule), 4.2 (hand-off brief contract), 4.3 (land + verify acceptance checklist) |
| R7 | Mental model describes expert reasoning, never commands | 5.1 (container: DERIVED + traceability), 5.2 (hand-off brief contract), 5.3 (land + verify acceptance checklist) |
| R8 | Knowledge-base materials are housed as-is | 3.1 (Murch), 3.2 (Wikipedia rhythm), 3.3 (Palomar), 3.4 (StudioBinder), 3.5 (EditMentor), 3.6 (DIRECT paper), 3.7 (technique references), 3.8 (KB index describes, not rewrites), 3.9 (technique index) |
| R9 | Tool-skill materials are housed as-is | 6.1 (ffmpeg refs), 6.2 (Remotion refs), 6.3 (task→reference index) |
| R10 | Agent moves around the intent inside the framework | 1.2 (manifest: how an agent moves mental-model→ontology→KB), 3.10 (intent index: navigation), 8.1 (agent navigates the brain), 8.2 (skill: navigate brain) |
| R11 | Building blocks are named | 2.1 (building-block vocabulary documented per Uschold & King), 2.2 (shot/beat/sequence plain definitions) |
| R12 | Rules separate deterministic edges from craft guidance | 2.1 (Rules part), 2.2 (no craft rules exist), 7.4 (rules.toml mechanical-only), 7.5 (only-enforced-rules documentation) |
| R13 | Tools never judge craft | 2.1 (Tools bounded to framework), 7.3 (validate: deterministic, mechanical only), 7.5 (docs: tools never judge craft) |
| R14 | Process is an ordered lifecycle | 2.1 (Process part traced), 2.2 (editing-core lifecycle plan→assemble→validate→iterate), 7.5 (validate always run last), 8.2 (skill: process order) |
| R15 | Artifacts are persistent and of two kinds | 2.1 (Artifacts part), 2.3 (plan + validation report templates), 8.1/8.2 (agent leaves runtime artifacts) |
| R16 | Validation is deterministic and rejects | 2.1 (Validation part), 7.3 (tools/validate), 7.4 (rules.toml I1–I5), 7.5 (algorithm + capability-edge docs) |
| R17 | Framework is domain-agnostic and consumable | 1.2 (manifest: framework requires no consumer), 8.1 (treats consumers as external), 8.2 (same) |

**Agent spec (8):**

| # | Requirement (exact title) | Fulfilling task(s) |
|---|---|---|
| A1 | Agent exists as an opencode custom agent | 8.1 (`.opencode/agent/video-editing-agent.md`), 8.2 (`.opencode/skills/video-editing/SKILL.md`) |
| A2 | Agent knows who he is and which framework he is in | 8.1 (identity, manifest-first) |
| A3 | Agent works through his own in-repo tools | 7.1 (probe), 7.2 (edit), 7.3 (validate), 7.4 (rules.toml), 7.5 (validation docs), 8.1 (uses only in-repo tools/) |
| A4 | Agent follows the framework process | 2.2 (process defined), 8.1 (follows process), 8.2 (skill: process steps) |
| A5 | Agent navigates the intent brain | 3.10 (navigation index), 8.1 (navigates mental-model→ontology→KB), 8.2 (skill: brain navigation) |
| A6 | Agent gleans intent and uses tool-skill correctly | 6.3 (task→reference index), 8.1 (navigates brain for judgment), 8.2 (skill: tool-skill lookup discipline) |
| A7 | Agent leaves runtime artifacts | 2.3 (templates defined), 8.1 (leaves plan + report), 8.2 (skill: runtime artifact requirements) |
| A8 | Agent treats all consumers as external | 8.1 (consumers external), 8.2 (boundary framing) |

### A.2 — Task → requirement (all 35, each tracing to ≥1 requirement)

Tasks 1–8 map by construction; 9.1/9.2 are the meta-verification tasks themselves.

| Task | Fulfils requirement(s) |
|---|---|
| 1.1 | R1, R3, R4, R5 |
| 1.2 | R1, R3, R4, R5, R10, R17 |
| 2.1 | R1, R2, R11, R12, R14, R15, R16 |
| 2.2 | R1, R4, R11, R12, R14 |
| 2.3 | R15 |
| 2.4 | R2 |
| 3.1 | R8 |
| 3.2 | R8 |
| 3.3 | R8 |
| 3.4 | R8 |
| 3.5 | R8 |
| 3.6 | R8 |
| 3.7 | R8 |
| 3.8 | R8 |
| 3.9 | R8 |
| 3.10 | R5, R10 |
| 4.1 | R2, R6 |
| 4.2 | R6 |
| 4.3 | R6 |
| 5.1 | R2, R7 |
| 5.2 | R7 |
| 5.3 | R7 |
| 6.1 | R9 |
| 6.2 | R9 |
| 6.3 | R9, A6 |
| 6.4 | R4 |
| 7.1 | A3, R16 (probe = the ground-truth input validation reads) |
| 7.2 | A3 |
| 7.3 | A3, R13, R16 |
| 7.4 | R12, R16 |
| 7.5 | R12, R13, R16 |
| 8.1 | A1–A8, R10, R14, R15, R17 (identity/process/navigation/artifacts/consumers) |
| 8.2 | A1–A8, R10, R14, R15 (operative skill: process, navigation, discipline, artifacts) |
| 9.1 | all 25 (the self-check requirement→task coverage is this task) |
| 9.2 | R4, R6, R7, R8, R12, R13, R16, R17 (the discipline claims this task verifies) |

**Mapping reasoning (non-obvious):**
- 1.1/1.2 (workspace + manifest) trace to R1/R3/R4/R5 because the container model, scope
  statement, layer separation, and the brain-of-three-parts are first established there; the
  manifest is the framework's front door for purpose/scope (R3).
- 2.1/2.4 trace to R2: skeleton.md records the Gregor & Jones anatomy mapping (per-part
  traceability) and design.md is the "how it was built and evaluated" construction record
  the "explicit method" requirement demands.
- 7.1 maps to R16 because the probe tool is the deterministic media ground truth that
  `tools/validate` consumes; it does not judge anything and is prerequisite to R16's
  machine-runnable checks.
- 8.1/8.2 satisfy A1–A8 by definition; they are also where R10 (moves around intent) and
  R17 (consumers external) become operative behavior.
- 9.1/9.2 are the verification tasks for coverage and discipline — they fulfil the
  requirements *by verifying* them.

### A.3 — Conclusion

**Coverage complete.** All 25 requirements have ≥1 fulfilling task; all 35 tasks trace to
≥1 requirement. No task is orphaned; no requirement is uncovered. (Both counts — 25
requirements, 35 tasks — verified by command above; they match the task's stated counts.)

---

## Part B — Repo discipline verification (task 9.2)

All commands run from repo root `/home/lordwhitefire/video-editing-methodology-framework`.

### B1 — Three layers strictly separated

**(a) intent has no tool syntax**

```
$ rg -ni "ffmpeg|remotion|npx|\.mp4" methodology/intent/
(no output)
```
**PASS** — zero hits. Intent layer contains no tool syntax, no tool names, no media filenames.

**(b) tool-skill has no craft**
```
$ rg -ni "should always|must always cut|best practice is|never cut" methodology/tool-skill/
methodology/tool-skill/remotion/api-reference.md:286:The `public/` folder should always be in the same folder as your package.json that
```
**PASS** — 1 hit, benign: it is verbatim content of the captured Remotion API reference
culture guidance about project layout, housed as-is with attribution (part of the R9/R9a
tool-skill capture, task 6.2). It is not framework-authored craft; it is a source material
handling engine reality, not "when to make an editorial choice". The pattern that matters
(at least 1) passed. (The hit for this check at 1 is noted.)
**PASS** — the single hit is a verbatim line from the captured Remotion official API
reference (housed as-is per R9); it is engine layout guidance from the source material, not
framework-authored editorial craft ("when to use a J-cut" style advice). Benign meta-hits on
source excerpts are explicitly not violations — but note it is an honest 1, recorded.

**(c) framework has neither**
```
$ rg -ni "ffmpeg|-c:v|-ss|npx remotion|drawtext" methodology/framework/
methodology/framework/editing-core.md:8:numbers, no "do X / do Y" guidance, and no engine syntax (no ffmpeg/Remotion commands).
methodology/framework/validation/README.md:50:...executes edits over ffmpeg + Remotion (trim/concat/overlay/mux/resize/encode/remotion-render)...
methodology/framework/validation/README.md:54:...schedule already-installed engines (`/usr/bin/ffmpeg`, `/usr/bin/ffprobe`, ...
methodology/framework/validation/README.md:55:...consumer project's `npx remotion`).
methodology/framework/validation/README.md:143:...project's installed Remotion CLI (npx remotion) — ...
methodology/framework/validation/invariants.md:88:...The agent's hands over ffmpeg + Remotion; ...
```
**PASS** — 6 hits, all benign and justified:
- `editing-core.md:8` is the **meta-statement of the layering rule** ("no engine syntax (no
  ffmpeg/Remotion commands)") — the check's own sanctioned exception.
- `README.md:50–55, 143` and `invariants.md:88` are the **tool-kind / capability-edge
  tables and validation algorithm documentation** that task 7.5 explicitly requires (probe =
  eyes, edit = hands, validate = boundary; "how validation runs"). These must name which
  engines the tools are bound to (`/usr/bin/ffmpeg`, `/usr/bin/ffprobe`, the consumer
  project's installed Remotion CLI) to document the capability-edge model. They contain no
  command usage, no flags, no how-to. Describing which engines a tool binds is the
  capability-edge documentation itself, not tool syntax.
- None use `-c:v`, `-ss`, `drawtext`, or any actual ffmpeg/Remotion invocation.

Craft scan over framework:
```
$ rg -ni "should always|must always cut|best practice is|never cut|do X" methodology/framework/
methodology/framework/editing-core.md:8:...no "do X / do Y" guidance, and no engine syntax...
```
**PASS** — the only craft-pattern hit is again the meta-statement of the rule. Framework
layer contains no craft guidance.

### B2 — KB housed as-is

Sampled 3 captures (2 rhythm + 1 technique) + their indexes; each shows verbatim/faithful
capture with attribution, and indexes describe rather than replace.

**`methodology/intent/knowledge-base/murch-rule-of-six.md` (head):**
```
# Walter Murch — "The Rule of Six" (from *In the Blink of an Eye*)
- **Author/Site:** Walter Murch (Silman-James Press, 2001)
- **Source URL:** https://www.craftfilmschool.com/userfiles/files/Walter%20Murch%20-%20In%20the%20Blink%20of%20an%20Eye%20%28...%29.pdf
Captured verbatim from the PDF (the full "The Rule of Six" chapter).
```
Attribution + Source URL present; stated verbatim capture of the full chapter, not rewritten.

**`methodology/intent/knowledge-base/techniques/filmdaft-techniques.md`:**
```
- **Source URL:** https://filmdaft.com/post-production/editing/
## Cross-reference note
```
Source URL present on a technique file; content is the technique reference captured verbatim.

**`methodology/intent/knowledge-base/index.md` (head):**
```
# knowledge-base/ — what each material teaches, where to look
Navigation only — pointers, not rewrites. ... The materials themselves are the ground truth;
read them before making a judgment.
```
The index is a pointer table ("What it teaches" / "Consult for"), explicitly "not rewrites" —
describing each material, not replacing it. PASS.

### B3 — Ontology + mental model derived, traceable, never enforced

```
$ rg -ni "derived|traceab" methodology/intent/ontology/index.md methodology/intent/mental-model/index.md
methodology/intent/ontology/index.md:3:  The ontology part of the intent brain: a **DERIVED** map of the knowledge-base ...
methodology/intent/ontology/index.md:9:  - **DERIVED.** Everything here is derived from the source materials ...
methodology/intent/ontology/index.md:41:## The source-traceability rule
methodology/intent/mental-model/index.md:3:  This is the **mental model** part of the intent brain: a **derived** reasoning guide ...
methodology/intent/mental-model/index.md:46:  1. **DERIVED.** Everything here is derived from the source materials ...
methodology/intent/mental-model/index.md:53:  3. **Traceable.** Every reasoning pattern links to the source material(s) it comes from ...
```
Both indexes label their part **DERIVED** and state a traceability rule.

Source traces (ontology uses single-file maps per the delivered shape, not per-concept
files — the traceability rule still holds):
```
$ rg -ic "source" methodology/intent/ontology/{concepts,relations,hierarchy}.md
concepts.md:7   relations.md:7   hierarchy.md:1
$ rg -in "…→" methodology/intent/ontology/concepts.md        # sample rows
| The cut / editing decision | … | `knowledge-base/murch-rule-of-six.md`; `knowledge-base/techniques/filmdaft-techniques.md` |
| The editor's job | … | `knowledge-base/palomar-editing-primer.md` |
| Rule of Six | … | `knowledge-base/murch-rule-of-six.md`; `knowledge-base/techniques/filmdaft-techniques.md` |
| Emotion | … | `knowledge-base/murch-rule-of-six.md` |
```
Every concept row carries its source material link. Mental model patterns link line-precisely:
```
$ rg -i "source" methodology/intent/mental-model/priorities.md
> **Source:** `kb/murch-rule-of-six.md:18` — "An ideal cut… satisfies all the following six …
> **Source:** `kb/palomar-editing-primer.md:14-15` — …
**Source:** `kb/murch-rule-of-six.md:20` — "sacrifice your way up, item by item, …
```
Never-gate fields present in the enforced rule set:
```
$ rg -n "ontology|mental_model" methodology/framework/validation/rules.toml
5:#   base, ontology, mental model) informs reasoning and is never promoted into a rule
16:ontology_is_never_a_gate = true
17:mental_model_is_never_a_gate = true
```
**PASS** — derived labels, traceability rules, line-level source traces, and explicit
never-gate flags all present. (note: deliverable shape is single-file maps
`concepts.md`/`relations.md`/`hierarchy.md`, per the 4.3 hand-off — not per-concept files.)

### B4 — No framework-authored craft rules

```
$ rg -ni "should|always|optimal|pacing" methodology/framework/
methodology/framework/editing-core.md:7:This file is deliberately **vocabulary only**. It contains no craft rules, no pacing ...
methodology/framework/validation/README.md:19:...iterate`, see `../editing-core.md`). It is **always run last, before an edit is finished**:
```
**PASS** — 2 hits, both benign:
- `editing-core.md:7` is the meta-statement of the vocabulary-only rule ("no craft rules, no
  pacing...").
- `README.md:19` is the process statement that validation "always run[s] last" (R14's
  ordering), a process invariant, not a craft rule.
No actual editorial guidance ("use J-cuts for dialogue", "cut on action", etc.) anywhere in
`methodology/framework/`.

### B5 — No consumer names (SCOPE NOTE: governs framework content only)

```
$ rg -in "shorts" methodology/ tools/ .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md
methodology/tool-skill/remotion/official-docs.md:16:  (`remotion` and `@remotion/cli` in `/home/lordwhitefire/shorts-studio`).
tools/edit:405:                   help="consumer project dir with Remotion installed. Default: the shorts-studio "
tools/edit:406:                        "consumer project at /home/lordwhitefire/shorts-studio if it exists.")
tools/edit:422:        default_project = "/home/lordwhitefire/shorts-studio"
```
**FAIL — 4 hits in governed content (2 files).** Not fixed, per the task constraint
(record precisely; fixing decided at the architect/user gate).

Scope application: `openspec/` planning files (this task's own text, past task files) are
exempt because they document, quote, and test the consumer — confirmed exempt per scoping
decision #1. The two governed files below are not planning artifacts:

1. **`methodology/tool-skill/remotion/official-docs.md:16`** — line in the captured
   official-docs note: "Installed version referenced by the code in the consumer project:
   Remotion 4.0.495 (`remotion` and `@remotion/cli` in `/home/lordwhitefire/shorts-studio`)."
   This is a framework-layer (tool-skill) file naming a specific consumer's filesystem path
   — it couples the methodology documentation to a concrete consumer.
2. **`tools/edit:405–406, 422`** — the `remotion-render` subcommand's `--project` help text
   and its default value point at `/home/lordwhitefire/shorts-studio`.

Context for the architect/user gate (why this is a tension, not a careless slip):
TASK-006's own task.md **explicitly mandates** the consumer path in the tool:
```
openspec/tasks/TASK-006/task.md:17:   Remotion 4.0.495 in the consumer project /home/lordwhitefire/shorts-studio
openspec/tasks/TASK-006/task.md:30: - The Remotion operations shell into the consumer project's installed CLI
openspec/tasks/TASK-006/task.md:72: - remotion-render — render a Remotion composition via the consumer project's installed CLI:
                                   npx remotion render <composition> <out> with cwd set to the consumer project
```
So the B5 defect mirrors a real specification clash: R17 / task 9.2 ("no consumer names
anywhere in framework content") vs the TASK-006 mandate (engine shells into the consumer
CLI with that path). Possible resolutions (NOT decided here): (a) relax 9.2's "anywhere" to
exclude engine-binding defaults that TASK-006 requires, (b) remove the default and make
`--project` mandatory + drop the help-text consumer name in official-docs.md, or (c) treat
`tools/` as tool-code (not methodology content) and redact only official-docs.md:16. This is
the architect/user's call; this task records the evidence only.

### B6 — Validation mechanical-only

```
$ rg -ni "good|should|quality" methodology/framework/validation/rules.toml
4:# - No craft judgment: nothing here decides whether an edit is good.
```
**PASS** — 1 hit, benign: the comment explicitly states the no-craft rule. The file contains
the 5 mechanical invariants I1–I5 plus meta fields (`craft_is_never_a_rule`,
`ontology_is_never_a_gate`, `mental_model_is_never_a_gate`, shown in B3) and nothing else.
No craft words, no quality scoring.

### B7 — Tools never judge craft

```
$ rg -ni "quality|good edit|should" tools/validate      → (no output)
$ rg -ni "quality|good edit|should" tools/probe         → (no output)
$ rg -ni "quality|good edit|should" tools/edit
tools/edit:388:    p = sub.add_parser("encode", help="encode to a target codec/container with quality control")
```
**PASS** — probe and validate are clean (0 hits). The single `tools/edit` hit is the
`encode` subcommand's help string: "quality control" refers to technical encode knobs
(bitrate/CRF/tuning parameters), i.e. mechanical media parameters — not a judgment of
whether the edit is "good". It is a usage/technical helper line, in the allowed mechanical
category.

`tools/validate --help` (excerpt):
```
The deterministic boundary. Reads a machine-readable edit plan (JSON) in the framework's
vocabulary (sequences/beats/elements, scheduled elements with absolute frame windows,
source asset references), probes the media with tools/probe, checks the mechanical
invariants from framework/validation/rules.toml, and emits a pass/fail report. Exit 0 on
PASS, non-zero on FAIL.
```
The tool describes itself as checking mechanical invariants only and emitting pass/fail —
no scoring, no craft feedback. Its report shape (per README and code) is
`check/invariant/observed/pass/verdict` on the invariant set only. PASS.

### B1–B7 summary

| Check | Verdict |
|---|---|
| B1 three layers separated | PASS (all hits benign/metadata) |
| B2 KB housed as-is | PASS |
| B3 ontology/mental-model derived, traceable, never enforced | PASS |
| B4 no framework craft rules | PASS |
| B5 no consumer names | **FAIL — 4 hits (official-docs.md:16; tools/edit:405,406,422)** |
| B6 validation mechanical-only | PASS |
| B7 tools never judge craft | PASS |

---

## Part C — Verdict

**INCOHERENT** — one discipline check failed (B5). Coverage is complete (Part A) and all
other B-checks pass; the single defect is the consumer-name hits below.

**Defect list (exact):**
1. `methodology/tool-skill/remotion/official-docs.md:16` — names `shorts-studio` + path
   `/home/lordwhitefire/shorts-studio` in framework content.
2. `tools/edit:405–406` — `--project` help text names "the shorts-studio consumer project"
   and its path.
3. `tools/edit:422` — default value `default_project = "/home/lordwhitefire/shorts-studio"`.

**Mitigating context:** hits 2–3 are the direct, explicit requirement of TASK-006's task.md
(engine shells into the consumer project's CLI with cwd set there), creating a genuine
cross-task specification clash (TASK-006 mandate vs R17/task-9.2 "no consumer names
anywhere"). See B5 for candidate resolutions.

**Not fixed** — this task is read-only on the framework; per the task constraint the checks
ran and are documented (which is what ticking 9.1/9.2 means), and the defect resolution is
deferred to the architect/user gate.

---

## Benchmarks

- **BM1** — Report exists; Part A covers all 25 requirements × all 35 tasks, each mapped ≥1
  way, with an explicit coverage conclusion (complete). PASS.
- **BM2** — Every B1–B7 check runs a real command with observed output excerpt + PASS/FAIL +
  one-line why; nothing asserted. PASS.
- **BM3** — Report ends with an explicit verdict (INCOHERENT) and an exact failure list
  (B5, file + line + evidence). PASS.
- **BM4** — Boxes 9.1 and 9.2 ticked; the two scoping decisions (openspec/ planning files
  may mention the example consumer; benign meta-hits are not violations) are stated at the
  top. PASS.
- **BM5** — Nothing else changed: file-mtime check shows nothing under `methodology/` or
  `tools/` newer than 12:55 (TASK-007 era); the only pre-existing newer set is the
  TASK-007-era `.opencode/` deliverables (12:55), which predate this task; `openspec/`
  gained only this report + the two ticks. This report is the only new file. PASS.