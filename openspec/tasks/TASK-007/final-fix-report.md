# Final fix report — CD6 and CD10

**Date:** 2026-09-27
**By:** implementation agent
**Instruction:** owner, 2026-09-27 — apply the written rework fix to the two rows the final holistic
gate rejected; work by line number; no rebuild; do not re-run the gates.
**Targets:** `mental-model.md:25` and `mental-model.md:29`.

---

## Line count

| | |
|---|---|
| `mental-model.md` before | **105 lines** |
| `mental-model.md` after | **105 lines** |

Unchanged, as required. Both edits were within existing lines — no line added, none removed.

---

## `mental-model.md:25` — CD6, "Where do we start, and how do we not pay for it twice?"

### Before

> … S16 (**test role versus primary concept before admitting**); S17 (defer the meta-ontology, but
> settle it before coding); S18 (review critically, keep overturns as history) — U96 §2 (§5.1), P96
> §5.2.1, §5.3, **§5.4** …

### After

> … S16 (**test role versus primary concept**); S17 (defer the meta-ontology, but settle it before
> coding); S18 (review critically, keep overturns as history) — U96 §2 (§5.1), P96 §5.2.1, §5.3,
> §5.4 **(p96.txt 902-904 for the overturn clause)** …

Two changes on one line:

1. **The four words "before admitting" are deleted.** The gloss now reads `S16 (test role versus
   primary concept)`. Those four words are what turned one past failure into a standing ordering
   rule. `p96.txt 825-832` is a *diagnosis* of the buyer/seller top-down failure, not a
   pre-admission test — a role is only ever defined in terms of the relationship, and treating it
   as primary is what broke the model. A diagnosis is not a gate. The gloss now says what the
   source supports and no more.
2. **The line-level fence is widened to reach 903-904.** It now carries `p96.txt 902-904` for the
   overturn clause (S18, "keep overturns as history").

**The whole body of the row was kept.** It is good expert thinking; no judge objected to it. Only
the gloss and the fence were touched.

### The 80-line cap does not bind — the fence was widened, not left short

I checked before editing, as instructed.

| | |
|---|---|
| Cited lines needed | `p96.txt 903-904` |
| Their containing paragraph | §5.3 Review, **`p96.txt 902-904`** |
| Paragraph length | **3 lines** |
| Cap (`fence-rule.md`, per paragraph) | 80 lines |

Three lines against a cap of eighty. The cap is nowhere near binding, so the fence was widened to
the whole paragraph — which is the unit `fence-rule.md` defines anyway — rather than leaving the
citation short. Had the paragraph exceeded 80 lines, the correct action was to stop and say so
instead of editing.

The verbatim source, for the record:

```
902   5.3 Review
903   Critically review definitions, revising as appropriate; where important decisions were made
904   overturning previous decisions, keep track of the changes as a set of historical notes.
```

---

## `mental-model.md:29` — CD10, "How is the definition itself made?"

### Before

> … It is judged only in company with its siblings, which means suspending the dictionary sense.
> **It is drafted to be necessary and sufficient as far as natural language allows, non-circular,
> with relationship to similar terms indicated, clarification carried as separate notes, and
> examples given.** Where it also feeds code, it is written twice: informally for non-technical
> readers, and at meta-ontology precision beside the code. …

### After

> … It is judged only in company with its siblings, which means suspending the dictionary sense.
> **It is drafted to be necessary and sufficient as far as natural language allows.** Where it also
> feeds code, it is written twice: informally for non-technical readers, and at meta-ontology
> precision beside the code. …

Four transcribed clauses cut, struck in the before-text above:

- `non-circular`
- `with relationship to similar terms indicated`
- `clarification carried as separate notes`
- `examples given`

That is the source's own guideline list at `p96.txt 880-893` — bullets in the source's order,
under "In all cases the following guidelines were followed". A reader holding the fence could
reproduce the row word for word, which is the restatement the holistic cognitive judge caught.

