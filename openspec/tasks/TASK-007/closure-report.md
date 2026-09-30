# Closure report — one defect, one origin

**Date:** 2026-09-27
**By:** implementation agent
**Instruction:** `closure-task.md`, then the same pass re-authorised for round B.
**Status:** closed. **Round A** moved a claim. **Round B** added the rule. One site changed in each
round; one instance kept on stated grounds; nothing left open on either.

| Round | What it did | Where |
|---|---|---|
| **A** | Corrected the claim at its origin | `extraction-log.md:85` (E33) |
| **B** | Added the rule that makes the origin stop recurring | `fence-rule.md:83` |

---

# Round A — where the claim enters the family, and why

## The claim

*Check whether a proposed concept is a role before treating it as a primary concept.*

## Where the claim enters the family, and why

**The origin is `extraction-log.md:85` — the bolded synthesised claim of entry E33.**

Not the cue model. Not the mental model. Those were copies. E33's claim read:

> **Check whether a proposed concept is a role before treating it as a primary concept.**

and its own supporting quotation, immediately below it, is a **report of a failure that happened**:

> "The root of the problem is the failure to recognise that the primary concepts are the legal
> entities and the relationships between them (i.e. sale agreement). Buyer and seller are
> secondary concepts; they are roles defined in terms of the sale agreement."

The claim asserts two things that quotation does not contain — **an imperative** ("check whether")
and **a temporal ordering** ("before treating it as"). The quotation supports a diagnosis and a
lesson. That gap is the whole defect.

### Why three passes each cleared a copy and another turned up

**1. The E-entry format binds the claim to nothing.** The format is
`| ID | **claim**. <quoted support> | Type | Source |`. The synthesis comes **first**, in bold; the
quotation follows as illustration, not as premise. A synthesiser can attach a merely *topically*
related quotation to a claim of any strength and the entry still reads as sourced.

That this is a real hazard is visible in the neighbouring entries. E31, E32 and E35 are imperatives
too — but in each, the source's own imperative carries it: "Start with work areas that have the
most semantic overlap", "Initially, do not commit to any particular meta-ontology". **E33 is the
entry where the source's language is descriptive of a failure and the synthesis converted it into
an imperative. The format permits that conversion and nothing in the pipeline objects.**

**2. The family inherits by citation, not by reading.** C3 and S16 cite `E33`.
`mental-model.md` cited `P96 §5.2.1`. The over-reading therefore travelled as a **pointer**. A
traceability judge checking a row's fence saw the failure, not a procedure — and because the claim
was topically supported by that fence, the judge passed it. **The break is in the entailment step
inside a single E-entry, and no downstream check inspects that step.** Every gate in the family
checks "does the cited range support this claim", which it did. Nothing checked "does the claim
say more than the quote sitting next to it".

**3. So clearing a copy changed nothing about the pointer.** A2 stripped the words from CD6's
gloss at line 25. A3 stripped them from the narrative at line 42. Both left E33 standing, and E33
is what C3, S16 and the mental model were built from. **The claim was never migrating between
files — it was being re-derived from the same unrepaired source every time it was noticed
somewhere new.** That is why one-site-per-pass could not converge, and it is the finding no
previous report gave.

---

## The change

| Site | Before | After |
|---|---|---|
| `extraction-log.md:85` — E33 claim | **Check whether a proposed concept is a role before treating it as a primary concept.** | **The expert's lesson: a role is not a primary concept.** |

One line, in place. `extraction-log.md` 165 → 165 lines.

### No quotation was touched

Verified byte-identical after the edit:

- `"typically leads to a failure to recognise that the same entity can be both a buyer and a seller, with respect to a given organisation"`
- `"The root of the problem is the failure to recognise that the primary concepts are the legal entities and the relationships between them (i.e. sale agreement). Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement."`
- `"Consequently, banks lend money to companies already in debt to them"`
- the paraphrase `company A complains that B owes it money, B responds that A owes it more`

Type column `cue / judgment (primary vs role)` and line pointer `P96 §5.2.1` unchanged. **The claim
moved; the evidence did not.** No stop condition was reached.

The new claim asserts exactly what the quotation contains: a role is secondary; the legal entity
and the relationship are primary. No imperative, no ordering. It also now matches what A2 and A3
left in the mental model — `mental-model.md:42` says "That failure taught him that a role is not a
primary concept"; E33 now says "The expert's lesson: a role is not a primary concept." Origin and
copies agree.

---

## Why it can no longer be written again

Searched the whole content family — `mental-model.md`, `extraction-log.md`, `cue-strategy-model.md`,
`decision-model.md`, `judgment-criteria-model.md`, `fence-rule.md`, `source-map.md`,
`gate-pointer-table.md` — for the ordering co-occurrence and for the substance.

