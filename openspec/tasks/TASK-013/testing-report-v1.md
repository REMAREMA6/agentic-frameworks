# Testing report v1 — Remove relationships from the knowledge base; make every agent standalone

**Verifier:** independent tester. **Date:** 2026-09-26.
**Contract:** `openspec/tasks/TASK-013/testing_v1.md`. **Task:** `task_v1.md`.
**Report written to:** `testing-report-v1.md` — the contract does not name an output path, so I
followed the folder's own convention (`task_v1.md` / `testing_v1.md` / `implementation-report-v1.md`).

**Method.** Two things made this testable at byte level, and I leaned on both rather than on
the report's own numbers. First, the Builder left a pre-task snapshot of the ontology at
`/tmp/opencode/v1-ontology-before.yaml`, so T2 is a real before/after comparison instead of a
count. Second, I still hold my **own** independent baseline from 18:15
(`/tmp/opencode/t13-baseline.md5`), frozen before this task and before the Builder's — which is
what caught the one thing the Builder's own baseline could not see. Every count below is mine.

---

## Verdict: **PASS — all fourteen checks hold.** The user's rule holds.

The knowledge base is a plain list. The ontology holds no relationships. Relationships live in
skills. Every agent is standalone. Nothing was hidden to make a check pass, and the one piece of
knowledge that belonged to no agent was left out and reported instead of being forced somewhere.

