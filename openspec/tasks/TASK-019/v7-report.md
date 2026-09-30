# TASK-019 v7 — report

**Date:** 2026-09-28
**Authority:** `/home/lordwhitefire/Downloads/documentation-framework-review.md` §4.4, §4.5, §9A rulings 16–21
**Build brief:** `openspec/tasks/TASK-019/task.md` (v7 section)
**Sealed predecessor:** `openspec/tasks/TASK-019/report.md` — not modified.

---

## What v7 was

Three parts, in the order the owner set them:

1. **De-target the three helper judge files.** Each keeps its checker and its one-question scope.
   None may name a specific mental model, document section, workspace, framework, or agent.
2. **Dismantle the video framework into skills.** The flow lives in skills the agent reads; the
   two states become two skills; scripts are called by name; convert never delete, and a ledger
   accounts for every piece of the old flow.
3. **Stop `decision-gate.ts` running by itself.** No state machine, no phase advancing, no
   prose-derived capability exemption. Keep the deterministic checks.

Done means four things: no agent file names its target; a judge works on a non-video target with
zero edit to the judge file; the flow survives in skills with nothing lost; no code connects
agents or moves them between states.

---

## Part 1 — the three judges

All three were rewritten. What was removed: the "belongs to the video editing framework"
framing, the `FOR THE JUDGE` / `FOR THE VIDEO AGENT` section labels, the decision-document
reference, the Decision-agent reference, the gate reference, and the `artifact_writer: true`
frontmatter marker. What was kept: the checker, the single question, the PASS/FAIL conditions
including the explicit "empty or absent input is a FAIL" clause, the verdict artifact, and the
permissions.

| Judge | md5 (global == video mirror) | Checker kept |
|---|---|---|
| `judge-traceability` | `c70ecccc10ebcf1c70daeac5edf7a3a9` | yes |
| `judge-cognitive-content` | `f0ad35c56f5cd023f0e61f642412d140` | yes |
| `judge-domain-relevance` | `9182778eedbe5c1aad555468d9721edd` | yes |

De-targeting scan across all three — every count zero:

```
video 0 · FOR THE JUDGE 0 · FOR THE VIDEO AGENT 0 · decision doc 0 · decision-subagent 0
decision-gate 0 · gate 0 · artifact_writer 0 · mental model 0 · mental-model 0 · brain 0 · ontology 0
```

The only surviving occurrence of the word `workspace` is the generic output placeholder
`<workspace>/.opencode/artifacts/<check-id>/judge-<name>.md` — a placeholder, not a named
workspace.

**Decision agent:** confirmed generic and left untouched. md5
`44e349d5b91923b328a3f750e57ca80b` — identical before and after v7. `mode: all`, no named
framework, workspace, agent, model, or path.

**Mirror note, carried forward from the prior phase:** the three judges are mirrored into the
video framework's `.opencode/agent/` and are byte-identical to the global copies. The Decision
agent has **no** video-framework mirror. The owner's earlier ruling was to record that gap and
not build the mirror, and v7 says change nothing about the Decision agent, so the gap stands as
recorded. Building it is a separate decision, not a v7 deliverable.

---

## Part 2 — the flow, converted to skills

Fourteen new skills. Nothing was deleted; all 16 source documents remain on disk.

| Source | Lines | Converted into |
|---|---|---|
| `methodology/framework/skeleton.md` | 320 | `framework-principles` |
| `methodology/framework/editing-core.md` | 81 | `editing-vocabulary` |
| `methodology/framework/artifacts.md` | 180 | `edit-artifacts` |
| `methodology/framework/validation/invariants.md` | 106 | `edit-validation` |
| `methodology/framework/validation/rules.toml` | 50 | `edit-validation` |
| `methodology/framework/validation/README.md` | 153 | `edit-validation` |
| `openspec/working-procedures/decision-subagent.md` | 129 | `decision-consultation` |
| `openspec/working-procedures/domain-precedence.md` | 115 | `brain-precedence` |
| `openspec/working-procedures/mental-model-refinement.md` | 36 | `mental-model-refinement` |
| `openspec/working-procedures/route-file.md` | 81 | `route-file` |
| `openspec/working-procedures/templates/route-file.md` | 55 | `route-file` (resource) |
| `openspec/working-procedures/tiny-chunk-delegation.md` | 184 | `chunk-delegation` |
| `openspec/working-procedures/templates/checkpoint-50.md` | 47 | `chunk-delegation` (Step 2.5) |
| `openspec/working-procedures/web-fetching.md` | 106 | `web-fetching` |
| `openspec/working-procedures/nvidia-vision-ocr.md` | 89 | `pdf-ocr` |
| `openspec/working-procedures/workspace-entry-file.md` | 60 | `entry-file` (pre-existing) |
| `openspec/working-procedures/cbr-error-learning.md` | **missing** | `error-escalation` — see open items |
| `plugins/checkpoint-50.ts` | 145 | `chunk-delegation` (knowledge) + trigger disabled |

New skills: `video-work-flow` (109), `standard-work-flow` (70), `editing-vocabulary` (53),
`edit-artifacts` (49), `edit-validation` (69), `framework-principles` (70),
`decision-consultation` (84), `brain-precedence` (63), `route-file` (69),
`chunk-delegation` (71, plus the five hardening rules recovered verbatim), `web-fetching` (53),
`pdf-ocr` (55), `mental-model-refinement` (47), `error-escalation` (64).

**The two states became two skills** per §4.5:

- `video-work-flow` — work in the video workspace: probe → declare → consult the Decision agent
  → walk the chunks → edit → validate → three judges → user decides.
