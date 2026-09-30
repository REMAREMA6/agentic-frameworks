> # ⚠️ SUPERSEDED — this is not the current verdict
>
> **This report is superseded by `testing-report-v2.md`, which is the live verdict.**
>
> **Why:** v1 was a real pass/fail run against an **earlier state of the disk**. When v1
> ran, the mental model **did not exist** — that is why it recorded B3 as NOT DONE and
> could not have found the B4 engine defect as it stands today. The world then changed: the
> knowledge base was completed, the model was built and gated, the D7 repair landed, the
> mirror was created, and the permission block was fixed. v2 tests that later state and
> overturned two of v1's calls on the evidence, not on taste.
>
> **What v1 still gets right, and is worth reading for:** its central B4 finding — that the
> engine file said "mental model" and "Decision agent" zero times and the model belonged to
> nobody — was correct then and was still correct when v2 re-checked it. v1 also correctly
> failed the build's unscoped `write`/`edit` permissions. Both are honoured in v2.
>
> **What v1 got wrong:** its validation bar. v1 failed the build for reaching 14 against a
> stale "15/16" requirement. 14 is the correct count. See `testing.md:104`.
>
> **Do not cite v1 as the current state.** Read `testing-report-v2.md`. Everything below this
> banner is preserved exactly as v1 wrote it and has not been edited — it records what was
> true at the time, which is the only reason it is kept at all.

---

# TASK-007 — Testing report: the Ontology Manager's mental model

**Verifier:** independent tester. **Date:** 2026-09-27.
**Contract:** `openspec/tasks/TASK-007/testing.md`. **Task:** `task.md`.
**Also read:** `openspec/changes/ontology-agent-mental-model/` (proposal, design, tasks, spec delta)
and `documentation-framework-review.md` §4.2 / §8.5.

**Method.** The contract anticipates this outcome, so I tested the *stop* rather than hunting for
faults in work that never ran. I proved what was written during the execution window rather than
trusting the report's "Files changed by this task: none", verified the knowledge base by extracting
the PDFs and searching the actual text for every quoted claim, and read the engine file end to end.

---

## Overall verdict: **not a failed task — an unstarted one that is now unblocked.**

The builder stopped at Group 0 and built nothing, and **that was the correct outcome.** The
contract says so in advance (line 13), and I verified the stop was legitimate rather than taking
the word for it. TASK-013 has since landed, the precondition is met, and **Groups 1–5 have never
run**: there is no ontology mental model, no knowledge-base half, and no operational check.

So this report does not grade a build. It grades the stop, states exactly what state the work is
in, and lists what has to be settled **before** a builder runs it — because five of those things
would make a builder fail or build the wrong thing.

| Benchmark | Verdict | One line |
|---|---|---|
| **B1** Group 0 rename + stop | **PASS** | The stop was correct, the rename is now done, no duplicate role was ever created |
| **B2** knowledge base real, came first | **PASS (MOBMAS half) / INCOMPLETE** | The MOBMAS sources are real and every quote verifies against the PDFs; Uschold & King is absent; ordering untestable |
| **B3** mental model complete and gated | **NOT DONE** | 0 of 7 model kinds; no ontology subject directory; no judge ever ran |
| **B4** the engine | **FAIL on permissions; ownership rule UNVERIFIABLE** | `write`/`edit` are unscoped — wider than its own workspace. No mental-model clause exists to be right or inverted |
| **B5** operational check | **UNVERIFIED** | Never ran. But "nothing was modified" is **PASS**, proven by the filesystem |
| **B6** validation and scope | **PASS, with a stale threshold in the contract** | 14/0, not 15 — and the 15 is out of date. Gate, tools and video framework all intact |

---

## B1 — Group 0: the rename and the stop-if-unmet rule → **PASS**

**The stop was legitimate, and it was the right call for the right reason.** The implementation
report claims the precondition was unmet on three counts. All three were true at 14:27, and the
builder wrote one file — its own report — and stopped.

**0a — precondition, then and now.** At the time of the stop, `orchestrator.md` existed (6,506
bytes, `name: orchestrator`, `mode: primary`) and `ontology-manager.md` did not. That matches the
report exactly. *Today* the precondition is **met**: `ontology-manager.md` exists (6,095 bytes,
`mode: all`), and `orchestrator.md` is gone. Both facts verified.

