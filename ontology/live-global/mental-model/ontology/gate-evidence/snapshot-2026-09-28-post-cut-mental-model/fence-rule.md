# Fence rule — what a judge may read

Adopted **2026-09-27** on the owner's instruction, replacing the exact-lines-only rule used for the
first gate and the repair re-gate. This is the rule under which every future judge runs.

## The rule

A judge is given **the cited range, plus the paragraph that paragraph sits in. Not more, not less.**

- **Start** at the first line of the paragraph (or list item) containing the first cited line.
- **End** at the last line of the paragraph (or list item) containing the last cited line.
- If the cited range spans several paragraphs, take each of them whole, in order.
- **Cap: 80 lines per paragraph.** If a paragraph exceeds 80 lines, the judge reads the cited line
  ±40 lines within it, and records in the verdict that the cap bound. No paragraph is ever read
  whole if it is longer than the cap.

**The cap is the point.** Without it "traces to a source" stops meaning anything, because a judge
could always widen until something supported the claim. The cap keeps the widening to the
paragraph the author actually pointed at — the unit of argument — and no further.

## Why it changed

The exact-lines rule produced a **false negative on a true claim.** MOBMAS says "concepts and
relations" in all three of its cases. Item `CD5` asserted this and was failed for traceability
because its cited range stopped at `pm.txt:9448`.

The evidence is not one paragraph. It is **two separate list items**, under a shared introducer:

| Case | Lines | Text |
|---|---|---|
| MAS Application | `9440-9445` | "they define **all the concepts and relations** that the agents need to know and share" |
| Resource — processing application | `9450-9452` | "captures **all the concepts and relations** that conceptualise the domains and tasks/services" |
| Resource — information source | `9453-9456` | "captures **all the concepts and relations** that conceptualise the information stored inside" |

Both are introduced by `9435-9437`: "MOBMAS recommends classifying Application ontologies into
two categories: MAS Application ontologies and Resource Application ontologies."

**The old fence cut mid-paragraph.** `9437-9448` took the introducer, then the complete MAS
Application item, then exactly the first line of the Resource Application item — and stopped. The
Resource item's body, `9450-9456`, lay outside it. Under the exact-lines rule that read as
unsupported. It is not unsupported; the pointer was severed mid-argument, which is the one thing
this rule now forbids.

So the corrected fence for the three cases is `pm.txt:9440-9456`: two whole paragraphs, inside
one section, well under the 80-line cap.

Seven items were re-judged under the new rule — see `build-report.md`, "Fence rule change".

## What a judge may never read

Unchanged, and absolute:

- **No sibling artifact.** Not the extraction log, cue/strategy model, decision model, judgment
  criteria model, source map, build report, or pointer table. The artifact under review cites its
  own sources inline, so nothing else is needed.
- **No other judge's verdict.** Every verdict must be that judge's own.
- **No other section of the same source** beyond the cited range and its paragraphs.
- **No excluded file.** `ontology/ontology.yaml`, `ontology/permanent-rules.md`,
  `openspec/specs/ontology/spec.md`, and the agent definition were never in scope and are not now.

If the paragraph does not settle the claim, the verdict is **FAIL** and the reason names what the
paragraph does *not* contain. Widening past the paragraph to find support is itself the failure.

## Where the evidence lives

The two primary-PDF text layers are **`gate-evidence/p96.txt`** and **`gate-evidence/pm.txt`**,
inside this project. They were built and first cited at `/tmp/opencode/mma-gate/`, which is
volatile; 267 verdict files still carry that old path. `gate-evidence/README.md` maps old to new
and records checksums. **New verdicts must cite the `gate-evidence/` paths.** Line numbers are
unchanged by the move — the files were renamed, not re-extracted — so old verdicts remain
verifiable against the new location.

The three working extracts live in `ontology/intent/knowledge-base/extracts/` and never moved.

## Known asymmetry, recorded not resolved

The 462 first-gate verdicts and the 24 repair verdicts were all judged under the **old** rule.
Seven items have been re-judged under the new one. That leaves a known inconsistency: **the
remaining 35 flagged items were failed under a narrower rule than the one now in force**, so some
of them may also pass if re-judged. Re-judging them **is authorised** and has not been done. It is
pending, not an open decision, and is recorded in `build-report.md`.

