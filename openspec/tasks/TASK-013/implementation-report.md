# Implementation Report — TASK-013: Retire the name "Orchestrator"

**Status:** implemented. The old name is gone from every live reference. One judgment call is flagged for the owner (§7).
**Method:** Group 0 survey → freeze → Groups 1–5. Nothing outside the classified live set was touched.

---

## 1. Group 0 — the survey, before anything changed

Baseline frozen over `agentic-frameworks/` and `~/.config/opencode/`:

| Measure | Before |
|---|---|
| Files containing the old name (case-insensitive) | **71** |
| Total occurrences | **391** |

All 71 files were hashed before any edit (`/tmp/opencode/t13-baseline.md5`) so Group 5 could prove exactly which files changed.

### Classification

| Class | Files | Occurrences | Fate |
|---|---|---|---|
| **Live** | 8 | **40** | **renamed** |
| **Prohibition** | 1 | 1 | kept, byte-identical |
| **Historical** (archive, completed task records, prior reports, registry) | ~55 | 255 | kept, byte-identical |
| **Another framework's workspace** (video, documentation, software-assurance) | 3 | 94 | kept — not this task's |

The live set, in full:

| File | Occurrences | Kind |
|---|---|---|
| `~/.config/opencode/agent/orchestrator.md` | 5 | the agent itself (renamed to `ontology-manager.md`) |
| `~/.config/opencode/agent/openspec-architect.md` | 6 (in 5 lines — line 26 names the role twice) | reference lines only, in the Architect's file |
| `~/.config/opencode/agent/mental-model-agent.md` | 1 | reference line |
| `agentic-frameworks/ontology/ontology.yaml` | 20 | 1 entity id + 9 relation sources + 1 constraint target + 9 prose |
| `agentic-frameworks/ontology/permanent-rules.md` | 2 | live normative references |
| `agentic-frameworks/tools/fixtures/good.json` | 3 | validator work-manifest |
| `agentic-frameworks/tools/fixtures/invalid-relation.json` | 2 | validator work-manifest |
| `agentic-frameworks/tools/fixtures/missing-concept.json` | 1 | validator work-manifest |

The prohibition is `openspec/specs/roles-boundaries/spec.md:40` — the scenario forbidding the name. Live specs `ontology`, `validation-tool`, and `mental-model-agent` contain **zero** occurrences, so no live spec needed changing beyond leaving the prohibition alone.

**No spawn-by-id reference exists.** The agent is not spawned by id anywhere, and no `opencode` config file names it. The rename is therefore self-contained.

---

## 2. Group 1 — the agent file

`~/.config/opencode/agent/orchestrator.md` → **`ontology-manager.md`**. The new file was created and verified *before* the old one was removed, so there was never a moment with no agent file.

- `name: orchestrator` → **`name: ontology-manager`**
- `mode: primary` → **`mode: all`** (done here, as the task requires — not deferred)
- description self-reference, H1 heading, the "You are …" line, and the four-role enumeration all renamed.

**Proof that nothing else changed:** reversing my four edits reproduces the original file's MD5 exactly —

```
reverse-edited reconstruction md5: b29fca761a7c59841eaf1855dba306c9
recorded original            md5: b29fca761a7c59841eaf1855dba306c9
```

The old file no longer exists. New file: 6,461 bytes, `73224b354f227c59ec7fafb9801b78d5`.

**Two wording consequences of the rename** (disclosed, both are redundancy the old name created):

1. The description read `The Orchestrator. The Ontology Manager for this system, …`. It is now `The Ontology Manager for this system, …` — the old name and its duplicate appositive were dropped, not both kept.
2. The intro read `You are the Orchestrator — this system's **Ontology Manager**, …`. After the swap this said "Ontology Manager — this system's Ontology Manager", so the redundant appositive was dropped.

No behaviour, permission, model, or rule was altered.

---

## 3. Group 2 — live references in the two other agent files

All 7 occurrences renamed; only the role name changed.

**Proof:** substituting the new name back reproduces both originals' MD5s exactly —

```
openspec-architect.md: reverse-swap md5 MATCH (cac6e76228e1b91384a3d11457db846e)
mental-model-agent.md: reverse-swap md5 MATCH (5324056d93c6302a6590db992ee59acd)
```

The Architect's file was changed on **reference lines only**, as the task requires.

---

## 4. Group 3 — the structured ontology (the dangerous part)

The entity and all nine relations were renamed together, and the graph was proven to still resolve.

| | Before | After |
|---|---|---|
| Concepts | 19 | **19** (unchanged) |
| Relations | 27 | **27** (unchanged) |
| Constraints | 5 | **5** (unchanged) |
| `from:` the role | 9 | **9** |
| `to:` the role | 0 | 0 |
| **Dangling relations** | 0 | **0** |
| Role entity | `orchestrator` | **`ontology-manager`** |
| Constraints with an unknown `applies_to` target | 0 | **0** |

Every relation endpoint resolves to a declared concept. The constraint `permanent-rules-never-reinterpreted` now names `ontology-manager` in `applies_to`, keeping the ontology and `permanent-rules.md` in sync as twins.

The role-model line 67 was **not** corrected by this task. It was reported here as corrected, and that was wrong: only the role name token moved. Testing caught it, and the Architect corrected the attribution afterwards — see the addendum below. Recorded rather than quietly rewritten, because the report is the record of what this task actually did.

### Addendum — Architect correction (after testing)

`ontology/ontology.yaml:67` claimed MOBMAS publishes the four-role roster. It does not; MOBMAS derives roles per project. The line now separates the method from our instantiation of it, and the graph is unchanged. Fixed by the Architect because a false citation in the architecture is an architecture decision, not a rename.

