# TASK-019 Testing Report — Decision sub-agent: absorb the thinking/checking out of the acting agent

Independent tester session. Did NOT build TASK-019; verified from files and evidence only.
Evidence log: `.saa/evidence/TASK-019-testing-evidence.md`.

## Verdict: ALL C1–C7 PASS — the change matches the task

### C1 — The decision sub-agent exists and is read-only — PASS
- `.opencode/agent/decision-subagent.md` exists (87 lines, untracked, created by this task).
- Frontmatter `permission:` block spells all three denies exactly (lines 4–7): `edit: deny`, `bash: deny`, `write: deny`. This is the exact profile `agentPermissionEditCapable` returns false for — the gate classifies it read-only. `mode: subagent`.
- Body states its job (lines 14–17, 34–64): consult the intent brain in order (mental model → ontology → knowledge base, lines 34–46), reason to a decision, return a decision document; "Never" (lines 70–80): never edit, write, run media tools, declare decisions, act, or guess.

### C2 — The acting agent stops thinking itself — PASS
`git diff HEAD -- .opencode/agent/video-editing-agent.md` shows the process section now says:
- Plan (lines 44–47): "Craft judgment here is **consulted, not done**: you consult the decision sub-agent with the observation and the question, and use its returned decision document to shape the edit plan."
- New block (lines 71–75): "Craft judgment is consulted, not done … Before declaring a decision, and again at Plan, you consult the **decision sub-agent** … The lifecycle stays yours — the sub-agent feeds it, it does not replace it."
- Declare (lines 79–81): informed_by entries are "the brain citations your decision sub-agent returned in its decision document — you do not invent them yourself."
- New rule (lines 115–120): "**You execute the returned decision; you do not re-derive it.** … disagreement … is raised to the user, not silently overridden."
- Lifecycle intact: the full declare → PDP → act (with P-8 amendments) → judges → user-ruling loop is unchanged (lines 64–113); the 6-step operation flow (Probe…Iterate) unchanged.

### C3 — The skill routes judgment through the sub-agent, process-only — PASS
`git diff HEAD -- .opencode/skills/video-editing/SKILL.md` (17 insertions, 4 deletions, +13) is wiring-only:
- Overview **Plan** bullet: craft judgment "consulted from the read-only decision sub-agent, not reasoned out here."
- Workflow step 3 (**Declare**): "**Consult, don't decide:** before declaring, and again at Plan, obtain the craft judgment from the read-only **decision sub-agent** … use the brain elements it cites as the declaration's `informed_by` … You execute the returned decision; you do not re-derive craft judgment yourself."
- Workflow step 4 (**Plan**): craft judgment "comes from the decision sub-agent (consulted at the declare step, above) — not from reasoning the edit out yourself."
- No craft rules / "do X / do Y" content added; the skill's no-craft-rule line-30 rule is preserved. File names the sub-agent (absolute path).

### C4 — The operational rules exist — PASS
`openspec/working-procedures/decision-subagent.md` (84 lines) contains all five items in plain words:
1. **When to consult** (lines 17–27): before every declaration; at Plan; whenever the agent catches itself about to reason on craft.
2. **What to send** (lines 29–41): the observation and the question, nothing else (just-in-time; sub-agent navigates the brain itself).
3. **What comes back** (lines 43–53): the decision document — plain-words decision + named/cited brain elements for `informed_by` + contradictions.
4. **The executing-agent rule** (lines 55–61): execute the returned decision; no re-deriving; disagreement raised to the user, never silently overridden.
5. **The worklog rationale** (lines 63–76): verification/consultation lifetimes move into the read-only sub-agent's session — acting work log holds execution entries (dec-007 50/71 bash, dec-008 76/88, `decide_compare` flags, forced amendments).

### C5 — The executed proof is real, not fictional — PASS
- Implementation report names a real consult run; the returned decision document is saved at `/tmp/opencode/task019/decision-document-dec013.txt` (30 lines, real dispatch dated 2026-09-17).
- Observation facts cross-check against `/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json`:
  - source 247.0–249.0 ✓ (doc line 9; dec-013 scope "source 247.0-249.0")
  - 3 faces at the scream ✓ (doc line 8 "exactly three freeze-zoom beats, one per face"; dec-013 scope "FREEZE ZOOMS on the 3 faces")
  - rejected v6: blended color+replay ✓ (doc lines 5, 8 — "hard cut…no blend in, no blend out"; dec-013 reason "color+replay blended instead of direct switching")
  - lingering zoom ✓ (doc lines 10, 19 — "no lingering zoom"; dec-013 reason "clip sat in a lingering zoom state which is not allowed")
  - unnoticeable ramp ✓ (doc lines 5, 10 — "ramped a zoom instead of punching it"; dec-013 reason "continuous ramp zoom is unnoticeable")
