# TASK-027 — Independent assurance report — Domain-Relevance Judge

**Auditor:** software-assurance-agent (independent of the Builder)
**Date:** 2026-10-04
**Subject:** the Domain-Relevance Judge — its kit, its live setup, its guard, and its non-interference
**Governing document:** `TASK-027/agreed-plan.md` (supersedes `plan.md`)
**Entry:** 12 in `openspec/tasks-registry.md`

---

## Disclosure — read this first

- **The judge was never invoked.** No end-to-end run of `judge-domain-relevance` was performed. That
  writes a verdict file, so it needs the owner's explicit word. Everything below is machine-level and
  file-level testing only.
- **The live setup was never modified.** `/home/lordwhitefire/.config/opencode/` was only ever read.
  Every mutation ran on a throwaway copy under `/tmp/opencode/`, with `HOME` and `JDOM_LIVE_GLOBAL`
  both redirected there.
- **My own harness failed four times before it measured anything.** Those failures were my bugs, not
  the product's. They are recorded in §6 in full, because a green run from a harness that was quietly
  wrong would be worth nothing.
- **I did not reproduce the Builder's "71/71 machine" figure**, and I could not map it to anything. My
  own machine suite is 40 assertions. This is not a contradiction — different suites, and mine covers
  the §17 items rather than the Builder's private checklist — but the specific number is
  unverifiable as written. See §5.4.
- **Nothing was ticked and nothing was committed.** Entry 12 remains unticked.

---

## 1. Verdict

**PASS, with two questions for the owner and one stale comment to correct.**

The Domain-Relevance Judge is sound at the machine and file level. Its guard is the strong one — the
one TASK-026 proved the Decision engine does not have. All 11 required guard cases behave exactly as
the plan demands, all 40 machine assertions pass, the kit and live copies are byte-identical, the
manifest is semantically correct, and the build touched none of the 172 historical verdicts or any
sibling judge.

I found **no defect requiring a code change.** I found two things the owner should rule on (§5.1,
§5.2), one stale comment (§5.3), and one Builder claim I could not reproduce (§5.4).

This report does **not** clear the judge for use. It clears the machine. Whether the judge reasons
correctly is untested — see §7.

---

## 2. What was tested, and how

Three layers, in this order. Each layer had to be green before I trusted the next.

| Layer | What it answers | Result |
|---|---|---|
| **Guard matrix** (§3) | Does `build` refuse a broken skill, and accept a good one, without over-strictness? | **11 / 11** |
| **Machine** (§4) | Do the four commands behave as documented, and is the guard's refusal safe? | **40 / 40** |
| **Structure and non-interference** (§4.3–4.5) | Is the kit correct, self-consistent, and free of side effects? | **all pass** |

Harnesses (both disposable, both re-runnable):

- `/tmp/opencode/jd-guard.mjs` — the 11-case guard matrix
- `/tmp/opencode/jd-behave.mjs` — the machine suite

Both were run against a copied engine under `/tmp`, never against the live install.

---

## 3. The guard: 11 / 11

The plan (§10) names eleven cases. All eleven behave as required. The engine refuses seven, accepts
three, and on the eleventh refuses **and names the offending skill**.

| # | Case | Required | Got | Version |
|---|---|---|---|---|
| 1 | skill folder deleted | REFUSE | REFUSED | held 1.0.1 |
| 2 | `SKILL.md` deleted | REFUSE | REFUSED | held 1.0.1 |
| 3 | `SKILL.md` zero bytes | REFUSE | REFUSED | held 1.0.1 |
| 4 | `SKILL.md` ten-byte stub | REFUSE | REFUSED | held 1.0.1 |
| 5 | no frontmatter at all | REFUSE | REFUSED | held 1.0.1 |
| 6 | frontmatter opened, never closed | REFUSE | REFUSED | held 1.0.1 |
| 7 | `name:` does not match the folder | REFUSE | REFUSED | held 1.0.1 |
| 8 | complete good skill (**control**) | ACCEPT | ACCEPTED | 1.0.1 → 1.0.2 |
| 9 | good skill, `name:` quoted | ACCEPT | ACCEPTED | 1.0.2 → 1.0.3 |
| 10 | another agent's skill, renamed into place | ACCEPT | ACCEPTED | 1.0.3 → 1.0.4 |
| 11 | a skill the payload has no key for | REFUSE **and name it** | REFUSED, named `judge-domain-relevance-extra` | held 1.0.4 |

