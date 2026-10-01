# Rework brief — CD6 (`mental-model.md:24`) and CD10 (`mental-model.md:28`)

**Issued:** 2026-09-27, by owner instruction.
**For:** the Mental Model Agent. Two rows only. Nothing else in the model may be touched.
**Status: reworked 2026-09-27 on owner instruction.** Both rows are no longer awaiting rework — see
"Outcome" at the foot of this brief and dated amendment A2 in `build-report.md`. **The gates were
not re-run**: this is a correction to a gated artifact, the same judgement already applied to the
D7 fix. Neither row's gate status changed; both remain admitted.

Both rows are **currently admitted** (both passed their item-level gate 3/3). The findings below
come from the holistic gate re-run (`gate-verdicts/FINAL-2/`) and are recorded in `build-report.md`
lines 187–191 and 255. A rework means narrowing a row that was wrongly admitted — the same kind of
act as the TASK-007 repair, not a fresh build.

Read `fence-rule.md` before judging anything. The fence is the cited range **plus its containing
paragraph**, capped at 80 lines. The evidence cited below is under the corrected fence.

### Note, 2026-09-28 — line pointers, and one corrected slip

A change made elsewhere in the model that day shifted line numbers here and was reverted the same
day. Two small movements survive, both caused by the record of that change being kept: **CD6 is
now at `mental-model.md:24`** and **CD10 at `:28`** — both re-verified against the file on
2026-09-28 after the gate-record removal shortened it. **Both rows themselves are
unaffected by that episode** and this brief's findings stand as issued.

**One correction, predating 2026-09-28:** decision D3 is at `decision-model.md:31`, not `:40` as
this brief's header implied; the `:40` citation was already wrong when written and is fixed. For
the current judging rule — including the check this brief's subject case turns on, that a citation
is read for the opposite as well as the supporting sense — see `fence-rule.md`.

---

## CD6 — `mental-model.md:24` — "Where do we start, and how do we not pay for it twice?"

Located at `mental-model.md:24` (6th row of the cognitive-demands table).

### Defect 1 — S16's "before admitting" is a diagnosis hardened into a test

The row carries the gloss **"S16 (test role versus primary concept before admitting)"**.

The repair already removed "before admitting it" from **S16** in `cue-strategy-model.md` for
exactly this reason, and the removal is not reflected here. Under the corrected fence,
`p96.txt 825-832` is a **diagnosis of a past failure**, not a pre-admission test:

- 825-826: "the primary concepts are the legal entities and the relationships between them (i.e.
  sale agreement). Buyer and seller are secondary concepts; they are roles defined in terms of the
  sale agreement."
- 828-832: treating roles as primary means systems "can not recognise that multiple roles may
  correspond to the same underlying legal entity" — producing banks lending to companies already in
  debt, and duplicate per-account statements.

**Fix — pick one, do not blend:**
- **(a) Drop the gate.** Keep the diagnosis as the rationale it is, and let the row stop asserting
  a step the source does not contain.
- **(b) Re-ground it as a precedence rule.** The paragraph's real content is *which kind outranks
  which*: the legal entity **and the relationship between them** outranks a role, because a role is
  only ever defined in terms of that relationship. A cue written that way is a genuine adjudicator.
  A cue written as "test whether it is a role" is not, because its own trigger already answers it —
  the cognitive judge made this exact point against S16 at
  `gate-verdicts/FENCE-RULE-2/S16-cognitive-content.md`.

Option (b) is the one the source actually supports. Do not take it without carrying the
identity-resolution consequence with it, or the row is back to a label test.

### Defect 2 — the overturn clause is carried here but cited elsewhere

`build-report.md:187` records that the narrative's **overturn clause** is carried in CD6
(`mental-model.md:24`) but
supported only outside the row's own cited range. The clause is "keep overturns as history"
(S18). Its source is `p96.txt 903-904`, §5.3 Review: "Critically review definitions, revising as
appropriate; where important decisions were made overturning previous decisions, keep track of the
changes as a set of historical notes."

CD6 cites "P96 §5.2.1, §5.3, §5.4", so the section is nominally in range — but the row's line-level
fence must actually contain `903-904`, and it currently does not. **Either widen CD6's fence to
include `p96.txt 903-904` under the corrected paragraph rule, or move the clause to the row that
cites it.** Do not leave a clause resting on a range the row does not carry.

---

## CD10 — `mental-model.md:28` — "How is the definition itself made?"

Located at `mental-model.md:28` (10th row of the cognitive-demands table).

### Defect — the row restates a published checklist

The holistic cognitive judge found this admitted row reads as a **restated fact**, and it is right.
Six of the row's clauses are the source's own guideline bullets, in the source's order:

