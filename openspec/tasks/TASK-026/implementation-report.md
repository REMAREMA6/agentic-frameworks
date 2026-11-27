# TASK-026 — Implementation report — Cognitive-Content Judge

**Date:** 2026-10-03
**Builder:** the Builder agent, self-testing (see §9 — no independent party checked this)
**Governing plan:** `TASK-026/agreed-plan.md`, which supersedes `TASK-026/plan.md`
**Live setup:** `~/.config/opencode/judge-cognitive-content/` at **1.0.4**, in sync with its payload
**Kit:** `judge-cognitive-content/` in this repo, tracked by git, **not committed**

---

## 1. What now exists

### Live setup — the real thing

```
~/.config/opencode/judge-cognitive-content/
├── bin/jcog.mjs          the machine
├── lib/bake.mjs          reads the live instructions, writes the payload
├── lib/master.mjs        the baked payload, generated, never hand-edited
└── package.json          version 1.0.4, type module, no dependencies
```

- CLI on `PATH` as **`jcog`**, via `~/.local/bin/jcog` → `bin/jcog.mjs`.
- Identity at `~/.config/opencode/agent/judge-cognitive-content.md`.
- One skill at `~/.config/opencode/skills/judge-cognitive-content-brain-precedence/SKILL.md`.
- No mental model. `MODEL = []` in the payload. Nothing ever looks for one.

### Kit — reference material, copied from live by hand

```
judge-cognitive-content/
├── engine/{bin/jcog.mjs, lib/bake.mjs, package.json}
├── live-global/{agent/judge-cognitive-content.md,
│                skills/judge-cognitive-content-brain-precedence/SKILL.md,
│                README.md}
├── data-workspace/README.md
└── README.md
```

No payload in the kit. No kit-local `openspec/`. The old kit-local `.opencode/` copy is **removed**.

### The behaviour is unchanged

The one question is untouched: **is the basis it was given real expert cognition — a decision, a
judgment, a strategy — or a restated fact?** PASS/FAIL, one verdict file, the path handed back. This
build gave the judge an engine, a kit and a scoped write permission. **It did not make the judge
smarter, and it did not change what it asks.** Two other judges exist for the other two questions and
were not touched.

---

## 2. `plan.md` was wrong in four places, and `v10` in one

The Architect's plan was researched against the built kits before anything was written. It did not
survive contact with them.

1. **It claims the video agent's cognitive judge skill exists.** It does not, and no such file is
   anywhere in this repo or in the live config. Nothing was copied from it and nothing in the video
   framework was read or edited.
2. **It reads "one, two, or all three" as a count of competing models.** It is not. It describes how
   many of mental model, ontology and knowledge base a brain folder may hold — a **judge owns none of
   all three**, which is why the phrase is correct here and would have been wrong if "corrected".
3. **It contradicts itself** on the old `.opencode/artifacts/` habit — saying both that the judge
   writes to its own data workspace and that the old habit is left alone. Both cannot be true. Neither
   was: the identity named its data folder **zero** times while claiming to write there.
4. **It asserts TASK-025 was independently checked.** It was not. See §9 and the dated correction in
   the registry.

Separately, **v10 is stale on one point**: it gives every agent three commands, `build`, `init` and
`update`. All five built engines have **four** — the fourth is `check`. The built code was taken as
the record; the plan of record was noted as behind.

---

## 3. Forked from `decision/engine/`, proven rather than assumed

The plan says fork the Decision engine, not the product-management one, because the Decision engine
already has the mental model cut out and the missing-skill guard already added. That was **checked
against the built engines**, not taken on trust: comparing normalised `decision/engine` and
`judge-traceability/engine` left only the intended differences — one skill instead of two, no mental
model, and the identity filename. Everything else matched line for line.

So this engine inherits both of the Decision engine's fixes. One of them turned out to be incomplete,
and §6 is about that.

---

## 4. What changed in the identity — and what did not

The old kit identity was **not** byte-identical to live by the time I copied: I had edited live first,
which is the required direction. The old file carried the unrestricted write and the old artifacts
path. Removing it discarded exactly the thing Rule 2 replaced.