- `standard-work-flow` — work in any other workspace: no decision agent, no mental model, and
  no Decision agent. Probe → declare → walk → edit → validate → three judges → user decides.

**Scripts stay scripts and are called by name**, never inlined: `tools/probe` (154 lines),
`tools/edit` (425), `tools/validate` (330). All three executable, all at the real root.

All 24 skills under `.opencode/skills/` have parseable frontmatter with `name` + `description`.

### The five hardening rules

`chunk-delegation` initially lost these when the procedure was compressed. They were recovered
verbatim, because each one closes a specific known leak: index with a search primitive and never a
full-file open; never trust a stale line number; a prose budget is a request, not a cap; strict
veto — uncertainty means leave it unprocessed rather than widen the read; estimate before you
dispatch.

---

## Part 3 — `decision-gate.ts` reduced to a pass/fail tool

**1,035 lines → 260 lines.**

| Copy | Path | Status |
|---|---|---|
| **Live** | `/home/lordwhitefire/.config/opencode/plugins/decision-gate.ts` | loaded by `opencode.jsonc:26` |
| **Twin** | `/home/lordwhitefire/agentic-frameworks/decision/plugins/decision-gate.ts` | byte-identical, md5 `e76d32ec4d18013aa0e4dc730ae1c2e1` |

Removed, each with its reason recorded in the file header:

1. **The phase state machine** — `idle | decision_declared | acting | evaluating | closed`, the
   non-editing chore track, and every transition. Ruling 16: no phase machine moves an agent
   from one state to the next.
2. **Capability classification by substring-scanning an agent's own description for
   `artifact_writer: true`.** Ruling 18: an agent must not grant itself an exemption by
   describing itself. This hole was already live — three judge files carried the phrase in their
   descriptions. The capability it fed is gone, so there is nothing left to exempt from. The
   de-targeting in Part 1 and this removal are the same defect seen from two sides.
3. **The required labelled section** before the tool would work. Ruling 16: the tool answers the
   question it is asked; it does not insist the question was written down a particular way first.
4. **The D7 spawn gate** and the phase gate on edit-capable calls — both existed only to
   enforce the state machine.
5. **The automatic work-log writer** on `tool.execute.after`. Ruling 17: no tool runs unless the
   agent asked. A work log records what the agent chose to do.