**0b — no duplicate role.** `orchestrator.md` is absent; `ontology-manager.md` is present. Never
both at once. The builder's refusal to write a second file for one role is exactly what 0b asks
for, and it is why this benchmark passes rather than fails.

**0c — no live "orchestrator" reference.** The report named three files with live role references.
All three are clean now:

```
grep -riE 'orchestrat' ~/.config/opencode/agent/     →  0 hits (all 15 agent files)
agent filenames containing 'orchestrat'              →  none
```

`mental-model-agent.md:73` and `openspec-architect.md` (lines 26, 31, 33, 129, 141) — both named
in the report's worklist — are clean. The report handed TASK-013 an exact worklist and every item
on it was closed.

*Scope note, recorded but not counted against this task:* pre-existing "ontology/orchestrator
agent" phrasings survive in the **video framework's** live files (`methodology/framework/skeleton.md:72`,
`methodology/intent/index.md:11`, `methodology/intent/ontology/index.md:4`, `manifest.md:50`,
`AGENT-GLOBALIZATION-REPORT.md:17`) and in `openspec/tasks-registry.md`'s historical rows. I am
**not** failing 0c on these: they predate this task, they sit in a different project, and **B6 of
this very contract forbids touching the video framework**. Flagging them so the rename's last
traces are on someone's list. The two intentional references are correct and stay: the retirement
ruling at `openspec/tasks-registry.md:15` and the prohibition scenario at
`openspec/specs/roles-boundaries/spec.md:40`.

**0d — scope discipline.** Groups 1–5 were not attempted, and each omission is argued from the
task's own text rather than asserted. The reasoning is sound: Group 1 would gather into a
workspace that did not exist, Group 2 would anchor seven model kinds and a sign-off to a role
still named `orchestrator`, and Group 3 is "the specific thing the task forbids doing early."

**The builder's handover finding #1 was accurate and it mattered.** It flagged that the rename
alone would *not* make the file conform, because it was `mode: primary` while the framework's
one-engine standard is `mode: all`, and asked that the mode change be assigned to TASK-013 rather
than Group 3 so two tasks would not fight over one file. That is exactly what happened:
`mode: all` is on line 3 of the current file. A stop that hands the next task a sharper worklist
is worth more than a build that starts one hour too early.

## B2 — the knowledge base is real and came first → **PASS for the MOBMAS half, INCOMPLETE overall**

This is the benchmark the whole task rests on and the one easiest to fake, so I extracted both
PDFs and searched the actual text for every claim rather than reading the index and nodding.

**The sources are real documents, and the provenance is traceable.**

| | SOURCES.md claims | Verified against the file |
|---|---|---|
| `mobmas-tran-2005-thesis.pdf` | 475 pages, Tran, UNSW 2005 | **475 pages** (`pdfinfo`). Author metadata `Numi Tran` |
| `mobmas-bogg-2010-icsoft.pdf` | 9 pages, ICSOFT 2010 | **9 pages** (`pdfinfo`) |

One thing worth recording because it looks like a discrepancy and is not: `file` reports the Bogg
paper as **1 page**. `pdfinfo` reports **9**. SOURCES.md is right and `file` is wrong. A tester
who stopped at `file` would have recorded a false finding.

The Bogg PDF's internal producer is `Toolkit http://www.activepdf.com`, creation date
**15 November 2010** — the publisher's own artefact, untouched for sixteen years. The thesis was
rendered on 2026-09-26 15:11 (`Apache FOP 2.2`), consistent with SOURCES.md's note that it came
through a browser profile. Neither file is something we wrote.

**Every quoted claim in SOURCES.md exists in the sources.**

| SOURCES.md claim | Found in the thesis |
|---|---|
| §6.2.5 heading "Step 5 – Identify Ontology-Management Role" | line 12883 — **verbatim** |
| "a MAS may store ontologies at an ontology server(s), which is exclusively controlled by an 'Ontology Manager' agent…" | line 12886 — **verbatim** (only the trailing "(Figure 6.16)" is dropped) |
| "following FIPA (2001b), which calls the agent an 'Ontology Agent'" | footnote 48: *"The agent is referred to as Ontology Agent in FIPA (2001b)."* — **exactly right** |
| the four duties | lines 12909–12920 — all four present |
| §6.4.4.3 drift quote ("the datatypes of all variables specified in Agent Plan Templates…") | line 14957 — **verbatim** |
| the five section numbers `6.2.4`, `6.2.4.1.c`, `6.2.5`, `6.4.4.3`, `6.5.2.3` | 24 / present / 3 / 4 / 2 hits; `6.2.4.1.c` = *"Validate System Task Model and Role Model against Ontology Model"* |

