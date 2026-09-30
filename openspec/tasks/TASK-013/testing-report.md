# TASK-013 — Testing report: the name "Orchestrator" is retired

**Verifier:** independent tester. **Date:** 2026-09-26.
**Tested artifact:** the rename of the Orchestrator role to Ontology Manager, and the
`mode: primary` → `mode: all` change.
**Contract:** `openspec/tasks/TASK-013/testing.md`.
**Method:** every verdict below is backed by a hash comparison, a parse, or a validator run I
performed myself. The decisive technique was a **reverse-substitution test**: reverse the rename
in the current file and check whether the result reproduces the pre-task hash the Builder froze.
Where that reproduces the baseline, "only the name changed" is *proved*, not asserted.

---

## Verdicts at a glance

| Benchmark | Verdict | One-line reason |
|---|---|---|
| **B1** — the agent file | **PASS** | Renamed (old file gone), `name: ontology-manager`, **`mode: all`**, and model + all 14 permissions + the ontology cycle + the "never decides" rule all intact. |
| **B2** — live references in the two other agent files | **PASS** | 5 + 1 sites renamed, meaning intact, and both files **reverse-substitute to their exact pre-task hashes** — provably nothing else changed. |
| **B3** — the ontology did not silently break | **FAIL** (3e only) | Graph is perfect — **27 relations checked, 27 resolved, 0 dangling**; counts proven unchanged. But the **MOBMAS source attribution was never fixed**: line 67 still claims MOBMAS defines our four roles. |
| **B4** — the permanent rule kept its meaning | **PASS** | The twins say identically the same thing, and `permanent-rules.md` **reverse-substitutes to its exact pre-task hash** — the substance is byte-identical. |
| **B5** — history is byte-identical | **PASS** | Every archive, every completed task record, and the prohibition verified byte-identical against the frozen baseline. Both name-directions checked. |
| **B6** — validation and scope | **PASS** (one disclosure gap) | `openspec validate --all` = **15 passed / 0 failed**. No ontology mental model, no mirror, other workspaces untouched, gate still 57,890 bytes. The Builder left the mirror's absence **unmentioned**. |

### Overall verdict: **FAIL** — narrowly, on one line

Five of six benchmarks pass, and **all three of the things the contract says matter most are
correct**: the ontology graph still resolves, `mode: all` is set, and history survived intact.

The task nonetheless fails, on a single sub-check the contract names explicitly:

> B3e — *"The role-model line no longer claims MOBMAS defines our four roles… **Leaving the
> original claim in place is a fail**."*
> How to judge — *"do fail on … a falsified MOBMAS citation."*

`ontology/ontology.yaml:67` still reads:

```
definition: "MOBMAS Role Model: the four roles (Architect, Ontology Manager, Builder, Tester) and their frozen boundaries."
```

Only the name token moved. The attribution — that MOBMAS publishes this quartet — is exactly the
false claim the task assigned to this task to remove. The Implementation Report states at §4 that
this line *"was also corrected"*; **it was not corrected.** That report sentence is not accurate.

The fix is one line. Everything else in the build is sound.

---

## B1 — The agent file → **PASS**

| | Check | Result |
|---|---|---|
| 1a | Renamed | `ontology-manager.md` exists; **`orchestrator.md` does not** — not both. No other file in the agent dir carries the old name. |
| 1b | Identity | `name: ontology-manager` |
| 1c | **Mode** | **`mode: all`** — checked in the frontmatter and again by grep; the string `primary` appears **0 times** in the file |
| 1d | Preserved | model, all 14 permissions, the ontology-cycle description, and the "never decides" rule — all present |
| 1e | No drift | No behaviour, permission, or rule rewritten |

On 1c specifically, since the contract says to check it twice: the frontmatter block reads
`name: ontology-manager` / `mode: all` / `model: opencode/big-pickle`, and an independent
`grep -c primary` returns **0**. TASK-007's blocker is genuinely cleared.

On 1d, verified in the file rather than assumed:

- **model** — `opencode/big-pickle` (line 4), unchanged.
- **permission block** — all 14 entries present and intact, including every denial:
  `bash: deny`, `validate_artifact: deny`, and all five `architecture_*: deny`. The body even
  restates them as enforced (line 86: *"You never obtain a denied capability through another route"*).
- **the ontology cycle** — the description (line 5) still carries the full cycle: *"inspect the
  changed models, refine the Ontology Model, then validate and verify the other models against it
  — and reports drift and consequences to the user in plain language."* The 6-step operating cycle
  is intact at lines 51–60, MOBMAS §6.2.4.1.c / §6.4.4.3 / §6.5.2.3 references and all.
- **"never decides what should exist; sends it back to the user"** — present in **three** places:
  line 5 (*"Never decides what should exist; if it discovers a needed architectural change, it
  stops and sends it back to the user"*), line 62 (*"The user takes it to the Architect. You never
  decide that"*), and line 72 (*"**Decide what the system should become.** That is the Architect's
  authority, never yours."*).

On 1e: the file reads coherently end to end. The only textual consequences are the two the
Builder disclosed in §2 — two redundant appositives dropped (the description's
`The Orchestrator. The Ontology Manager for this system` → `The Ontology Manager for this system`,
and `You are the Orchestrator — this system's Ontology Manager` → `You are the Ontology Manager`).
Both are correct English, neither changes meaning, and disclosing them was the right call.

Size and hash match the report exactly: 6,461 bytes, `73224b354f227c59ec7fafb9801b78d5`.

---

## B2 — Live references in the two other agent files → **PASS**

**This is the strongest pass in the report, because it is proved rather than argued.** I reversed
the rename in each current file and compared against the pre-task hash the Builder froze in
`/tmp/opencode/t13-baseline.md5`:

| file | reverse-substituted md5 | pre-task baseline md5 | only the name changed |
|---|---|---|---|
| `openspec-architect.md` | `cac6e76228e1b91384a3d11457db846e` | `cac6e76228e1b91384a3d11457db846e` | **YES** |
| `mental-model-agent.md` | `5324056d93c6302a6590db992ee59acd` | `5324056d93c6302a6590db992ee59acd` | **YES** |

Both reproduce their originals **exactly**. No permission, no tool, no behaviour, no rule differs
in either file — that is now a cryptographic fact rather than a claim, and it discharges the
contract's *"If a permission, a tool, or a behaviour differs, that is a fail"* without relying on
reading carefully.

**The meaning survived**, which the contract asks me to check separately from the name:

- `openspec-architect.md:26` — *"You are the Architect, one of two planning agents in this system
  (the other is the Ontology Manager). You decide **what should exist**. No other part of the
  system decides that — not the Ontology Manager, not the Builder, not a validator tool."*
- `openspec-architect.md:31` — *"**The Ontology Manager** converts and validates. It decides only
  whether something conforms — never what should exist."* ← this is precisely the three-part
  meaning the contract requires: **converts and validates**, **decides only conformance**,
  **never what should exist**.
- Sites at lines 33, 129, 141 are reference lines only (5 sites, 6 occurrences — line 26 names the
  role twice, as the report noted).
- `mental-model-agent.md:73` — 1 site: *"…or the Ontology Manager's outputs."*

---

## B3 — The ontology did not silently break → **FAIL** (on 3e)

This is the benchmark the contract calls *"the benchmark that matters most"*, so I did the
counting myself rather than reading it off the report.

### 3a — Entity renamed → PASS

`- name: ontology-manager` is concept #2 of 19. `orchestrator` is **no longer a concept** in the
file. 9 relations originate from the role; 0 terminate at it.

### 3b — No dangling relations → PASS

> ### **Relations checked: 27 — Relations resolved: 27. Dangling: 0.**

I parsed `ontology/ontology.yaml` and resolved every endpoint against the declared concept set:

```
concepts declared            : 19
relations declared           : 27
from: endpoints checked      : 27    dangling: 0
to:   endpoints checked      : 27    dangling: 0   (entries with no to:: 0)
```

The dangerous failure this task existed to prevent — a rename that drops one of the nine
relations — **did not happen**. All nine survive, pointing at the new name.

### 3c — Counts unchanged → PASS, proved independently

The contract permits UNVERIFIED here if the pre-task state cannot be reconstructed. It can — and
not from the Builder's report. **TASK-002's implementation report and testing report enumerate the
ontology by name**, and both files are verified byte-identical to their pre-task hashes in B5, so
they are trustworthy evidence of the *before* state:

- `TASK-002/implementation-report.md:12-13,16` — **concepts (19)**, **relations (27)**,
  sections `concepts/relations/constraints` **19/27/5**, and it names all 19 concepts, including
  `orchestrator`, and describes 9 relations involving it.
- `TASK-002/testing-report.md:13` — *"Sections present: `concepts` (19), `relations` (27),
  `constraints` (5)."*

I compared the **concept set**, not just the count:

```
TASK-002 (pre-rename) : 19 concepts
on disk now           : 19 concepts
set identical (modulo the rename) : True
missing : []      extra : []
relations on disk : 27   (TASK-002 recorded 27)  -> identical
relations FROM the role : 9   (TASK-002 recorded 9)  -> identical
```

A rename changes names, never structure. Confirmed by set equality against an untouched record.

### 3d — Constraint target → PASS

Every one of the 5 constraints' `applies_to` targets resolves — 0 dangling across all of them:

```
[OK] architect-decides-what-exists        applies_to=1  dangling=[]
[OK] pass-fail-is-mechanical              applies_to=1  dangling=[]
[OK] files-are-the-memory                 applies_to=8  dangling=[]
[OK] tester-does-not-use-validation-tool  applies_to=2  dangling=[]
[OK] permanent-rules-never-reinterpreted  applies_to=5  dangling=[]
```

`permanent-rules-never-reinterpreted` names `ontology-manager`, so **the permanent-rule constraint
still applies to the renamed role**. It did not silently stop applying.

### 3e — Source attribution corrected → **FAIL**

This is the failure.

**Before** (quoted in `task.md:81`):
> *"MOBMAS Role Model: the four roles (Architect, **Orchestrator**, Builder, Tester)…"*

**Now** (`ontology/ontology.yaml:67`, verbatim):
> `definition: "MOBMAS Role Model: the four roles (Architect, Ontology Manager, Builder, Tester) and their frozen boundaries."`

**The name token moved. The attribution did not.** The line still labels our quartet as a MOBMAS
element — it still asserts that MOBMAS publishes a fixed role roster, which is the falsehood the
contract states as verified fact:

> *"MOBMAS (Tran & Low, 2008) is a methodology whose Analysis activity **derives** roles per
> project — it publishes **no** 'Orchestrator' and **no** quartet. The line must now separate **the
> method (MOBMAS's)** from **the roles (ours)**, and keep the citation."*

I searched the whole file for any separation of method from roles — for *"Analysis activity"*,
*"derived"*, *"per project"*, *"our roles"*. **There is none.** The word `MOBMAS` still sits
directly in front of our four roles and nothing anywhere in the ontology qualifies it.

Note what is *not* wrong: the citation is real and was correctly **kept**; the four names are
correctly renamed; and no invented published claim was substituted in. The Builder did half the
job — the half that was mechanical — and left the half that needed judgement.

**The Implementation Report says otherwise.** §4: *"The role-model line 67 was also corrected — it
had attributed the four roles to the wrong source."* Only the name inside the same false
attribution was changed. I am recording this because the report presents an unperformed edit as a
completed one.

**Why it matters beyond this task.** TASK-007's own testing contract says: *"If the KB repeats our
old claim that MOBMAS defines the four roles, that is a **fail**. Recording the discrepancy is a
pass; silently inheriting the wrong claim is not."* The wrong claim is still sitting in
`ontology.yaml`, which is precisely the file a mental-model build would read. TASK-007 would
inherit it.

**The fix** is one line, keeping the citation and separating the two things — e.g. *"Ontology of
this system: the four roles (Architect, Ontology Manager, Builder, Tester) and their frozen
boundaries, identified by applying the MOBMAS Analysis activity to this domain."*

### 3f — Still valid MOBMAS data → PASS

The ontology validates **as data**, not merely as parseable YAML — checked by running the
validator with a manifest resolved against the real ontology file:

| fixture | result | rules fired |
|---|---|---|
| `good.json` | **passes** | — |
| `invalid-relation.json` | fails | `relation-undefined` only |
| `missing-concept.json` | fails | `concept-undefined` only |
| `unauthorized-touch.json` | fails | `constraint-violated`, `unauthorized-touch` |
| `violated-constraint.json` | fails | `constraint-not-honored` only |

`good.json` passing against the real ontology is the meaningful result: it proves the renamed
graph resolves under the project's own validator. Each negative fixture still fails for the reason
it was built to test, and the two that were not touched are byte-identical to pre-task, so their
behaviour is unchanged by construction.

The Builder's §4 account of discovering this — misclassifying the fixtures as inert test data, then
having the validator prove otherwise — matches what I observe, and leaving the provenance fields
(`built`, `touched`, `authorized_touches`) alone was the right restraint.

---

## B4 — The permanent rule kept its meaning → **PASS**

`ontology/permanent-rules.md:19` and `ontology/ontology.yaml:207` read:

```
No agent, including the Ontology Manager, changes, weakens, or reinterprets a permanent rule,
and a permanent rule is never changed to make a validation check pass.
```

**Identical sentence in both places.** Both name the Ontology Manager (1 hit each); neither
contains the old name (0 hits each). The twins the validator relies on still mirror each other, so
they have not diverged.

**The substance is provably unchanged.** Reversing the name substitution in the current
`permanent-rules.md` reproduces the frozen pre-task hash **exactly**:

```
reverse-substituted md5 : 739a63f048e6f5e63e15c317e9526dbe
pre-task baseline md5   : 739a63f048e6f5e63e15c317e9526dbe   -> ONLY the name changed: True
```

So the rule was not weakened, not reinterpreted, not made conditional, and not reordered. Comparing
sentence structure — as the contract asks, not just word presence — every clause survives intact:
same scope (*"No agent"*), same three prohibitions (*"changes, weakens, or reinterprets"*), and the
same force (*"and a permanent rule is never changed to make a validation check pass"*). Rules 1–3
were not touched.

I concur with the Builder's decision to change the token and flag it rather than bury it. The
alternative — leaving a live normative reference to a retired role — would have left the ontology
and `permanent-rules.md` saying different things, which the contract treats as an outright fail.
The disclosure in §4 was appropriate.

---

## B5 — History is byte-identical → **PASS**

The Builder froze a 71-file pre-task hash manifest. I re-verified **every entry** against the
files now on disk (`md5sum -c`), so the whole delta is visible rather than asserted:

```
byte-identical : 60
changed        : 11   (8 task files + 3 edited after the report — see below)
deleted        :  0   (orchestrator.md reads "FAILED open or read" = the intended rename)
```

**The protected sites, each checked individually — all byte-identical:**

| Site | Files | Result |
|---|---|---|
| `openspec/changes/archive/2026-09-05-build-orchestrator/**` | 7 | **all OK** |
| `openspec/changes/archive/2026-09-06-mental-model-agent/**` | 3 | **all OK** |
| Completed tasks `TASK-001/002/003/004/006/007` — task files, implementation reports, testing files, testing reports | 20 | **all OK** |
| `openspec/specs/roles-boundaries/spec.md` (the prohibition) | 1 | **OK**, md5 `a0562509f6d05019c52a9d85fa9c4f1a` |

The prohibition is intact and still says what it must. It sits at line 40 (the Builder cited 40;
the contract said 34 — same scenario, and I checked by content, not by line number):

> `#### Scenario: The old role name is found` — WHEN the name "Orchestrator" appears anywhere in
> the architecture, specs, or agent files — THEN it is wrong and gets renamed to Ontology Manager.

**Both directions checked, as the contract requires.**

*No illegitimate survivor.* Every live surface file has **0** occurrences of the old name:

```
ontology-manager.md 0   openspec-architect.md 0   mental-model-agent.md 0
ontology.yaml 0          permanent-rules.md 0     roles-boundaries/spec.md 1  <- the rule itself
```

The 62 files still containing the name are all legitimate: the archives, the completed task
records (`TASK-002/003/004/007` and TASK-013's own records), `archive/PLAN.md`, `planv2.md`,
`report-v3-done.md`, `openspec/tasks-registry.md`, my own earlier `.saa/evidence/` run record, and
the video framework's own workspace.

*History was not rewritten to make a search clean* — the opposite happened: the old name survives
in 62 files because that is correct, and the prohibition scenario still names it on purpose.

**Three files changed outside the task window — not the Builder's work.** My verification found 11
changed files where the Builder declared 8. The three extra are not part of this build:

| file | mtime |
|---|---|
| `mental-models/README.md` | 18:34:28 |
| `documentation/skeleton.md` | 18:34:33 |
| `documentation/intent/README.md` | 18:34:39 |

The Implementation Report was written at **18:22:57**. These three changed **~12 minutes after
it**, outside the task's entire edit window. Filtering strictly to 18:15–18:23 returns exactly the
Builder's declared set:

```
ontology/ontology.yaml            ontology/permanent-rules.md
tools/fixtures/good.json          tools/fixtures/invalid-relation.json
tools/fixtures/missing-concept.json
openspec/tasks/TASK-013/implementation-report.md
(+ the 3 agent files at 18:16–18:18, outside this tree)
```

So the Builder's *"63 byte-identical"* was accurate **at the time they ran it**; the count is 60
now only because something else swept those three files afterwards. I record this as an
unexplained post-task edit to files outside the task — not attributable to this build, and not a
history violation, since none is an archive or a completed task record.

**On the live reference the Builder flagged.** At report time the Builder had left
`mental-models/README.md:5` still saying *"the Orchestrator's outputs"*, and §7 disclosed it
plainly, argued both sides, recommended TASK-007 settle it, and asked for a ruling rather than
deciding silently. That is the right behaviour, and the task's own rules reward it (*"Name
anything you found that you did not fix"*). The file was subsequently changed by the post-task
edit above and now reads *"the Ontology Manager's outputs"* — so the condition no longer exists.
Had it stood, the contract's *"if the Builder left a live reference, that is also a fail"* would
have applied; because it was disclosed and then resolved, I record it as a disclosure, not a fail.

---

## B6 — Validation and scope → **PASS** (one disclosure gap)

- **`openspec validate --all`, my own run: `Totals: 15 passed, 0 failed (15 items)`.** Not below
  15.
- **The ontology mental model was not started.** `mental-models/ontology/` does not exist.
  `mental-models/` contains only `reactor-operator`, `reactor-operator-recheck`, and `README.md`.
  No Uschold & King or MOBMAS material was gathered, and nothing from TASK-007 was touched.
- **No mirror was created.** `agentic-frameworks/.opencode/agent/ontology-manager.md` does not
  exist; that folder holds only `cbr-subagent.md` and `documentation-agent.md`. The absence is
  correct — TASK-014 owns all 12. **But the Builder never said so.** The word "mirror" appears
  twice in the Implementation Report, both times about something else (fixture names mirroring
  ontology concepts, and the permanent-rules/ontology.yaml twin relationship). The contract asks
  me to *"Confirm the Builder **said** so rather than leaving it silent"* — on this disclosure the
  Builder left it silent. The state is right; the required statement is missing. Recorded as a gap,
  not a failure of state.
- **Other workspaces untouched by this task.** `software-assurance/` — 0 files today. The video
  framework's 6 files modified today are stamped **10:56–10:57**, which is TASK-006's window
  (the 27-pattern removal), not this task's 18:15–18:22 window. No file in either workspace was
  touched inside the TASK-013 window.
- **The decision gate is still the TASK-015 fixed version** — `decision/plugins/decision-gate.ts`,
  **57,890 bytes**, md5 **`7062317b92fb0f8e1cfa664c27a9fccc`**. Unchanged, and its 12:36 mtime
  places it well before this task.

---

## Is TASK-007 now unblocked? — **Yes**

TASK-007 was blocked on two things, and both are genuinely done:

1. **The old name had to be retired from the live surface** — done. 0 occurrences in the agent
   file, both other agent files, `ontology.yaml`, and `permanent-rules.md`. The only live hit
   anywhere is the prohibition scenario that *forbids* the name, which must stay.
2. **`mode: primary` → `mode: all`** — done and verified twice. The file now reads `mode: all`
   with 0 occurrences of `primary`, so the agent is usable as a primary agent *and* spawnable as a
   sub-agent, which is what the one-engine standard requires.

**TASK-007 can start.** One caveat to carry into it: the MOBMAS attribution error from 3e is still
live in `ontology.yaml:67`, and TASK-007's own contract fails a build that repeats the claim that
MOBMAS defines the four roles. Whoever runs TASK-007 should record that discrepancy rather than
inherit it — and 3e should be fixed before then, so the ontology it reads is not carrying a false
citation forward.

---

## What I could not check

1. **Whether the three post-task (18:34) edits changed anything beyond the name.** The baseline
   manifest holds hashes, not content, so I can prove those three files changed but not diff them.
   All three now contain 0 occurrences of the old name and read correctly, and none is an archive
   or a completed task record, so no benchmark turns on it — but the substance of that
   out-of-window sweep is unverified, and I did not make it.

2. **`ontology.yaml`'s full pre-task content.** My blank reverse-substitution did not reproduce the
   pre-task hash, but that test is too crude for this file: `task.md` notes the new name was
   already half-present in the prose, so a blanket swap rewrites lines the Builder never touched.
   I therefore did **not** claim byte-level "only the name changed" for `ontology.yaml` — I proved
   the structural facts instead (concept set equality, 27/27 relations, 9 from the role, 3e read
   directly). I could not rule out a further unreported substantive edit somewhere in that file
   beyond the line 67 defect I did find.

3. **That the Builder's Group 0 survey classified all 71 files correctly.** I verified the
   *outcome* — every live file clean, every protected site byte-identical — which is what the
   benchmarks test. I did not audit the reasoning behind each of the 71 classifications.

---

## Findings

1. **B3e — the MOBMAS attribution was never corrected, and the report says it was.** This is the
   task's failure. `ontology/ontology.yaml:67` still presents our quartet as a MOBMAS-published
   roster; only the role name inside it changed. Implementation Report §4 describes this as
   *"also corrected"*. It was not, and the contract names leaving the claim in place a fail as
   well as a falsified MOBMAS citation. It also propagates: TASK-007's contract explicitly fails a
   build that repeats it, and `ontology.yaml` is exactly what such a build would read.

2. **The mirror's absence was left unstated.** The state is correct and TASK-014's; the Builder
   simply never mentioned it, where the contract asked for the omission to be deliberate and
   visible. A silent correct outcome reads like an oversight.

3. **An unexplained post-task sweep touched three files** — `mental-models/README.md`,
   `documentation/skeleton.md`, `documentation/intent/README.md` — at 18:34, twelve minutes after
   the Implementation Report was written and outside the task's edit window. It resolved the live
   reference the Builder had flagged in §7 (so the outcome is good), but it happened outside the
   task, by an agent that left no record of it, and it means the report's own file tally no longer
   matches the tree. Worth knowing what ran at 18:34.

4. **Credit where the Builder caught it themselves.** Two pieces of self-correction are real and
   improved the result: the lower-case prose site at `ontology.yaml:207` that a structure-only
   check reported as clean (the lesson recorded — *"the graph check cannot see prose"* — is the
   right one), and the misclassified validator fixtures that would otherwise have shipped a red
   suite. Both are the kind of finding a Tester is pleased to find already made.

5. **The 3e failure is a missed judgement, not a missed sweep.** The Builder's own Group 0 found
   all 20 ontology occurrences and their §4 shows they were inside every one of them — the
   attribution line was seen and left. The task assigned that specific edit to this task, with the
   reasoning spelled out. It needed judgement rather than substitution, and that is the part that
   was not done.

---

# RECHECK — B3e only (2026-09-26, after the Architect's correction)

Scope: B3e only. The other five benchmarks passed at 18:40 and **stand unchanged** — I did not
re-run or re-judge them. Two files changed since this report: `ontology/ontology.yaml` (18:51:38)
and `openspec/tasks/TASK-013/implementation-report.md` (18:51:54). Nothing else in the tree is
newer than this report.

## B3e verdict: **still FAIL** — the claim is fixed, the citation is now wrong

The original failure is genuinely gone. The fix did the hard part correctly. But it introduced a
new false citation **inside the same line**, and the contract names exactly that as a fail.

### 1. Is the attribution now accurate? — **YES (on substance)**

> `MOBMAS Role Model: the roles this system uses and their frozen boundaries — Architect, Ontology
> Manager, Builder, Tester. MOBMAS itself names no fixed roster; its Analysis activity derives the
> roles for the system being built (Tran 2005, §6.2). These four are ours, not MOBMAS's.`

This is the separation the task asked for. It states that MOBMAS names no fixed roster, that the
Analysis activity *derives* roles per system, and that the quartet is ours. Read for what MOBMAS
does, **it credits MOBMAS with nothing MOBMAS does not do.** The false claim is gone. The
retained label `MOBMAS Role Model` is defensible — MOBMAS's ontology model does have a role model
as a named output, and the definition immediately qualifies it.

### 2. Did the fix change the graph? — **NO. Verified, not taken on trust.**

Counted two independent ways, which agree:

```
concepts   : 19   (expected 19)   'orchestrator' present as a concept: False
relations  : 27   ('- from:' line count = 27; block split = 27; they agree)
             27 checked   27 resolved   DANGLING: 0
             FROM ontology-manager: 9      TO ontology-manager: 0
constraints: 5    all 5 applies_to targets resolve (0 dangling);
             permanent-rules-never-reinterpreted still names ontology-manager
```

All five fixtures behave **with the same rule as before** — not merely "still fails", which is the
weaker check I was asked not to settle for:

| fixture | result | rule fired |
|---|---|---|
| `good.json` | passes | — |
| `invalid-relation.json` | fails | `relation-undefined` (`ontology-manager -executes-> ontology`) |
| `missing-concept.json` | fails | `concept-undefined` (`ghost-entity`) |
| `unauthorized-touch.json` | fails | `constraint-violated` / `unauthorized-touch` |
| `violated-constraint.json` | fails | `constraint-not-honored` |

Identical to the pre-fix run. The correction is confined to a definition string, which is prose
inside a concept and carries no graph edges. **Graph untouched.**

### 3. Did the correction introduce a new false claim? — **YES. One.**

**No surviving false-roster claim anywhere.** I searched every live surface for any pattern pairing
MOBMAS with `four roles` / `quartet` / `roster` / `defines` / `publishes` in any casing. Every hit
is either the now-correct line 67, a **task record quoting the old defect in order to document it**
(`task.md:81`, `testing.md:51`, my own report), or `TASK-007/testing.md:41` — which states the
*negation*, *"MOBMAS publishes **no** fixed role roster"*. No live surface credits MOBMAS with a
fixed roster. That part of the fix is complete.

**But the fix added a citation that is wrong.** Line 67 now carries `(Tran 2005, §6.2)`. That
citation is **newly added** — the original line 67 had no citation of its own. And it is the **sole
outlier in the entire live surface**:

```
  6 citations say  "Tran & Low, 2008"     ontology.yaml:3 (header) | agent:5, agent:29
                                          task.md:81 | testing.md:51 | implementation-report.md:202
  1 citation  says  "Tran 2005"           ontology.yaml:67          <-- the line just fixed
```

Three independent grounds:

1. **It contradicts the system-wide convention** — 6 to 1, and the 6 include the ontology's own
   header and the agent file's full journal citation.
2. **It contradicts the testing contract's own verified fact.** `testing.md:51`: *"**Verified
   fact:** MOBMAS (Tran & Low, 2008) is a methodology whose Analysis activity derives roles per
   project."* The contract hands me that fact to test against; the line under test disagrees with it.
3. **MOBMAS is Tran & Low (2008)**, *Information and Software Technology* 50(7–8) — the agent file
   gives the full journal reference at line 27. **"Tran 2005" is a different paper** by the same
   first author. So the sentence citing MOBMAS's *Analysis activity* — which is MOBMAS terminology,
   and which the file's own `MOBMAS 6.2.4.1.c` / `6.4.4.3` / `6.5.2.3` references confirm is MOBMAS
   2008 numbering — now points at a work that is not MOBMAS.

The `§6.2` section number is consistent with MOBMAS 2008's structure. It is the author-year tag
that is wrong, which is what makes it easy to miss: the line *looks* properly sourced.

`testing.md:51` is explicit on both sides of this: *"Leaving the original claim in place is a
**fail**; replacing it with a different invented published claim is also a **fail**."*
`task.md:82`: *"Keep the citation — it is real and it earned the place. … Do not invent a different
published claim to replace it."* The first half of that was honoured — the original citation was
kept. The second half was not: a new, incorrect one was added.

**The fix is one token:** `(Tran 2005, §6.2)` → `(Tran & Low, 2008, §6.2)`. That restores full
consistency with the header, the agent file, and the contract's verified fact, and the line then
needs no further change.

**If the citation is deliberate** — e.g. you hold that an earlier Tran (2005) paper is the right
source for the role-derivation claim and the MOBMAS framing is incidental — say so and I will
accept it. But I would want the cited work to be the one that actually makes the claim, and
"Analysis activity" is MOBMAS's own term, so I do not expect that reading to hold.

### 4. Is the addendum honest? — **YES. Not spin.**

`implementation-report.md:105` now reads:

> "The role-model line 67 was **not** corrected by this task. It was reported here as corrected,
> and that was wrong: only the role name token moved. Testing caught it, and the Architect
> corrected the attribution."

It does all four things the record needs, without hedging:

1. States plainly the **Builder did not make the fix**.
2. States the earlier report was **wrong to say it had**.
3. Credits **testing** with catching it, rather than quietly fixing the gap.
4. Attributes the correction to the **Architect**, and the addendum heading says so too
   (*"Addendum — Architect correction (after testing)"*), so ownership is not blurred between the
   agent that was supposed to do the work and the one that did it.

The false sentence was **corrected in place, not deleted** — the earlier claim is now an explicit
statement that it was a claim and that it was wrong. That is the opposite of tidying the record;
it leaves the error legible. This is the right way to amend a report, and it is why I could find
the change at all.

I have nothing to add to it. This is the correct handling of a caught error.

## Recheck summary

| Question | Verdict |
|---|---|
| Attribution now accurate? | **Yes** — the original false claim is genuinely gone |
| Graph changed? | **No** — 19/27/5, 27 resolved, 0 dangling, 5 constraints resolve, 9 from the role; all 5 fixtures fire the same rules as before |
| Surviving false-roster claim? | **None** on any live surface, any casing — only task records quoting the old defect, plus TASK-007's own correct negation |
| New false claim introduced? | **Yes, one** — `(Tran 2005, §6.2)` on line 67, the only such citation in the system; MOBMAS is Tran & Low 2008 |
| Addendum honest? | **Yes** — names the gap, credits testing, attributes the fix, corrects in place rather than deleting |

**B3e stands at FAIL, on a much smaller defect than before.** The Architect's actual correction —
separating the method from our instantiation of it — is right, and the graph is provably untouched.
What remains is a wrong author-year tag on the line, which the contract covers as *"replacing it
with a different invented published claim is also a fail."* Correct `(Tran 2005, §6.2)` to
`(Tran & Low, 2008, §6.2)` and B3e passes on the next look; nothing else about the line needs to
change.

The registry should **not** be ticked yet. I am not withholding this to make a point — the original
failure is genuinely fixed and I want that on record — but a citation that points MOBMAS at the
wrong paper is the same category of error this task exists to remove, and signing it off now would
repeat the mistake in the opposite direction.
