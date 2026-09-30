# TASK-007 — Final fix 2: independent testing report

**Date:** 2026-09-28
**By:** testing agent
**Artifact under test:** `ontology/mental-models/ontology-manager/mental-model.md`, line 42
**Fixer's claim:** `openspec/tasks/TASK-007/final-fix2-report.md`
**Method:** reuse of the previous pass — reverse the declared edit on the current text, diff
character-by-character, corroborate against an untouched pre-fix copy, then verify the record and
the framework health independently from disk.

---

## Verdicts

| Benchmark | Verdict |
|---|---|
| T1 — line 42, the framing is gone | **PASS** |
| T2 — line 42 and line 25 do not contradict | **PASS** |
| T3 — the search was done, and its result is honest | **PASS** (with a named inventory note) |
| T4 — nothing else moved | **PASS** |
| T5 — the record is closed | **PASS** |
| T6 — the framework's health | **PASS** |
| **Overall** | **PASS** |

---

## T1 — line 42, the framing is gone — PASS

### The diff (reconstruction, trusted because it is checked from disk)

Reversed the declared edit on the current line 42 and diffed character-by-character:

```
BEFORE  … That failure has a name he checks for: before admitting a candidate, ask whether it is
        a role rather than a primary concept. …
AFTER   … That failure taught him that a role is not a primary concept. …
```

Exactly **one changed block** on line 42: the span

`has a name he checks for: before admitting a candidate, ask whether it is a role rather than`

replaced by

`taught him that a role is not`

(Apart from that span the line is byte-identical: line 42 is 1,024 chars before and 961 chars
after — 63 removed, nothing added.)

### Corroboration against an untouched pre-fix copy

The reconstructed BEFORE fragment

> "That failure has a name he checks for: before admitting a candidate, ask whether it is a role rather than a primary concept."

is present, verbatim (whitespace-normalised), in **`rework-brief-cd6-cd10.md`** — mtime
**2026-09-28 03:44:58 +0100**, untouched before the fix2 window (07:51–07:54 +0100). It is also
quoted in the pre-fix gate record `gate-verdicts/FINAL-2/judge-traceability.md` (mtime
2026-09-27 11:55). Both confirm the reconstructed original is the real original, not a novel.

### Framing absent, lesson intact

| Check on current line 42 | Result |
|---|---|
| "before admitting" | absent |
| "he checks for" | absent |
| "ask whether" | absent |
| "rather than a primary" | absent |
| buyer/seller example (bank lends to a company already in debt) | present |
| "Buyer and seller are secondary; the legal entity and the agreement between them are primary." | present verbatim |
| "Order of work is set by one cost: re-work" | present |
| two-year bottom-up effort that arrived already out of date | present |
| top-down imposes arbitrary high-level categories | present |
| "What he is steering toward is **stability**" | present |
| "That failure" retained as referent | present |

**No new material.** The whole-file reconstruction (reversal applied to the entire file, then
diffed) shows **only line 42 differs** — no other line, no new sentence, no reworded prose beyond
removing the framing. The two failure modes were watched: the fix rewrites exactly one clause and
nothing else.

## T2 — line 42 and line 25 do not contradict — PASS

- Line 25 reads `S16 (test role versus primary concept)` — no "before admitting", no admission
  order.
- Line 42 reads "That failure taught him that a role is not a primary concept." — a past lesson,
  **not** a standing check run at admission time, and no ordering claim.
- Neither site asserts the role/primary distinction is applied *before* admission. The two now
  say the same thing: the distinction exists and is worth testing; no pre-admission ordering is
  invented.

## T3 — the search was done, and its result is honest — PASS

### Independent search — I ran my own sweep, not the report's

Pattern families checked across the whole model area (excluding gate-verdicts, then including
them): the exact fragment `before admitting`; the standing-test patterns `pre-admission`,
`admission time`, `at admission`, `before accepting`, `before including`; the check-and-ask shapes
`checks for`, `check whether`, `ask whether`; the substance `rather than a primary concept`,
`role rather than`.

**Live occurrences of the framing, after the fix: none.** The only place the standing-test
construction ever lived in the model prose was line 42, and it is gone. The reconstruction proves
line 42 was the only live occurrence — reversal leaves every other line identical.

### The disclosed further occurrence — confirmed, confirmed untouched

`extraction-log.md:85` (**E33**) carries the same defect in the same words: *"Check whether a
proposed concept is a role before treating it as a primary concept."* A standing check with the
same "before" ordering, sitting upstream of C3/S16. It is **present on disk**; `extraction-log.md`
mtime is **2026-09-27 11:34:17 +0100** — untouched through the fix2 window, and not fixed. The
fixer disclosed it and stopped, exactly as instructed. That is a pass: honestly disclosing a found
location is a pass; nothing unnamed was fixed (mtimes show **only** `mental-model.md` and
`build-report.md` changed during the fix window).

### Search inventory note — same-word hits the fixer's report did not list, named here

