# MMA handoff — gate the `ontology-manager` build

**For:** the Mental Model Agent, started standalone.
**From:** the implementer of TASK-007.
**Nature of this run: GATE ONLY. Do not rebuild.**

A previous run of your framework already produced all seven artifacts for this subject. It
completed the intellectual work and **failed to gate it**: it ran at sub-agent depth 1 and could
not spawn its judges, so `Subagent depth limit reached (1)` stopped every gate. It reported that
as a failure rather than retrying, which is correct. Every artifact currently carries
`Gate status: NOT RUN`.

**Your job is to run the three judge gates over the work that already exists and record the real
verdicts. Do not re-derive, re-extract, re-analyse, or rewrite the model.** If you believe an
item is wrong, that is a finding to report, not something to silently repair — repair it as a
recorded change with the reason, never as a quiet edit.

---

## 1. Subject and directory

- **Subject slug:** `ontology-manager`
- **Directory:** `/home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/`

This location is required by the approved plan (`task.md:95` — the model lives "in the ontology
agent's own workspace"; the Ontology Manager's workspace is `ontology/`). It follows the CBR
precedent, which wrote to `<workspace>/mental-models/<subject>/`. Do not relocate it.

## 2. Source material — read this, and nothing else

The source material is the only authority for every verdict. The artifacts are the *thing being
judged*, not evidence that they are right.

Working text — three verbatim, section-cited extracts plus the index:

| Code | Path |
|---|---|
| **K** | `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/SOURCES.md` |
| **U96** | `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md` |
| **U98** | `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-king-moralee-zorgios-1998-enterprise.md` |
| **M** | `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md` |

Two primary PDFs were also consulted by the prior run to close passages the extracts leave open,
elide or truncate. **You need them**, because items citing them cannot be judged from the
extracts:

| Code | Path |
|---|---|
| **U96 PDF** | `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/uschold-king/uschold-gruninger-1996-ker.pdf` |
| **M PDF** | `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/mobmas/mobmas-tran-2005-thesis.pdf` |

`source-map.md:13-16` carries the same legend; trust it if these tables and the files disagree.

**Resolve pointers before you judge.** Your framework requires giving each judge a source pointer
of *file path and line range*. The artifacts carry **section** pointers (`U96 §5.2.2`,
`M PDF §6.2.4`), not line ranges. Extract the text layer and map each cited section to a concrete
line range before you hand anything to a judge. A judge asked to check a section number against a
section number verifies nothing.

**Nothing else is source material.** The prior run's hard exclusions still stand and you must not
lift them — the model was deliberately **not** built from this repository's own artifacts:

- `ontology/ontology.yaml`
- `ontology/permanent-rules.md`
- `openspec/specs/ontology/spec.md`
- `~/.config/opencode/agent/ontology-manager.md`

If adjudicating an item seems to require one of these, that is a **gap to report**, not a licence
to go read it.

### Watch the `D` collision

Two different ID series share the prefix `D`:

