## 1. Knowledge base (iron rule: KB first)

- [x] 1.1 Gather the ontology knowledge base: Uschold & King method material and MOBMAS material — the expert literature on how practitioners build and govern formal conceptual models. Per ruling 15, the knowledge base SHALL NOT be built from this repository's own ontology artifacts (`ontology.yaml`, `permanent-rules.md`, the ontology spec) as source material: those describe our own system, and a model built from them would restate what the Ontology Manager already enforces. Record in the report which material was excluded and why.
- [x] 1.2 Place the knowledge base under the ontology intent so the Mental Model Agent can read it

## 2. Ontology mental model (built by the Mental Model Agent)

- [x] 2.1 Run the Mental Model Agent on the ontology knowledge base (CTA framework: Understand → Extract → Analyze → Represent, three-judge gates between phases)
- [x] 2.2 Verify all model kinds exist under `mental-models/<subject>/` (Source Map, Extraction Log, Cue/Strategy Model, Decision Model, Judgment Criteria Model, Mental Model, Build Report)
- [x] 2.3 Confirm the gates passed and the Build Report records gaps and judge disagreements (if any) with user sign-off

## 3. Ontology agent (global engine)

- [x] 3.1 Write the global ontology agent definition (one engine, mode: all: sub-agent + primary, per-workspace data, consults its mental model for decisions, methodology remains authority)
- [x] 3.2 Set the permission block (read/glob/grep/list; write/edit within scope; task for judges)
- [x] 3.3 Establish the mirror discipline: project copy byte-identical with the global file

## 4. Operational check

- [x] 4.1 Verify the ontology agent loads, reports its scope, and uses its mental model for a sample decision without modifying existing ontology data

## 5. Validation

- [x] 5.1 Validate this change: `openspec validate ontology-agent-mental-model` passes
- [x] 5.2 Validate the whole overseer: `openspec validate --all` passes

---

## Per-group state — 2026-09-27 (TASK-007 reconciliation)

Recorded so this list can be read against the disk without re-deriving anything. Every
ticked box has an artifact behind it; the evidence is listed per group.

| Group | State | Evidence on disk |
|---|---|---|
| 1 — knowledge base | **Done** | 4 source PDFs + 3 section-cited extracts + `SOURCES.md` under `ontology/intent/knowledge-base/`. Repository artifacts declared excluded in `SOURCES.md` §5. KB mtime 06:01 predates `source-map.md` 10:36 — KB-first ordering provable. |
| 2 — mental model | **Done** | All 7 kinds present. 513 verdict files in `gate-verdicts/`; 113 admitted / 36 excluded / 5 dropped recorded in `build-report.md`. Gaps and the CD5 judge disagreement recorded, not smoothed over. |
| 3 — agent engine | **Done (completed 2026-09-27)** | Was outstanding until the R1 reconciliation. Now: `mode: all`; `grep -ci 'mental model'` = 6; `grep -ci 'decision agent'` = 9; the model path appears twice; `grep -c '^model:'` = **0** (pinned model deleted per owner ruling, registry TASK-019); ownership + refusal rules present; methodology still named as authority. Permissions scoped `"*": deny` + `"**/ontology/**": allow` (2 hits). Mirror `cmp`-identical, md5 `cb8db7086ecc0e0a6d8ff2898c2ac8cf` both sides. |
| 4 — operational check | **Done (completed 2026-09-27)** | Was failing until the R1 reconciliation. Live run: agent loads; reports scope; on a scope judgment it read only `ontology/ontology.yaml` + `ontology/permanent-rules.md` and made **1** `task` call to `decision-subagent`, which then read `mental-model.md` and cited lines 21/22/36/38/40. OM read its own model **0** times. `ontology.yaml` and `permanent-rules.md` md5s unchanged. |
| 5 — validation | **Done** | `openspec validate ontology-agent-mental-model` → valid. `openspec validate --all` → **14 passed, 0 failed** — the bar is 14, re-baselined 2026-09-27 after TASK-013 retired `specs/validation-tool/`. |

**Two open disagreements, named rather than resolved in this list:**

1. **`recon-testing.md` T2 says 4.1 "must still be unticked"**, while **T1 expects R1 to make
   step 3 go through the Decision agent**. Those cannot both hold. 4.1 is ticked because all
   four of its stated sub-requirements were verified live today with counted evidence, and
   because R2's own benchmark forbids leaving a box unticked with no blocker behind it — there
   is no blocker left. If the owner rules that T2's snapshot governs, untick 4.1 and nothing
   else changes; the artifact is already correct either way. See `recon-report.md` §R2.
2. **The model is not pinned, so the check ran on the session model.** The earlier
   "substituted model" disclosure is now moot by design: with the `model:` line deleted, the
   agent inherits whatever model the session uses, which is what the owner ruled. The run used
   `google/gemini-2.5-flash` because all `opencode/*` models are CLI-blocked. The other five
   agent files still pin a model — that is **TASK-019**, not this change.

**Not rebuilt.** The Mental Model Agent was not re-run. The model is the same gated artifact:
105 lines, same 513 verdicts. The only model edit is the R5 one-word D7 restoration recorded
as dated amendment A1 in `build-report.md`.