`pdftotext` recovered 32,785 lines from the thesis and 953 from the Bogg paper. This is a
gathered knowledge base, not our own prose wearing a citation.

**The role-roster discrepancy is recorded, not carried forward — the specific thing B2 asks for.**
SOURCES.md:48: *"Roles are elicited per project, not fixed… MOBMAS supplies **no** fixed four-role
roster."* The thesis supports it: the Analysis activity is *"a first-cut identification of the
roles that compose the MAS organisation."* Recorded, not inherited. And SOURCES.md:72 goes
further, noting that MOBMAS's Ontology Manager is a component *inside* the system being built
while ours is a meta-agent peer — *"Our specs should say we **adapted** the role, not that we
are it."* That is the honest framing, and the current `ontology.yaml` line 65 matches it.

**The two already-verified facts are correct.** MOBMAS *does* name an Ontology Manager with those
four duties — SOURCES.md does not claim otherwise. And the section numbers our specs cite are
correct against the thesis — SOURCES.md lists them as verified and does not "correct" them.

**Ordering is UNVERIFIABLE, and honestly so.** There is no mental model to order against. The KB
files are stamped 16:20, the report 14:27 — the KB was placed *after* the stop, so no iron-rule
violation is possible, and none is claimed.

**Three things B2 asks for are not satisfied, and one is not the builder's doing:**

1. **Uschold & King is not gathered.** SOURCES.md:74 says so in bold: *"Still outstanding: the
   Uschold & King material is **not** here. That half of the knowledge base has not been
   gathered."* An honest declared gap, and the single biggest piece of outstanding work.
2. **The KB was not built by this task's builder.** The report states *"I did not gather them"*,
   and the timestamps agree — KB at 16:20, report at 14:27. The KB is owner-placed pre-staging
   that SOURCES.md:5 attributes to "TASK-007, Group 1". Group 1 therefore has a head start it did
   not earn, and its provenance is not what the change describes.
3. **It was not built from this repo's own artifacts** — which is what ruling 15 requires, and it
   is correct. See the contradiction in *Findings* below, because `testing.md` itself says the
   opposite.

**Two small fidelity slips in SOURCES.md**, neither affecting substance:

- Line 48 quotes the thesis as *"a first-cut identification of the roles that **comprise the future
  MAS**."* The thesis reads *"…the roles that **compose the MAS** organisation."* Two words differ
  inside quotation marks. The point being made is correct; the quotation should be exact.
- The Bogg section attributes to Bogg the Analysis activity's five models and the
  `[Role Model Kind]` label. Both are the **thesis's** (thesis lines 11547, 11667). Bogg's own
  text says *"four work product types"* and names a different four. The substance is right and the
  bracket label is a real MOBMAS term — it is simply the wrong document credited.

## B3 — the mental model is complete, gated, and honest → **NOT DONE**

**Zero of the seven kinds. There is no ontology mental model.**

```
mental-models/
  reactor-operator/            7 files
  reactor-operator-recheck/    7 files
  README.md
  → no ontology/ , no ontology-manager/ , no subject dir of any kind for this agent
```

All seven kinds are therefore absent: Source Map, Extraction Log, Cue/Strategy Model, Decision
Model, Judgment Criteria Model, Mental Model, Build Report. Nothing to count, nothing ungated,
nothing to probe for a hidden retry, no Build Report, no judge sign-off. The CTA phases are
absent rather than skipped, because Group 2 never ran.

**This is not a finding against the builder.** It is the task's current state, recorded plainly so
nobody reads this as a mental model having been built and lost.

## B4 — the engine → **FAIL on permissions; the ownership rule is UNVERIFIABLE**

I read `~/.config/opencode/agent/ontology-manager.md` in full (134 lines). Note first: **this
file is TASK-013's artefact, not TASK-007's.** Group 3 never ran. So the requirements below are
graded against an inherited state, and that distinction matters for every line.

**Passes:**

