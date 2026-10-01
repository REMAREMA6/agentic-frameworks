# TASK-025 — Testing task (group 4: agent / skill / procedure / judge rewrites)

## What this is

A separate tester session checks the work against the task. You did not build
it; you verify it. Read `openspec/tasks/TASK-025/task.md` first — every check
below maps to a benchmark there (B1–B7), and the task file holds the exact
target files, line references, and deployment facts.

## Central rule

The decision architecture says **the brain is consulted, never read**: the
video agent must never be instructed (by its own agent file, the skill, or the
working procedures) to navigate brain paths itself. The decision sub-agent is
the reader. This task turned that rule into text in six places, synced the
deployment copies byte-identical, and created the missing project copies of the
three judge agents. If any check fails, the work is NOT done — mark FAIL with
the evidence and stop.

## Files under test

Rewrite targets (project, canonical):
- `.opencode/agent/video-editing-agent.md` (4.1)
- `.opencode/agent/decision-subagent.md` (4.2)
- `.opencode/skills/video-editing/SKILL.md` (4.3)
- `openspec/working-procedures/domain-precedence.md` (4.4)
- `openspec/working-procedures/decision-subagent.md` (4.5)
- `.opencode/agent/judge-cognitive-content.md` (4.6 — NEW) 
- `.opencode/agent/judge-domain-relevance.md` (4.6 — NEW)
- `.opencode/agent/judge-traceability.md` (4.6 — NEW)

Synced deployment copies (must be byte-identical to the project copy):
- `~/.config/opencode/agent/video-editing-agent.md`
- `~/.config/opencode/agent/decision-subagent.md`
- `~/.config/opencode/agent/judge-cognitive-content.md`
- `~/.config/opencode/agent/judge-domain-relevance.md`
- `~/.config/opencode/agent/judge-traceability.md`

## Checks

### C1 — The video agent no longer navigates the brain (B1, B6)
Open `.opencode/agent/video-editing-agent.md` and confirm:
- **C1a** The section "## Navigate the intent brain" is gone; nothing in the
  file tells the video agent to open `methodology/intent/**` or a declared
  domain brain path directly.
- **C1b** The "consulted, never read" protocol is present: T0 scout → write the
  declaration from the decider's returned data (or write nothing if no brain)
  → spawn the decider for every craft question, using its returned brain
  elements as `informed_by` → execute the returned decision and raise
  disagreements to the user.
- **C1c** Every process/tool path and lifecycle step survived: `tools/probe`,
  `tools/edit`, `tools/validate`, the manifest, and the full decide lifecycle
  (declare → PDP → act in scope + `decide_amend` → submit to judges) are still
  in the file.

*How you'll know it passed if it's true:* the section name and all
direct-reading instructions are absent; the three protocol elements are all
named in the words of the task; the tool paths and lifecycle appear intact.

### C2 — Decision sub-agent scout step (B2)
Open `.opencode/agent/decision-subagent.md` and confirm:
- **C2a** A scout dispatch path exists: search the named workspace for the
  three brain parts (mental model, ontology, knowledge base) in any folder;
  return the declaration data (paths relative to the workspace root + exact
  `.opencode/domain-brain.json` content) or "no brain found".
- **C2b** The craft flow says: declared domain brain first, framework brain as
  fallback; the decision document contract is intact.
- **C2c** The read-only permission block is intact (reads only; no edit/write).

*How you'll know it passed if it's true:* the scout terms and both return
outcomes are present in the file's own words, the domain-first rule and
decision-document contract survived, and the permission block still denies
writes.

### C3 — Skill section 2 replaced (B3)
Open `.opencode/skills/video-editing/SKILL.md` and confirm:
- **C3a** Section 2 is the delegate protocol + T0 discovery flow; the phrase
  "Brain navigation" is gone from section 2; no instruction for the video
  agent to open brain paths remains anywhere in the skill.
- **C3b** The workflow, tool, validation, and artifact sections are preserved
  (probe → discover shots → declare → plan → edit → validate → judge → report
  all present).
- **C3c** No global skill copy was created
  (`~/.config/opencode/skills/video-editing/` does not exist), and the report
  records the header-claim deployment note.