**All three insights kept, verified present:**

| Insight | Present |
|---|---|
| normative, not descriptive | yes |
| judged only in company with its siblings | yes |
| written twice when it feeds code | yes |

**All source citations kept.** The cues cell still carries `U98 §4 (§1.5.3), P96 §5.2.2`; the
criteria cell still carries `P96 §5.2.2, U98 §4`. The evidence was sourced and does not go.

### One judgment call, recorded rather than made silently

**"necessary and sufficient as far as natural language allows" was kept.** It is one of the five
clauses the holistic judge listed, but the instruction named only the other four — the cut ran
from "non-circular" to "examples given" — and **J5 rests on necessary-and-sufficient** (J5 was not
in scope, and removing the phrase from the row would have orphaned the criterion). Kept, and
flagged here so the call is visible.

The row shrinks. Under the brief's "take away, never add", that is the correct outcome.

---

## The records

Both records now carry the line number **alongside** the gate code, and the codes are kept because
they index `gate-verdicts/CD6/` and `gate-verdicts/CD10/`.

`build-report.md`
- §5 heading and body: `CD6 (mental-model.md:25)` and `CD10 (mental-model.md:29)`; status changed
  from "Not reworked yet" to reworked.
- The two holistic findings (lines 189, 191) and open decision 9 now name the line numbers.
- **Awaiting-rework list — item 13 struck through and marked CLOSED.** Both rows are off it.
- **Dated amendment A2 appended** (file went 435 → 502 lines), carrying the before/after table, the
  cap calculation, the reasoning, and the open residue below.

`rework-brief-cd6-cd10.md`
- Title and both section headings carry the line numbers; the two "Located at … row 6 / row 10"
  pointers now give `mental-model.md:25` and `mental-model.md:29`.
- Status changed from "not yet reworked" to reworked, and records that the "re-gate after"
  constraint was **withdrawn by the owner's instruction**.
- **Outcome section appended** with the same before/after and the same open residue.

## Not done, and why — the same defect survives in prose

**`mental-model.md:42`, the integrated narrative:**

> … That failure has a name he checks for: **before admitting a candidate, ask whether it is a role
> rather than a primary concept.**

This is the identical over-reading that Defect 1 removed from line 25 — a past failure restated as
a standing check. It is not one of the two named targets and is not a table row, so I did not fix
it on my own initiative. **It is yours to rule on.** The D7 fix set the precedent: there, the row
and the narrative had to move together, and that propagation was scoped separately.

## What I did not touch

- **No gate re-run.** No verdict file written. Both rows keep their gate status and remain
  **admitted** — the correction does not admit or unadmit anything.
- **No other row.** `mental-model.md` lines 20–24 and 26–30 are byte-unchanged. No S-item, D-item
  or J-item touched.
- **No other model file.** `source-map.md`, `extraction-log.md`, `cue-strategy-model.md`,
  `decision-model.md`, `judgment-criteria-model.md` all untouched; `gate-verdicts/` still 513 files.
- **The engine file and its mirror** — untouched.
- **`ontology/ontology.yaml`** (`4f144876…`) and **`ontology/permanent-rules.md`** (`acd81bd5…`) —
  md5s unchanged, mtimes still 2026-09-26.

Three files changed in total: `mental-model.md`, `build-report.md`, `rework-brief-cd6-cd10.md`,
plus this report.

## Real numbers

`mental-model.md` **105 → 105 lines**. Four words deleted, one citation widened, four clauses cut.
Line 25 cues cell now `S16 (test role versus primary concept)`; fence `p96.txt 902-904`, paragraph
3 lines, cap 80. Line 29: 4 checklist clauses gone, 3 insights present, 4 source citations intact.
Gate verdicts **513, unchanged**. Ontology data md5s `4f144876…` / `acd81bd5…`, unchanged.
`build-report.md` 435 → 502 lines. Two items off the awaiting-rework list, one open residue named.
