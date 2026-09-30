# Final fix 2 report — the residue at `mental-model.md:42`

**Date:** 2026-09-27
**By:** implementation agent
**Instruction:** `final-fix2-task.md` — remove the standing-test framing from line 42, search the
whole model for the same framing, report every hit, fix only line 42, close the A2 residue in the
record.
**Context:** the two-row fix (A2) passed independent testing 7/7. The tester then found the
residue I had disclosed and not fixed. This is the last item on TASK-007.

---

## Line count

| | |
|---|---|
| `mental-model.md` before | **105 lines** |
| `mental-model.md` after | **105 lines** |

Unchanged, as required. One line edited in place — none added, none removed.

---

## Fix 1 — `mental-model.md:42`

### Before

> … and a bank lends to a company already in debt to it. That failure has a name he **checks for**:
> **before admitting a candidate, ask whether** it is a role rather than a primary concept. Buyer and
> seller are secondary; the legal entity and the agreement between them are primary. What he is
> steering toward is **stability** …

### After

> … and a bank lends to a company already in debt to it. That failure **taught him that a role is
> not a primary concept.** Buyer and seller are secondary; the legal entity and the agreement
> between them are primary. What he is steering toward is **stability** …

### What was removed, and what that is

Three things in one construction, all of them the standing-test framing:

| Removed | What it was |
|---|---|
| "has a name he **checks for**" | a standing check the expert runs |
| "**before admitting a candidate**" | the admission-time ordering the source never gives |
| "**ask whether**" | a procedure to run at admission |
| "**rather than**" | the normative reading that turned a diagnosis into a rule |

What replaced it is the reframe the instruction asked for: a named past failure that taught him
something. The substance — a role is not a primary concept — survives, because that is the lesson
and it is the paragraph's point. No new material was added, and the prose was not improved beyond
removing the framing.

### Consistency with line 25

The two sites now agree. Line 25 reads `S16 (test role versus primary concept)`; line 42 reads
"That failure taught him that a role is not a primary concept." **Neither asserts that the
role/primary distinction is applied before admission.** Line 25 states the distinction; line 42
states what a past failure taught. They do not contradict each other.

### Preserved verbatim, verified

| Must survive | Present |
|---|---|
| "Buyer and seller are secondary; the legal entity and the agreement between them are primary." | yes, verbatim |
| the buyer/seller example | yes |
| "Order of work is set by one cost: re-work" | yes |
| "Bottom-up produced a two-year effort that arrived already out of date" | yes |
| "Top-down imposes arbitrary high-level categories" | yes |
| "What he is steering toward is **stability**" | yes |
| "That failure" | yes — retained as the referent |

Absent from line 42 after the fix: "before admitting" (0), "he checks for" (0), "ask whether" (0).

---

## Fix 2 — the search result, stated plainly

**The search found one further occurrence of the same framing. It is not fixed. It is yours.**

Searched the whole model for: the exact fragment `before admitting`; the standing-test patterns
`pre-admission`, `admission test`, `admission time`, `before admit`, `at admission`, `before
accepting`, `before including`; the check-and-ask shapes `checks for`, `check whether`, `ask
whether`; and the substance `rather than a primary concept`, `role rather than`.

### The hit — `extraction-log.md:85` (E33)

> **Check whether a proposed concept is a role before treating it as a primary concept.** The
> reported failure: top-down analysis "typically leads to a failure to recognise that the same
> entity can be both a buyer and a seller …"

**Same defect, same words.** A standing check, with the same "before" ordering. It is worth
flagging that this one sits **upstream** of the row A2 corrected: E33 is the extraction entry
that feeds `cue-strategy-model.md`'s C3 and S16, and the row's gloss at line 25 was a restatement
of it.

**Not fixed.** The instruction for this pass was one line — 42 — and to report anything further
and stop. Fixing an extraction entry would also pull C3 and S16 back into scope, which is a new
decision, not this one.

### Checked and cleared — same words, different meaning

- **`cue-strategy-model.md:16` (C3)** and **`:51` (S16)** — both concern role-versus-primary, but
  neither carries the pre-admission ordering that was the defect. S16 keeps the word "test" —
  "Test a candidate for **role versus primary concept**" — which is the wording you approved at
  line 25 and which passed independent testing 7/7. Retained deliberately. Recorded so the word
  is not later mistaken for a surviving instance.
- **`mental-model.md:21`, `cue-strategy-model.md:14` and `:63`, `judgment-criteria-model.md:23`
  and `:31`, `extraction-log.md:48`** — all use "admission test" for a **different** test: J3's
  importance-and-common-agreement halves, and J10's know-and-share. Not this defect.
- **Every `before admitting` hit in `build-report.md` and `rework-brief-cd6-cd10.md`** — those are
  records *quoting* the removed wording in order to describe the defect. Quotation in a record is
  not an instance in the model.

**Bottom line: line 42 was the only occurrence in the model prose. `extraction-log.md:85` is the
only other one, and it is open.**

---

## Fix 3 — the record

`build-report.md` (435 → 502 under A2, now **599 lines**):

- **Dated amendment A3 appended.** Records what changed at line 42; that it is the same defect
  removed at line 25; that the gates were not re-run and why; and the full search result
  including the E33 hit.
- **The A2 residue reference is closed.** The section headed "One residue, deliberately left open"
  is now marked **CLOSED 2026-09-27, see amendment A3**, with the before/after quoted and the
  pointer to E33 as the new open item.
- **The item 13 closure note is updated.** The sentence "One residue is open and is not part of
  this closure" is replaced: the line 42 residue is now closed by A3, and the E33 occurrence is
  named as the thing that is genuinely open.

The gates were not re-run. This is a correction to a gated artifact, not a rebuild — the same
judgement applied to the D7 fix and to A2, and the one you restated for this pass. The edit removes
a framing the source never gave and introduces no new expert claim, so there is nothing new for a
judge to weigh. `mental-model.md` stays at 105 lines, the gate verdicts stay at 513 files, and both
demand rows stay **admitted**.

## What I did not touch

- **No other line of the model.** Only `mental-model.md:42` was edited.
- **No gate re-run.** No verdict file written; no row's gate status changed.
- **`extraction-log.md`** — found, reported, deliberately not fixed.
- **The engine file and its mirror.**
- **`ontology/ontology.yaml`** and **`ontology/permanent-rules.md`** — live data, md5s
  `4f144876…` / `acd81bd5…`, unchanged.

## Real numbers

`mental-model.md` **105 → 105**. Line 42: 3 framing elements removed, substance and all four other
sentences preserved, 1 required clause verbatim. Search: 4 pattern families, 1 further occurrence
found at `extraction-log.md:85`, 0 fixed. `build-report.md` **502 → 599**; residue reference
closed. Gate verdicts **513**, unchanged. Ontology data md5s unchanged.
