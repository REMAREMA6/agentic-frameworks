# TASK-008 — Implementation: COHERENCE (spec↔task coverage + full repo discipline verification)

You are the Builder for TASK-008, the closing gate of the framework. This task **builds
nothing** — it is a verification task. The product is a **coherence report**: proof that the
change's every spec requirement is covered by a task, every task traces to a requirement,
and the finished repo holds all its discipline claims. You write one report, tick two task
boxes, and write nothing else.

## Ground truth you operate on

- Specs (the requirements that must be covered):
  - `openspec/changes/video-editing-methodology/specs/methodology/video-editing/spec.md` —
    **17 requirements** (container-not-manual; explicit method; purpose+scope; three layers
    separated; brain of three parts; ontology derived map; mental model never commands;
    KB as-is; tool-skill as-is; agent moves around intent; building blocks named; rules
    separate deterministic edges from craft; tools never judge craft; process lifecycle;
    artifacts of two kinds; validation deterministic+rejects; domain-agnostic/consumable).
  - `openspec/changes/video-editing-methodology/specs/agent/video-editing/spec.md` —
    **8 requirements** (agent exists as opencode custom agent; knows who he is/framework;
    works through in-repo tools; follows process; navigates brain; gleans intent + uses
    tool-skill; leaves runtime artifacts; consumers external).
- Tasks: `openspec/changes/video-editing-methodology/tasks.md` — **35 tasks** (1.1–1.2,
  2.1–2.4, 3.1–3.10, 4.1–4.3, 5.1–5.3, 6.1–6.4, 7.1–7.5, 8.1–8.2, 9.1–9.2).

Verify these counts yourself when you build the matrix; if they differ, use what you find
and say so.

## Deliverable

**`openspec/tasks/TASK-008/implementation-report.md`** — the coherence report. Three parts:

### Part A — Coverage matrix (tasks 9.1)

A requirement → task / task → requirement traceability matrix:

1. **Every one of the 25 requirements** listed by exact title, each mapped to the task(s)
   that fulfil it (by task number + title). Every requirement must have ≥1 task.
2. **Every one of the 35 tasks** listed by number, each mapped to the requirement(s) it
   fulfils (by requirement title). Every task must trace to ≥1 requirement — a task that
   traces to none is a gap (say so).
3. A one-line conclusion: **coverage complete** (every requirement covered, every task
   traced) or a precise list of the gaps.

Be honest about construction/delivery tasks: some tasks (e.g. 1.1 workspace creation) can
trace to the "explicit method" or "three layers" requirements by necessity; state your
mapping reasoning briefly where it is not obvious.

### Part B — Repo discipline verification (task 9.2)

Run each check below with real commands from the repo root and record the actual command +
observed output + PASS/FAIL. Do not assert — evidence.