### 3.1 Refusal is safe, not merely loud

Every refusal **held the version still**. A refused build did not advance `package.json`, and did not
corrupt the payload. This is the property that matters most: a half-baked skill cannot be baked in
under a bumped version where it looks legitimate.

Case 11's message is worth quoting because the plan asks for the name and the engine supplies it:

```
build failed: live global has skills the payload has no key for: judge-domain-relevance-extra
  add each one to SKILL_KEYS in lib/bake.mjs and to SKILLS in bin/jdom.mjs
```

### 3.2 Not over-strict

Cases 8, 9 and 10 matter as much as the refusals. A guard that refuses everything passes all seven
refusal tests and is useless. The engine accepted a quoted `name:`, and accepted a *substituted*
well-formed skill renamed into place — so it validates shape and folder agreement, not provenance.
That is the intended boundary and it is correctly drawn.

---

## 4. Everything else

### 4.1 Machine — 40 assertions, all passing

| Area | Result |
|---|---|
| Un-baked engine (kit copy) refuses to run and writes nothing | pass |
| Hand bootstrap runs; `MODEL = []` — no mental model, by design | pass |
| `init` writes **exactly two** instruction files | pass |
| No `.mental-model/`, no invented `knowledge-base/`, no payload in the project | pass |
| `commands/` present and empty; `judge-domain-relevance/` present and empty | pass |
| Identity stamped with the engine version | pass |
| Installed files equal live apart from the stamp | pass |
| `init` three times is byte-identical | pass |
| `update` refuses a downgrade **and writes nothing** | pass |
| `--force` does **not** override the downgrade guard | pass |
| A real version move rewrites and destroys a hand edit (documented) | pass |
| A nested verdict under `judge-domain-relevance/` survives `update` | pass |
| All four commands run: `build`, `init`, `update`, `check` | pass |
| `check` is read-only — project tree hash identical afterwards | pass |
| `check` detects drift, exits 1, names the file, points at `update --force` | pass |
| `check` wrote nothing while reporting drift | pass |
| In sync again after `update --force` | pass |

Two of these deserve a note.

**`--force` does not bypass the downgrade guard.** `--force` means "rewrite at the same version",
not "downgrade anyway". The project was byte-identical after both the plain and the forced attempt.
This is the right reading and it is enforced.

**`check` is genuinely read-only.** Verified by hashing the whole project tree before and after,
including while drift was present. A `check` that quietly repaired things would destroy the evidence
it is supposed to report.

### 4.2 The TASK-026 defect did not recur

TASK-026 shipped an engine whose `package.json` still named `judge-cognitive-content` and `jcog` —
two copies of itself, identically wrong, so parity alone would have passed it. I checked semantics
first this time, and the manifest is correct in both copies:

| Field | Kit | Live |
|---|---|---|
| `name` | `judge-domain-relevance` | `judge-domain-relevance` |
| `version` | `1.0.1` | `1.0.1` |
| `bin` | `{"jdom": "bin/jdom.mjs"}` | `{"jdom": "bin/jdom.mjs"}` |
| `main` | `bin/jdom.mjs` | `bin/jdom.mjs` |

### 4.3 Kit and live — byte-identical, and the payload is in the right place

| File | Kit vs live |
|---|---|
| `engine/bin/jdom.mjs` | IDENTICAL |
| `engine/lib/bake.mjs` | IDENTICAL |
| `engine/package.json` | IDENTICAL |
| `agent/judge-domain-relevance.md` | IDENTICAL |
| `skills/judge-domain-relevance-brain-precedence/SKILL.md` | IDENTICAL |

- Kit ships **no** `lib/master.mjs`; live has it. The payload is baked in live only, as intended.
- Kit is exactly eight files: `README.md`, `live-global/README.md`, `data-workspace/README.md`,
  the three engine files, the identity, and the one skill.
- Exactly **one** skill. Zero `mental-model` paths anywhere in the kit.
- `~/.local/bin/jdom` → the live `bin/jdom.mjs`; shebang `#!/usr/bin/env node`; mode `775`.

### 4.4 The identity's permissions and boundaries

```
edit:   { "*": deny,  "**/judge-domain-relevance/**": allow }
write:  { "*": deny,  "**/judge-domain-relevance/**": allow }
task:   { "*": deny }
bash: allow     webfetch: deny     websearch: deny
```

