# Testing task v1 — Remove relationships from the knowledge base

**For:** the Tester. You did not do this work. Check it against `task_v1.md`.

## What is being claimed

The knowledge base holds no relationships. `ontology/ontology.yaml` holds no relations
and no constraints. Relationships moved into skills, and every skill belongs to one
agent and points at no other agent's files.

## Checks

**T1 — the relations are gone.** `ontology/ontology.yaml` has zero relations and zero
constraints. Count them yourself. Do not trust the report's number.

**T2 — nothing was lost.** Every concept and every definition that was in the file before
this task is still in it. Compare the concept list against the pre-task state, not just
the count — the same mistake as counting only. If a concept vanished, that is a fail.

**T3 — the line 67 fix survived.** `ontology/ontology.yaml` line 67 still reads the
corrected attribution, including `(Tran & Low, 2008)` and "These four are ours, not
MOBMAS's." This task must not have undone the earlier fix. If it has, that is a fail.

**T4 — the knowledge base is untouched.** `ontology/intent/knowledge-base/` is
byte-identical to its pre-task state: `SOURCES.md` and the two PDFs, nothing added,
nothing removed, no relations file, no index, no graph.

**T5 — no relationship was quietly relocated.** Search the whole repo for a new file that
re-expresses the old relations as a graph, table, map, or index. Moving a relationship
from `ontology.yaml` into another knowledge file is not the task. The task said skills.

**T6 — every skill is standalone, and lives in its own agent's workspace.** There are
four skills, and each is in the workspace of the agent it belongs to:

| Skill | Must live in |
|---|---|
| `architect-authority` | `.opencode/skills/` (the root — the Architect's own workspace) |
| `builder-work` | `.opencode/skills/` (the root) — **the one authorised exception** |
| `ontology-manager-cycle` | `ontology/.opencode/skills/` |
| `tester-work` | `software-assurance/.opencode/skills/` |

Check two things for each skill.

**First, placement.** A skill sitting in the wrong workspace is a fail. The Ontology
Manager's skill must not sit at the root, and the Tester's must not sit at the root or
inside the Ontology Manager's workspace. Each workspace holds only its own.

**Second, standalone.** Does the skill name any other agent's workspace or files? A skill
that points at another agent's files is a fail — it makes that agent dependent, which is
what the task exists to prevent. Standalone means self-sufficient: nothing borrowed.

**The Builder exception.** There is no customised Builder agent yet, so no Builder
workspace exists. `builder-work` therefore lives in the Architect's workspace at the root,
because the Architect is the one who writes the Builder's tasks. This is the **only**
exception, authorised by the user, and only for as long as no Builder workspace exists. If
a Builder workspace ever appears, the skill moves there and the Architect's stops holding it.
Do not treat the Builder skill being co-located with the Architect's as a dependency — it is
a placement decision, and the skill still names only the Builder's own work.

**T7 — the permanent rules are intact.** `ontology/permanent-rules.md` is byte-identical
to its pre-task state. Permanent rules are not relationships and must not be touched.

**T8 — history is intact.** Nothing under `archive/` changed. The 2008-vs-2005
section-number finding is still unfixed and out of scope — confirm nobody fixed it here.

**T9 — the other project is untouched.** Nothing under
`video-editing-methodology-framework/` changed.

**T10 — no validation tool came back.** `tools/ontology-validate.mjs` was deleted before
this task started and `openspec/specs/validation-tool/` was retired. Confirm the tool is
still gone and that nothing in this task recreated it or wrote a replacement. The Ontology
Manager does the checking — that is the user's decision, recorded in the plan as ruling 14.
If the Builder restored a script to make something pass, that is a fail.

**T11 — unplaceable knowledge was reported, not forced.** If any relationship knowledge
had no agent to belong to, the report should list it as unplaced. Check nothing was
invented to fill the gap.

**T12 — the retired tool's leftovers are gone.** `tools/ontology-validate.mjs`,
`openspec/specs/validation-tool/`, and `tools/fixtures/` were all deleted before this task
started. Confirm they are still gone and that this task recreated none of them. Any
restoration is a fail.

**T13 — the codified architecture matches the ontology.** Three files were changed by the
Architect after the Builder started, so that the architecture describes what the Builder
produced rather than contradicting it. Confirm all three are consistent with a
concepts-only ontology:

- `openspec/specs/ontology/spec.md` — it must say the ontology conceptualises the concepts,
  and must state that it holds **no relations and no constraints** on them. Any surviving
  sentence requiring relations or constraints is a fail.
- `~/.config/opencode/agent/ontology-manager.md` — it must not describe the ontology as
  having "two parts: concepts and constraints", must not ask whether constraints are
  respected, and must not claim constraints are mirrored in the ontology. It must still
  name **zero** other agents.
- `openspec/specs/roles-boundaries/spec.md` — it must still place the pass/fail judgement
  with the Ontology Manager and keep any script out of it.

**T14 — the unplaced MOBMAS fact is dropped, not parked.** The relationship the Builder
could not place — the System Task Model / Role Model overlap — was ruled on by the user:
**it is dropped.** Confirm it appears in no skill, no ontology file, and no new note. It
must not have been written into `SOURCES.md` or anywhere else. Leaving it out is the pass;
resurrecting it is a fail.

## The judgement call

This task removes structure on purpose. It is correct if the system is simpler and still
works, not if everything still passes. **Judge it on the user's rule** — knowledge base
is a plain list, relationships live in skills, every agent standalone — and not on whether
the old machinery still runs.

Say plainly whether that rule now holds. If the change is safe but incomplete, say what is
still missing rather than calling it a pass.