| Row clause | Source |
|---|---|
| "necessary and sufficient as far as natural language allows" | p96.txt 890-891 |
| "non-circular" | p96.txt 888-889 |
| "with relationship to similar terms indicated" | p96.txt 885-887 |
| "clarification carried as separate notes" | p96.txt 891-892 |
| "examples given" | p96.txt 893 |

The whole list is `p96.txt 880-893`, introduced "In all cases the following guidelines were
followed". A reader of that fence can write the row word for word. That is the restatement test,
and the row fails it.

### What the fence does supply that is not a checklist

Two things in the row's own cited range are genuine decisions, and they are the row's best content:

1. **Judged only in company with its siblings, which means suspending the dictionary sense.** The
   dictionary/thesauri/glossaries appear at p96.txt 883 as something to *use*; suspending the
   ordinary sense is a move against the grain, and the row states it without its cost.
2. **The two-layer write, and the conflict it resolves.** `p96.txt 894-900` names a genuine
   trade-off: "the text version of the ontology served as the specification for producing code"
   *and* "there was a requirement that it be accessible to non-technical readers", resolved by
   writing twice — "relatively informal" in the text version, "equivalent, but technically more
   precise definitions" beside the code.

**Fix:** cut the five checklist clauses down to the two decisions, and state the conflict in (2)
explicitly — that necessary-and-sufficient precision and non-technical accessibility pull against
each other, and that the source resolves it by writing twice rather than compromising. The row
already gestures at "written twice" but never says what it is resolving, which is why it reads as
a list.

---

## Constraints on this rework

- **Two rows only.** Do not touch CD1-CD5, CD7-CD9, CD11, any S-item, any D-item, any J-item, or any
  other artifact.
- **Take away, never add.** No new source, no re-pointing to a section the row does not already
  cite. Where a row's content shrinks, that is the correct outcome.
- **Re-gate after.** Each reworked row goes to all three judges under the corrected fence rule, in
  a new directory — do not overwrite `FENCE-RULE-2/` or `REPAIR/`. A row that fails stays in the
  artifact flagged and unadmitted, with the failure recorded. It is not deleted.
- **A row may end up flagged.** That is a legitimate result and is not a failure of the rework.
  Two of the eleven demands are already flagged (CD4, and this pair may join them).
- Judge independence: no judge sees another judge's verdict.

---

## Outcome — 2026-09-27

Both rows reworked on the owner's instruction. **The "re-gate after" constraint above was
withdrawn by that instruction**, which ruled this a correction to a gated artifact on the same
judgement already applied to the D7 fix. The gates were **not** re-run; no verdict file was
written; neither row's gate status changed. Both remain **admitted**.

**CD6 — `mental-model.md:24`**

- **Defect 1 fixed.** The four words "before admitting" are gone from the S16 gloss, which now
  reads `S16 (test role versus primary concept)`. The body of the row is untouched. The gate
  label is retained because it indexes `gate-verdicts/CD6/`.
- **Defect 2 fixed, and the cap does not bind.** The row's line-level fence now carries
  `p96.txt 902-904` for the overturn clause. The §5.3 Review paragraph is **902-904, three
  lines**, so the 80-line-per-paragraph cap in `fence-rule.md` is not approached; the fence was
  widened to the whole paragraph rather than leaving the citation short. Citation reached, not
  capped.

**CD10 — `mental-model.md:28`**

- Four transcribed checklist clauses cut: "non-circular, with relationship to similar terms
  indicated, clarification carried as separate notes, and examples given". The row shrinks; that
  is the correct outcome under "take away, never add".
- All three insights kept: normative not descriptive; judged only beside its siblings; written
  twice when it feeds code.
- All source citations kept — `U98 §4 (§1.5.3)`, `P96 §5.2.2` in the cues cell and `P96 §5.2.2,
  U98 §4` in the criteria cell are unchanged. The evidence was sourced and does not go.
- **"necessary and sufficient as far as natural language allows" was kept.** It is one of the five
  clauses the holistic judge listed, but the owner's instruction named only the other four, and
  J5 (untouched) rests on necessary-and-sufficient. Recorded here as a deliberate call, not an
  oversight.

**Not done, and why.** The same "before admitting" over-reading survives in the integrated
narrative at **`mental-model.md:42`** — "That failure has a name he checks for: before admitting a
candidate, ask whether it is a role rather than a primary concept." That line is not one of the
two named targets and is not a table row, so it was left alone. It is the same defect as CD6
Defect 1, in prose. **It is the owner's to rule on**, exactly as the D7 propagation was.