- `D1`–`D10` in `decision-model.md` are **decisions** (e.g. `D3` = "Does this relation belong in
  the ontology?").
- `D1`–`D6` in `SOURCES.md` §4 are **discrepancies** (e.g. `D5` = the relations divergence).

The artifacts themselves blur this — `decision-model.md:40-42` cites "D5" meaning the discrepancy.
When you write a verdict, disambiguate explicitly: write `decision D3` and `discrepancy D5`, or
`D#(dec)` / `D#(disc)`. Do not propagate the ambiguity into your report.

## 3. The seven artifacts — gate what is there

All in the directory above. Format matches the canonical `reactor-operator` build: lowercase-kebab
filenames, no YAML frontmatter, `# <Model Kind> — <subject>`, M#/E#/X#/C#/S#/D#/J# ID schemes.

| File | Phase | Contents |
|---|---|---|
| `source-map.md` | P1 | M1–M15 map entries; coverage table; four standing constraints |
| `extraction-log.md` | P2 | E1–E64 in 7 groups; X1–X12 flagged-and-excluded |
| `cue-strategy-model.md` | P3 | C1–C20 cues, S1–S35 strategies |
| `decision-model.md` | P3 | D1–D10 decisions, each with its source pointer |
| `judgment-criteria-model.md` | P3 | J1–J14 criteria |
| `mental-model.md` | P4 | 11 cognitive demands (table + narrative) |
| `build-report.md` | P4 | counts, gate section, 12 gaps, 4 user decisions |

### The admission set — 154 items

| Set | Count | Range |
|---|---|---|
| Extractions | **64** | `E1`–`E64` in `extraction-log.md` |
| Analysis items | **79** | `C1`–`C20` (20) + `S1`–`S35` (35) + `D1`–`D10` (10) + `J1`–`J14` (14) |
| Cognitive demands | **11** | the 11 rows of the demand table in `mental-model.md` |

**Not in the admission set** — do not gate these as items, but note anything you find wrong with
them in your report:

- `M1`–`M15` — source-map entries, treated as source-cited context.
- `X1`–`X12` — candidates already excluded for failing traceability. Re-opening an exclusion is
  only worth reporting if you think one was excluded wrongly.

Every item in the admission set is claimed to carry a file-and-section source pointer. Establishing
whether it actually does is `judge-traceability`'s job — that is the single most likely place this
build fails, because the prior run states the claim but could not test it.

## 4. The three gates

For **each item** in the admission set, spawn **each judge separately**. Each judge asks its own
single question and nothing else:

| Judge | Its one question |
|---|---|
| `judge-traceability` | Does this item trace back to a specific source line? |
| `judge-cognitive-content` | Is this real expert cognition (a decision, a judgment, a strategy), or a restated fact? |
| `judge-domain-relevance` | Is this about the expert's actual task? |

**Give each judge only** the extracted item and its source pointer (resolved file path + line
range). Never pass a judge another judge's verdict. Never pass the extractor's reasoning trail or
phase notes. Each verdict must be the judge's own — that independence is the entire point.

**Verdict handling, exactly as your framework specifies:**

- All three agree → the item is validated on that question and admitted.
- Any disagreement → flag the item, each judge's reasons, and the source lines in question. Record
  it. The user decides. **Never silently admit on a majority vote.**

Then run the **final gate** over the whole assembled `mental-model.md` before calling the build
complete.

**One extra check that belongs to this situation.** You are gating pre-existing work rather than
work you produced. Watch specifically for items that merely *describe* the framework or restate
the build report rather than carry expert cognition — that is the failure mode most likely to be
present here and `judge-cognitive-content` is the judge that catches it.

### After gating, update the artifacts

- Replace the `Gate status: NOT RUN` header on each of the seven files with the real outcome for
  that file.
- Rewrite the gate section of `build-report.md` with the actual verdicts, per set, including every
  failure and every disagreement. Keep the prior run's honesty about why it could not gate — delete
  the `NOT RUN` framing only where a gate has now actually run, and say plainly which phases were
  never gated.
- If any gate fails, report the failure. Do not re-run items until they pass and present only the
  passing run. A recorded failure is worth more than a hidden retry.

### If you cannot spawn the judges

Report that and stop. Do not work around it, do not judge the items yourself, and do not write a
verdict no judge produced. You are being started standalone, so your judge spawns sit at depth 1
and should work; if the depth error recurs, it is a configuration limit and the user has to raise
it.

## 5. Report back to the user

Report, and stop. The user is the only handover point. Give them:

1. **The model** — what the seven artifacts contain, and where they are, with the admitted counts
   per set after gating.
2. **The gaps** — the twelve the prior run recorded (`build-report.md`, "Gaps"), plus any new one
   you hit. A gap is a line of work the material stopped, not an error.
3. **Every judge disagreement** — item ID, which judge, the reason, and the source lines in
   question. Every one, not a summary. Include any item where all three judges failed.
4. **The source each item rests on** — the resolved pointers, so the user can spot-check. Say
   plainly which items trace to an extract section and which trace to a PDF section.

Do not resolve the four open decisions the prior run escalated. They are the user's, and they are
listed in `build-report.md` under "User decisions requested": the D5 relations ruling, the
requirements-document dependency (gap 8), and confirmation that the three stopped decision branches
are permanently unsupported. Report them; do not decide them.
