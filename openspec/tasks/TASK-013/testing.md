# TASK-013 — Testing: the name "Orchestrator" is retired

**Your report goes to:** `openspec/tasks/TASK-013/testing-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-013/task.md` — what was supposed to be built
- `openspec/tasks/TASK-013/implementation-report.md` — what the builder says they did, including their Group 0 survey
- `openspec/specs/roles-boundaries/spec.md` line 34 — the rule this task satisfies
- `openspec/tasks/TASK-007/implementation-report.md` — why this was blocking

You did not do this work. **Verify from what is on disk, not from the report.**

**A clean search is not the goal.** Some occurrences of the old name are *supposed* to survive: the rule that forbids it, the archive, and completed task records. A Builder who rewrote history to make a search empty has done the opposite of this task. Judge the system, not the search count.

---

## The three things that matter most

1. **The ontology graph still resolves.** `ontology.yaml` defines the role as an entity and **nine relations point at it**. A rename that missed one produces a dangling relation that **no tool reports and no validation catches**. Check it yourself, by counting.
2. **The mode actually changed.** `mode: primary` → `mode: all`. This was assigned to this task deliberately. If it is still `primary`, TASK-007 is still blocked and this task is not done, whatever else passed.
3. **History survived.** Archive, completed task records, and the prohibition scenario must be **byte-identical**. A tidy search bought with rewritten history is a failed task that looks successful.

---

## B1 — the agent file

| | Check | Pass looks like |
|---|---|---|
| 1a | Renamed | `ontology-manager.md` exists; `orchestrator.md` does **not**. Both present = **fail**. |
| 1b | Identity | `name: ontology-manager` in the frontmatter |
| 1c | **Mode** | `mode: all` — **this is the one to check twice** |
| 1d | Preserved | model, permission block, the ontology-cycle description, and the "never decides what should exist; sends it back to the user" rule all still present and unchanged in substance |
| 1e | No drift | No behaviour, permission, or rule rewritten under cover of a rename |

## B2 — live references in other agent files

- `openspec-architect.md` — all 5 sites now say Ontology Manager. **Check the meaning survived**: it must still say the other planning agent converts and validates, decides only whether something conforms, and never decides what should exist.
- `mental-model-agent.md` — the 1 site renamed, meaning intact.
- **Nothing else in either file changed.** These are two agents' instruction files. If a permission, a tool, or a behaviour differs, that is a **fail**.

## B3 — the ontology did not silently break

The benchmark that matters most. **Do the counting yourself.**

| | Check | Pass looks like |
|---|---|---|
| 3a | Entity renamed | the role entity is now `ontology-manager` |
| 3b | **No dangling relations** | **every** `from:` and **every** `to:` in the file names an entity that exists. Zero dangling. |
| 3c | **Counts unchanged** | entity count and relation count are **identical** to before. A rename changes names, never structure. Any difference is a **fail**. |
| 3d | Constraint target | `applies_to` still includes the renamed role — the permanent-rule constraint must not have stopped applying to it |
| 3e | Source attribution corrected | The role-model line no longer claims MOBMAS defines our four roles. **Verified fact:** MOBMAS (Tran & Low, 2008) is a methodology whose Analysis activity *derives* roles per project — it publishes **no** "Orchestrator" and **no** quartet. The line must now separate **the method (MOBMAS's)** from **the roles (ours)**, and keep the citation. Leaving the original claim in place is a **fail**; replacing it with a different invented published claim is also a **fail**. |
| 3f | Still valid MOBMAS data | the ontology validates as data, not just as a YAML file that parses |

**How to check 3b without a validator:** list every distinct `from:` value and every distinct `to:` value, and confirm each appears as some entity's `name:`. Report the two numbers: relations checked, relations resolved.

## B4 — the permanent rule kept its meaning

`ontology/permanent-rules.md` line 19 and `ontology.yaml` line 207 mirror each other.

- **Both now name the Ontology Manager, and both say the same thing.** If they diverge, **fail**.
- **The substance is unchanged.** Same rule, same force, same prohibitions. **Only the name token moved.** Compare the sentence structure, not just the presence of the words.
- A permanent rule that was *weakened, reinterpreted, or edited to make something pass* is a serious **fail** — that is the rule's own prohibition.

## B5 — history is byte-identical

This is where a well-meaning Builder does real damage. Verify, do not assume.

| Site | Expected |
|---|---|
| `openspec/changes/archive/2026-09-05-build-orchestrator/**` (25 + 10 + 8 + 8 + 7 + 4 + 1 hits) | **byte-identical** |
| `openspec/changes/archive/2026-09-06-mental-model-agent/**` (2 + 1 + 1) | **byte-identical** |
| Completed tasks `TASK-001/002/003/004/006/007` reports and task files | **byte-identical** |
| `openspec/specs/roles-boundaries/spec.md` line 34 | **kept exactly** — it is the rule that forbids the name |

**Any change to an archived file or a completed record is a fail**, however small, however well meant. Say which files you checked and what you compared.

**The legitimate survivors** are exactly three kinds: the prohibition scenario, the archive, and completed task records. If the Builder left a *live* reference, that is also a fail. Both directions are checked.

## B6 — validation and scope

- Run `openspec validate --all` yourself. Report the real number. Below **15** is a **fail**.
- **The ontology mental model was not started.** No `mental-models/ontology/`, no gathered Uschold & King or MOBMAS material, nothing from TASK-007. That work is blocked behind this task; touching it is a **fail**.
- **No mirror was created.** No `agentic-frameworks/.opencode/agent/ontology-manager.md`. That absence is correct here — TASK-014 owns all 12. Confirm the Builder *said* so rather than leaving it silent.
- The video framework and the other agents' workspaces are untouched.
- The decision gate is still the TASK-015 fixed version (57,890 bytes).

---

## How to judge

Give **PASS / FAIL / UNVERIFIED** per benchmark, with the evidence you actually gathered.

`UNVERIFIED` is legitimate. Use it if you cannot reconstruct the pre-task state to compare counts against — in that case, say the structure could not be confirmed and do not pass B3c on the report's word.

**Do not pass a benchmark because the report says so.** Do not fail one because an old name survives where it was supposed to. But do fail on: a dangling relation, a changed entity or relation count, `mode` still `primary`, both agent files present, a changed permanent rule, a rewritten archive, a started TASK-007, or a falsified MOBMAS citation.

## Rules for your report

- Write it to `openspec/tasks/TASK-013/testing-report.md`.
- Verdict per benchmark, then the overall verdict.
- **Report the two numbers for B3**: relations checked, relations resolved.
- **Say whether TASK-007 is now unblocked.** That is the practical outcome this task exists for, and it depends on `mode: all` actually being set.
- Name honestly what you could not check.