| # | Check | Evidence to produce |
|---|---|---|
| B1 | **Three layers strictly separated** | (a) `rg -ni "ffmpeg\|remotion\|npx\|\.mp4" methodology/intent/` → zero (intent has no tool syntax); (b) craft/judgment scan `rg -ni "should always\|must always cut\|best practice is\|never cut" methodology/tool-skill/` → zero (tool-skill has no craft); (c) both: `rg -ni "ffmpeg\|-c:v\|-ss\|npx remotion\|drawtext" methodology/framework/` → zero AND craft scan over `methodology/framework/` → zero (framework has neither). Note benign verbatim hits and justify (a hit that is the meta-statement of the layering rule itself is not a violation). |
| B2 | **KB housed as-is** | Open 2–3 knowledge-base captures at random (incl. one technique file) + their index: show they are verbatim/faithful captures with attribution (`Source:`/link present), not rewritten, and the index describes rather than replaces. |
| B3 | **Ontology + mental model derived, traceable, never enforced** | `methodology/intent/ontology/index.md` and `methodology/intent/mental-model/index.md` state DERIVED + a traceability rule; sample 3 concept/pattern files show source links; and `rg -n "ontology\|mental_model" methodology/framework/validation/rules.toml` shows the never-gate meta fields (ontology_is_never_a_gate, mental_model_is_never_a_gate). |
| B4 | **No framework-authored craft rules** | Craft-word scan over `methodology/framework/` (e.g. `rg -ni "should\|always\|optimal\|pacing" methodology/framework/` — review each hit; framework files may meta-reference the rule (e.g. editing-core.md:8 "no do-X/do-Y guidance") — those are fine; any actual craft rule is a defect). |
| B5 | **No consumer names** | `rg -in "shorts" methodology/ tools/ .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md` → zero. SCOPE NOTE for the report: the planning artifacts under `openspec/` legitimately contain the example consumer token (task 9.2's own text, the registry, past task reports) — the no-consumer-names requirement governs the framework's own content (methodology/, tools/, the agent's definition), not the change's planning files; state this scoping in the report. |
| B6 | **Validation mechanical-only** | `methodology/framework/validation/rules.toml` contains only the 5 mechanical invariants (I1–I5) + meta fields (craft_is_never_a_rule, ontology/mental_model never gates); no craft words anywhere in rules.toml (`rg -ni "good\|should\|quality"` → zero or benign). |
| B7 | **Tools never judge craft** | Scan `tools/probe`, `tools/edit`, `tools/validate` for craft language (`rg -ni "quality\|good edit\|should"` — review hits; only mechanical/misuse messages allowed); and confirm validate's report emits only invariant-based verdicts (its own README says so; check `tools/validate --help` text if needed). |

For every check record: the exact command, an excerpt of the output, PASS/FAIL, and a
one-line why.

### Part C — Verdict

- Overall: **COHERENT** (all B-checks pass + coverage complete in Part A) or
  **INCOHERENT** with a precise list of every gap/defect found (where, what, evidence).
- If you find a defect: **do NOT fix it** — record it precisely. Fixing is decided
  separately after this task (the architect/user gate). Ticking 9.1/9.2 means "the check
  ran and is documented", not "the repo is defect-free".

## Benchmarks — how you know it worked

- **BM1** — After this change, `openspec/tasks/TASK-008/implementation-report.md` exists
  with a Part A matrix covering all 25 requirements and all 35 tasks, each mapped ≥1 way,
  with a coverage conclusion.
- **BM2** — After this change, the report shows every B1–B7 check run with a real command
  and observed output — no asserted check.
- **BM3** — After this change, the report ends with an explicit overall verdict
  (COHERENT/INCOHERENT) and, if INCOHERENT, an exact failure list (check #, path, evidence).
- **BM4** — After this change, task boxes 9.1 and 9.2 in
  `openspec/changes/video-editing-methodology/tasks.md` are ticked, and the report states
  the two scoping decisions above (openspec/ planning files may mention the example
  consumer; benign meta-hits are not violations).
- **BM5** — After this change, nothing else changed: `methodology/`, `tools/`,
  `.opencode/`, and `openspec/` contain no files modified by this task except the report
  and the two ticked boxes (this report file is the only new file).

## Constraints

- **Read-only on the framework itself.** You verify; you do not edit. No changes to
  `methodology/`, `tools/`, or `.opencode/`. The only writes are the report file and the
  two `[x]` ticks.
- **No installs, no network.** All evidence comes from files already in the repo.
- Be exact in the report: command, output excerpt, PASS/FAIL. Vague "looked fine" does not
  pass BM2.
- The framework repo is not a git repo — verify by file mtimes and directory listing
  (nothing under methodology/, tools/, .opencode/ newer than the TASK-007-era mtimes
  ~12:55, plus the pre-existing Sep 6/7 files).

## Done

You finish when the coherence report is on disk at
`openspec/tasks/TASK-008/implementation-report.md`, boxes 9.1 + 9.2 are ticked, and nothing
else in the repo changed. Do not print the report in chat — write the file.

Note: after this task the tester independently re-runs key checks (including the heaviest
greps) against `testing.md`.