# TASK-026 — Independent assurance report — Cognitive-Content Judge

**Date:** 2026-10-03
**Tested by:** the Software Assurance Agent — a different agent from the one that wrote the code.
**Subject:** the built kit `judge-cognitive-content/` and the live engine it installs.
**Governing document:** `agreed-plan.md` (it supersedes `plan.md`; `task.md` and `testing.md` are superseded).

---

## Disclosure — read this first

The Builder tested its own work and said so plainly (`testing-report.md` §Disclosure). This report is
the second pair of eyes it asked for. Three things follow, and they are stated before the results:

- **A green result here means "the files do what the files should do", not "the judge works."**
  The judge was never asked a question, never produced a verdict, and never handed back a path.
- **I ran two harnesses of my own wrong before I ran one right.** Both failures are written up in §5
  rather than deleted, because a report that publishes only its wins is not a report. One of them
  briefly pointed two engines at the real live config; §5 records the check that proved nothing was
  written.
- **The most important results in this report are two defects in *other* work, and one in this build.**
  The inherited guard hole in entries 9 and 10, a gap in *my own* earlier report on TASK-025 (§3.1),
  and — found by the owner after my first pass, and missed by me — this judge's manifest naming the
  wrong agent (§4.4). All three are in §4 and §7.

---

## 1. Verdict

**One defect was found in the build. It has since been fixed and the fix verified. Nothing outstanding.**

`engine/package.json` — in the kit and in the live engine, byte-identical — was **the Traceability
Judge's manifest, not the Cognitive-Content Judge's.** It named `judge-traceability`, described "The
Traceability Judge's own program", and pointed both `main` and `bin` at `bin/jtrace.mjs`, **a file
that does not exist in this engine.** Full detail in §4.4; found by the owner after my first pass,
fixed by the owner on 2026-10-04, verified closed in §4.5.

Everything else holds. I independently confirmed the Builder's central claim — that it found and
fixed a real hole in the missing-skill guard — by running the same malformed-skill matrix against all
three judges at once. The fix holds, and the hole it fixed is still open in the two sibling engines.

Entry 11 should stay unticked, for the reason the Builder gives and I agree with: the entry's own bar
includes the judge answering a real question, and nothing has watched it do that.

---

## 2. What was tested, and how

Everything mutating ran against **a disposable copy of the engine** under `/tmp/opencode/`, with
`HOME` and `JCOG_LIVE_GLOBAL` redirected there. The live global was only ever read. One command ran
against the real live setup: `jcog check`, which is read-only by design and by test.

| Suite | Cases | Result |
|---|---|---|
| Behaviour — the machine | 41 assertions | **41 pass, 0 fail** |
| Malformed-skill guard, all three engines | 30 cases | **as the Builder described** (§3) |
| Structure / parity / contamination | 20 checks | **20 pass**, 3 documentation discrepancies, **1 defect found by the owner after my pass** (§4.2, §4.4) |
| OpenSpec `--all` / `--specs --strict` | 16 / 7 items | **0 failed** |

---

## 3. The headline: the guard fix is real, and the hole is still open elsewhere

The Builder reported that the missing-skill guard only listed directory names, so a folder holding a
**truncated** `SKILL.md` baked a payload with a hollow skill and advanced the version — the exact
failure the guard was written to prevent. It fixed this in this engine and left the siblings alone.

I tested that on all three engines with one identical matrix. Each case started from a pristine
config, and each recorded the version immediately before and after so no stale baseline could flatter
a result.

| Case | jcog (this build) | jtrace (entry 10) | decision (entry 9) |
|---|---|---|---|
| 1. pristine, complete | ACCEPTED | ACCEPTED | ACCEPTED |
| 2. skill folder removed | REFUSED | REFUSED | REFUSED |
| 3. `SKILL.md` absent | REFUSED | REFUSED | REFUSED |
| 4. `SKILL.md` zero bytes | **REFUSED** | **ACCEPTED** | **ACCEPTED** |
| 5. `SKILL.md` ten bytes | **REFUSED** | **ACCEPTED** | **ACCEPTED** |
| 6. no frontmatter at all | **REFUSED** | **ACCEPTED** | **ACCEPTED** |
| 7. frontmatter opened, never closed | **REFUSED** | **ACCEPTED** | **ACCEPTED** |
| 8. `name:` does not match folder | **REFUSED** | **ACCEPTED** | **ACCEPTED** |
| 9. frontmatter closed, `name:` quoted | ACCEPTED | ACCEPTED | ACCEPTED |
| 10. substituted but well-formed skill | ACCEPTED | ACCEPTED | ACCEPTED |