**Correction, 2026-09-28 — made by the Architect, not the Builder.** The line above previously read
*"Re-judging them was not authorised and has not been done… listed as an open decision."* That was
accurate when written; the owner's authorisation arrived afterwards and the record was never
updated. It misstated the owner's position, which the independent Tester caught as the single open
item blocking closure (`closure-testing-report.md`). Corrected on the owner's direct instruction.
**This one line was made outside the Builder/Tester chain and is therefore the only change in
TASK-007 that no independent Tester has verified.** It is a record correction and changes no model
content, no rule, and no verdict.

### Amendment, 2026-09-27 — a claim may not assert more than the fence contains

Added on owner instruction, arising from the closure of TASK-007.

**The rule.** A claim must not assert more than the source material beside it contains. Where the
fence carries the **substance** of a claim but not its **timing, ordering, necessity or
modality**, the claim fails. The fence is read for support; it is not read for a schedule.

In the owner's plain terms: if the source says *this mistake happened*, we may write *this mistake
happened*. We may not write *so before you do this, always check for that*. The quote was about
something real — just not about when to do it.

**Why the gap existed.** Every check in this family asked one question: *does my cited range back
this claim?* That question is about **support**, and support is not modal. A range can carry a
distinction and say nothing about when the expert applies it.

E33 is the clean demonstration. `P96 §5.2.1` genuinely carries the role-versus-primary
distinction, and genuinely carries no instruction to apply it before admitting anything. The
traceability check looked at the range, found the distinction present, and passed. It had no way
to see the **ordering**, because ordering was never a thing it looked for. The defect lived in the
entailment step inside a single E-entry, between the bolded claim and the quotation beside it —
and **no check in the pipeline ever asked whether the claim said more than the quotation sitting
next to it.** Supporting the *what* was never taken to mean supporting the *when*.

**What this rule does not do.** It does not overturn any verdict already recorded; it governs
future work only. The 462 first-gate verdicts, the 24 repair verdicts and the 35 items still
flagged were all judged without this check, so the asymmetry between *"the range supports the
distinction"* and *"the range supports the distinction **as a procedure**"* is still live in every
one of them. **This amendment names the gap. It does not close it.** Closing it would mean
re-judging existing content under the new rule, which has not been authorised.

### Amendment, 2026-09-28 — a citation that *refutes* a claim is not a citation that supports it

Added after a false premise was carried through three gate runs and caught only by a person.
**The finding, which stands on its own:** a gate that checks *a citation exists* does not catch
*a claim the citation refutes*. Every verdict in this artifact asks "does my cited range back this
claim?" — none asks "does my cited range **contradict** it?"

**How it happened here.** A claim that the ontology is concepts-only reached the model carrying a
MOBMAS citation. **That citation said the opposite** — "concepts and relations", in all three of
MOBMAS's cases. The claim was copied forward, downstream, into the knowledge base, and then into
the model's own reasoning, each step citing the step before. Nobody noticed, because at every step
the citation *was there*. It survived 462 item verdicts, a repair pass, and a holistic PASS ×3.
It was caught by a person, not by the pipeline.

**The one door a claim can come in through.** The material-traceability rule confines model content
to the gathered sources — but **`SOURCES.md` is the one place a claim enters from outside them**.
It records what "a claim in circulation" says, and it is allowed to be wrong in a way the material
is not. So this is the only place needing the refutation check, and the check belongs here:

> **Where a claim is recorded in the knowledge base, the source that bears on it must be read for
> the opposite as well as the supporting sense.** A citation that settles the claim against the
> claim's own text is a **refutation**, and it is recorded as one — not carried as endorsement,
> and not passed along as "a claim in circulation".

**What this does not do.** It does not overturn any verdict, and it is not the reason D5 closed —
D5 was settled by the source and by the owner's ruling 42, and this rule had no part in it. It governs
future work only, and it names the one check the pipeline is missing.

**Read this beside the other half of the story.** The refutation check would have caught the false
premise. It would not have caught the false *attribution* — a correct answer asserted from a source
that did not contain it. That one is not a judging rule, because no judge can see it: it needs a claim
to be traced to the owner or to a cited line, and the record is where that is checked. D5 was mishandled
three times in two days, and only the first of those was a gate failure.