| | before | after |
|---|---|---|
| `edit` / `write` | `allow` (unrestricted) | deny `"*"`, allow only `**/judge-cognitive-content/**` |
| `task` | not denied | deny `"*"` — the judge cannot spawn another agent |
| `.opencode/artifacts/` | named as the output | **zero mentions** |
| data folder | named zero times | named, with the path shown |
| precedence skill | not mentioned | named as the rule that settles a clash |

**Kept exactly:** the one question, the PASS/FAIL shape, the existing verdict template, and the
behaviour that a resumed session is continued rather than respawned. `bash: allow` is **unchanged** —
see §8.

---

## 5. The skill was real work, not a rename

Copied from `judge-traceability-brain-precedence` and adapted. Frontmatter `name:` renamed as well as
the folder, because opencode registers the frontmatter name.

**Then it was read, not merely searched.** That is the habit entry 10 learned the hard way, and it
paid off again: a three-way diff against the donor showed **0** occurrences of `decision`, `scout`,
`spawn`, "only reader" and "carries its own" in the finished file, against 3, 1, 1 and 3 in the donor.

The precedence sentence — *"Both models are consulted. The workspace you are working in wins on a
clash."* — was left byte-identical, and is now **one wording across all three judges that carry it**,
verified by diff rather than by eye.

**One observation, not fixed.** The finished skill still contains a line describing
`.opencode/domain-brain.json` as a fourth readable file. It reads as context, not as an instruction
to write, and it is inherited from the donor's wording — but it sits in a little tension with the
skill's own "never read directly" rule. Left alone deliberately: changing it means re-baking the
Decision agent and both judges, which is a different entry's work.

---

## 6. The guard was incomplete, and my own test caught it

The missing-skill guard is the thing entry 9's independent test produced, and it is inherited here.
Its own comment claims a skill that is "renamed, removed **or half-copied**" is caught.

**It was not.** Testing this engine found a folder containing a truncated `SKILL.md` baking
successfully: `skillNames` is a list of directory names, so a folder that exists but holds a hollow
file looks perfectly healthy. The result is precisely the disaster the guard exists to prevent — a
payload whose skill cannot answer anything, version advanced, `init` left to install a broken judge.

**Fixed in this engine only.** It now checks that each skill's `SKILL.md` opens with frontmatter,
closes it, and names itself after its own folder — an invariant that already holds for **all 33** live
skills, which is why it is safe to insist on.

**The first attempt at the fix was not enough, and the test said so.** A byte-size check caught a
zero-byte file and sailed past a ten-byte one. Rejecting that and re-testing found the remaining case:
frontmatter opened but never closed — exactly what an interrupted copy looks like. Three passes were
needed. The final matrix, each case starting from a pristine folder and comparing the version
immediately before and after:

| case | result |
|---|---|
| pristine, complete skill | accepted, version advances |
| skill folder removed | refused, version and payload held |
| `SKILL.md` absent | refused, held |
| `SKILL.md` zero bytes | refused, held |
| `SKILL.md` ten bytes | refused, held |
| no frontmatter at all | refused, held |
| frontmatter opened, never closed | refused, held |
| `name:` does not match folder | refused, held |
| frontmatter closed, `name:` quoted | accepted — the guard is not over-strict |
| a substituted but well-formed skill | accepted — the guard judges validity, not authorship |

**This gap is inherited, and the other engines still have it.** `judge-traceability` and `decision`
carry the original guard unchanged; verified by reading them, not assumed. **They were not modified.**
Tightening them means re-baking two other live setups and re-syncing two kits. That is the owner's
call, not this entry's.

---

## 7. What was checked

Full results in `testing-report.md`. In summary: 10 behavioural groups and 7 structural groups, all
green against a throwaway `HOME` and a disposable copy of the engine — nothing ran against the real
one except the final `jcog check`. The four commands, idempotent `init`, refused downgrade, version
move destroying a hand edit, the data workspace surviving every command, drift detection, `check`
writing nothing, kit/live byte-identity, permissions in all four copies, zero old-folder mentions in
the two instruction files, zero video words across everything the build touches, **the 177 old
verdicts still exactly where they were** — 13 and 164 — and OpenSpec **7 passed, 0 failed**.

