# TASK-001 — Testing: manifest + framework layer (the container)

You are the tester for TASK-001. You did NOT build this task. Verify the work independently
against the benchmarks below and the implementation report if one was provided. For every
check, run it yourself and record what you observed, then Pass/Fail. Do not trust the
implementer's word — the file system is the evidence.

Context you need: this repo is a **video editing methodology framework**. TASK-001 built the
container: the `methodology/` workspace skeleton, the manifest (front door), and the
framework layer documents (skeleton, editing-core, artifacts). The intent layer
(`methodology/intent/`) contains only placeholder stubs in its three sub-containers
(`knowledge-base/`, `ontology/`, `mental-model/`) — that is expected, not a failure. The
tool-skill layer (`methodology/tool-skill/`) holds at most a stub. Later tasks fill them.

## Checks

Run every check in the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Record observations and Pass/Fail for each.

### C1 — Workspace skeleton exists (BM1)
- Verify `methodology/manifest.md` exists on disk.
- Verify the folders `methodology/framework/validation/`, `methodology/intent/knowledge-base/`,
  `methodology/intent/ontology/`, `methodology/intent/mental-model/`,
  `methodology/tool-skill/` exist on disk.
- Pass if all exist; fail if any is missing.

### C2 — Front door readable (BM2)
Open `methodology/manifest.md` and read it cold (as if you had never seen this repo).
From that file alone you must be able to answer:
- What is this framework, and why does it exist? (purpose)
- When does it apply, and when does it not? (scope)
- What are the three layers, and what is each for?
- What is the intent brain (knowledge base + ontology + mental model) and in which order
  does an agent navigate it?
- What does "the agent is the framework, the LLM is the intent" mean, and how does an agent
  operate inside the framework?
Pass if all five answers are present and understandable; fail if any is missing or vague.

### C3 — Six parts present and traceable (BM3)
Open `methodology/framework/skeleton.md`. Verify:
- All six parts are present and named: Principles, Building blocks, Rules, Process,
  Artifacts, Validation.
- Each part references at least one construction material that shaped it (expected sources:
  Gregor & Jones "Anatomy of a Design Theory", Uschold & King ontology methodology,
  HowToFramework's steps, OpenSpec as a working specimen — at least the major parts must
  carry such references).
- A construction/evaluation record exists somewhere in the skeleton (or documented in the
  report) describing how the framework was built from the construction materials and how it
  was evaluated against them.
Pass only if all three hold.

### C4 — Rules are mechanical-only in principle (part of C3's Rules part)
In `skeleton.md`, the Rules part must describe TWO kinds of rules:
- deterministic mechanical invariants (the only enforced rules), and
- craft guidance that lives exclusively in the intent layer and never gates.
The skeleton must NOT itself list craft rules (pacing numbers, "always do X" editing
commands). Pass if it states the two-kinds model and contains no craft rule of its own; fail
otherwise.

### C5 — Vocabulary-only editing-core (BM4)
Open `methodology/framework/editing-core.md`. Verify:
- It defines the building blocks (shot, beat, sequence) in plain words.
- It describes the process lifecycle (plan → assemble → validate → iterate) with a
  one-line description of each stage.
- It contains NO craft guidance, NO pacing numbers (e.g. no "X frames", "X seconds is the
  ideal shot length"), NO "do X, do Y" instruction lists, NO ffmpeg (`ffmpeg`, `-ss`,
  `-to`, `-vf`) or Remotion (`npx remotion`, `RemotionRoot`) syntax.
Run a grep over the file for suspicious terms (e.g. `ffmpeg`, `remotion`, `npx`, `fps`,
`second`, `frame`, `cut to`, `always`). A hit on a legit vocabulary word in a definition
(e.g. "a cut between shots" as a definition of cut) is fine; a hit that is a rule, number,
or command is a fail. Pass only if vocabulary-only holds.

### C6 — Artifact templates exist (BM5)
Open `methodology/framework/artifacts.md`. Verify it contains:
- an **edit plan** template with fields for: what was built; which intent-brain elements
  informed each decision (mental-model pattern, ontology concept, or knowledge-base
  material); which technique was used and why; sacrifices made;
- a **validation report** template with per-check observed-value and pass/fail fields and a
  verdict.
Pass if both templates are present with those fields; fail otherwise.

### C7 — Layer separation holds (BM6)
Run a grep across the `methodology/framework/` directory (all files) for:
- craft vocabulary: `J-cut`, `pace`, `rhythm`, `montage`, `cut on action`, `match cut`
- tool syntax: `ffmpeg -`, `npx remotion`, `-vf `, `-ss `
Allowed: references like "the intent layer houses rhythm material" (a pointer, not advice),
and mentions inside the construction record citing public sources by name. What must be
absent: any advice, rule, or command using these terms.
Pass if no forbidden advice/syntax content is found; fail otherwise.

### C8 — Scope discipline (implied by C1–C7)
Verify the implementer did NOT do later tasks prematurely:
- `methodology/intent/` holds at most stub/placeholder content in its three sub-containers
  (no captured craft materials, no ontology, no mental model).
- `methodology/tool-skill/` holds at most stub/placeholder content (no ffmpeg/Remotion
  references captured).
- `tools/` does NOT exist yet with probe/edit/validate implementations (a `tools/` folder
  may exist as an empty placeholder directory, but no executable tool implementations).
- `.opencode/agent/video-editing-agent.md` and `.opencode/skills/video-editing/` do NOT
  exist yet (that is a later task).
Pass if scope held; fail if later-task content was already built. (If some later content
exists, record it — it may be a genuine error or an intentional change; the verdict can
still pass with a note, but scope breach must be visible.)

## Verdict

After all checks:
- If C1–C7 all pass (C8 pass or noted with no breakage), overall verdict: **PASS**.
- If any of C1–C7 fail, overall verdict: **FAIL** and list exactly what failed, with
  observed evidence, so the implementer can fix it.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-001/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.