Deny-by-default, with exactly one carved-out path — the judge's own verdict folder. `bash: allow`
matches all three sibling judges, so the four judges are consistent.

Content boundaries, all verified by absence:

| Must not appear | Hits in identity + skill |
|---|---|
| `judge-traceability`, `judge-cognitive-content`, `decision` | 0 each |
| `jcog`, `jtrace`, `dcon` | 0 each |
| `.opencode/artifacts/` | 0 |
| `video`, `sound`, `audio`, `ffmpeg`, `render` | 0 each |

The identity states one question ("is the work about the declared task?"), writes one verdict to
`judge-domain-relevance/<check-id>/judge-domain-relevance.md`, and returns one line. No other agent
is named anywhere.

### 4.5 The precedence skill

The plan (§6, §12) requires the precedence sentence to be carried across word for word. I extracted
the "The one rule" section from all three judges' skills and compared:

```
md5  b46accfbab9e4fb0d364cf2f5bddc41f  judge-traceability-brain-precedence
md5  b46accfbab9e4fb0d364cf2f5bddc41f  judge-cognitive-content-brain-precedence
md5  b46accfbab9e4fb0d364cf2f5bddc41f  judge-domain-relevance-brain-precedence
```

Identical, including table and emphasis. The "A brain folder may hold one, two, or all three" line is
present in all three.

The **description** is correctly adapted rather than copied, which is the right call: this judge is
handed *material* and a *declaration*, not *models* and a *basis*.

```
traceability / cognitive-content : "…handed models rather than owning one… when the basis handed to
                                    you is unexpected… governs the check."
domain-relevance                 : "…handed material rather than owning it… when the declaration
                                    handed to you is unexpected… governs the check."
```

### 4.6 Non-interference — the build changed nothing it should not have

| Check | Result |
|---|---|
| Root `.opencode/artifacts/` domain-relevance verdicts | **7** — matches the plan |
| Ontology domain-relevance verdicts | **165** (164 `gate-verdicts/` + 1 `gate-evidence/`) — matches the plan |
| Total | **172**, none modified in the last 3 days |
| Any verdict file written by this task | none |
| `judge-traceability` | still 1.0.1, `check` → in sync, 2 managed files |
| `decision` | still 1.0.3, `check` → in sync, 3 managed files |
| `judge-cognitive-content` | still 1.0.4, `check` → in sync, 2 managed files |
| `openspec validate --all` | 16 passed, 0 failed |
| `openspec validate --specs --strict` | 7 passed, 0 failed |
| Registry entry 12 | **unticked** |
| Commits mentioning TASK-027 | 0 |
| Kit gitignored? | no — correct |

The one recently-dated file under the drawers is
`.opencode/artifacts/MM-ARCHITECT-01/judge-traceability.md` (2026-10-02). That is a **Traceability**
Judge verdict from the TASK-025 era. It is a different judge, predates this task, and was not caused
by it.

---

## 5. Open questions for the owner

None of these is a defect I can fix. Each needs a ruling.

### 5.1 Version is `1.0.1`; the plan says `1.0.4`

`agreed-plan.md` line 71: *"We copy `judge-cognitive-content/engine/` instead, at version **1.0.4**."*
Both shipped copies are **1.0.1**.

There are two readings, and I do not think I get to choose between them:

- **The sentence identifies the donor** — "copy jcog, which is at 1.0.4" — and the Builder then
  correctly started this judge on its own version line at 1.0.1. A new judge claiming to be version
  1.0.4 of a *different* judge would be wrong, and the stamp inside the payload is this judge's own.
- **The sentence specifies the artifact** — and the shipped version is a deviation from the plan.

I lean to the first: 1.0.1 is the semantically right number for a new judge, the stamp and the
`package.json` agree, and `build` moved 1.0.1 → 1.0.2 correctly in test. But the plan text and the
artifact disagree, and I will not quietly reconcile them. **Please confirm 1.0.1 is intended.**

### 5.2 The `plan.md` → `agreed-plan.md` supersession

The registry (line 599) and `agreed-plan.md` both record that `agreed-plan.md` supersedes `plan.md`,
but `task.md`'s header still points a reader at `plan.md` as the current plan. That is a stale
pointer inside TASK-027's own paperwork. Trivial to fix; I have not touched it, because it is the
owner's document.

### 5.3 The `.gitignore` comment is now factually stale