**No artifact in the family now supplies "before admitting / before treating it" together with the
role-versus-primary test.** The ordering existed in exactly one place, and it was the origin. With
it gone the claim has no premise anywhere in the content, so it cannot be re-derived.

The eight words still appear in `build-report.md` and `rework-brief-cd6-cd10.md` — and in the
`## Repairs` and `### Re-gate outcome` tables at `cue-strategy-model.md:84,97`. **Those are
records quoting the removed wording in order to describe the defect.** Correct, and left. I did not
tidy the last two passes' history, as instructed.

---

## Considered and left, with reasons

| Site | Left because |
|---|---|
| **`cue-strategy-model.md:51` (S16)** — "Test a candidate for **role versus primary concept**." | Carries a procedural verb but **no admission ordering**, so it is not the defect and does not supply the claim's missing half. The wording is what you approved at `mental-model.md:25` and what passed 7/7. And S16 is one of the seven items that "may not be repaired again without a new authorisation" (`build-report.md:247`) — a second repair is behind that gate. **This is the one residual procedural frame in the family. If you want the verb gone too, S16 is the site and the authorisation is the gate.** |
| **`cue-strategy-model.md:16` (C3)** — "A proposed 'concept' is really a **role** (buyer, seller) rather than a primary concept." | States the distinction and its consequence. Asserts no procedure and no ordering, and is entailed by the quotation. Its substance is the same lesson `mental-model.md:42` now carries. Admitted, and not the defect. |
| **`mental-model.md:25`, `:42`** | Already corrected by A2 and A3. |
| **`cue-strategy-model.md:84,97`**, `build-report.md`, the brief | Records quoting removed wording to describe it. Left per your boundary. |

On C3 and S16 I judged rather than deferred: the test is whether the row asserts a procedure the
source does not give. C3 does not. S16 does, mildly, but carries no ordering and is already
flagged and unadmitted — so it is not propagating as accepted cognition.

---

## Search: files and what each yielded

| File | Result |
|---|---|
| `mental-model.md` | `primary concept` at :25 and :42 — both the **corrected** forms. No defect. |
| `extraction-log.md` | **E33 at :85 — the origin. Fixed.** |
| `cue-strategy-model.md` | S16 :51 (left, above); C3 :16 (left, above); :84 and :97 are repair records. |
| `decision-model.md` | No occurrence. |
| `judgment-criteria-model.md` | No occurrence of the claim. Its J3/J10 "admission test" language is a **different** test — importance-and-agreement, and know-and-share. |
| `fence-rule.md` | No occurrence. |
| `source-map.md` | No occurrence; does not restate E33. |
| `gate-pointer-table.md` | No occurrence. |

Patterns searched: the exact fragment `before admitting`; the ordering co-occurrence with
role/primary; `before treating`, `before accepting`, `before including`, `at admission`,
`pre-admission`; the check-and-ask shapes `checks for`, `check whether`, `ask whether`; and the
substance `primary concept`, `role rather than`.

---

## Line count

| | |
|---|---|
| `mental-model.md` before | **105** |
| `mental-model.md` after | **105** |

Untouched by this pass. `extraction-log.md` 165 → 165, one line edited in place.

## Boundaries held

No gate re-run. All **513** verdict files untouched. `mental-model.md` at 105.
`ontology.yaml` and `permanent-rules.md` untouched at all. Engine file, mirror and permissions
untouched. The five pinned models left to TASK-019.

## Found but not fixed, and could not do

- **S16** — left on the stated grounds above. Needs your authorisation, not my judgement, to change.
- **The format-level cause.** Round A could not fix it: the E-entry format permits a synthesis
  that outruns its own quotation, and that is what let this regenerate twice. Correcting the
  content did not close that hole. **Round B closes it.**

---

# Round B — the rule

**Authorised in plain terms: don't say more than the quote next to you actually says.** If the
source says *this mistake happened*, we may write *this mistake happened*. We may not turn it into
*so before you do this, always check for that*. The quote was about something real — just not about
when to do it.

**Placed in `fence-rule.md:83`**, inside the section **"Known asymmetry, recorded not resolved"**,
as a dated amendment. That section is where real unresolved gaps are held, and this gap is now
named rather than merely present. Not the extraction log: there is no format section there, and
`fence-rule.md` is the file that decides what counts as support.

## What the amendment says

**The rule.** A claim must not assert more than the source material beside it contains. Where the
fence carries the **substance** of a claim but not its **timing, ordering, necessity or
modality**, the claim fails. The fence is read for support; it is not read for a schedule.