Every refusal held the version and the old payload. Cases 9 and 10 matter as much as the refusals:
they show the new guard is **not over-strict**. A quoted `name:` is accepted, and a well-formed
substituted skill is accepted — the guard does not pretend to verify authorship, which would be
overreach for a file-shape check.

**The Builder's account is accurate in every particular I could test.**

### 3.1 This gap is in my own TASK-025 report

I reported TASK-025 as independently checked, and included a "half-copied skill" case. That case was
the skill folder present with `SKILL.md` **absent** — which the old guard does catch, so it passed.

I never tested a `SKILL.md` that is present but **truncated**. The matrix above shows `judge-traceability`
accepts a hollow skill and advances its version. So entry 10 carries an unverified defect that my
report did not catch, and I am recording that here rather than letting my own earlier PASS stand
unqualified.

### 3.2 The Builder was right to stop

Fixing this in `judge-traceability` and `decision` would re-bake two live setups and re-sync two kits.
That belongs to the owner, and the Builder was right to leave it as the owner's call.

---

## 4. Everything else

### 4.1 Behaviour — 41 assertions, all passing

| checked | result |
|---|---|
| an un-baked engine refuses to run rather than pretending | pass — exit 1, wrote no workspace |
| hand bootstrap writes a payload; `MODEL = []` | pass — no mental model, by design |
| `init` into an empty folder writes **exactly 2** instruction files | pass |
| no `.mental-model/` anywhere in the result | pass |
| `commands/` present and empty; `judge-cognitive-content/` present and empty | pass |
| no `artifacts/` directory created | pass |
| `init` three times is byte-identical | pass |
| `update` refuses a downgrade — **and `--force` does not override it** | pass — both halves |
| a refusal leaves the project byte-identical | pass |
| a real version move rewrites, destroying a hand edit | pass — documented behaviour, confirmed |
| a verdict in the data workspace survives `update` and `check` | pass |
| all four commands — `build`, `init`, `update`, `check` | pass |
| `check` **detects** drift, names the file, prescribes `update --force` | pass — exit 1 |
| `check` writes nothing | pass — tree hash identical |

### 4.2 Structure — 20 checks

| checked | result |
|---|---|
| kit and live byte-identical (3 engine files, identity, skill) | pass |
| no payload shipped in the kit | pass |
| old kit-local `.opencode/` gone | pass |
| exactly one skill; no mental-model directory in live or kit | pass |
| zero mentions of the old artifacts folder in the two instruction files (all 4 copies) | pass |
| zero video/sound words across the 14 files the build touches | pass |
| kit no longer git-ignored; 8 files untracked; 0 commits | pass |
| OpenSpec `--specs --strict` | pass — **7 passed, 0 failed**, reproducing the Builder's figure |
| OpenSpec `--all` | pass — 16 passed, 0 failed |
| README accuracy — four commands, `JCOG_LIVE_GLOBAL`, data folder name | pass |
| identity states exactly one question, writes a verdict artifact, returns a path | pass |

**The precedence skill is correctly adapted, not a blind copy.** `judge-cognitive-content` and
`judge-traceability` are byte-identical apart from the `name:` line. The Decision agent's copy
differs exactly where the role differs — it keeps "an agent carries its own workspace's model", while
the judge's copy replaces that with "You own neither of them", and drops the
`decision-consultation` declaration steps the judge has no use for.

### 4.3 Three documentation discrepancies — low severity, none is a code defect

1. **The "177 verdicts — 13 and 164" figures do not reproduce.** The ontology drawer
   `ontology/live-global/mental-model/ontology/gate-verdicts/` holds **513 files across 166
   directories**, not 164. The repo-root `.opencode/artifacts/` holds 14 files of the pre-existing
   kind — 13 verdicts plus one `decision.md.log`. **The substantive claim still holds:** nothing in
   either place was written during this build (zero files newer than the build; newest mtimes
   2026-10-01 and 2026-10-02). My limit: I have no pre-image hash from before I arrived, so I can
   prove *nothing was written during this build*, not *byte-identical to before I started*.