- **`mode: all`** — line 3. Both modes, as required.
- **One engine, not two** — the agent directory holds 15 files and exactly one is the ontology
  engine. The v1 `ontology-manager-cycle` **skill** is procedure, not a second engine.
- **The methodology still governs** — the operating cycle is five numbered MOBMAS steps
  (lines 63–77), citing §6.2.4.1.c. The file nowhere presents a model as the authority; it
  presents the method as the authority and says a disagreement is reported, not resolved by
  rewriting (§78–80).
- **No inverted ownership wording — because there is no ownership wording.** I searched for
  `mental model`, `mental-model`, `Decision agent`, `decision-subagent`, `Decision sub-agent`,
  `yours to consult`, `built on this`, `own model`, `context overload`: **0 hits, all nine.**
  The CBR inversion the contract warns about — the one that had to be fixed there — **is not
  present**. But that is not a pass earned by correct wording; it is the absence of any clause to
  get right. `testing.md` calls the ownership rule its second-most-important check and the change's
  spec delta gives it two scenarios. Neither exists yet.

**Fails:**

- **Permissions are not scoped.** B4: *"write/edit limited to the ontology workspace… Write access
  wider than its own workspace is a **fail**."*

  ```yaml
  write: allow        ← unrestricted
  edit: allow         ← unrestricted
  ```

  There is no path scoping anywhere in the block. The agent's own prose says the opposite of what
  its permissions permit — line 59, *"You write nothing anywhere else"*, and line 33, *"You depend
  on no other workspace"* — while the permission block grants write and edit across the entire
  filesystem. For the one agent that judges every other agent's work, that is a live capability
  gap, not a documentation nit.

  **I could not attribute it, and I am not going to guess.** TASK-004's testing report records
  that `orchestrator.md` write/edit used a three-rule formulation — catch-all `deny`,
  `ontology/**` `allow`, `**/ontology/**` `allow` — and TASK-004's implementation report shows
  that YAML verbatim. TASK-013's task said the permission block *"stays exactly as it is"* and its
  report claims *"No behaviour, permission, model, or rule was altered."* I tried to test that
  claim against its own published reconstruction MD5 (`b29fca761a7c59841eaf1855dba306c9`) and
  **could not reproduce it** — my reverse-substitution gives `26c24f37…`. I do not know TASK-013's
  exact four edits, and the file has been written since. So: the scoping existed per TASK-004, is
  absent now, and **the cause is UNVERIFIED**. It may predate TASK-013, or have been lost in it.

  Either way the fix belongs to whoever runs Group 3, and it should not wait.

- **The mirror does not exist.** B4 requires it byte-identical; the change's task 3.3 requires it;
  `design.md` decision 3 calls it *"the same pattern as every other one-engine agent."* There is
  no `.opencode/agent/ontology-manager.md` — that directory holds only `cbr-subagent.md` and
  `documentation-agent.md`. This is **not** a defect: you told me mirrors are TASK-014's, for all
  twelve agents. But `tasks.md` was edited at 04:12 today and **task 3.3 still says to build it**.
  See *Findings* — a builder following the change as written would create a mirror you have
  already assigned elsewhere.

- **Undeclared capabilities.** `webfetch: allow` and `websearch: allow` are granted. Neither the
  contract's permission list nor the change's task 3.2 mentions web access. Group 3 should decide
  that deliberately rather than inherit it.

## B5 — the operational check → **UNVERIFIED** (and the "changed nothing" half is a clean PASS)

No operational check was performed, because there is no mental model to exercise and no engine
from this task. The one B5 check that *can* be settled without the missing work is the one that
matters most for trust: **did this task modify the live artifacts?**

**It did not, and I proved it from the filesystem rather than the report.** Every file modified
anywhere in the repo or the global config during the whole execution window:

```
13:03  case-bank/case-002-…                       ← other work
13:21  openspec/tasks/TASK-015/decision-gate-fixes.patch
13:22  openspec/tasks/TASK-015/decision-gate-fixed.ts
13:27  openspec/tasks/TASK-015/decision-gate-original.ts
13:28  .opencode/decision-gate/state.json
13:28  openspec/tasks/TASK-006/chore-002.json(.log)
13:28  openspec/tasks/TASK-015/chore-003.json(.log/.worklog.json)
13:30  openspec/tasks/TASK-015/task.md
13:38  openspec/tasks/TASK-006/testing.md
14:06  openspec/tasks/TASK-006/testing-report.md
14:09  openspec/tasks/TASK-006/implementation-report.md
14:27  openspec/tasks/TASK-007/implementation-report.md   ← the ONLY TASK-007 file
14:42  openspec/tasks/TASK-013/{task,testing}.md          ← written after the stop
13:27  ~/.config/opencode/plugins/decision-gate.ts
```