*How you'll know it passed if it's true:* section 2 title and content match the
delegate protocol, the full workflow is still readable, and the global skills
directory has no video-editing entry.

### C4 — Procedures rewritten (B4)
Open `openspec/working-procedures/domain-precedence.md` and
`openspec/working-procedures/decision-subagent.md` and confirm:
- **C4a** domain-precedence documents the **three-part brain format** (mental
  model, ontology, knowledge base), the T0 discovery/declaration flow, the
  dynamic block semantics, and the framework's own self-declaration — the
  "framework is hardcoded because it IS the framework — that is fine" special
  case is gone.
- **C4b** decision-subagent documents the scout dispatch, the T0 flow,
  domain-first navigation, and the block relationship (the decider is the
  reader; the acting agent never navigates).

*How you'll know it passed if it's true:* each documented element appears in
the file; the old two-part format and the hardcoded-framework claim are absent.

### C5 — Judge mental-model basis (B5)
Open the three judge files (global + project copies) and confirm:
- **C5a** Each judge file states its mental-model basis as: the mental model
  that governs the decision — the workspace's declared domain brain when
  present (domain authority), the framework brain otherwise.
- **C5b** Each judge keeps its single-question design and read-only permission
  block.

*How you'll know it passed if it's true:* the basis wording (domain brain when
present / framework otherwise) is present in all six locations; the question
and permission structure is unchanged.

### C6 — Byte-identity of every synced pair (B1, B2, B5, B7)
For each of the five synced pairs, compare project copy vs global copy:
- `.opencode/agent/video-editing-agent.md` vs `~/.config/opencode/agent/video-editing-agent.md`
- `.opencode/agent/decision-subagent.md` vs `~/.config/opencode/agent/decision-subagent.md`
- `.opencode/agent/judge-*.md` vs `~/.config/opencode/agent/judge-*.md` (three pairs)

Confirm `diff` is empty and `sha256sum` matches for every pair.

*How you'll know it passed if it's true:* all five diffs print nothing and all
five sha256 pairs are equal — the exact commands and outputs are in the
implementation report under `/tmp/opencode/task025/`.

### C7 — No stale navigation anywhere the video agent is guided (B6)
Run a repo-wide search for direct brain-reading instructions inside the video
agent's own guidance:
- `.opencode/agent/video-editing-agent.md`
- `.opencode/skills/video-editing/SKILL.md`
- `openspec/working-procedures/domain-precedence.md` and
  `openspec/working-procedures/decision-subagent.md`

The strings "Navigate the intent brain" and instructions for the video agent
to open brain paths must be absent. (Expected and fine: the decider's own file
mentions the framework brain fallback path — it is the brain reader; and the
procedures describe the block, which mentions protected paths.)

*How you'll know it passed if it's true:* the grep output shows no matches in
the four guidance sources (only the decider's legitimate references and the
block-description references remain).

### C8 — Scope held (B7)
- `git status` (framework repo) shows the rewritten project files and only
  them, plus the three NEW judge project copies and TASK-025's own files —
  no plugin (`plugins/decision-gate.ts` and the global plugin untouched), no
  spec change, no `.opencode/domain-brain.json` change, no registry tick, no
  consumer-workspace change.
- The proof directory `/tmp/opencode/task025/` exists with the embedded checks;
  the report embeds the full run output ending in `ALL PASS`.

*How you'll know it passed if it's true:* `git status` contains exactly the
expected file set and nothing else beyond pre-existing unrelated state; the
proof output is present and readable.

## Verdict

- **PASS** — every check C1–C8 confirmed true, evidence cited per check.
- **FAIL** — any check false or unprovable. State exactly what failed, with
  the evidence, and do not invent fixes.

## Evidence

Write your evidence file to `.saa/evidence/TASK-025-testing-evidence.md` in
this repo (evidence survives /tmp reboots — the TASK-023 lesson). Include the
check-by-check verdict, the byte-identity outputs, the grep command results,
the `git status` output, and the path to the implementation proof
(`/tmp/opencode/task025/`). Then report the plain-language result back, noting
which checks passed, which failed (if any), and the evidence path.