## 8. What was NOT checked, and why

- **The judge has never been run.** No one has watched it answer a question, write a verdict, hand
  back a path, or have a caller read that verdict back. **That is the bar for ticking entry 11 and it
  is not met.** Everything above is file-level and engine-level only.
- **`bash: allow` is still unrestricted**, so the single write folder is a rule the tools enforce
  rather than a wall. All three judges carry this; changing it here alone would make them
  inconsistent. Recorded in the kit's `live-global/README.md` and left for the owner.
- **No live judgment was exercised on real material**, so nothing is claimed about whether its PASS/FAIL
  line is any good. That is a question about the judge, not about the kit.
- The **177 historical verdicts** were counted and left untouched. Two were read during research, to
  answer what the old drawer was; nothing was moved or deleted.

## 9. Disclosure

**The Builder graded this work.** The owner chose self-testing over independent testing, so there is
no software-assurance report and nothing here was checked by a second party. What that costs is
concrete: the guard hole in §6 was found by my own test, and my own test was wrong **four times**
before it was right — a malformed command substitution, a restore step that silently broke four tests
into duplicates of the first, a stale baseline that mislabelled two correct refusals as failures, and
a glob that counted the Decision agent's two legitimate skills as an error. Those four are written
up in the testing report because early PASS lines from a broken harness are worth exactly nothing.

**One registry claim is false and is corrected by dated note, not by deletion.** `TASK-025/plan.md`
and registry entries 11 and 12 all describe TASK-025 as **independently checked**. It was **not**. It
was self-tested by the same kind of Builder that built this one, and the software-assurance report in
that entry exists precisely because the work was **NOT READY** when it was examined. The false phrase
is left standing and marked.

**Nothing is ticked and nothing is committed.** The kit is tracked by git and awaits the owner's
signal, as `.gitignore` records.
---

## Addendum, 2026-10-03 — one defect found later, and fixed here

**Found during TASK-027, not by this task's own testing.** While forking this judge's engine as the
donor for the Domain-Relevance Judge, the Builder noticed that `package.json` — in both the live setup
and the kit — is a **byte-for-byte copy of the Traceability Judge's file**, with only the version
number changed. It said `name: judge-traceability`, described "The Traceability Judge's own program",
and pointed `bin` and `main` at **`bin/jtrace.mjs`, a file that does not exist in this judge's folder**.

**Why this build missed it.** Nothing in the engine reads those fields. The engine reads exactly one
value from `package.json` — `version` — so every functional test passed while the file lied about the
agent's identity. A metadata field that nothing reads is invisible to a behavioural suite, and this
task's suite was behavioural.

**Fixed at the owner's instruction**, under `TASK-026/plan-fix-package-metadata.md`:

| | |
|---|---|
| Files changed | `~/.config/opencode/judge-cognitive-content/package.json` and `judge-cognitive-content/engine/package.json` |
| Fields changed | `name`, `description`, `bin`, `main` — four fields, two files |
| `bin` now points at | `bin/jcog.mjs`, which exists |
| Version | **unchanged at 1.0.4** — no project receives a different file, so no project needs a new stamp |
| Payload | **byte-for-byte unchanged**, md5 `5015980e…` before and after |
| Engine | **unchanged**, md5 `6bdf418f…` before and after |
| `jcog check` | still 2 managed files, none drifted |
| A rebuild on a throwaway copy | hand-bootstrap, build, `init` all succeed; `MODEL = []` still empty |
| The Traceability Judge | **untouched** — still 1.0.1, still correctly its own name. This was never a swap. |

**Not touched on purpose:** the kit README's mention of `jtrace`, which is correct — that sentence
lists which agents share the `init` sharp edge, and `jtrace` is genuinely one of them. And the
version, deliberately: moving it would have left every installed project behind a version they do not
need.

**Open question this does not answer.** A byte-copy of another judge's metadata survived a build that
had an independent software-assurance session behind it. The plan records that as unanswered rather
than explaining it away.

**Still true after this fix:** nothing ticked, nothing committed, the judge still has never been run.