2. **Thirteen files named `judge-cognitive-content.md` already exist** in `.opencode/artifacts/`,
   dated 2026-09-25 to 2026-10-01 — from an earlier cognitive-content judge, not this build. They
   predate this kit. They are **not** evidence that this judge has run, but a reader scanning for
   its name could mistake them for it.
3. `judge-cognitive-content-brain-precedence/SKILL.md` has no trailing newline. `judge-traceability`'s
   does not either, so this is consistent with its sibling, not a regression.

### 4.4 DEFECT — `engine/package.json` is the wrong judge's manifest

Found by the owner after my first pass. It is real, and it is not disclosed anywhere.

The manifest declares:

```json
{
  "name": "judge-traceability",
  "version": "1.0.4",
  "description": "The Traceability Judge's own program: …",
  "bin":  { "jtrace": "bin/jtrace.mjs" },
  "main": "bin/jtrace.mjs"
}
```

Four fields are wrong. `engine/bin/` contains **only `jcog.mjs`** — so `main` and `bin` both point at
a file that is not there. `judge-traceability`'s own manifest is correct for itself; this is a
copy-paste leftover inherited by the fork.

**Severity: low, and inert in normal use — but it is not merely cosmetic.**

| | |
|---|---|
| Does anything read the wrong fields? | **No.** The code reads only `PKG.version` (`jcog.mjs:57`, `:717`). `name`, `description`, `bin`, `main` are never read. This is exactly why all 41 behaviour assertions passed. |
| Does `jcog` work? | Yes. The CLI is invoked by path, so the manifest is bypassed entirely. |
| Is it self-healing? | **No.** `build` rewrites only `version` and preserves the wrong fields, so every future build keeps them. |
| Two engines declaring the same package name? | **Yes** — entry 10 and entry 11 both say `judge-traceability`. |
| Dangling `bin` — a real hazard? | **Latent.** Any `npm install`/`npm link`/global install of this package would create a `jtrace` shim pointing at a nonexistent file, colliding on `PATH` with the real judge-traceability CLI. Not reachable through the documented install (the README has you copy the three files and symlink `bin/jcog.mjs` by hand), so this is a trap for the next person, not a live fault. |
| Would resolving the package by name work? | No — both the name and `main` are wrong. |

**Why my own report missed it, which is the more useful half.** My parity check compared the kit
against the live engine and they were byte-identical — so it passed. Both copies were identically
wrong, and a test that only asks *do these two agree* cannot see a mistake they agree on. My 41
behaviour assertions could not see it either, because the wrong fields are never read at runtime. I
tested that the files are **consistent with each other**. I did not test that they are **consistent
with what they claim to be**. That gap is mine, and it is the same shape of gap as the guard hole
itself: a check that confirms agreement rather than correctness.

