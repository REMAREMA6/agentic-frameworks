# Task v1 — Remove relationships from the knowledge base; make every agent standalone

**For:** the Builder. **Then:** the Tester checks it. **Status:** not started.

## What to build

The knowledge base becomes a **plain list of materials**. No relationships, no links, no
dependencies inside it. Anything that relates two things together is **not** knowledge —
it is procedure, and procedure lives in a **skill**.

The same rule applies to a mental model: it holds an agent's own materials and method. It
does not hold links out to other agents.

**Every agent is standalone.** An agent runs using only its own workspace. It does not
read another agent's files to know what to do.

## Why

A relationship is a promise that when you change one thing, something else must change
with it. Today every change to `ontology/ontology.yaml` means checking its 27 relations
to see which ones need updating. That is the friction this task removes. After this, you
can change a thing without hunting for what it touched.

## What to change

### 1. The knowledge base — `ontology/intent/knowledge-base/`

This is already correct. It holds `SOURCES.md` and two PDFs. **No relationships in it.
Leave it as it is.** Do not add a relations file, an index of links, or a graph.

### 2. `ontology/ontology.yaml` — remove the relationships

Delete all **27 relations** and all **5 constraints**. The file keeps its list of concepts
and their definitions. It stops pointing from one thing to another.

A concept keeps its definition, for example:

```yaml
- name: role-model
  kind: model
  definition: "MOBMAS Role Model: the roles this system uses and their frozen boundaries
    — Architect, Ontology Manager, Builder, Tester. MOBMAS itself names no fixed roster;
    its Analysis activity derives the roles for the system being built
    (Tran & Low, 2008). These four are ours, not MOBMAS's."
```

It just no longer says who validates it, who verifies it, or who owns it.

### 3. Put the relationships into a skill

The knowledge that used to live in the relations is not thrown away — it moves. Each
relationship becomes a line in a **skill**: how the Ontology Manager checks a model, how
the Architect's authority is described, how a build is verified.

Each skill is **one agent's own**. A skill never points at another agent's files, because
that would make the agent dependent and standalone would be a lie.

If a piece of relationship knowledge belongs to no agent, it does not go in the knowledge
base and it does not go in a skill. Say so in the report and leave it out. **Do not invent
a home for it.**

## What is safe and what is not

**Safe — do not be afraid of this.** The Ontology Manager's job does not depend on the
relations. It still owns the ontology, still answers queries, still keeps things correct.
Nothing executes the relations.

**There is no validation tool.** `tools/ontology-validate.mjs` has been **deleted** and its
spec retired. The Ontology Manager does the checking — it is spawned, reads the built work
against the Ontology Model, and returns pass or fail. Do not restore the tool, and do not
write a replacement. If you feel a check needs to be mechanical, that is an instruction for
the Ontology Manager, not a script.

**Not safe — do not touch:**

- `ontology/intent/knowledge-base/` — the PDFs and `SOURCES.md` stay exactly as they are
- `ontology/permanent-rules.md` — the permanent rules are not a relationship
- The **line 67 attribution fix** — the corrected text stays exactly as it is now
- `archive/` — history stays as it was
- `video-editing-methodology-framework/` — a separate project, not this task
- The agent **names** — TASK-013 renamed them, that stands
- `tools/fixtures/` — already deleted, along with the validation tool. Do not recreate
  them and do not mention them

## Done when

- `ontology/ontology.yaml` contains **zero** relations and **zero** constraints
- It still contains every concept and every definition it had before, with the line 67 text unchanged
- `ontology/intent/knowledge-base/` is byte-identical to how it is now
- Every skill you wrote relates only its own agent's files, and names no other agent's workspace
- No validation tool exists or has been recreated
- The report lists any relationship knowledge you could not place, rather than forcing it somewhere

## Report honestly

Do not quietly restore a relation, a constraint, or the tool to make anything pass. If
something breaks and you cannot place it, **say so in the report** and leave it out. A
failing check is an honest result; a hidden relationship is the exact thing this task
exists to remove.
