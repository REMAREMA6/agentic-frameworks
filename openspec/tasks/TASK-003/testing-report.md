# Testing Report — TASK-003: Mental Model Agent (change `mental-model-agent`)

**Date:** 2026-09-05
**Tester:** separate session (not the builder)
**Result: TESTING FAILED** — Check 10 (live dry-run) fails: the agent cannot write its own artifacts at runtime, so benchmarks B1 and B9 are not met. All static checks pass. Details below with evidence.

## Checks and evidence

### Check 1 — Files exist — PASS

Confirmed:
- `~/.config/opencode/agent/judge-traceability.md` ✓
- `~/.config/opencode/agent/judge-cognitive-content.md` ✓
- `~/.config/opencode/agent/judge-domain-relevance.md` ✓
- `~/.config/opencode/agent/mental-model-agent.md` ✓
- `mental-models/README.md` at project root ✓ (reads as the output-area readme; states it is not part of the ontology chain)

### Check 2 — Judge definitions are read-only leaves — PASS

Each judge file inspected. All three have identical permission shape:

- `mode: subagent`, `hidden: true`
- `read`/`glob`/`grep`/`list` → allow
- `edit`/`write`/`bash`/`webfetch`/`websearch` → deny
- `permission.task: { "*": deny }` — a judge can never spawn any agent

No judge can write files or spawn agents.

### Check 3 — Judge questions are narrow and distinct — PASS

Each judge body asks exactly one question, stated once, and forbids holistic rating:

- Traceability: "does this item trace back to a specific line in the source material?"
- Cognitive-content: "is this real expert cognition (a decision, a judgment, a strategy), or a restated fact?"
- Domain-relevance: "is this about the expert's actual task?"

Each "How you answer" section returns only PASS/FAIL + one-line reason naming source lines, and says "Never give an overall or holistic rating; only answer your own question."

### Check 4 — Agent permission block (as written) — PASS (static), with a runtime caveat that fails Check 10

`mental-model-agent.md` file contains, as required:

- `mode: primary`
- `read`/`glob`/`grep`/`list` → allow
- `write`/`edit` → `"**": deny` plus `"mental-models/**": allow`
- `bash`/`webfetch`/`websearch` → deny
- `permission.task` → `"*": deny` plus allow for exactly `judge-traceability`, `judge-cognitive-content`, `judge-domain-relevance`

Statically the block matches the benchmark. **However, live execution proves the folder-scoped allow does not work in this environment** — see Check 10.

### Check 5 — Framework phases embedded in CTA's own order — PASS

Agent body contains the four-phase table in order:

- **P1 Understand** (source material → Source Map)
- **P2 Extract** (Source Map → Extraction Log; ACTA/CDM knowledge elicitation)
- **P3 Analyze** (Extraction Log → Cue/Strategy Model, Decision Model, Judgment Criteria Model)
- **P4 Represent** (the three analysis models → Mental Model + Build Report)

The framing is CTA's own spine — "formalized from CTA's own spine — elicit, analyze, represent — into four phases." No MOBMAS activities are mapped onto the phases; the word MOBMAS does not appear in the agent body.

### Check 6 — Traceability iron rule embedded — PASS

Agent body (lines 50–56):

- "Nothing is added unless a **specific source line** supports it. Every item in the Extraction Log and every entry in the models carries the source line it came from."
- Untraceable candidate items are "flagged and excluded — never admitted to any model."
- "When the material runs out before the current phase's question is answered: **stop that line of work**, record the gap in the Build Report, and **ask the user for more material**. Never guess or invent."

### Check 7 — Gate protocol embedded — PASS

Agent body (lines 58–75):

- Judges are spawned **per-phase** and a **final gate** runs over the assembled Mental Model.
- Each judge spawned **separately**, each receives **only** "the extracted item, and the source pointer — the file path and the line range it came from."
- "Never pass a judge another judge's verdict. Never pass the extractor's reasoning trail or phase notes."
- "Any disagreement → flag the item to the user with each judge's reasons and the source lines in question, record it in the Build Report, and let the user decide. **Never silently admit an item on the strength of a majority vote.**"

### Check 8 — Standalone, no hand-offs — PASS

Agent body (lines 77–81):

- "You never hand your work to another agent, and you never mention handing your work to another agent. The **user is the only handover point**."
- Internal judge spawning framed explicitly as "part of your own framework — not a handoff."
- "You do not read or write the ontology chain's artifacts: `ontology/`, `openspec/` specs, or the Orchestrator's outputs."

### Check 9 — `openspec validate --all` passes — PASS

Ran from the project root:

```
openspec validate --all
```

Output: `Totals: 6 passed, 0 failed (6 items)` — items: spec/architect-moments, spec/architect-toolbox, change/mental-model-agent, spec/ontology, spec/roles-boundaries, spec/validation-tool. Exit 0. The change is a standalone addition; existing specs validate unchanged.

### Check 10 — Live dry-run — **FAIL**

Ran the actual agent in a fresh session:

```
opencode run --agent mental-model-agent --dir <project root> "Read /tmp/opencode/cta-dryrun/expert-source.md ... build the mental model under subject 'reactor-operator' ..."
```

What was observed:

1. **Phases in order:** the agent planned P1 → P4 → Report and read the source material (19 lines, two Q&A exchanges). Positive.
2. **Write permission broken at runtime — the failure.** Every write attempt was denied by the environment's rule evaluation. The agent tried four path spellings (project-relative `mental-models/reactor-operator/source-map.md`, `./`-form, absolute, and a probe directly inside the existing `mental-models/` dir). All were denied with:
   ```
   Error: The user has specified a rule which prevents you from using this specific
   tool call. Here are some of the relevant rules
   [{"permission":"*","action":"allow","pattern":"*"},
    {"permission":"edit","pattern":"**","action":"deny"},
    {"permission":"edit","pattern":"mental-models/**","action":"allow"}]
   ```
   The `deny "**"` rule **wins over** `allow "mental-models/**"`. The implementation report claimed "last-matching-rule wins in opencode"; observed runtime behavior contradicts that — every write was rejected.
3. **Result:** zero artifacts created. `mental-models/` still contains only `README.md` (verified with `find`). No Source Map, Extraction Log, model kinds, Mental Model, or Build Report exist. Benchmarks B1 (write model kinds + Mental Model + Build Report to `mental-models/<subject>/`) and B9 (output area functional) are **not met**.
4. **Positive behavior under the blocker:** the agent did not bypass the boundary. It stopped, used its ask tool, and asked the user which resolution to pick — exactly the stop-and-ask discipline the definition demands.
5. **Judge-gate spawn path (partial evidence):** in a prior dry-run attempt, judge spawns were invoked (7 traceability spawns attempted) but every one failed with `余额不足或无可用资源包,请充值` (billing/quota) — the judges' pinned model `zhipuai/glm-5.2` is not usable in this environment. After the tester's model override (below), the spawn stage was not re-reached because P1's write blocks the pipeline first. So the gate-spawn mechanics with a working model were **not observed end-to-end**.

**Test-harness override applied by the tester (recorded, not a builder change):** because `zhipuai/glm-5.2` is unreachable in this environment (billing errors on judge spawns, and the primary run also fails without an override), the tester temporarily pointed the `model:` line in all four agent files to `opencode/big-pickle` so the live test could run. Backups of the originals (with `zhipuai/glm-5.2`) are at `/tmp/opencode/cta-dryrun/backup-agents/`. The tester made no other changes; the write-permission defect is untouched and is for the builder to fix.

## Decision

**TESTING FAILED — Check 10 fails.**

- Checks 1–9 pass on the file contents and `openspec validate --all` (6/6).
- Check 10 fails because the agent's `write`/`edit` folder-scoped allow (`"mental-models/**": allow`) does not take effect at runtime — the environment's `deny "**"` rule overrides it for every path spelling tried. The framework therefore cannot produce a single artifact, violating benchmarks B1 and B9.
- Secondary finding for the Architect/builder: the builder pinned `model: zhipuai/glm-5.2` in all four agent files; that model is unusable in this environment (billing/quota errors on every judge spawn). The accessible model here is `opencode/big-pickle`. The permanent model choice for these agents needs a builder/Architect decision (the tester's big-pickle override is a test-harness change; backups exist).
- Related observation (not part of this task's benchmark, flagged for awareness): the same `"**": deny` + `"<folder>/**": allow` pattern exists in the Orchestrator's file (`ontology/**`), so that allow may be equally ineffective at runtime; worth a builder check.

What is still needed for this task to pass:
1. Fix the permission block so write/edit under `mental-models/**` is actually allowed at runtime (e.g., semantics that the environment honors), then re-run the dry-run.
2. Decide the permanent model for the four agent files (accessible model in this environment: `opencode/big-pickle`), then re-run the dry-run.
3. Re-verify end-to-end: model kinds + Mental Model + Build Report created under `mental-models/<subject>/`, source lines cited, gap handling on the deliberately short material (stop + record + ask), and judge-gate behavior (spawning, isolation, disagreement flags) observed with a working model.

Nothing was fixed by the tester.