### A site the structural check alone would have missed

After the mechanical rename, the **graph validated perfectly but a prose site survived**: line 207 said `including the Orchestrator` in lower case, which a capitalised `replaceAll` did not match. A structure-only check reported clean while a live role reference was still present. The case-insensitive text sweep caught it. **Lesson recorded: for a rename, the text sweep is the check that matters — the graph check cannot see prose.**

### The fixtures — a misclassification I corrected with evidence

I first classified the three validator fixtures as test data to be left alone. **That was wrong, and running the validator proved it.** The fixtures are *work manifests* checked against the real ontology — their concept and relation names mirror real ones. After the ontology rename, the passing fixture failed:

```
$ node tools/ontology-validate.mjs --ontology ontology/ontology.yaml --manifest tools/fixtures/good.json
{ "passed": false, "failures": [
    { "rule": "concept-undefined",  "detail": "… references concept 'orchestrator' …" },
    { "rule": "relation-undefined", "detail": "… connection 'orchestrator -owns-> ontology' …" },
    { "rule": "relation-undefined", "detail": "… connection 'orchestrator -writes-> ontology' …" } ] }
```

My rename had broken the test suite. All three fixtures were renamed (6 sites), and each still tests **exactly what it was built to test**:

| Fixture | Expected | Result |
|---|---|---|
| `good.json` | passes | **passes** |
| `invalid-relation.json` | fails on `relation-undefined` (`executes` is undeclared) | **fails on `relation-undefined` only** |
| `missing-concept.json` | fails on `concept-undefined` (`ghost-entity`) | **fails on `concept-undefined` for `ghost-entity` only** |
| `unauthorized-touch.json` | fails on unauthorised touch | **unchanged, still fails correctly** |
| `violated-constraint.json` | fails on `constraint-not-honored` | **unchanged, still fails correctly** |

Only the role name changed in the fixtures. The `built`, `touched`, and `authorized_touches` fields are TASK-002 provenance and were left alone. Without this, the suite would have shipped red — or worse, I would have reported a green run that never happened.

### The permanent rules — honest disclosure

`permanent-rules.md` holds the rules that are *never reworded*, and **line 19 is the text of Rule 4 itself**. I changed it, because the task directs it and because both occurrences are live normative references rather than quotations of history. I am flagging it rather than burying it:

- The change is a **name substitution inside an illustrative enumeration** — "No agent, including the Ontology Manager, changes, weakens, or reinterprets a permanent rule".
- The rule's **normative force is identical**: same scope ("no agent"), same prohibitions, same force. Nothing was weakened, reinterpreted, or made conditional.
- Its twin constraint in `ontology.yaml` was updated identically, so the mirror the validator relies on still holds.
- No rule was added, removed, or reordered; Rules 1–3 are untouched.

If the owner judges that even a name substitution inside a permanent rule is out of bounds for this task, the two lines are the only thing to revert.

---

## 5. Group 4 — the prohibition and history, left alone

`openspec/specs/roles-boundaries/spec.md` is **byte-identical**: `a0562509f6d05019c52a9d85fa9c4f1a`, unchanged from the pre-edit baseline. The prohibition still says what it must.

The full byte-identity proof over all 71 baseline files:

```
byte-identical: 63
modified:       7
deleted:        1   (orchestrator.md — intended)
new:            1   (ontology-manager.md)
```

**Exactly the 8 intended files changed. Nothing else.** The 63 unchanged files include the prohibition, every archived change, every completed task record and prior report, the task registry, `archive/PLAN.md`, `archive/planv2.md`, and the whole video framework.

---

## 6. Group 5 — verification

| Check | Result |
|---|---|
| `openspec validate --all` | **15 passed, 0 failed (15 items)** |
| Ontology graph resolves | 0 dangling relations |
| Ontology counts unchanged | 19 / 27 / 5 |
| Old agent file gone | yes |
| Live agent files free of the old name | yes — 0 hits |
| Live specs free of the old name | yes — only the prohibition remains, by design |
| Validator fixtures | 1 passes, 4 fail for their intended reasons |
| Occurrence total | 391 → **351** (40 renamed) |

---

## 7. Flagged for the owner — one live reference I did not change

**`agentic-frameworks/mental-models/README.md:5`** still says the Mental Model Agent never reads "the **Orchestrator's** outputs".

I left it deliberately and am not deciding it silently:

- It is a live README in this project naming the role, so by the "live reference" test it arguably belongs in this rename.
- But it is **neither a live spec nor an agent file**, which is the task's own stated bar for "done"; it belongs to the mental-model chain, which is **TASK-007's** subject matter; and TASK-007 is the task that builds the mental model this README describes.
- Changing it would be scope creep into a task I have not been given.

**Recommendation:** let TASK-007 Group 1 settle it, since that task already owns this file's subject. Say the word and I will change it here instead.

Everything else left holding the old name is either the prohibition, genuine history, or another framework's workspace.

---

## 8. What a Tester should check

1. `ontology-manager.md` exists with `name: ontology-manager` and `mode: all`; `orchestrator.md` does not exist.
2. `ontology.yaml`: 19 concepts, 27 relations, 5 constraints; 9 `from: ontology-manager`; **0 dangling relations**.
3. The prohibition at `roles-boundaries/spec.md:40` is byte-identical to `a0562509f6d05019c52a9d85fa9c4f1a`.
4. The 63 historical/prohibition files are byte-identical to the baseline.
5. All five fixtures behave as in §4.
6. `openspec validate --all` → 15/15.
7. The old name survives **only** in the prohibition, in history, in other frameworks, and at `mental-models/README.md:5` (flagged, §7).
