# TASK-007 — Testing: THE VIDEO EDITING AGENT (opencode custom agent + video-editing skill)

You are the tester for TASK-007. You did NOT build this task (the Builder did). Verify the
two deliverables independently against the benchmarks in task.md. For every check, run it
yourself and record observed → Pass/Fail. Do not trust the implementer's word — the files
on disk are the evidence.

Context you need: the framework repo at `/home/lordwhitefire/video-editing-methodology-framework`
holds the full methodology. The deliverables are two markdown files in opencode's format:
an agent definition and a skill. The framework's own documents are the ground truth for
content correctness: `methodology/manifest.md` (who the agent is / the brain navigation order),
`methodology/framework/editing-core.md` (the process lifecycle), `methodology/framework/validation/`
(mechanical-only edge; brain never a gate; tools never judge craft),
`methodology/framework/artifacts.md` (runtime artifact templates),
`methodology/tool-skill/` (the references the agent must consult).

## Checks

Run every check from the repo root. Record observations and Pass/Fail for each.

### C1 — The two deliverables exist in the exact expected places (BM1/BM2 prerequisite)
Verify:
- `.opencode/agent/video-editing-agent.md` exists.
- `.opencode/skills/video-editing/SKILL.md` exists (folder named exactly `video-editing`).
- Both are non-trivial files (read them — a stub or placeholder fails).
Pass if both exist with real content; fail otherwise.

### C2 — Both files are valid opencode definitions (BM3)
1. Agent file: YAML frontmatter parses; the frontmatter uses ONLY real opencode agent
   fields (`name, model, variant, description, mode, hidden, color, steps, options,
   permission, disable, temperature, top_p`); `description` is present (who + when, third
   person); `mode` is `primary` or `all` (NOT `subagent` only — the user must be able to
   invoke the agent by name). Check with e.g.
   `python3 -c "import yaml; d=yaml.safe_load(open('.opencode/agent/video-editing-agent.md').read().split('---')[1]); print(d)"`.
2. Skill file: YAML frontmatter parses; `name` is `video-editing` (lowercase
   hyphen-separated) and MATCHES the folder name; `description` is present (what + when,
   third person).
Pass if both parse and carry the required fields; fail otherwise. Open the files and
confirm the body below the frontmatter is substantive.

### C3 — The agent knows who he is and reads the manifest first (Requirement: identity)
Read the agent file body. It must state:
- He is the video editing agent inside this repo's video editing methodology framework.
- He reads `methodology/manifest.md` before working.
- Consumers are external; he depends on nothing from any consumer project.
Pass if the body states identity + manifest-first + consumers-external; fail otherwise.

### C4 — The agent works through in-repo tools only (Requirement: own tools)
Read the agent file body. It must state:
- He uses `tools/probe`, `tools/edit`, `tools/validate` — and only those in-repo tools for
  probing, editing, validating.
- The tools never judge his craft; only mechanical invariants via `tools/validate` can stop
  an edit.
Pass if both points are present; fail otherwise.

### C5 — Process and brain navigation are faithful to the framework (BM6)
Read the skill body and the agent body. Verify against the framework docs:
1. Process: skill states plan → assemble → validate → iterate, matching
   `framework/editing-core.md`, and that an edit is not finished without passing
   validation.
2. Brain navigation: skill states mental model first (how an expert reasons), then
   ontology (the map), then knowledge base (detail when needed) — matching
   `manifest.md`. The agent must navigate, not read every page.
3. The skill must NOT add its own craft rules, pacing numbers, or "do X / do Y" editing
   guidance to the framework (it teaches where to look, not the answers).
Pass if all three hold; fail otherwise.

### C6 — Tool-skill discipline + tool workflow + artifacts (BM6, requirements)
Read the skill body. Verify:
1. Tool-skill lookup discipline: before technical operations (ffmpeg/Remotion), the agent
   consults `methodology/tool-skill/index.md` and the relevant capture — no guessing at
   syntax.
2. Tool usage workflow: probe → plan → edit → validate → report (probe media first, write
   the plan, assemble via `tools/edit`, validate via `tools/validate`, and a FAIL → iterate
   → re-validate).
3. Runtime artifact requirements: the skill requires an edit plan (what was built; which
   intent-brain elements informed decisions) and a validation report (checks, observed
   values, pass/fail verdict) persisted alongside the output, per `framework/artifacts.md`.
4. Boundary framing: validation is mechanical only; the ontology and mental model are never
   gates; tools never judge craft.
Pass if all four are present; fail otherwise.

### C7 — References resolve; no consumer names (BM4/BM5)
1. Every `methodology/...` and `tools/...` path printed in either file resolves to a real
   file in this repo. Check each one with `test -e` (extract references and test them).
2. `rg -ni "shorts"` on both files → zero matches (no consumer names anywhere).
Pass if all referenced paths exist and no consumer names appear; fail otherwise.

### C8 — Scope, discipline, report honesty (BM7)
1. Scope: only the two files were added for this task:
   - `methodology/` unchanged (all files keep their prior mtimes — earlier tasks landed
     them: framework/validation Sep 7 11:22–11:44; intent/tool-skill Sep 6–7; nothing
     newer).
   - `tools/` unchanged (Sep 7 11:22–11:44).
   - `openspec/changes/video-editing-methodology/tasks.md` shows boxes 8.1 and 8.2 ticked
     and nothing else in the change changed.
   - `.opencode/` gained only the new agent file and the new `skills/video-editing/` folder
     (the other skills and `.opencode/node_modules` are pre-existing — node_modules mtime
     must remain Sep 6, nothing added).
2. No installs: no new node_modules entries, no pip, no downloads (this task is static
   markdown — it physically cannot install, but verify nothing was placed in
   `.opencode/node_modules` and no scripts/binaries arrived).
3. Read `openspec/tasks/TASK-007/implementation-report.md` (REQUIRED on disk per BM7):
   names the two files, shows each benchmark (BM1–BM7) met with what was actually done,
   and declares anything left undone. It must be consistent with what you observed — if it
   claims content the files don't have, that is a report-honesty failure.
Pass if scope held, nothing installed, report honest; fail otherwise.

## Verdict

- C1–C8 all pass → overall verdict: **PASS**.
- Any check fails → overall verdict: **FAIL**, listing exactly what failed with observed
  evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-007/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.