**The gap that made it necessary.** Every gate in the family asked one question — *does my cited
range back this claim?* That question is about support, and **support is not modal**. A range can
carry a distinction and say nothing about when the expert applies it. E33 is the clean
demonstration: `P96 §5.2.1` genuinely carried the role-versus-primary distinction, and genuinely
carried no instruction to apply it before admitting anything. The traceability check looked at the
range, found the distinction present, and passed. **It could not tell the difference, because the
ordering was never a thing it looked for.** Supporting the *what* was never taken to mean
supporting the *when*. That is the asymmetry, written down.

## Is the asymmetry now closed?

**No. It is named, and it is prevented going forward. It is not closed, and I am not going to
close it because the one instance is fixed.** The honest position:

**What round B does close.** A future E-entry that converts a descriptive source into a procedural
claim will now fail on the specific ground that was previously invisible. The origin no longer
regenerates, because the reason it regenerated is now a rule rather than an accident.

**What still slips through — and this is the part I would not paper over:**

1. **Everything already judged.** The 462 first-gate verdicts, the 24 repair verdicts and the 35
   items still flagged were all judged without this check. Every one of them was passed or failed
   by a gate that could not see ordering. The rule has **zero retroactive force** — a verdict
   already passed does not become wrong because a rule now exists. Any of those 521 verdicts could
   have admitted a claim like E33's, and no one would know from the verdict files.
2. **The 35 flagged items are the live risk.** They are already known to have been failed under a
   narrower rule than the one now in force. Round B does not touch them. They are named, not
   checked.
3. **A rule is not a mechanism.** Nothing enforces this. It binds a judge who reads it and a
   synthesiser who knows it. A claim that over-asserts and is never re-read against its own
   quotation will not announce itself.
4. **The seam is at synthesis time, and the rule bites at gate time.** An E-entry's bolded claim is
   written *before* any fence exists, by an agent synthesising from the source. The rule is in
   `fence-rule.md`, so it bites when something reads the fence. It does not reach back to the
   moment the claim was written — it only bites if that entry is later gated, and only if the
   reader applies the new check to the *claim-and-quote pair* rather than to the range alone.
5. **Propagation is still unconstrained.** A claim admitted once was free to propagate to three
   copies, which is exactly what happened here. The rule prevents a bad claim from being *created*;
   it does not stop a good-looking one from being copied onward, and it does not make copies
   re-checked against the origin.
6. **Implicit over-assertion.** The rule bites hard on explicit timing ("before", "first", "at
   admission"). It bites less reliably where the excess is implicit — "necessary and sufficient",
   "must", "always", "the admission test has two conjunctive halves". Whether a claim asserting
   those is saying more than its range is a judgement, and judgements disagree.

**What would actually close it,** in order of cost: (a) re-judging the 35 flagged items under the
new rule, which is unauthorised; (b) a sweep of the admitted content for explicit ordering claims,
also a re-judgement and also unauthorised; (c) making the check mechanical — a gate that compares
the claim's modal and temporal content against the range's, rather than leaving it to a reader.
Only (c) closes it in principle. (a) and (b) are cheap and would close it in practice, but they are
re-judgements, and re-judging is not mine to do.

## What this round did not do

- **No gate re-run.** All 513 verdicts untouched. A rule governs future work; it does not overturn
  a verdict that already passed, and none was re-opened.
- **No evidence touched.** Round B read nothing from the extraction log except to confirm round
  A's fix is still in place. The quotations, the type column, the line pointers and the gate status
  of E33 are exactly as they were. **Round A moved a claim; round B added a rule. Neither touches
  evidence.**
- **No re-judging.** I did not re-open E31, E32, E35 or any neighbouring entry now that the rule
  exists, and I did not sweep the family for entries that would fail it. **The one entry I believe
  would fail the new rule on its own terms — S16's "Test a candidate for role versus primary
  concept" — was already named in round A, before the rule existed, and is already flagged and
  unadmitted.** I am naming nothing further, because naming more would be re-judging, and that is
  yours to decide, not mine.

## Final state

| | |
|---|---|
| `extraction-log.md` | 165 → 165 lines, E33 claim corrected in place, evidence byte-identical |
| `fence-rule.md` | 81 → 112 lines, one dated amendment inside the named section |
| `mental-model.md` | **105 lines, untouched by both rounds** |
| `gate-verdicts/` | **513 files, untouched** |
| `ontology.yaml` | `4f144876…` unchanged |
| `permanent-rules.md` | `acd81bd5…` unchanged |

Both rounds are complete. The claim was corrected at its origin, the reason it could regenerate
twice is now a written rule, and the asymmetry the rule exposes is recorded as open rather than
closed.