The fixer's report enumerated "checked and cleared — same words, different meaning" and named
`cue-strategy-model.md:16`/`:51`, the `admission test` hits, and the build-report/rework-brief
records. My independent sweep surfaced three same-word locations the report did not list. I name
them so nothing passes silently; each is **same-words-different-meaning or a record**, none is the
framing, and none was touched:

| Location | Words | Classification | mtime (untouched) |
|---|---|---|---|
| `cue-strategy-model.md:39` (S3) | "ask whether the extension is **required** at all" | different meaning — a *necessity* check, not a role-vs-primary admission order | 2026-09-27 11:33:52 +0100 |
| `cue-strategy-model.md:84` | quotes "before admitting it" as what S16's repair removed | record (repair log) quoting removed wording | 2026-09-27 11:33:52 +0100 |
| `cue-strategy-model.md:97` | "the only handling … was the 'before admitting' that traceability removed" | record (re-gate outcome) quoting removed wording | 2026-09-27 11:33:52 +0100 |
| `gate-verdicts/S16/*` (traceability :25-26,:51; domain-relevance :5-6; cognitive-content :5) | quotes of the removed wording | gate records of the removal | 2026-09-27 09:21 +0100 |
| `extraction-log.md:157` (E3 drop note) | quotes S3 | record | 2026-09-27 11:34 +0100 |

The live model, the rows agents will read, carries **no** remaining instance of the framing. The
only same-framing residual anywhere is E33, disclosed and open. **T3: PASS.**

## T4 — nothing else moved — PASS

- `mental-model.md` is **105 lines** (105 → 105). 
- Line 25/29: the whole-file reversal shows only line 42 differs from the pre-fix state; line 25's
  gloss is `S16 (test role versus primary concept)` with the "before admitting" absent, and line 29
  is the A2-approved "drafted to be necessary and sufficient as far as natural language allows."
  The first fix's state is undisturbed. (Verified by direct byte checks of the key cells; the
  reconstruction-diff guarantees the rest.)
- Verdict files: **513 files** present; **0 newer than 2026-09-28 07:50 +0100** (i.e. nothing
  written during the fix window — the gates were not re-run).
- Ontology artifacts hashed independently:

```
4f1448769a3227c59ce4b518a1a80d10  ontology/ontology.yaml
acd81bd5abbcdf106f5a32f78f152470  ontology/permanent-rules.md
```

Both match the previous pass's record exactly — byte-identical.

## T5 — the record is closed — PASS

- `build-report.md` (now 599 lines) carries **Amendment A3 — dated 2026-09-27**: what changed at
  line 42, that it is the same defect removed at line 25, that gates were not re-run and why (a
  correction to a gated artifact, not a rebuild — same judgement as A1/A2), and the full search
  result including the E33 occurrence.
- The open-residue reference is **closed**: the section headed "One residue, deliberately left
  open" is marked **"CLOSED 2026-09-27, see amendment A3"**, with before/after quoted and E33 named
  as the genuinely open item. The item 13 closure note is updated accordingly. The record no longer
  claims outstanding work that is already done.

## T6 — the framework's health — PASS

- `openspec validate --all` → **14 passed, 0 failed (14 items)**. ≥14 is required; achieved.
- Engine file untouched by this fix: both `ontology/.opencode/agent/ontology-manager.md` and its
  mirror at `~/.config/opencode/agent/ontology-manager.md` have mtimes **2026-09-28 03:13 +0100** —
  hours before the fix2 window; neither was written during it. Their content was verified in the
  previous pass and is unchanged here by mtime + the fix-window file list (only `mental-model.md`
  and `build-report.md` were written in that window): engine still grants `bash`, still names the
  mental model, still routes through the Decision agent, has no model pin, mirror byte-identical
  (9,077 bytes).
- The five agents still pinning a model is **TASK-019**, not a finding here. Noted and moved on.

---

## Overall verdict: **PASS**

The one-line fix is exactly that — one line, one clause, nothing else. The standing-test framing
is gone from the model prose in every wording I could find; the buyer/seller lesson and every
other sentence survive verbatim; line 25/29 and the verdict files are undisturbed; the ontology
data is untouched; the record is honestly closed with the E33 residual disclosed and open; the
framework validates at 14. The two failure modes the brief warned of were specifically watched:
no paragraph rewrite, and no silent third occurrence — the only same-framing residual (E33) was
disclosed, confirmed on disk, and left for the owner.

## What I could not check, honestly

- **Byte-level proof of the full paragraph against a pristine pre-fix copy.** No pristine copy of
  the whole file exists (no `.git`, no backup; opencode `session_diff` JSONs are empty). The
  reconstruction + two untouched pre-fix quotations are the strongest evidence available and they
  are consistent; the whole-file reversal diff leaves exactly one line different. This is the same
  limitation the previous pass reported, and the method is the one the brief told me to reuse.
- **The fixer's internal search history** — I verified the *result* of the search from disk
  (independent sweep) and the *honesty* of the disclosure (E33 present, untouched, disclosed), but
  I cannot reconstruct the exact command sequence the fixer ran. Verdict: PASS in substance,
  because the model state is what matters and it is independently verified.