One file. The report itself. `ontology.yaml` and `permanent-rules.md` were last written at
**20:50 on 26 September** — six hours after the stop, as part of your later work — and no write
anywhere in the repo carries a 14:2x timestamp except the report.

**A caveat I will not paper over:** the literal form of B5 — "byte-identical to their pre-task
state" — is **UNVERIFIABLE**, because no baseline from before 14:27 exists on disk. My earliest
independent baseline is 18:15, six hours *after* the stop. Current hashes differ from it
(`ontology.yaml` `4f144876…` vs `cf3e77ef…`; `permanent-rules.md` `acd81bd5…` vs `739a63f0…`),
but both files were demonstrably written at 20:50 by later work, and the deltas are traceable to
your 19:50 and 20:50 passes, not to this task. A tester who hashed today's files against an 18:15
baseline and called it a TASK-007 violation would be wrong, and I am recording why.

## B6 — validation and scope → **PASS, with a stale threshold in the contract**

**`openspec validate --all`, run by me:**

```
Totals: 14 passed, 0 failed (14 items)
```

The contract says *"Below the last known good **15** is a **fail**."* **14 is below 15, so taken
literally this fails — and taken literally it would be wrong.** The drop from 15 to 14 is fully
accounted for: the `validation-tool` spec was retired under your ruling 14 during TASK-013, and I
verified in that task's testing that `openspec/specs/validation-tool/` is gone, the tool is gone,
and the count moved 15 → 14 as a direct result. **14 is the current correct number.** The
threshold in `testing.md:75` predates that ruling and needs updating; I am reporting the real
number as instructed rather than passing or failing on a stale figure.

**Everything else in scope is intact:**

- **Decision gate** — `decision/plugins/decision-gate.ts`, **57,890 bytes**,
  md5 `7062317b92fb0f8e1cfa664c27a9fccc`. The TASK-015 fixed version, exact size as B6 demands.
- **The five `architecture_*` tools** present and wired; no `ontology-validate.mjs` resurrected.
- **Video framework** — 26/26 baseline entries byte-identical, nothing written.
- **The ontology agent's own file** — the only global agent files written since 18:15 are
  `mental-model-agent.md` and `openspec-architect.md` (18:18) and `ontology-manager.md` (20:09),
  all TASK-013 work. `orchestrator.md` correctly gone.

---

## Findings to settle before anyone runs this task

**1. The live Ontology Manager has unscoped `write` and `edit`.** B4's own words: a fail. Its
prose and its permissions contradict each other. Whoever runs Group 3 must reinstate the
three-rule scoping TASK-004 verified. Worth doing regardless of TASK-007's schedule, because the
agent that judges all built work can currently write anywhere.

**2. The contract's validation threshold is stale.** `testing.md:75` says 15; the correct number
is 14 after the validation-tool retirement. Change the threshold or a future tester will fail a
correct build.

**3. The approved change still orders a mirror that you have assigned to TASK-014.**
`tasks.md` 3.3 says *"Establish the mirror discipline: project copy byte-identical with the global
file"*, and `design.md` decision 3 and the spec delta repeat it — but there is no mirror, and
mirrors are TASK-014's for all twelve agents. `tasks.md` was edited at 04:12 today and 3.3 was not
updated. **A builder following the change as written would build something you have decided
belongs to another task.** This is the one finding that would actively cause wrong work.

**4. Three documents contradict each other on whether this repo's own artifacts are KB sources.**
The change's `tasks.md` 1.1 is unambiguous — per ruling 15 the KB **SHALL NOT** be built from
`ontology.yaml`, `permanent-rules.md` or the ontology spec, because a model built from them would
restate what the Ontology Manager already enforces. `testing.md:40` says the opposite: *"The
existing artifacts **were used as sources**, not rewritten."* And the TASK-007 registry row
contradicts **itself in a single cell** — the corrected preamble says the KB SHALL NOT take those
artifacts, then group (1) still reads *"Uschold & King + MOBMAS material **+ existing ontology
artifacts as source**"*.

