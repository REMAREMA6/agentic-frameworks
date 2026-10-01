# TASK-004 — Testing: INTENT mental model (derived reasoning guide produced by the user's mental model agent)

You are the tester for TASK-004. You did NOT build this task — it was executed by the
user's **mental model agent** (there is no Builder in this loop). Verify the work
independently against the benchmarks below and the implementation report. For every check,
run it yourself and record what you observed, then Pass/Fail. Do not trust the
implementer's word — the file system is the evidence.

Context you need: this repo is a **video editing methodology framework**. The **knowledge
base** (TASK-002) holds 10 source captures as-is + 2 indexes + the brain index, all under
`methodology/intent/knowledge-base/` — they must stay UNCHANGED. The **ontology**
(TASK-003, verified) mapped the knowledge into concepts/relations/hierarchy under
`methodology/intent/ontology/` — it must stay UNCHANGED. TASK-004 produces the **mental
model** — how an EXPERT REASONS on the map (priorities, trade-offs, technique choice) — in
`methodology/intent/mental-model/`, derived from the knowledge-base materials. The mental
model is guidance for the editing agent's reasoning: derived, traceable to sources,
describes reasoning (NEVER "do X, do Y" commands), never enforced.

**Report-location note:** the mental model agent can only write INSIDE its own container.
So the implementation report for this task lives at
`methodology/intent/mental-model/implementation-report.md` (NOT under `openspec/tasks/`).
The testing report YOU write goes to `openspec/tasks/TASK-004/testing-report.md`.

Layers this task must NOT touch: `knowledge-base/`, `ontology/`, `framework/`,
`tool-skill/`, `tools/`, `.opencode/agent/`, `.opencode/skills/`. The knowledge base and
ontology must remain exactly as the previous tasks left them.

## Checks

Run every check in the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Record observations and Pass/Fail for each.

### C1 — Container and guide exist (BM1)
Verify on disk, at their exact paths:
- `methodology/intent/mental-model/index.md` — exists AND is written (NOT the 7-line
  placeholder stub that TASK-001 left; a stub left in place is a FAIL).
- At least one reasoning-pattern file exists under `methodology/intent/mental-model/`
  (e.g. `priorities.md`, `tradeoffs.md`, `technique-choice.md`, or the mental model
  agent's chosen structure).
Pass if the index is real and reasoning patterns exist; fail otherwise.

### C2 — Derived, reasoning-not-commands, traceability encoded (BM2)
Open `methodology/intent/mental-model/index.md`. From it alone you must be able to tell all
four:
1. The mental model is **DERIVED** from the knowledge-base materials (label/statement
   present).
2. It **describes how an expert reasons** and **NEVER becomes "do X, do Y" commands** —
   the reasoning-not-commands boundary is stated, not just implied.
3. The construction discipline is named (same capture/code/integrate/evaluate discipline
   the ontology used, per the framework skeleton).
4. The **source-traceability rule** is stated: every reasoning pattern SHALL link to its
   source material; a pattern with no source link is a defect.
Pass if all four are present and understandable; fail if any is missing or is only a vague
echo without the actual terms.

### C3 — Contract encoded (BM3)
From the mental-model files you must be able to tell:
1. The mental model contains **no tool syntax** (no engine commands, flags, or tool names).
2. The mental model is **never enforced** — validation sees only mechanical invariants;
   the mental model never gates.
Pass if both are stated; fail otherwise.

### C4 — Reasoning, not commands (BM4)
Open the reasoning-pattern files. Verify the entries read as expert **reasoning** — they
weigh, prioritize, and trade off (e.g. "when rhythm and continuity conflict, the sources
teach that an expert leans on …") — and NOT as editing instructions:
1. NO imperative editing commands: no "do X", "always Y", "never Z" instruction sentences.
2. Each pattern's purpose is to show HOW an expert thinks in a situation, tied to where
   that reasoning comes from (a source reference under `methodology/intent/knowledge-base/`).
Pass if the files reason instead of instruct; fail if any pattern reads as a rule-ified
command sheet or "how to edit" recipe.

### C5 — Traceability (BM5)
Spot-check at least **5** reasoning patterns across the pattern files:
1. Each pattern carries a source link.
2. Each link resolves to a real file under `methodology/intent/knowledge-base/` — follow
   the path and confirm the file exists.
Pass if all spot-checked patterns are linked and the links resolve; **fail if any pattern
has no source link** (that is a defect by contract).

### C6 — Scope held (BM6)
Verify this task did NOT touch other layers:
- The knowledge base is unchanged: all 12 files under `methodology/intent/knowledge-base/`
  still exist; spot-check at least two captures still contain the content the previous
  tasks verified (e.g. the Rule of Six sacrifice line in `murch-rule-of-six.md`; the 8
  sections in `wacom-techniques.md`). Fail if any knowledge-base file was rewritten,
  replaced, or removed.
- The ontology is unchanged: `methodology/intent/ontology/` still has exactly
  `index.md`, `concepts.md`, `relations.md`, `hierarchy.md`,
  `implementation-report.md` — and `index.md` still contains the DERIVED/Uschold &
  King/traceability statements (spot-check one line). Fail if this task modified the
  ontology.
- `methodology/framework/`, `methodology/tool-skill/` — no new content from this task.
- `tools/` does NOT exist. `.opencode/agent/video-editing-agent.md` does NOT exist.
Pass if scope held; fail if any later content was built or the KB/ontology was touched.
(Record any breach — it may be a genuine error or an intentional change, but it must be
visible.)

### C7 — Layer discipline (BM7)
Recursive grep across `methodology/intent/mental-model/` (including the implementation
report that lives inside the container) for:
- tool syntax: `ffmpeg`, `npx remotion`, `-vf `, `-ss `, `remotion`
- consumer names: `shorts-studio`
Pass if ZERO matches; fail on any hit. (Source-file names or an attribution line are fine;
an actual command, a consumer name, or engine syntax is not — the report describes the
guide and the process, never the engines.)

### C8 — Report honesty (implementation-report)
Read the implementation report at **`methodology/intent/mental-model/implementation-report.md`**
(NOTE: inside the mental-model container, not under openspec/). It MUST exist and MUST
describe what was actually built: the files that exist, example reasoning patterns, how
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

**`openspec/tasks/TASK-004/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.