- The decision derives from that observation: three discrete freeze-zoom beats (screamer / "Who's screaming?" / third face) with hard cuts, own boom + purpose, zoom reset to 1.0; replay at 0.75x with saturate→0.35 gray hard step confined to the replay node, no zoom, 'REPLAY' badge; drop the ramp; validate = finish line. Not a generic essay.
- Brain citations are real and located (spot-verified by tester):
  - P001, P002 → `mental-model/priorities.md:11,20` ✓ (exact pattern names at those lines)
  - V002, V003 → `mental-model/validation-thinking.md:19,27` ✓
  - TC001, TC002, TC004, TC005 → `mental-model/technique-choice.md:11,20,38,47` ✓
  - T001 → `mental-model/tradeoffs.md:11` ✓
  - Ontology concepts → `ontology/concepts.md:78,84,86,87,88` + `hierarchy.md:59–81` ✓ (Freeze frame, Speed ramping/slow motion, Effects/filters/VFX, Color grading, Sound design all present in the techniques table)
  - `knowledge-base/techniques/filmlifestyle-techniques.md:59,65–69,73–77,81–89` ✓ (effects discipline "less is more"/clutter at 59, slow-motion-mood at 65–69, sound design at 73–77, text + color grading at 81–89), and `knowledge-base/murch-rule-of-six.md:16,26` ✓ (emotion top of the six criteria, practical side)

### C6 — Scope stayed where the task said — PASS
`git status --short` shows exactly the scoped set:
- `M .opencode/agent/video-editing-agent.md`
- `M .opencode/skills/video-editing/SKILL.md`
- `?? .opencode/agent/decision-subagent.md`
- `?? openspec/working-procedures/decision-subagent.md`
- `?? openspec/tasks/TASK-019/`
- `?? framework-repomix-nokb.txt` (pre-existing untracked, unrelated)
- Decision-gate plugin untouched in the repo (absent from `git status`; last repo change was commit 545b720) and in the mirror (`~/.config/opencode/plugins/decision-gate.ts` mtime Sep 13 23:49 — before this task).
- No spec, ontology, mental model, tool, built artifact from earlier tasks, or other working procedure changed.
- Registry entry `DECISION SUB-AGENT` at `openspec/tasks-registry.md:146` is still `- [ ]` UNCHECKED — this task does not tick it.

### C7 — Plain language — PASS
All four new/changed files read as if explaining to a smart newcomer: the agent file ("reader and a reasoner only, never a doer"), the procedure (five operational sections, no jargon loops), the agent/skill additions ("Consult, don't decide", "You execute the returned decision; you do not re-derive it"). Framework terms are used correctly throughout: declare / PDP / act / evaluate / close; mental model / ontology / knowledge base; informed_by.

## Notes for the owner (non-failing)
- N1: Minor citation pinning — decision doc line 27 attributes the "Context–Purpose–Continuity effects gate" to filmlifestyle-techniques.md:59. The named C-P-C gate actually lives in the mental model (TC005, technique-choice.md:47), which is correctly cited at doc line 21. filmlifestyle:59 is real and on-topic (effects restraint: "less is more… overusing effects can clutter"), and line 61 is the "effects in service of story" statement — the citation is real but the named-gate attribution to that exact line is loose. Does not affect the verdict.
- N2: The proof dispatch was run against the agent definition's exact prompt + the agent file (per the implementation report's open items) because a new file-based agent becomes resolvable as a `task` subagent type only after opencode reloads its config. The returned document is real output of that dispatch.
- N3: The registry must stay UNCHECKED until the Architect's moment three confirms and ticks it.

## Files used as evidence
- `.opencode/agent/decision-subagent.md` (lines 1–87)
- `.opencode/agent/video-editing-agent.md` (lines 35–142; diff HEAD 25 lines)
- `.opencode/skills/video-editing/SKILL.md` (diff HEAD, +17/−4)
- `openspec/working-procedures/decision-subagent.md` (lines 1–84)
- `openspec/tasks/TASK-019/implementation-report.md` (lines 1–144)
- `/tmp/opencode/task019/decision-document-dec013.txt` (lines 1–30)
- `/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json` (lines 1–89)
- `methodology/intent/mental-model/{priorities,validation-thinking,technique-choice,tradeoffs}.md` (cited lines)
- `methodology/intent/ontology/{concepts,hierarchy}.md` (cited lines)
- `methodology/intent/knowledge-base/{murch-rule-of-six.md}`, `methodology/intent/knowledge-base/techniques/filmlifestyle-techniques.md`
- `openspec/tasks-registry.md` (line 146)
- `git status --short`, `git diff HEAD --stat`, `git log --oneline -8`