**Kept — the capability, not the control** (ruling 17, §4.4 "even if something is
deterministic, keep the code"). Two pure functions, each answering one question:

- `declaration_check` — required fields present and non-empty, and every `informed_by` citation
  resolves to a real brain element.
- `scope_check` — every edit-changing call in the work log is covered by the scope in force when
  it ran, resolved by timestamp so pre-amendment work is judged against the scope that governed
  it.

The complete public surface of the live gate is those two tools. `tsc --noEmit --strict` exits 0.

Two skills were written to carry these: `declaration-check` and `scope-check`, both stating that
a PASS is information and not permission, and that a FAIL names a problem without blocking.

### `checkpoint-50.ts` — found, ruled on, disabled

This plugin was live (`opencode.jsonc:27`) and violated done-condition 4 on three counts: it ran
itself on four hooks, it matched one hardcoded agent name (`video-editing-agent`), and the
instruction it injected told the agent to **stop editing and wait for a user decision** — code,
not the agent, deciding when it stops. It also pointed at two paths that do not exist
(`/home/lordwhitefire/video-editing-methodology-framework/...`).

Raised with the owner; the ruling was **convert and disable the trigger**. The procedure was
never in the plugin — it was a pointer, and that pointer is now `chunk-delegation` Step 2.5 plus
`error-escalation`. The 50% threshold is a trigger hint, not knowledge: an agent that has read
the skill judges the moment for itself, and nothing needs to watch the token count.

Both file copies remain on disk with a `SUPERSEDED — DO NOT RE-ENABLE` header explaining why,
byte-identical at md5 `952f38618b94ce14ac26a8cc62194895`. Converted, not deleted.

### Live config

`opencode.jsonc` — two fixes, both approved:

- skills path `:17` pointed at the dead root `/home/lordwhitefire/video-editing-methodology-framework/...`.
  Now points at `/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/.opencode/skills`,
  which exposes all 24 skills.
- `checkpoint-50.ts` removed from the plugin list.

All six remaining plugins and both skill roots resolve; the file parses as valid JSONC.

---

## Proof

### Proof 1 — a judge works on a non-video target, with zero edit to the judge

Built a product-management fixture in a throwaway workspace: a decision on **pricing tiers for an
analytics product**, with a two-item basis (`B-1` discounting requires a named approver;
`B-2` tiers come from the published table). Nothing to do with video editing.

Ran `judge-traceability` against it. Result:

- **Verdict: PASS**, citing **B-1** and **B-2**, with each work element traced to the specific
  basis clause and a check that the clause actually says it.
- Verdict artifact written by the judge itself to
  `<workspace>/.opencode/artifacts/PM-2026-09-28/judge-traceability.verdict.md`.
- Judge md5 **before** `c70ecccc10ebcf1c70daeac5edf7a3a9` → **after** `c70ecccc10ebcf1c70daeac5edf7a3a9`.
  Unchanged. The global copy and the video mirror still match.

The judge also declined to answer questions that were not its own — it explicitly deferred the
veracity question about the tier count to a different question. One question, one verdict.

### Proof 2 — no code connects agents or moves them between states

Scanned all **six** live plugins — not just the gate — for four things:

| Check | Result |
|---|---|
| hooks that run without the agent asking (`event`, `chat.params`, `chat.message`, `experimental.chat.system.transform`, `tool.execute.before/after`) | **0** |
| code naming a specific agent (`video-editing-agent`, `judge-*`, `decision-subagent`, `cbr-subagent`) | **0** |
| code that spawns or prompts another agent, or advances a state (`session.prompt`, `agent: "…"`, `pushTransition`, `advanceState`, `nextPhase`) | **0** |
| code that tells an agent to stop or wait for the user | **0** |

Every remaining mention of a phase word in `decision-gate.ts` is inside the header comment
recording what was removed. No executable path touches any of the four categories.

### Proof 3 — the flow survives in skills, nothing lost

16 source documents → 14 new skills + 1 pre-existing skill, all sources still on disk. One
source was already missing before v7 (`cbr-error-learning.md`, see open items). The five
hardening rules and both templates are carried. Ledger table above.

### Proof 4 — the mental model, knowledge base, case bank and register are untouched

The video repo's `git status` shows `M` on `openspec/tasks-registry.md`, the
`methodology/intent/mental-model/*` files, and `.saa/methodology-registry/registry.yaml`. **These
are pre-existing uncommitted changes, not v7 edits.** Their mtimes are 2026-09-23 to 2026-09-26;
v7 writes are all 2026-09-28:

```
openspec/tasks-registry.md                    mtime 2026-09-25 05:40:39
methodology/intent/mental-model/index.md      mtime 2026-09-26 10:57:35
methodology/intent/knowledge-base/index.md    mtime 2026-09-23 19:28:43
.saa/methodology-registry/registry.yaml       mtime 2026-09-25 07:46:55
--- v7 writes, for contrast ---
.opencode/skills/framework-principles/SKILL.md  mtime 2026-09-28 11:15:07
plugins/checkpoint-50.ts                        mtime 2026-09-28 11:28:09
```

No mental model, knowledge base, ontology, case bank, spec, or registry file was written in v7.

---

## Found, not fixed

1. **`openspec/working-procedures/cbr-error-learning.md` is missing from disk.** It was already
   gone before v7. The escalation *ladder* survives in `error-escalation` — 1st research, 2nd
   read-only lookup, 3rd raise to owner, and the record-a-case rules — but the **weighted
   similarity algorithm** and the **case-file format** have no readable home. τ = 0.5 is recorded
   without its scoring function. This is real knowledge loss, inherited not caused. The global
   `cbr-subagent` agent is the declared owner of the format; recovering it is its task.
2. **`video-editing-agent.md` still names `decision-subagent`.** The owner had marked this file
   named-not-touched in the prior phase, and v7 Part 1 scopes target removal to the helpers. It
   is a genuine tension with the broad reading of done-condition 1 and it is **left as-is on
   purpose**, not overlooked. One line to change if the owner wants the broad reading.
3. **The existing `video-editing` skill still carries the dead absolute root** in its paths. The
   new skills use the real root. Reconciling the old skill's body against the new flow was not
   completed — the new skills supersede its flow content, but the old file was not rewritten to
   say so.
4. **`standard-work-flow` may be internally inconsistent.** It requires all three judges to PASS,
   and it supplies no mental model and no basis, while the judges' own rule is that an absent basis
   is a FAIL. Under a strict reading the standard flow can never pass. This needs an owner ruling:
   either the standard flow supplies a different kind of basis, or the judges' absent-input rule
   is scoped to the video flow. **Not silently patched** — either fix changes what a judge means.
5. **Six `openspec-*` skills exist in two roots** (the workspace root and the video framework's
   `.opencode/skills/`). The copies are byte-identical, so the duplicate name is harmless, but it
   is a latent collision if the copies ever diverge.
6. **The old video `decision-gate.ts` copies were already deleted** from the video repo working
   tree in the prior phase (`plugins/` and `openspec/plugins/`), so they could not be converted in
   place. Their knowledge survives in the rewritten live gate and in `declaration-check` /
   `scope-check`.

---

## What is now true

An agent working in the video framework reads a skill, calls `tools/probe` or `tools/validate` or
`declaration_check` or `scope_check` by name, consults a named agent or does not, and decides the
next step itself. The code answers pass or fail and nothing else. No process runs unless asked,
no code holds a state, no code names an agent, and the same judge that once only knew about video
judges pricing decisions — and did so without being edited to.

---

# Appendix — the closing rulings (A–D), 2026-09-28

*Appended, not rewritten. Everything above is the record as it stood when the closing rulings
arrived. Where a later ruling overrules something above, the ruling wins and the change is named
here rather than edited in silently.*

The four rulings answered the two items I had stopped on, and they answered each other. All four
are in `task.md` under "The closing rulings" and in the plan's §9A rulings 22–25.

## A — the paradox dissolves: the basis is the declaration

I had reported the standard flow as a contradiction and stopped rather than pick a fix. The
ruling is that **the declaration *is* the basis** for work that has no model, and my skill was
never handing it over.

- **Before:** `standard-work-flow/SKILL.md:45-47` said a judge "handed no basis answers on the
  declaration it was given, **or FAILs for want of one**." That left the judges to improvise, and
  the flow required three PASSes it never enabled. The judges were never wrong.
- **After:** §3 is now "Hand the judges the declaration as their basis", and the skill says
  plainly: *"this is your basis"* — with the scope, goal and reason given as the specific lines.
  The old fallback sentence is gone.
- **The model stays out.** All ten remaining mentions of "model" in that skill are negations or
  scoping. Putting a model in the random flow would be a fail, not a fix: the model does not
  judge a random task, which is exactly why no decision agent is consulted for one.
- **The judges were not touched.** `judge-traceability.md:36` already read "the basis — what the
  work is to be checked against, **as the caller supplied it**", which is why a declaration
  qualifies without any edit. A declaration is not a lesser fallback; it is the correct basis
  for work that has no model. That is precisely why the same three judges are reusable.

## B — no agent file names another agent

> No agent file names another agent — nobody, any file. A skill may name a specific agent;
> that is the mechanism, not a leak.

`video-editing-agent.md` carried three wirings by name. All three were already carried by a
skill, so nothing was deleted — the names moved to where the ruling says they belong:

| Was in the agent file | Now |
|---|---|
| `decision-subagent` (line 88) | `decision-consultation` skill |
| the three judges (lines 143–144) | `video-work-flow` skill |
| `cbr-subagent` + its path (lines 199–200) | `error-escalation` skill |

Verified before cutting, so no wiring was lost: `decision-consultation` names the Decision
agent (2 mentions), `error-escalation` names the CBR agent (1), `video-work-flow` names all
three judges (2 each). Global and mirror byte-identical at `b9936fcf11cb2bd36808dd5626d643b8`.

**Self-reference is not a violation.** An agent's `name:` field and its own verdict-artifact path
are the agent saying who it is. The rule is that it names *nobody else*.

**Found, not fixed:** `mental-model-agent.md:53-55` names all three judges to gate its own
output. Same defect, same class, **second instance** — and outside the scope I was given, which
was the video agent. Named here with file and line rather than silently fixed, because the fix
means moving a gate into a skill that does not yet exist for that agent.

## C — a mental model belongs to the work, and the agent carries it

The correction that mattered most, and the one I nearly got wrong again. A model **lives** in a
workspace, but an agent **carries its own workspace's model into every workspace it enters**.
It is not set aside on arrival: *without the carried model the agent is an empty file with
tools* — no thinking pattern behind the calls. An expert does not walk into a new room with an
empty head.

So when the video editor works in Shorts Studio there are **two** models, and **both are
consulted**:

| | Governs | Rank |
|---|---|---|
| the model the agent carries | how **the agent** thinks and decides | outranked on a clash |
| the model of the workspace being worked in | how things work in **that workspace** | **wins** |

**This corrected a real defect I had introduced.** I had built `brain-precedence` on a *fallback*
model:

- `brain-precedence/SKILL.md:15-16` — "the domain brain — the authority, **when one is
  declared**. **Failing that, the framework brain.**"
- `brain-precedence/SKILL.md:18-19` — "The domain brain **fills gaps**; the framework brain
  **fills the rest.**"

That made the agent's own model *inert unless the working workspace had none* — the opposite of
the ruling, and it would have let a video editor arrive in Shorts Studio with an empty head. The
same fallback shape also sat in `video-editing/SKILL.md:88` ("or, failing that, the framework
brain"), `:116` ("navigates the domain brain first when one exists") and `:286` ("the framework
brain otherwise"). All four rewritten; "fills gaps / fills the rest" is gone, and the terms are
now *the model the agent carries* and *the model of the workspace being worked in*.

The reader rule is unchanged: the agent reads **neither** model. The Decision agent consults both
and returns the answer.

## D — the contractor rule, and the dependency direction

> A skill or tool that uses them belongs to the workspace doing the work, not to the Decision
> agent's workspace.

**Question (a): does anything in `agentic-frameworks/decision/` serve the video framework?**

**Yes — one thing, and it was in code, not prose.** The live gate carried a literal absolute
path into the video framework's brain:

```
plugins/decision-gate.ts:52
  "/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/methodology/intent"
```

A global tool silently depending on one framework's model directory: the same defect as the
judge hardcode, one layer further down, in a file where it is easiest to miss. **Fixed** — the
constant is gone, replaced by `brainRoots()`, which resolves from the workspace in this order:
`brain_roots` on the call → `SAA_BRAIN_ROOTS` env → `.opencode/domain-brain.json` at the working
directory → `intent/` and `methodology/intent/` relative to it. An empty result is a legitimate
answer: citations report unresolved rather than a location being invented to satisfy them.

This is the "hardcoding forces the owner to hold the system in their head" cost paid for
concretely — the check's behaviour depended on a path someone had to remember.

**Question (b): does anything in the video workspace exist only to serve the Decision agent?**

**No.** The video workspace has no Decision-agent mirror — the prior phase deleted it, the owner
ruled to record the gap and not rebuild it, and that stands. Its `.opencode/agent/` holds the
three judge mirrors and `video-editing-agent.md`, all of which serve the video workspace's own
work. `working-procedures/decision-subagent.md` is the video workspace's own copy of a
procedure *it* uses, which is where a caller's copy belongs under the contractor rule.

**Net: the dependency now runs one way.** The Decision agent and the judges are contractors that
come, do the job, and leave. Nothing in the video workspace serves them; nothing in the Decision
workspace reaches into the video workspace.

**The tool still works.** Exercised end-to-end against a real brain on disk, all seven
behaviours correct:

```
resolvable citation   -> PASS
dangling citation     -> FAIL  names the unresolved citation
missing fields        -> FAIL  names all five
explicit brain_roots  -> PASS
in-scope work         -> PASS
out-of-scope work     -> FAIL  extra_work: 1
amendment by timestamp-> FAIL  flags only the post-amendment call that breached;
                                the pre-amendment call is judged against the scope
                                that governed it, and passes
```

`tsc --noEmit --strict` exits 0. Live and Decision-workspace copies byte-identical at
`957fa158d8c9afbd3cd5c8f9ba638b21` (297 lines).

## The check I nearly missed: no skill may name a model or a path to one

> If you only remove the hardcode from the judges and leave it in the skills, you have not
> fixed anything.

**I had left it in the skills. Three of the fourteen skills I wrote carried an absolute path
into the model**, and one more named a model file:

| Skill | Line | Was |
|---|---|---|
| `brain-precedence` | 35 | `…/video-editing-methodology-framework/methodology/intent/` |
| `framework-principles` | 65 | the same path |
| `decision-consultation` | 63 | `…/methodology/intent/knowledge-base/index.md` |
| `video-editing` (pre-existing) | 29, 89, 227 | the same three |

All four now say **the `intent/` directory of the workspace you are working in** — workspace-
relative, no framework named. The pre-existing `video-editing` skill also pointed at a
`decision-subagent` *file path* that no longer exists (its mirror was deleted in the prior
phase); it now names the agent and defers to `decision-consultation` for dispatch.

**Final grep across all 24 skills: zero.** No absolute path to a model, brain, ontology or
knowledge base. No model named as the thing to measure against. The remaining `intent/`,
`mental-model/`, `ontology/`, `knowledge-base/` strings are the three *part-names* describing
structure — which name no model and identify no workspace.

## Redrawn proof 1 — a judge checking something that is not video

The first proof was taken before the closing rulings, so it was void by the terms of the ruling.
**Redrawn on a fresh fixture in a deliberately unrelated domain:** a community garden
allocating three plots to a school — membership roll, plot log, growing seasons. No video, no
software, no agent, no framework.

- **Verdict: PASS**, citing **B-1** (garden rules rule 4) and **B-2** (rule 11), with each work
  element traced to the clause that actually says it.
- **No judge file was edited.** md5 `c70ecccc10ebcf1c70daeac5edf7a3a9` before and after, mtime
  `2026-09-28 11:12:10` — unchanged since before any v7 work began. Global and mirror identical.
- The judge wrote its own verdict artifact and spawned nothing.

## Still open

1. `mental-model-agent.md:53-55` names all three judges — the second instance of Ruling B, not
   in the given scope. Needs a fix or an explicit exclusion.
2. `cbr-error-learning.md` remains missing; the escalation ladder survives, the similarity
   algorithm and case-file format do not.
3. `video-editing/SKILL.md` still carries ~17 stale paths under the dead root
   `/home/lordwhitefire/video-editing-methodology-framework/`. The model paths are fixed; the
   rest are unreconciled.
4. Six `openspec-*` skills exist in two roots, byte-identical today.

---

# Second appendix — the instruction set, 2026-09-28

*Appended, not rewritten. Sections A–D above are accepted and unchanged. What follows is the
owner's ruling that the accepted files are not enough: the files are v7, the **specs are
still pre-v7**, and the specs are what the next agent reads. A spec that teaches the old
design puts the whole system back into the head of whoever reads it next. The last place the
old design can still come from.*

## A — the judges were welded structurally, not just textually

The de-targeting pass fixed what the judge files *said*. It did not touch what they *were*:
all three still carried `mode: subagent` and `hidden: true` in frontmatter. That is the same
defect one layer down — a judge that can only be spawned, and is invisible in the agent list,
cannot stand on its own in a workspace. And the plan gives all twelve agents `mode: all`.

**Read why the spec set those three together before changing them.** `mental-model-judges`
ordered `mode: subagent` + `hidden: true` + `permission.task` denied as one clause, to achieve
one thing: *"so a judge SHALL NOT spawn any further agent."* That guarantee is delivered by the
**denied `task` permission**. The mode and the hidden flag are belt-and-braces that cost
standalone-ness and buy nothing the permission does not already buy.

So: `mode: all` on all three, `hidden: true` removed from all three, and
`permission.task` — `"*": deny` — **left exactly as it was**. It is the real guarantee, and it
is the reason the spec set the other two.

**Configuration, not prose.** I fingerprinted each judge body from its closing `---` to EOF
before touching anything:

| Judge | Body fingerprint, before and after |
|---|---|
| `judge-traceability` | `c9eadddcefdb11ce4104a9aabc8a84fb` — **identical** |
| `judge-cognitive-content` | `5ba9a7033a1168ee208bf5b0c4f00569` — **identical** |
| `judge-domain-relevance` | `c3379074866d93a77b1f1a95c15783e2` — **identical** |

All three now read `mode: all`, no `hidden` key, `"*": deny` intact on `task`. Global and
video mirror byte-identical (`8e4f04ec…`, `7571ab60…`, `cf6521f8…`). If this had become a
judge-body rewrite, it would have been the wrong fix.

## B — the Mental Model Agent judges its own mental model, and that is its job

Previously called out of scope, now in scope, home settled.

**The workspace did not exist, and it is not `mental-models/`.** That folder is the **staging
area** — it holds built models (`reactor-operator`, `reactor-operator-recheck`) waiting to move
to their owner's workspace. It is not the builder's home, and the ruling is explicit that
staging does not move. I checked before creating anything, because writing a register into the
staging area would have been the wrong workspace by definition.

**Created `agentic-frameworks/mental-model-agent/`, same shape as `decision/`** — the other
helper: its own `openspec/` register and its own `.opencode/skills/`.

```
mental-model-agent/
├── openspec/
│   ├── config.yaml                                  # schema + the no-model rule
│   ├── README.md                                    # the rules, and why the absence
│   └── changes/mental-model-agent-workspace/
│       ├── proposal.md                              # why: the workspace, the absence
│       ├── design.md                                # how: staging, ownership, the skill
│       └── tasks.md                                 # what was built
└── .opencode/skills/mental-model-gates/SKILL.md     # the gate, moved out of the agent file
```

**No `mental-model/` folder, and that absence is verified and deliberate.** The plan forbids the
builder ever having one — it is the builder. `mental-models/` is intact and untouched.

**The gating became a skill in that workspace.** It carries everything lines 51–66 held, and
`design.md` includes a line-by-line table proving nothing was dropped: when a gate happens
(between phases, and the final gate over the assembled model); that there are three and each
asks one question only; what each is given (the item and its source pointer — never another
judge's verdict, never the reasoning trail); and what happens on disagreement (flag to the
user with each judge's reasoning and the source lines, record in the Build Report, **the user
decides** — never a majority vote).

A skill may name the judges by name. That is the mechanism working, not a leak.

**`mental-model-agent.md` no longer names another agent.** 85 lines → 72; the three
`judge-*` names are gone, replaced by a pointer to the skill, with the "not a handoff" point
kept so the agent's own boundary is still stated in its own voice.

**One more defect found in the same file.** The frontmatter description read *"gates each phase
with three **hidden** judge sub-agents"* — false the moment section A landed, since `hidden`
was removed from all three. Corrected to "three independent judges". Left in place it would
have taught the old design in the one place every reader of that agent starts.

## C — the spec sweep, and what it found

### Fixed

**`mental-model-judges/spec.md:48`** was the reason the judges were welded — it is not a wrong
file, it is the thing that taught the wrong thing. Amended to match the ruling, with the reason
recorded so the next reader does not re-add the flag:

> The guarantee that prevents spawning is the denied `task` permission, and it is the only one
> required. The `hidden` flag SHALL NOT be set: it costs standalone-ness and buys nothing the
> denied `task` permission does not already buy. A judge that can only be spawned and is
> invisible in the agent list cannot stand on its own in a workspace; `mode: all` is what the
> spec was originally asking for.

**All six specs are now clean on class 2** — zero occurrences of `mode: subagent` or
`hidden: true` anywhere under `openspec/specs/`.

### Kept, with the reason — these are not leaks

A spec naming an agent is not automatically a violation. Two places do it correctly:

- **`roles-boundaries/spec.md:185,189`** names `decision-subagent` — it is the amendment
  recording that the video framework's Decision agent was deleted **on purpose**, and it
  already states the agent is `mode: all`. Correct as written; the opposite of a stale
  instruction.
- **`roles-boundaries/spec.md:204`** names eleven agents — because it is the **closed list
  defining which agents** the bash requirement covers, and it names the tester dummies as the
  exclusion. A spec about permission scope has to say what it covers. Naming is the mechanism.
- **`mental-model-agent/spec.md`** — no specific agent named, no mode or flag contradiction.

**The judgement-call rule was applied: a spec contradicting the plan on a judgement call is a
finding, not a silent edit.** None of the three needed one, and I did not manufacture edits to
show work.

## Open, disclosed

1. **`openspec-architect.md` names another agent — 5 lines: 25, 30, 32, 128, 140.** It names
   the Ontology Manager and the Validator. This is the same class of defect as B and it is
   **not in the ruled scope**; I fixed B's instance because B was ruled, and I did not widen
   the ruling myself. It needs the same treatment — move the wiring into a skill in its own
   workspace. **This is the same defect in a third file, and a next agent reading that file
   inherits wiring whose reason it cannot see.**
2. **`mental-model-agent.md` still has no byte-identical mirror** anywhere in the agentic
   framework — an open gap against the mirror rule. `mental-model-agent/.opencode/agent/` is
   the obvious home and the workspace now exists to receive it. **Recorded, not created:**
   creating a mirror is a ruling, not a side effect of a gate fix. Same discipline as the
   Decision agent's deleted mirror.
3. **`cbr-error-learning.md` remains missing** — the escalation ladder survives; the similarity
   algorithm and case-file format do not.
4. **`video-editing/SKILL.md` still carries ~17 stale paths** under the dead root
   `/home/lordwhitefire/video-editing-methodology-framework/`. Model paths are fixed; the rest
   are unreconciled.
5. **Six `openspec-*` skills exist in two roots**, byte-identical today.

The gate was not touched. It remains 297 lines, pass/fail, no state machine, and is accepted
as-is.

---

# Third appendix — the last two files, 2026-09-28

*Appended, not rewritten. Appendices one and two are accepted and unchanged. This one records
D and E, the two open items from the second appendix, both now ruled.*

## D — the Architect's own file, and holding the ruling against the file's own text

`openspec-architect.md` named the Ontology Manager on lines 25, 30, 32, 128 and 140. Defect B,
third file, same class and same fix.

**Two things make this one different, and I applied both rather than just the writing.**

**It is the Architect's own file** — the agent whose judgement produced the architecture being
changed. The risk there is caution that only reaches the prose while the rigour goes slack. So
I applied your test to the whole file rather than to the five lines: *does an agent file name
another agent?* The answer is exactly those five lines, and it is five because **the Builder,
the Validator and the Explore agent are not workspace agent files** — there is no
`builder.md`, no `validator.md`, no `explore.md` in the agent directory. They are
platform-native, and naming a platform role is not the defect B was about. So the ruling's
line numbers and the independent sweep agree, which is the only reason I am confident nothing
else was missed.

**The owner ruled this; the Architect did not.** An agent never widens its own scope and never
narrows it, so I did not go looking for the Architect's permission, and I did not treat its own
text as a veto. Worth recording that **the file did not contradict the ruling** — its frozen
boundaries say the *other* planning agent converts and validates and never decides what should
exist, which is compatible with the fix. Had it contradicted, that would have been a finding
to report rather than a reason to stop. It did not, so there is nothing to report.

**Created `openspec-architect/`** — the other of the two missing workspaces, same shape as
`decision/`: its own `openspec/` register and its own `.opencode/skills/`. The naming moved to
`.opencode/skills/architect-boundaries/SKILL.md`, which carries the two-planners rule, the
Validator's determinism, the **handover table** and when moment three falls due, the three
nevers — and the last one, which the file could not afford to lose: **the boundary is not the
Architect's to redraw.** If a request appears to cross a line, that is a report to the user,
not a boundary this agent moves.

**Five lines changed. Nothing else.** Diff against a pre-edit fingerprint is 5 changed lines,
10 diff markers, and I am stating the count because the claim "nothing else changed" is worth
nothing unverified:

| Line | Named | Now | What survives |
|---|---|---|---|
| 25 | the other planner, in the opening identity | "one of two planning agents… not the other planning agent" | the Architect decides *what should exist*, and knows a second planner exists |
| 30 | "**The Ontology Manager** converts and validates" | "**The other planning agent**" + a pointer to the skill | converts, validates, decides only conformance, never what should exist |
| 32 | "used by the **Ontology Manager**" | "used by the other planning agent" | the Validator is deterministic, pass/fail, explains why |
| 128 | "the **Ontology Manager's** checks" | "the other planning agent's checks" | the order: checks, then build, then test, then moment three |
| 140 | "the **Ontology Manager's** outputs" | "the other planning agent's outputs" | the prohibition, unchanged |

**Not one rule was lost — the name moved and the boundary stayed.** The file is still 141 lines;
the tool tables, the three moments, the frozen-boundary block, the sandbox rules and the
`architecture_files update` ruling are all byte-identical. The Architect kept its identity, its
frozen boundaries, and its own judgement.

**Why the skill, and not just "the other planning agent":** the plain substitution would have
been compliant but illegible. The file now has a *hole* where a name used to be and a pointer
to where the name lives — a reader who needs the rule is not interrupted by the cast, and a
reader who needs the cast gets it from one place instead of two copies that can disagree.

## E — the Mental Model Agent's mirror, and the residue check that made it worth ruling

`mental-model-agent.md` is now mirrored at
`mental-model-agent/.opencode/agent/mental-model-agent.md`.

```
global  c7d6287e716419e9f52f9edc6072822d   72 lines
mirror  c7d6287e716419e9f52f9edc6072822d   72 lines
cmp     BYTE-IDENTICAL
```

Same bytes, not a paraphrase.

**The requirement specific to this pair, and why it mattered.** This is the first mirror whose
source had just had its flow moved out to a skill, so a mirror taken carelessly would have
been taken from *before* the cure and would have carried the defect straight back. The
pre-B global was 85 lines and named the judges on 3; the current one is 72 and names nobody.
A copy of the wrong file is byte-identical to its source and still wrong, which is exactly why
the residue has to be grepped rather than assumed:

```
agent-name residue, global  .config/opencode/agent/mental-model-agent.md                          0 hits
agent-name residue, mirror  agentic-frameworks/mental-model-agent/.opencode/agent/…             0 hits
```

Neither returns anything. The mirror also points at `mental-model-gates`, and that skill is
present in the same workspace — so the mirror is self-consistent rather than a file that
depends on a workspace it has no copy of.

## The whole set, swept once

**No agent file in the workspace names another workspace agent.** All fifteen files, checked
programmatically against the actual set of agent filenames, and separately for the
`Ontology Manager` role string. The only hits are `ontology-manager.md`'s **own** name field,
its own `H1`, and its own "You are…" line — self-reference, which is the agent saying who it
is, and was never the violation.

## Still open, disclosed by file and line

1. **`openspec-architect.md` has no byte-identical mirror** — the same gap, same reason. It was
   ruled for the Mental Model Agent and ruled *not* widened to the Architect in the same
   message, so it stands. `openspec-architect/.opencode/agent/` is its home. **This is the one
   item I would raise next**: the ruling for E covered one mirror, and the pattern is now
   proven twice over.
2. **`cbr-error-learning.md` remains missing** — the escalation ladder survives; the similarity
   algorithm and case-file format do not.
3. **`video-editing/SKILL.md` still carries ~17 stale paths** under the dead root
   `/home/lordwhitefire/video-editing-methodology-framework/`. The model paths are fixed; the
   rest are unreconciled.
4. **Six `openspec-*` skills exist in two roots**, byte-identical today.
5. **The Architect and the Ontology Manager still describe each other's role by name in prose**
   — unavoidable and correct: they describe a division of labour between two agents, and both
   are real agent files. The defect was an agent file *hardcoding another agent's wiring*; a
   boundary stated in words is not that. Noted so it is not mistaken for a missed instance.

The gate was not touched. 297 lines, md5 `957fa158…`, live and twin byte-identical.

---

# Fourth appendix — the Ontology Manager usage skill, 2026-09-28

*Appended, not rewritten. The first three appendices are accepted and unchanged.*

## F — the mechanism two agents were told to use, and which had never existed

The plan asks for this skill in two places (§8.6, §9.13) and the file did not exist. The user
found it. Global skills were the six `openspec-*` ones and nothing else.

**What this is not.** `ontology-manager-cycle` is the Ontology Manager's own procedure, in
its own workspace, describing what it owns. Done, and not this. This is the skill that tells
**the agents that instruct it** how to do so. Two different subjects, and conflating them puts
a manager's procedure in the hands of whoever is managing it — so the new skill says so in its
second section, before any mechanics.

**Why two agents need it, and why the chain felt loose.** `roles-boundaries/spec.md:45` fixes
the order: Architect designs → Architect instructs the Ontology Manager to build the ontology
from that design → Builder builds → Builder instructs the Ontology Manager to check the work
→ it must pass before the Builder's final report.

**Both ends pointed at a file that had never existed.** The Architect was told to instruct the
Ontology Manager and the Builder was told to instruct the Ontology Manager, and neither had
anything to call. That is the loose chain — not a gap in the rule, a gap in the mechanism.

### The guard is the first line, and it was nearly not

The requirement was to open with the activation gate, not the mechanics, because **the
failure is quiet: a well-written skill firing in the wrong workspace looks exactly like a
well-written skill.**

**I wrote it with the guard as the first section, then read it back — and the read-back found
the title above it.** The file opened:

```
# Instructing the Ontology Manager          <- the title
## The guard — first, before anything else  <- the gate
```

The guard was first *as a section* and fourth *as a thing the reader meets*. The instruction
was "if the skill opens with anything except the guard, it is wrong", and it opened with
something else. So the guard now sits **above the title**, with a line that says why it is
there — *nothing comes before that line, not even this skill's name* — and the title follows
it. Verified mechanically: the first non-blank line after frontmatter is the guard, the
description opens with `ACTIVATION GATE`, the title is line 21, and the first mechanics
heading is *The order*.

The description carries the gate too, because the description is what decides whether a skill
fires at all. A gate in the body that the model has already decided to act on is a gate too
late.

### What it covers

Both halves of the chain, and the parts that are easy to get backwards:

- **The order**, and the reason the ontology is built **from the design, never from the code** —
  the architecture is words, and words cannot be checked; the ontology is structure, and
  structure can. Built from the code it records what happened instead of what was intended.
- **Why the Architect instructs it rather than the Ontology Manager alone** — the Architect
  wrote the design, so it holds the intent. It instructs; the Ontology Manager executes. A
  guess here becomes codified structure, and codified structure is what everything downstream
  is checked against.
- **The check is a gate, not advice**, and it must pass before the Builder writes its final
  report. This is the difference from the software assurance agent, which may write a failing
  report and let the Builder carry on. **Here the Builder waits.**
- **Failure handling** — report to the Ontology Manager's normal artifact path, so the report
  is a trail of evidence rather than conversation; the Builder reads the artifact, fixes, and
  **resumes** it to re-check. Resume, never restart, or the reasoning that produced the
  finding is thrown away.
- **The escalation exception**, the one exception: spawned inside a session it cannot escalate,
  so it notes the disagreement and reports fail — that is its whole output. Only the Builder
  escalates, and only when it cannot resolve it itself.
- **Where the instructions are *not*** — the Builder's `task.md` and nowhere else, never the
  testing file, and **never the Architect's agent file**, because that would fire the Ontology
  Manager in every workspace including video editing. That is the same reason the guard exists,
  and the skill says so.
- **There is no validation tool, and none is needed.** The check lives in the one agent whose
  job it is; a tool would only re-encode the same rules in a second place, and two places
  drift. `tools/ontology-validate.mjs` and its spec are retired, not replaced.

### The switch is the user's, and the skill says so in the guard

The guard states that the switch is the user's per workspace and only the user's, and that
**no agent turns this on** — not because the ontology is relevant, not because the workspace
looks technical, not because an ontology file exists in it, and not because another workspace
had it on. An ontology sitting unused is a map on a wall, and that is correct.

### The one I did not fix

**`roles-boundaries/spec.md:40` contains "Orchestrator" and I left it.** It is the guard that
retires the name — *"it is wrong and gets renamed to Ontology Manager — the name is retired,
not aliased."* A guard that catches the name is not a stale reference; it is the mechanism
working, and a sweep built on the word `Orchestrator` would have deleted the check.

Verified untouched by mtime, and the file's md5 is `cdb4226c275eb0600d408ad65e9b79ca`.

## F — placed, and what it does not disturb

`~/.config/opencode/skills/ontology-manager-usage/SKILL.md` — global, beside the six
`openspec-*` skills, and **not copied into any workspace**: two different agents use it, and
zero workspace copies exist. It names the Ontology Manager 20 times, which is what a skill is
allowed to do, while `openspec-architect.md` still names nobody.

Unchanged and re-verified this session: the gate at 297 lines and `957fa158…`; all three judge
bodies at their accepted fingerprints; the Architect at 141 lines with zero agent names; the
Mental Model Agent mirror still byte-identical at `c7d6287e…`.

## Still open, carried and not fixed

1. **`openspec-architect.md` has no byte-identical mirror** — `openspec-architect/.opencode/agent/`
   is its home. The pattern is now proven once; this is the remaining half.
2. **`cbr-error-learning.md` remains missing** — the escalation ladder survives; the similarity
   algorithm and case-file format do not.
3. **`video-editing/SKILL.md` still carries ~17 stale paths** under the dead root
   `/home/lordwhitefire/video-editing-methodology-framework/`. Model paths fixed; the rest
   unreconciled.
4. **Six `openspec-*` skills exist in two roots**, byte-identical today.
5. **The Architect and the Ontology Manager still describe each other's role by name in
   prose** — a division of labour between two real agents, not hardcoded wiring. Noted so it
   is not later mistaken for a missed instance.
