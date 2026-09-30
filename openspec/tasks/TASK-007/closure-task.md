# TASK-007 — Closure pass: one defect, one origin

**Your report goes to:** `openspec/tasks/TASK-007/closure-report.md` (this folder)

## The problem, stated once

**One defect has appeared at three sites.** It is the same eight words each time.

- `mental-model.md:25` — **removed.** Corrected, independently verified.
- `mental-model.md:42` — **removed.** Corrected, independently verified.
- `extraction-log.md:85` (E33) — **still there.**

**Both previous passes were given one site at a time, and both named a site that was already a copy.** That is why each pass cleared a place and then another turned up. **Do not treat this as three fixes. Treat it as one defect that is being regenerated from something upstream that still carries it.**

**The defect:** a claim is made that the expert tests whether a proposed concept is a role **before admitting it** as a primary concept. The source does not say this. The source reports a *failure that happened*, and a lesson drawn from it. The claim converts a past failure into a standing admission-time procedure, and it is repeated in three places as though the source said it.

## Your task, in your own words

**Find where that claim is generated, and make it stop being generatable.**

You are not given a list of sites. Work out where the claim enters the content family, correct it at the source, and deal with any remaining instances of the same claim. **If you believe an instance should stay, say why and leave it** — an instance you keep on stated grounds is fine; one you keep without noticing is not.

**The test of done is not "I fixed the three I was told about." It is: this claim cannot be written again from anything still in the family.**

## Constraints — these are the boundaries, not the method

**The quoted source text in `extraction-log.md` is the record. It does not change.** The quotations, the line pointers, and the gate status are what that file exists to preserve. If correcting the claim would require altering a quotation, **stop and say so** — the claim is what moves, never the evidence.

**A summary that describes a quote must not assert more than the quote contains.** That rule is the thing being violated. Hold yourself to it wherever you make a change.

**Gate records are not content.** `build-report.md` and `rework-brief-cd6-cd10.md` quote the removed wording *to describe the defect being fixed*. That is correct and must stay. You may add a dated record of this pass; you may not rewrite the history of the last two.

**The content family to search** is the model files, not the records:
`mental-model.md` · `extraction-log.md` · `cue-strategy-model.md` · `decision-model.md` · `judgment-criteria-model.md` · `fence-rule.md` · `source-map.md` · `gate-pointer-table.md`

**Boundaries — do not cross:**
- **No gate re-run.** This is a correction to a gated artifact, not a rebuild. All 513 verdict files stay untouched.
- `mental-model.md` stays **105 lines**.
- `ontology.yaml` and `permanent-rules.md` are live data. **Do not touch them at all.**
- The engine agent file, its mirror, and permissions are already fixed and verified. **Not this task.**
- The five agents still pinning a model is TASK-019. **Not this task** — leave it.

**Scope is yours to judge.** You were told last time that fixing the extraction entry would pull two cue rows into scope. Judge that yourself from what the rows actually say. If they do not need to change, do not change them. If they do, say why. **What I am forbidding is silence, not scope.**

---

# Round B — close the hole, not just the instance

You stopped and asked instead of adding a rule unasked. That was right, and it is now authorised. **This is the second half of the same closure pass. Do both in one report.**

## The ruling

**A claim may not assert more than the evidence quoted beside it contains.**

If the source reports *a failure that happened*, the claim may report that failure and the lesson drawn from it. It may **not** convert it into a procedure the source never stated. A quotation that mentions a distinction does not license a claim about *when* to apply it.

**Where it goes: `fence-rule.md`, in the section titled "Known asymmetry, recorded not resolved."** Not the extraction log — there is no format section there to put it in, and `fence-rule.md` is the artifact that decides what counts as support.

**Write it as a dated amendment.** Say what rule is added, where, and why the gap existed.

## Why that section, and not a new one

That section exists to hold gaps that are real and not yet solved. **This gap is now named rather than merely present:** every gate in the family asks *"does the cited range support this claim."* Nothing asked *"does the claim say more than the quotation sitting beside it."* The range genuinely did support a role-versus-primary distinction — it just did not support the ordering, and the check could not see the difference.

**If you think the asymmetry is now fully closed, say so and say what would still slip through.** Do not close it just because the one instance is fixed.

## What this does not do

- **No gate re-run.** A fence rule constrains future work. It does not retroactively re-judge a verdict that already passed, and nothing in the existing verdicts is being overturned.
- **The quotations, line pointers and gate status in `extraction-log.md` stay exactly as they are.** Round A moved a claim; Round B adds a rule. Neither touches evidence.
- **The existing content is not re-judged.** You are not re-opening E31, E32, E35 or anything else because the new rule exists. If you believe a specific existing entry now fails the new rule, **name it and stop** — that is a decision for the owner, not yours.

## Your report

**Round A:**
- **Where the claim enters the family, and why** — this is the part I most need, and the part no previous report gave.
- Every site you changed, with before and after.
- **Every site you considered and left, with the reason.**
- The search: which files you searched, and what you found in each.
- Line count of `mental-model.md` before and after.

**Round B:**
- The rule as you wrote it, and where you placed it.
- Why that section, in your reading.
- **What would still get through under the new rule.**

**Both rounds:**
- **Anything you found and did not fix. Anything you could not do.**
- Any existing entry you believe now fails the new rule — **named, not touched.**