**Not disclosed.** The task documents mention `package.json` only for kit layout and for the version
(`implementation-report.md:20` says "version 1.0.4, type module, no dependencies" — all true, and
silent on the name, bin, and main being another agent's). So this was neither fixed nor disclosed.

### 4.5 The manifest defect — FIXED 2026-10-04, verified

**Fixed by the owner. I verified the fix rather than taking it on trust.**

| check | result |
|---|---|
| `name` is `judge-cognitive-content` | pass — kit and live |
| `description` says "The Cognitive-Content Judge's own program" | pass — kit and live |
| `bin` is `{ "jcog": "bin/jcog.mjs" }` | pass |
| `main` is `bin/jcog.mjs`, **which exists** | pass — `engine/bin/` holds only `jcog.mjs`; no `jtrace.mjs` lingers |
| kit and live byte-identical | pass |
| version untouched at 1.0.4 — no payload re-bake needed, as predicted | pass |
| `jcog check` still reports in sync, 2 managed files, none drifted | pass |
| behaviour suite re-run after the edit | **41 passed, 0 failed** |
| guard-matrix control case re-run after the edit | pass — pristine ACCEPTED for all three engines |
| no stale `jtrace` / `judge-traceability` left in the kit or live tree | pass |

The one remaining `jtrace` string in `judge-cognitive-content/README.md:160` is a **correct**
cross-reference — it lists `jtrace` among the sibling engines that share the same `init` sharp edge.
It is not a mislabel.

**Status: closed.** Nothing outstanding against this finding.

---

## 5. My own mistakes, recorded

Three, in the order they happened. None was a product defect.

1. **A guard matrix that never ran an engine.** I invoked `jcog` rather than `jcog.mjs`, so node
   failed with `MODULE_NOT_FOUND` on every case — and my classifier printed `REFUSED` for all of
   them, because a crash and a refusal look identical if you only test the exit code. The control case
   caught it. The rewritten harness returns a distinct `HARNESS` verdict whenever the engine failed to
   load, and voids the whole run if the pristine case is not `ACCEPTED`.
2. **One env var for three engines.** I set `JTRACE_LIVE_GLOBAL` for all of them; `jcog` and `dcon`
   read `JCOG_LIVE_GLOBAL` and `DCON_LIVE_GLOBAL`. For a few seconds two engines were pointed at the
   **real live config** instead of a sandbox. Nothing was written: node never loaded an engine (mistake
   1), live versions were unchanged, `jcog check` reported in sync at v1.0.4, and live mtimes
   (16:40:56) predate the harness run (16:55:39). I checked this specifically rather than assuming it.
3. **A drift test that introduced no drift.** My regex needed `\n(?=---$)` without the `m` flag, which
   cannot match, so three assertions failed. The cause was my mutation, not the engine. I replaced it
   with an unambiguous append and added an assertion that the drift was really introduced — without
   that assertion those three cases would have been a false FAIL and the two downstream assertions
   would have been vacuous.

The pattern is the Builder's: a harness that cannot fail loudly will report green. The difference is
that both of us caught it, and both of us are saying so in writing.

---

## 6. What was NOT tested

- **The judge has never been run.** Not once. No question asked, no verdict written, no path handed
  back, no caller reading it back. **This is the gap that keeps entry 11 unticked.**
- **Whether the judge's PASS/FAIL reasoning is any good.** Nothing in this report says its judgment is
  sound. That is a question about the judge, not the kit.
- **`bash: allow` is unrestricted**, so the one-write-folder rule is enforced by the other tools rather
  than by a wall. Inherited unchanged from both siblings; deliberately not touched under this entry.
- No concurrency, no interruption mid-`init`, no large payload, no paths with spaces in them.
- The historical verdicts were **counted and shown untouched**, not validated for content. Two were
  read by the Builder during research, not by me.

---

## 7. Recommendation

**Do not tick entry 11.** Two reasons, and the first is new. There is a defect in the build — the wrong
judge's manifest (§4.4) — and it is unfixed. The bar this entry sets, *clears the bar, and answers one
question, unchanged*, also includes the judge answering, and nothing has watched it do that.

**What needed fixing was one file, and it is now fixed.** `engine/package.json` in the kit and the
same file in the live engine had `name`, `description`, `bin`, and `main` corrected to this agent by
the owner on 2026-10-04, and I verified the fix in §4.5. No payload re-bake was involved — `build`
reads only `version`, so it was a two-file edit, as predicted.

**Next step is still one command, not more testing:** the owner runs the judge once on real material
and reads the verdict it hands back. That single run closes what this report cannot. It needs the
owner's authorization, so I have not run it.

**Three things still for the owner:**

1. **The inherited guard hole in `judge-traceability` (entry 10) and `decision` (entry 9)** — confirmed
   in §3, left unfixed on purpose. Fixing it re-bakes two live setups and re-syncs two kits.
2. **My TASK-025 report needs a dated correction note.** Its "half-copied skill" case tested an absent
   file, not a truncated one, and so did not catch the hole above. The report stands otherwise.
3. **The 13-and-164 counts in `agreed-plan.md` do not match what is on disk** (§4.3). The claim they
   support — no artifact read, moved, or deleted — does hold.

---

## 8. The owner's decision, recorded

**2026-10-03 — asked, and answered: "No — file tests only, leave entry 11 unticked."**

The owner was asked for authorization to run the judge once on real material, and declined, on the
same terms they set for entry 10. So:

- The judge was **not** invoked. No question was asked, no verdict written, no path handed back.
- **Entry 11 stays unticked.** Nothing in this report is grounds to tick it.
- This report is the whole of the independent assurance for entry 11.

*Recorded here rather than in the ask log because the ask tool could not close the record: the
presented options were rejected by the resolver under both their numeric ids and their labels, so the
ask cannot be marked resolved. That is the second time this has happened — see the open ask on
TASK-025, `ask-1791030035927-18hh`. It is a defect in the ask tooling, not a decision left open. The
owner's answer is unambiguous and is being honoured.*