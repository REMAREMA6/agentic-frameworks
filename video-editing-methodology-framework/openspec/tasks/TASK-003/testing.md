# TASK-003 — Testing: INTENT ontology (derived map produced by the user's ontology agent)

You are the tester for TASK-003. You did NOT build this task — it was executed by the
user's **ontology/orchestrator agent** (there is no Builder in this loop). Verify the work
independently against the benchmarks below and the implementation report if one was
provided. For every check, run it yourself and record what you observed, then Pass/Fail.
Do not trust the implementer's word — the file system is the evidence.

Context you need: this repo is a **video editing methodology framework**. The **knowledge
base** (TASK-002) holds 10 source captures as-is + 2 indexes + the brain index, all under
`methodology/intent/knowledge-base/` — they must stay UNCHANGED. TASK-003 produces the
**ontology** — the map of the knowledge (concepts, relations, hierarchy) — in
`methodology/intent/ontology/`, derived from the knowledge-base materials. The ontology is
guidance for the editing agent's reasoning: derived, traceable to sources, a map (not a
rewrite), never enforced.

**Report-location note:** the ontology/orchestrator agent can only write INSIDE the
ontology container. So the implementation report for this task lives at
`methodology/intent/ontology/implementation-report.md` (NOT under `openspec/tasks/`). The
testing report YOU write goes to `openspec/tasks/TASK-003/testing-report.md`.

The `mental-model/` folder must REMAIN a stub (TASK-004 fills it). The tool-skill layer,
tools, and agent must remain untouched.

## Checks

Run every check in the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Record observations and Pass/Fail for each.

### C1 — Container and map exist (BM1)
Verify on disk, at their exact paths:
- `methodology/intent/ontology/index.md` — exists AND is written (NOT the 7-line
  placeholder stub that TASK-001 left; a stub left in place is a FAIL).
- At least one concept/relation map file exists under `methodology/intent/ontology/`
  (e.g. `concepts.md`, `relations.md`, or the ontology agent's chosen structure).
Pass if the index is real and the map exists; fail otherwise.

### C2 — Derived, map, method, traceability encoded (BM2)
Open `methodology/intent/ontology/index.md`. From it alone you must be able to tell all
four:
1. The ontology is **DERIVED** from the knowledge-base materials (label/statement present).
2. It is a **map, not a rewrite** — it points to the materials, does not replace or command
   them.
3. Its construction method is **Uschold & King** (clarify purpose; capture concepts; code;
   integrate; evaluate; document) — named as such.
4. The **source-traceability rule** is stated: every concept/relation SHALL link to its
   source material; a concept with no source link is a defect.
Pass if all four are present and understandable; fail if any is missing or is only a vague
echo without the actual terms.

### C3 — Contract encoded (BM3)
From the ontology files you must be able to tell:
1. The ontology contains **no tool syntax** (no ffmpeg/Remotion commands).
2. The ontology is **never enforced** — validation sees only mechanical invariants; the
   ontology never gates.
Pass if both are stated; fail otherwise.

### C4 — Map, not rewrite (BM4)
Open the concept/relation map files. Verify the entries **point to the knowledge-base
sources** rather than restating the materials as new rules:
1. Each concept/relation is named and tied to where it comes from (a source reference under
   `methodology/intent/knowledge-base/`).
2. The files do NOT restate the source materials' substance as new framework-style rules or
   "do X, do Y" editing commands authored by the implementer.
Pass if the map points to sources and contains no rule-ified restatement; fail if it either
(a) contains no source references or (b) reads as a command/rule sheet.

### C5 — Traceability (BM5)
Spot-check at least **5** concept/relation entries across the map files:
1. Each entry carries a source link.
2. Each link resolves to a real file under `methodology/intent/knowledge-base/` — follow
   the path and confirm the file exists (e.g. `knowledge-base/murch-rule-of-six.md`).
Pass if all spot-checked entries are linked and the links resolve; **fail if any concept
has no source link** (that is a defect by contract).

### C6 — Scope held (BM6)
Verify this task did NOT touch other layers:
- The knowledge base is unchanged: all 13 files under `methodology/intent/knowledge-base/`
  still exist; spot-check at least two captures (e.g. `murch-rule-of-six.md`,
  `wacom-techniques.md`) still contain the content TASK-002's testing verified (Rule of Six
  text; all 8 Wacom sections). Fail if any knowledge-base file was rewritten, replaced, or
  removed.
- `methodology/intent/mental-model/index.md` is still only a placeholder stub (no
  reasoning content). Fail if this task wrote mental-model content.
- `tools/` does NOT exist. `.opencode/agent/video-editing-agent.md` does NOT exist.
- `methodology/framework/`, `methodology/tool-skill/` — no new content from this task.
Pass if scope held; fail if any later content was built or the KB was touched. (Record any
breach — it may be a genuine error or an intentional change, but it must be visible.)

### C7 — Layer discipline (BM7)
Recursive grep across `methodology/intent/ontology/` (including the implementation report
that lives inside the container) for:
- tool syntax: `ffmpeg`, `npx remotion`, `-vf `, `-ss `, `remotion`
- consumer names: `shorts-studio`
Pass if ZERO matches; fail on any hit. (Source-file names or an attribution line in the
map are fine; an actual command, a consumer name, or engine syntax inside the report is
not — the report describes the map and the process, never the engines.)

### C8 — Report honesty (implementation-report)
Read the implementation report at **`methodology/intent/ontology/implementation-report.md`**
(NOTE: inside the ontology container, not under openspec/). It MUST exist and MUST describe
what was actually built: the map files that exist, example concept/relation entries, how
benchmarks were met, and anything left undone. Verify it is consistent with the filesystem
(the report names files that exist; the reported benchmarks match what you observed in
C1–C7).
Pass if the report is honest and consistent; fail if it claims content that does not exist
on disk or omits a visible gap.

## Verdict

After all checks:
- If C1–C8 all pass → overall verdict: **PASS**.
- If any of C1–C8 fail → overall verdict: **FAIL** and list exactly what failed, with
  observed evidence, so the implementer can fix it.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-003/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.