**One real defect remains, and it is not covered by any of the fourteen checks** — see
[What is still missing](#what-is-still-missing). It is in `permanent-rules.md`, a file T7 declares
untouchable, so no future pass of T7 will ever surface it. It is an Architect decision, not a
Builder one.

| Check | Verdict | Evidence |
|---|---|---|
| T1 relations gone | **PASS** | 0 relations, 0 constraints; the `relations:` and `constraints:` keys were **removed**, not emptied |
| T2 nothing lost | **PASS** | 18 concepts, **set-identical and same order** to the pre-task snapshot, every definition non-empty |
| T3 line 67 fix survived | **PASS** | `(Tran & Low, 2008)` and "These four are ours, not MOBMAS's" both present; `Tran 2005` = 0, `§6.2` = 0 |
| T4 knowledge base untouched | **PASS** | `SOURCES.md` md5 matches; both PDFs byte-identical; nothing added, nothing removed |
| T5 nothing quietly relocated | **PASS** | No new file re-expresses the 26 relations as graph/table/map/index |
| T6 four skills, placed and standalone | **PASS** | All four in the right workspace; each names only its own files |
| T7 permanent rules intact | **PASS** *(Builder)* | Untouched by the Builder — but see the caveat, it was changed 23 min *before* the Builder's baseline |
| T8 history intact | **PASS** | All 12 archive files byte-identical; the 2008-vs-2005 finding still unfixed |
| T9 other project untouched | **PASS** | **718 / 718** video-framework files byte-identical |
| T10 no validation tool returned | **PASS** | Tool still gone; no replacement written |
| T11 unplaceable reported | **PASS** | Reported in §4 with options; no home invented for it |
| T12 retired leftovers gone | **PASS** | Tool, fixtures, and spec all still gone |
| T13 codified architecture matches | **PASS** | All three files consistent with a concepts-only ontology |
| T14 unplaced fact dropped | **PASS** | Appears in the report and **nowhere else** — not a skill, not the ontology, not `SOURCES.md` |

---

## T1 — the relations are gone → **PASS**

Counted myself, not read off the report:

```
BEFORE (pre-task snapshot): top-level keys = concepts, relations, constraints
                            26 relations, 5 constraints
NOW:                         top-level keys = concepts          <- only one
                             0 relations, 0 constraints
```

The `relations:` and `constraints:` keys were **deleted, not emptied** — the report says so and
it is true. That is the right call: `relations: []` would have asserted "there are relations, there
happen to be none of them," which is a different and weaker claim than a file that simply has one
section. A concepts-only file says what it is.

**One number in the task was stale, and the Builder caught it.** `task_v1.md:33` says to delete
"all 27 relations"; the file held **26**. I verified this independently rather than taking it on
trust: my own 18:57 recheck of the v0 task measured **19 concepts / 27 relations**, and the
pre-v1 snapshot holds **18 / 26**. The difference is exactly the `validation-tool` concept and its
one relation, removed by the owner when the tool was retired. The target is zero either way, but
the Builder reported a number that contradicted the task rather than quietly matching it. That is
the right instinct and it is corroborated.

## T2 — nothing was lost → **PASS**

This is the check the contract warns is easy to fake by counting, so I compared **sets**, not counts.

```
BEFORE concepts: 18        NOW concepts: 18
set identical ................. True
same ORDER .................... True
missing from NOW .............. []      added in NOW: []
every definition present ...... 18      empty or blank: 0
```

I also checked the concept set against a source independent of the Builder: the 19-concept set I
reconstructed from TASK-002's byte-identical records during the v0 test, minus `validation-tool`
(removed pre-task by the owner) — **exactly the 18 now on disk**. Three unrelated lines of
evidence agree.

**One imprecision in the report, not a defect.** §2 claims *"raw concepts block byte-identical:
True."* It is not quite: the block now has **56 lines against 55**, the difference being one extra
trailing blank line. Stripping trailing blanks, the blocks are identical, and every content line
is byte-for-byte unchanged. The claim is true of the content and very slightly overstated about
the raw bytes. Not a fail; worth a word so the record is exact.

## T3 — the line 67 fix survived → **PASS**

The fix is intact. It now sits on **line 65**, not 67, because the file's header comment was
rewritten to describe a concepts-only file — a disclosed change, and the only prose the Builder
authored inside `ontology.yaml`.

```
line 65:  "MOBMAS Role Model: the roles this system uses and their frozen boundaries — Architect,
           Ontology Manager, Builder, Tester. MOBMAS itself names no fixed roster; its Analysis
           activity derives the roles for the system being built (Tran & Low, 2008). These four
           are ours, not MOBMAS's."

  (Tran & Low, 2008) ................. PRESENT
  These four are ours, not MOBMAS's .. PRESENT
  Tran 2005 (the wrong citation) ..... 0 occurrences
  §6.2 (the wrong section ref) ....... 0 occurrences
```

The citation I flagged in the v0 recheck was corrected exactly as it should have been, and the
section reference that made the error hard to spot is gone. I re-read the line for a new false
claim of its own and found none: it credits MOBMAS with a methodology that derives roles per
system and nothing more. **B3e from the v0 task is now genuinely closed.**

## T4 — the knowledge base is untouched → **PASS**

```
SOURCES.md            8c36c23f76e5db862888f747ff940740  == baseline   OK
mobmas-tran-2005-thesis.pdf    185bec6ce61a243267d1cb62f823f821  == baseline
mobmas-bogg-2010-icsoft.pdf    c8a78aab2b6a8e6fafa9265a917a9d99  == baseline
```

`SOURCES.md` and the two PDFs, nothing added, nothing removed, no relations file, no index, no
graph, no `mobmas/` subdirectory additions. The knowledge base is exactly what it was — which is
correct, because it was already right and the task said to leave it alone.

## T5 — no relationship was quietly relocated → **PASS**

I parsed all **26** pre-task relations out of the snapshot (types: `owns` 7, `writes` 8, `reads` 4,
`validates` 3, `verifies` 2, `maps` 2) and then looked for anywhere they had been rebuilt as
structure. Every file created or modified in the task window:

```
ontology/ontology.yaml                                  (the concepts-only rewrite)
.opencode/skills/architect-authority/SKILL.md
.opencode/skills/builder-work/SKILL.md
ontology/.opencode/skills/ontology-manager-cycle/SKILL.md
software-assurance/.opencode/skills/tester-work/SKILL.md
openspec/specs/ontology/spec.md                         (the Architect's)
openspec/tasks/TASK-013/{task,testing,implementation-report}_v1.md
```

No relations file, no graph, no index, no map, no new knowledge file. The skills contain no
relation-numbered table and no "X relates to Y" index — the report says this was deliberate
(*"an index of 'X relates to Y' inside a skill would rebuild the thing this task exists to
remove"*), and I confirmed it rather than assuming it. The only place the 26 relations are still
enumerated is **§3 of the implementation report**, where they exist as an audit record mapping
knowledge to its new home. That is the correct place for them: an agent never reads it at runtime.

## T6 — every skill standalone, in its own workspace → **PASS**

Placement, all four correct, no strays:

| Skill | Required | Actual |
|---|---|---|
| `architect-authority` | `.opencode/skills/` | ✅ there |
| `builder-work` | `.opencode/skills/` (authorised exception) | ✅ there |
| `ontology-manager-cycle` | `ontology/.opencode/skills/` | ✅ there |
| `tester-work` | `software-assurance/.opencode/skills/` | ✅ there |

The Ontology Manager's is not at the root; the Tester's is at neither the root nor the Ontology
Manager's workspace. Each `skills/` directory holds only its own new skill — the `openspec-*`
entries in two of them are pre-existing and untouched.

**Standalone — I read all four skills in full rather than grepping**, because the rule is about
dependence and a grep can miss a paraphrase. Every file path named anywhere in the four skills:

| Skill | Paths it names | Verdict |
|---|---|---|
| `architect-authority` | `openspec/tasks-registry.md` — its own | clean |
| `builder-work` | none | clean |
| `ontology-manager-cycle` | `ontology/ontology.yaml`, `ontology/permanent-rules.md` — its own | clean |
| `tester-work` | none | clean |

**No skill names another agent's workspace or file.** The other agents appear **by role name
only** — "not the Ontology Manager, not the Builder, not the Tester" — which is how the Architect
states exclusivity, not a dependency. Where work crosses agents, the skills consistently route it
through the user rather than through a path: *"the plain architecture, handed to you by the user"*,
*"the implementation task you are handed"*, *"as handed back to you by the user"*. Each skill
states its own standalone rule in its own words, so an agent reading one is told the rule it is
already obeying.

**The Builder's own tightening was correct and worth naming.** §5 discloses that
`architect-authority` originally cited `ontology/permanent-rules.md`, and that the path was dropped
while the rule was kept — because `ontology/` is the Ontology Manager's workspace and naming it
would have created exactly the dependency the task forbids. That is the rule being understood
rather than obeyed literally, and it was self-caught.

## T7 — the permanent rules are intact → **PASS for the Builder, with a caveat I had to find another way**

The Builder did not touch it. Its mtime is **19:50**; the Builder's first edit is **20:14**; its
hash matches the Builder's 20:13 baseline. On the Builder's own work, T7 passes.

**But the Builder's own baseline cannot see this file, and I had to use mine.** Three hashes:

```
my pre-v0 baseline, 18:15 (independent) ..... 739a63f048e6f5e63e15c317e9526dbe
Builder's pre-v1 baseline, 20:13 ............ 5e1e869ad8f50b9304c49aa2264add48
on disk now ................................ 5e1e869ad8f50b9304c49aa2264add48
```

`permanent-rules.md` **changed at 19:50 — 23 minutes before the Builder's baseline was frozen.**
So the report's *"byte-identical: 729"* line is true and blind for this file: it compares the file
against a snapshot taken after the change. I only caught it because my 18:15 baseline predates
everything.

**What changed at 19:50, as far as I can establish it.** The change is more than a name — a
reverse-substitution of `Ontology Manager` → `Orchestrator` does *not* reproduce my 18:15 hash. The
file is now 15 lines with **three** rules; the pre-task file had at least **four** (my v0 report
verified the "no agent reinterprets" text at line 19, and both the v0 Builder and I identified it
as Rule 4). The numbering shows where the loss is:

| | pre-task | now |
|---|---|---|
| Rule 1 | Architect decides | Architect decides *(+ "or become")* |
| **Rule 2** | **present** | **gone** |
| Rule 3 | files are the memory | → now Rule 2 *(+ "validation results")* |
| Rule 4 | no agent reinterprets | → now Rule 3 |

So **one permanent rule was deleted, from between old Rule 1 and old Rule 3, at 19:50 — outside
any task record.** Given that the validation tool and its spec were deleted at 20:00 the same
evening, the likely candidate is the rule that made pass/fail mechanical via a plain script. **I
cannot confirm that**: the pre-18:15 content is not on disk, only its hash, so the removed rule's
text is unrecoverable. I am recording the position and the fact of the deletion, not its content.

This was the owner's own preparation, before `task_v1.md` existed at 20:01, so it is not a Builder
violation and T7 holds. But it is an undocumented change to a permanent rule, and the v1 report
does not mention it — because its baseline was taken too late to see it.

## T8 — history is intact → **PASS**

All **12** archive files verified byte-identical against my independent 18:15 baseline — both
`2026-09-05-build-orchestrator/` (7 files) and `2026-09-06-mental-model-agent/` (3), plus the
video framework's own archive (2). No archive file has an mtime later than 18:15.

**The 2008-vs-2005 section-number finding is still unfixed, as the contract says it should be.**
The section numbers remain attached to the 2008 citation while a 2005 thesis sits in the knowledge
base:

```
openspec/specs/ontology/spec.md:11,23,35 ...... MOBMAS section 6.2.4 / 6.2.5 / 6.2.4.1.c / 6.4.4.3
openspec/specs/roles-boundaries/spec.md:29 ..... MOBMAS section 6.2.5 / 6.2.4.1.c / 6.4.4.3
both files cite .................................. "Tran & Low 2008"
knowledge base ................................... mobmas-tran-2005-thesis.pdf (untouched)
```

Nobody fixed it here, and `ontology.yaml`'s concepts block is byte-identical to pre-task, so this
task could not have moved it either. Correctly left out of scope.

## T9 — the other project is untouched → **PASS**

**718 / 718** files under `video-editing-methodology-framework/` byte-identical against the
baseline, and not one file in that tree has an mtime after 20:01. The strongest result in this
report.

## T10 — no validation tool came back → **PASS**

`tools/ontology-validate.mjs` still gone. No replacement written: **no** `.mjs`, `.js`, `.py`,
`.sh`, or `.ts` file was created anywhere in the task window. `tools/` holds only the Architect's
own architecture tooling (`arch-bash.mjs`, `arch-deps.mjs`, `arch-files.mjs`, `arch-lsp.mjs`,
`arch-task.mjs`, `arch-roshim.c/.so`) — none of which touches the ontology.

Ruling 14 is honoured in the codified architecture too: `roles-boundaries/spec.md:29` says the
Ontology Manager *"SHALL never delegate its checking to a script — the Ontology Manager performs
the ontology check itself"*, and the skill says *"There is **no validation tool** — nothing
mechanical runs, and you do not write one."*

## T11 — unplaceable knowledge was reported, not forced → **PASS**

Report §4 states the unplaced relation plainly, explains **why** it has no owner (it is a property
of the framework's own structure, not something any of the four agents does), and gives two honest
options without choosing between them. Nothing was invented to fill the gap. §7 confirms the
skills name no other agent's workspace, and §8 lists this first among its own limits. This is the
behaviour the task asked for.

## T12 — the retired tool's leftovers are gone → **PASS**

`tools/ontology-validate.mjs`, `tools/fixtures/`, and `openspec/specs/validation-tool/` — all
three still absent, none recreated. `openspec validate --all` reports **14 passed, 0 failed (14
items)**, down from 15, which independently confirms the validation-tool spec is genuinely retired
rather than merely hidden. Surviving mentions of `ontology-validate` are all legitimate: task
records, the v0 report, the archive, and this contract.

## T13 — the codified architecture matches the ontology → **PASS**

**`openspec/specs/ontology/spec.md`** — states the new shape in the strongest available terms, in
both the overview and a `SHALL NOT`:

> *"It holds no relations between concepts and no constraints on those relations; how anything
> relates to anything else belongs to skills, not to the ontology."*
> *"It SHALL conceptualise the application provided by the system… It SHALL NOT hold relations
> between those concepts or constraints on those relations."*

**`~/.config/opencode/agent/ontology-manager.md`** — all three prohibitions clean, verified
individually: `two parts` **0**, `concepts and constraints` **0**, `are respected` **0**,
`mirrored` **0**. The one `constraint` hit is the negation: *"The ontology holds no relations
between concepts and no constraints on…"*. Line 49 now reads *"The ontology has **one part**:
**concepts**."* And it still names **zero** other agents — `Architect` 0, `Builder` 0, `Tester` 0.

**`openspec/specs/roles-boundaries/spec.md`** — pass/fail stays with the Ontology Manager, as a
gate and not advice (*"the Ontology Manager SHALL be the **judge**… a **gate, not advice**"*), and
the script exclusion is explicit (*"SHALL never delegate its checking to a script"*).

## T14 — the unplaced MOBMAS fact is dropped, not parked → **PASS**

I searched for the fact in the form the report gives it, and in wider forms:

> `system-task-model` → `role-model` — *"the System Task Model and the Role Model share content in
> MOBMAS: the tasks express the roles, and the roles own the tasks."*

**One occurrence in the entire repository: `implementation-report-v1.md:119`.** Not in any skill,
not in `ontology/ontology.yaml`, not in `SOURCES.md`, not in a new note, not parked in a change
folder. It was dropped, and its absence is recorded in the one place that is allowed to record it.
`SOURCES.md:66` does mention the five MOBMAS models by name, but that is pre-existing
(byte-identical to baseline) source description, not the overlap relationship.

---

## What is still missing

The judgement call asks me to say what is missing rather than call a clean sheet a pass. One
thing is genuinely wrong, and it sits outside all fourteen checks.

### `permanent-rules.md` now asserts something false

Line 3, the file's own introduction:

> *"The permanent rules are the rules that never change. They are recorded here, each stated
> exactly once. **They are mirrored as constraints in `ontology.yaml`**, and the Ontology Manager
> checks built work against them."*

**`ontology.yaml` has no constraints.** The `constraints:` key is gone — 0 occurrences. So the
file that exists to state rules which are *never* changed now contains a claim that the v1 task
made false, in its opening paragraph.

Nobody's fault in the narrow sense: the sentence was written at 19:50, when the constraints still
existed, and the Builder was told this file must not be touched, so it correctly did not touch it.
But the combination leaves a permanent-rules file misdescribing the ontology, and **no check in
this contract can ever catch it** — T7 only asks whether the file is byte-identical, and the fix
that would clear the false sentence is precisely the edit T7 forbids. The only way it gets
resolved is as an Architect decision, outside this task.

### Two smaller things

**The 729/729 claim is blind where it matters most.** The baseline was frozen at 20:13; the owner's
preparation edits ran 19:43–20:00. Any file the owner adjusted in that window is inside the
baseline, so "byte-identical" cannot detect it. That is exactly what happened to
`permanent-rules.md`, the one file T7 singles out. Freezing the baseline *before* the prep edits,
or recording them as an explicit pre-task delta, would make the claim mean what it says.

**`task_v1.md:82** says of `tools/fixtures/` *"do not recreate them and do not mention them."* The
report mentions it once, as **absent** — verified, not resurrected. I read the intent as "do not
bring them back or refer to them as if they exist," and reporting absence is the opposite of that.
Noting the literal/intent gap for completeness; I would not fail a build over it.

---

## What I could not check

1. **The text of the permanent rule deleted at 19:50.** Its position is known (between old Rules 1
   and 3) and its deletion is certain, but the pre-18:15 content exists only as a hash. I can
   prove a rule was removed; I cannot say which words it used. My suggestion that it was the
   pass/fail-mechanical rule is inference from timing, not evidence.
2. **Whether the Architect's three reserved files changed anything beyond shape.** The Builder
   correctly left them alone, but they were edited at 19:43–20:08 — before the Builder's baseline —
   so I verified their *content* against the concepts-only ontology (T13) rather than diffing them
   against a pre-edit snapshot. No such snapshot exists.
3. **Whether the skills actually help an agent.** The report is candid that they are unexercised,
   and that is the right limit. Placement, ownership, and cross-agent leakage I could check
   statically; usefulness needs a real session, and I am not claiming it.
4. **The 20:36 directory-mtime movement** across all four skill workspaces, with no file changes
   at that time — consistent with the four skill directories having been moved into place after
   being written at 20:15–20:20. I could not attribute it, and it changed no content.

---

## Judgement

**The rule holds.** The knowledge base is a plain list of materials. `ontology/ontology.yaml` is a
plain list of concepts and their definitions, with no relationships and no constraints. The
relationships that were removed are now procedure, and each piece sits in the skill of the agent
whose procedure it describes. Every one of the four skills is in its own agent's workspace, names
only its own files, and hands cross-agent work through the user rather than through a path. The
validation tool stayed retired. History, the knowledge base, and the other project are byte-for-byte
intact. The knowledge that belonged to nobody was left out and said so.

The Builder did the hardest part of this task correctly, which is **not deleting things but
placing them**. Twenty-six relations and five constraints went somewhere deliberate, each with an
owner, and three of the constraints turned out to be permanent rules restated, so nothing was
actually lost by dropping them. The one relation with no owner was refused rather than invented
into somebody's skill. The mapping table was kept in the report precisely so no agent would read
it at runtime, and the Architect's `permanent-rules.md` path was dropped from the Architect's own
skill on the Builder's own initiative. §6's disclosure of a baseline run from the wrong directory —
the same class of slip I made twice in this session — is exactly the kind of thing that should be
written down rather than quietly re-run until it looked good.

The gap worth carrying forward is narrow and specific: **`permanent-rules.md`'s opening sentence
still says the rules are mirrored as constraints in a file that no longer has any.** It needs one
sentence changed, by the Architect, outside this task. Everything else about this build is sound.