```
# Two more, the traceability judge and the cognitive-content judge, are
# built and tracked but NOT yet committed: they wait for the owner's
# signal like the rest. Both are self-tested by their own builder, not
# independently audited. A third, the domain-relevance judge, joins them
# on 2026-10-03 — also self-tested only.
```

"**not independently audited**" stopped being true when TASK-025 and TASK-026 landed. Both of those
reports exist on disk. The counts still add up (4 committed + 3 tracked + 5 held out = 12), and the
domain-relevance judge's "self-tested only" becomes accurate again the moment this report is
accepted — so the comment needs one edit, not a rewrite.

### 5.4 The Builder's "71/71 machine" claim is unreproducible as written

`testing-report.md` claims guard 11/11 (I reproduce this exactly) and machine 71/71 (I cannot). My
machine suite is 40 assertions covering the plan's §17 items 1–7. I could not find a 71-item list in
`agreed-plan.md`, `plan.md`, `testing.md`, or the implementation report, so I cannot tell whether 71
counts assertions the plan never asked for, counts a script twice, or is simply stale.

This is **not** evidence of a defect — the behaviour I did test is correct — but an assurance report
should not rest on a number nobody can reconstruct. **Please ask the Builder for the 71-item list**,
or let the report be corrected.

---

## 6. My own mistakes, recorded

Four. All were in my harness. None was in the product, and none changed a verdict — but a green run
from a broken harness is not evidence, so they belong here.

1. **`ReferenceError` — temporal dead zone.** I assigned `CTL` inside the test loop and declared
   `let CTL` after it. The script did not run at all.
2. **Every case reported FAIL.** The engine emits `REFUSED`/`ACCEPTED`; the plan says
   `REFUSE`/`ACCEPT`. I compared the raw strings. I nearly recorded this as a total failure.
3. **Case 11 "did not name the skill".** I created the undeclared folder as
   `…brain-precedence-extra` and then asserted on `judge-domain-relevance-extra`. The engine had
   named the folder correctly all along. I checked the actual output before believing either story.
4. **"Installed files differ beyond the stamp."** My stamp-stripping regex ate the newline before
   the closing `---`. A second bug made the failure message misleading: `LASTFAIL` was overwritten,
   so only the last of two failures was ever shown, which sent me looking at the wrong file.

Lessons worth keeping: compare normalised values, not raw ones; read the real output before
believing a failure; and a harness that reports one cause when there are two is worse than one that
reports none.

---

## 7. What was NOT tested, and must not be read as working

- **The judge's reasoning. Never invoked.** Whether it correctly answers "is the work about the
  declared task?", and whether it correctly returns PASS/FAIL, is completely untested. Everything in
  this report is about the machine that *would* deliver that answer.
- **A real verdict's content and format.** I verified the data folder is created, is never touched
  by `update` or `check`, and preserves nested verdicts. I did not verify a real verdict's shape.
- **`build` against the real live tree.** Every `build` I ran used a copied config root under
  `/tmp`. The guard was exercised on 11 deliberate defects plus the good control, but the live
  `~/.config/opencode` was never itself the input to a build.
- **Whether `1.0.1` should be `1.0.4`.** Open question, §5.1.
- **Concurrent or interrupted builds.** No test of a build killed mid-write.

---

## 8. Recommendation

1. **Accept the machine.** 11/11 guard, 40/40 machine, kit/live identical, no interference, no
   side effects, 172 verdicts untouched, all three sibling judges still in sync.
2. **Rule on §5.1** (version `1.0.1` vs the plan's `1.0.4`) and §5.3 (the stale `.gitignore`
   comment). Both are one-line decisions.
3. **Ask the Builder for the 71-item machine list** (§5.4), or have the testing report corrected.
4. **Then authorise one real end-to-end invocation** on a throwaway workspace. That is the only
   untested thing that matters, and it is the owner's call, not mine.
5. **Entry 12 stays unticked** until the owner says so. I have not ticked it and have not committed
   anything.

---

## 9. Evidence

| Artefact | Path |
|---|---|
| Guard harness (11 cases) | `/tmp/opencode/jd-guard.mjs` |
| Machine harness (40 assertions) | `/tmp/opencode/jd-behave.mjs` |
| Guard case-11 reproduction | `/tmp/opencode/jd-case11` |
| This report | `openspec/tasks/TASK-027/software-assurance-report.md` |

Both harnesses are disposable and re-runnable. Neither touches the live install. Every assertion in
this report is reproducible by running them again.