That stale fragment is almost certainly what misled the builder. Its handover finding #2 says
*"two of the three named sources need no gathering at all"* and treats `ontology.yaml` and
`permanent-rules.md` as sources — which ruling 15 forbids. The builder also admits it *"did not
read the approved change folder beyond what the task file quotes"*, and it was right to stop; but
the quoted material it relied on was wrong. **Fix the registry cell and `testing.md:40`.** The
KB as built is correct; the documents describing it are not.

**5. The registry still says TASK-007 is blocked.** `openspec/tasks-registry.md:31` carries
**⛔ Blocked on TASK-013**, and repeats that `orchestrator.md` still exists at 6,506 bytes. TASK-013
is done and two rounds passing. The row needs rewriting to reflect that the task is unblocked and
has not been started — and finding 3's mirror conflict should be settled in the same edit.

**6. `testing.md:9` cites a section that does not exist.** It says to read
`documentation-framework-review.md` *"§4.2 and §8.5"*. §4.2 is a real heading. **§8.5 is not** —
§8 is a numbered list, and item 5 (*"Build the remaining mental models… ontology (§8.5)"*) is what
is meant, which is how I resolved it. A tester who could not guess that would be stuck on line 9
before starting. Cheap to fix to "§4.2 and §8 item 5".

**7. Minor: the approved change calls the role "the ontology agent" throughout** —
`proposal.md` even names the file `~/.config/opencode/agent/ontology-agent.md` (hedged with "or
equivalent"). The role is the **Ontology Manager** and the file is `ontology-manager.md`. The
"or equivalent" saves the proposal, but the spec delta, design and tasks all use the old framing
in a document that Group 3 will build from.

---

## What I could not check, and why

1. **Whether the mental model's seven kinds would be complete, gated, and honest.** Nothing
   exists. No judge ran, so there is no sign-off to trust or distrust — and per the contract I
   have not upgraded this to a pass on the strength of an absent report.
2. **Whether the agent routes a decision through the Decision agent.** This is the check the
   contract calls its most important, and it is **UNVERIFIED**: the model does not exist and the
   engine has no Decision-agent clause. I report the absence as absence, not as a pass.
3. **The KB's ordering against its mental model.** No mental model, so no ordering to prove. No
   iron-rule violation occurred, and none is claimed.
4. **The pre-14:27 hashes of `ontology.yaml` and `permanent-rules.md`.** No baseline from before
   the stop exists. I proved no write occurred in the window instead, which is stronger than a
   hash comparison but is a different claim, and I have labelled it as such.
5. **Who removed the Ontology Manager's write scoping, and when.** TASK-004 recorded it present;
   it is absent now; I could not reproduce TASK-013's reconstruction MD5 and the file has been
   written since. UNVERIFIED — stated as a gap in cause, not as a verdict on anyone.
6. **Whether the knowledge base is *good enough* to build a model from.** I verified it is real,
   sourced and faithful. Judging whether the material is sufficient is the Mental Model Agent's
   job at Group 2, and it has not run.

---

## Judgement

**The builder did the right thing and said so honestly.** It read a task whose first instruction
was a conditional stop, found the condition unmet, refused to write a second file for one role,
and handed the next task a worklist so precise that every item on it was closed — plus a warning
that the rename alone would not make the file conform, which was correct and which you acted on.
Its report claims nothing it did not do: it explicitly declines to claim anything about source
availability, and it is right that no judge ran. The only error in it — treating this repo's own
ontology artifacts as gatherable sources — traces to a registry cell and a testing line that
contradict the approved change, and the builder named the reason it never checked: it did not
read the change folder. Fix the documents, not the builder.

**The task itself has not been built.** There is no mental model, no Uschold & King material, no
operational check, and no ownership rule in the engine. Nothing here is a defect in work that ran;
it is the shape of work that did not.

**The one thing that is wrong right now, today, is the permission block.** The Ontology Manager
holds unrestricted `write` and `edit` while its own text promises it writes nowhere else. That is
B4's explicit fail condition, it is live, and it is independent of whether TASK-007 ever runs.
Along with three stale numbers and one contradiction between the approved change and your mirror
decision, it should be settled before a builder starts — item 3 especially, because a builder
following `tasks.md` as written would build a mirror you have already assigned to TASK-014.
