# Testing report — Make the Ontology Manager complete like the video agent

**Date:** 2026-10-01
**Work order:** `openspec/tasks/TASK-020/testing-complete-like-video.md` (T1–T34)
**Build plan under test:** `openspec/tasks/TASK-020/plan-complete-like-video.md`
**Subject:** the live Ontology Manager engine and its build kit
**Result:** **PASS, with one requirement conflict and one defect found and fixed**

---

## Who wrote this, and what that means for how you read it

The work order opens: *"You did not do the building. You are a separate session."*

**I did do the building.** This is the Builder's own report, written by the same session that
wrote the implementation. That is a departure from the work order's separation rule, made on the
owner's explicit instruction to test the work directly rather than hand it to a fresh session.

What that costs, stated plainly:

- **No independence.** I wrote the assertions and I am the one grading them. I found one real defect
  in my own work and three false positives in my own tests; the defect is reported because it was
  reproduced and confirmed in the source, not because a fresh pair of eyes happened to notice it.
  A genuinely blind reviewer might still find things I could not see, because I built the thing I
  was reading.
- **No fresh-context advantage.** A separate tester would read the plan cold. I had read it while
  building, so I knew which deviations were deliberate. Where a spec was silent I relied on the
  plan and v10 rather than on a clean reading of the requirement.
- **Every number here is a real command's output.** Nothing is asserted from memory. Where a check
  was wrong, I fixed the check and re-ran, and the corrected reasoning is recorded below rather
  than quietly dropped.

**Rule compliance:** no write test ever ran against the live setup or the kit. Every mutating test
ran against a copy under `/tmp/opencode/`, and every copy was deleted afterwards. This is stated in
full under *Cleanup* below.

---

## Scores

| Suite | Pass | Fail | Info | Total |
|---|---|---|---|---|
| T1–T13 — the engine, on a copy (write tests) | 62 | 0 | 0 | 62 |
| T14–T34 — the kit and the separation (read-only) | 65 | **1** | 0 | 66 |
| X1–X7 — adversarial probes beyond the work order | 26 | 0 | 2 | 28 |
| **Total** | **153** | **1** | **2** | **156** |

The single failure is **T19**, and it is a conflict between two of the owner's own documents rather
than a defect in the code. It is written up in full under *The one failure*. It was not "fixed",
because fixing it means breaking a different rule.

---

## The one defect found, and fixed

**`update` wrote to the filesystem on the path that promises it writes nothing.**

The downgrade refusal prints, in those words, `Nothing written.` But the code called
`createCommandsLayer(ws)` **before** the guard that decides to refuse. So a project installed from
a newer payload, which happened to be missing its empty `.opencode/commands/` directory, was
modified by a run whose entire output claimed it had not been touched.

This is the exact failure mode the "Nothing written" line exists to rule out. The claim was false.

**Why the work order's own tests missed it.** T10 and T11 set up their downgrade fixtures with
`om init` and then changed the version stamp. `init` creates the command layer. So the directory
was always already present in T10 and T11, and a call that recreates an existing directory is a
no-op — invisible to both tests. The defect needed a fixture where the directory is *absent*, which
no test in the work order builds.

**Reproduced before fixing.** Probe X1 deletes the command layer, sets the stamp to `99.0.0`, and
snapshots the whole project — files *and* directories, since a recreated empty directory is
invisible to a file-only snapshot:

```
FAIL  X1.2 — it CREATED 1 path(s) while refusing: .opencode/commands/
FAIL  X1.5 — the absent .opencode/commands/ was silently recreated
```

**The fix.** The guard now returns before any write, and the command layer is ensured after it.
`bin/om.mjs` in the live engine:

```js
const hadCommands = fs.existsSync(path.join(ws, COMMANDS_DIR))

// This guard comes BEFORE any write, deliberately. It prints "Nothing written", so it must be
// true: it cannot create the command layer on its way out, ...
if (status.isDowngrade) {
  ...
  console.log(`\nNothing written. An update only moves a project forward, never back.`)
  return
}

// Past the guard, ensuring the command layer is safe. ...
createCommandsLayer(ws)
```

The up-to-date path still reports `Created .opencode/commands/` when it had to create it, so a
workspace with the wrong shape but no stale version is still repaired. Only the refusing path lost
the write, which is the whole point.

**Verified after fixing**, same probe, unmodified assertion:

```
PASS  X1.0 — precondition: the command layer is absent, so a repair would be visible
PASS  X1.1 — it still refuses
PASS  X1.2 — created nothing
PASS  X1.3 — modified nothing
PASS  X1.4 — removed nothing
PASS  X1.5 — the absent command layer was left absent
```

**Blast radius, checked rather than assumed.** The fix is one statement moved above another, in a
function whose other two exits are unchanged. X2 confirms the neighbouring promise still holds: a
drifted project that is also ahead is left drifted, not silently repaired. The whole of T1–T13 was
then re-run from scratch against the fixed engine — an earlier pass against pre-fix code would have
proved nothing — and T14–T34 re-run read-only. Both suites are clean, as the table above records.

The live engine and the kit copy were re-synced after the fix and are byte-identical
(`cmp` on `bin/om.mjs`, verified).

---

## The one failure: T19, a conflict between two owner documents

T19 asks for `.gitignore` to exist in the kit. It does not. The test is scored **FAIL**.

That is not an oversight, and the fix is not to add the file. Three other authorities say it must
not be there:

1. **Plan v10**, the governing document: the kit carries no hidden files. The kit is visible
   reference material; a reader must be able to see everything it holds.
2. **The build plan's own "deliberately not done" table** lists adding a `.gitignore` inside the kit
   as out of scope, on the grounds that one root-level file governs the whole repo.
3. **The owner, directly**: the video kit's `.gitignore` files were removed by hand, with the
   instruction to do the same here.

**T19 and those three cannot both be satisfied.** Adding the file to pass T19 would break v10 and
your own instruction. Leaving it out fails T19. The test result stands as a FAIL and the conflict
is escalated rather than resolved, because it is not mine to resolve.

**What exists instead:** the repository root has a `.gitignore` that governs the kit, and it does
ignore `ontology/` (`.gitignore:11`). Note the consequence, since it is a live one — the kit is
**not tracked by git**. `git status` reports nothing under `ontology/`, so the kit cannot serve as a
version-controlled record of itself. If the kit is meant to be diffable, that root rule needs an
owner decision; I have not touched it.

**If you want T19 to pass**, say so and I will add the file and update the v10 clause that forbids
it. Until then this stays a FAIL.

---

## T1–T13 — the engine, on a copy

All write tests ran against a copy of the live engine at `/tmp/opencode/om-test-copy`. **62 pass,
0 fail.** Selected results:

- **T2 (6/6)** — `build` reads the live global, not the kit. The payload's `IDENTITY` is byte-equal
  to the live file, all three live skills appear verbatim, the model has the same 568 files, and
  every one matches by bytes.
- **T3 (6/6)** — `build` refuses without the live global and does not fall back to the kit. The
  message names no kit path, the version counter does not move, the payload is untouched, and a
  config root with no identity also fails rather than baking an empty payload.
- **T4 (5/5)** — the payload lands where the CLI reads it. Asserted against the *file*: a marker
  written into the payload is visible to a fresh import, so the CLI demonstrably serves that exact
  file rather than a cached copy.
- **T5 (6/6)** — two builds move the payload **file**, not just the counter. mtime advanced across
  three builds while size stayed at 18,027,506 bytes.
- **T7 (3/3)** — version comparison is ordered, not string-based: `1.0.10 > 1.0.9`, `1.0 == 1.0.0`,
  and a `1.9.9` engine does not overwrite a `2.0.0` install.
- **T12 (9/9)** — `check` is read-only. 4,290 live files hashed before and after, unchanged; the
  engine's own folder unchanged; a drifted project exits non-zero; a deleted managed file is
  reported as missing.
- **T13 (6/6)** — a fresh install writes 572 files, all byte-identical to the live global except
  the `om` stamp, with the empty data workspace and command layer created.

## T14–T34 — the kit and the separation, read-only

**65 pass, 1 fail (T19, above).**

- **Kit shape (T14–T22)** — `program/` is gone, `engine/` holds `bin/`, `lib/`, `package.json`; no
  payload and no 18 MB duplicate anywhere; `live-global/` carries the identity, 3 skills, a commands
  folder and all 568 model files; `data-workspace/` holds only its README; no `lib/lib/`.
- **The kit engine is honestly broken (T20)** — `engine/bin/om.mjs` is byte-identical to live, the
  import is still the untouched `../lib/master.mjs`, that file is genuinely absent, and running the
  kit copy **fails**, as the README says it must.
- **README (T23–T27)** — every claim verified: never operated, copied by hand, build/update belong
  to the live setup only, the absent payload is on purpose and is generated output, the kit's own
  `om.mjs` will not run and a reader must not patch the import. The old inverted sentence is gone
  and v10's corrected wording is carried verbatim.
- **T28 — the strict one.** Not a keyword search over the README. Every command-looking line in
  all 5 kit markdown files was checked for whether it reads as *"run this inside the kit"*, with
  the surrounding 12 lines consulted for an explicit prohibition. Zero offenders.
- **Separation (T32–T34)** — 572 files compared between the kit's `live-global/` and the live
  global, **zero mismatches**, identical path sets, model compared by content rather than by path
  per v10. Live `om check` exits 0 with `572 managed files, none drifted`, and the payload's mtime
  is unchanged across the run, proving `check` did not rewrite what it checked.

---

## X1–X7 — probes beyond the work order

**26 pass, 0 fail, 2 informational.** These are mine, not the work order's, and they exist because
the T-numbered tests left gaps I could see.

| Probe | What it establishes |
|---|---|
| X1 | The downgrade refusal writes nothing. **Found the defect.** |
| X2 | A drifted project that is also ahead is left drifted — no silent repair on refusal. |
| X3 | A fresh install equals the live global by content once the `generatedBy` stamp is stripped, **and** the stamp is present carrying the current version, so the comparison is not vacuous. |
| X4 | Two independent fresh installs are byte-identical across all 572 files — the payload holds no per-run state. |
| X5 | `check --force` is not an error (flags are boolean, not value-taking); an unknown flag prints usage instead of crashing. |
| X6 | `check` in the engine folder checks the live global; in a folder with no `.opencode/` it says so explicitly rather than silently no-opping. |
| X7 | A deleted managed file and a hand-edited instruction file are both caught by name, and reported **without being repaired**. |

**The 2 informational results, recorded and not scored:**

- `check` does **not** report an untracked extra file dropped into a project. No spec requires
  untracked-file reporting — I grepped the specs and intent for `untracked` / `extra file` /
  `stray` and found nothing. It is also consistent with `om`'s own documented rule that files it did
  not write are left completely alone. Recorded because it is a real behavioural limit a reader
  should know about, not because it is a defect.

---

## Three false positives in my own tests

Worth recording, because the temptation in a report like this is to report only the final green
run. Each of these was a **test** bug. I verified the underlying file was correct *before* changing
the test, and none of these was "fixed" by loosening an assertion to match bad output.

**1. T29 — three false positives, twice.** My detector required a dated correction to sit within 6
lines *above* the pointer. The corrections sit *below* — directly under the line they correct. I
widened to ±7, which fixed two and left one failing, because that note sits 7 lines below its
pointer. At that point I stopped widening constants, since nudging a threshold until the output
turns green is not testing. The fix was to make the rule match the intent: **a correction must be
in the same markdown section as the pointer**, heading to heading. That is what "attached" means,
and it is not sensitive to how much prose sits in between.

**2. T30 — my own two sub-tests contradicted each other.** T30.1 flagged `bake.mjs:11` while T30.2
passed the same line. T30.2 was right: the comment reads *"the **old** build-master.mjs had
backwards"* — past tense, explaining a removed file's mistake. A reader following it is not sent to
a file that does not exist. T30.1's regex simply lacked the "old" case. Fixed by stating the rule
(rationale or dated history is acceptable; a pointer is not) rather than by deleting the line.

**3. X3 — 553 false content differences.** I compared a fresh install to the live global with raw
bytes. Installed files legitimately carry a `generatedBy` stamp the live originals do not, so every
file looked different. T13.5 in the part-1 suite already handles this by stripping the stamp; X3 did
not. Fixed by stripping it, and X3.5 now asserts the stamp **is** present, so the comparison cannot
pass vacuously.

A fourth stumble was pure instrumentation: my first `snap` helper read the parent directory instead
of the entry, so it crashed on a directory rather than recording it — and a snapshot that cannot see
an empty directory is exactly the snapshot the defect in X1 required.

---

## Cleanup

Every copy and every temporary artifact created for this test was deleted:

- `/tmp/opencode/om-test-copy/` — the engine copy all write tests ran against
- `/tmp/opencode/probe-x1` … `probe-x7d`, `probe-not-a-project` — the adversarial fixtures
- `/tmp/opencode/om-independent.test.mjs`, `om-kit-readonly.test.mjs`, `om-adversarial.test.mjs` — the three suites
- `/tmp/opencode/part1-results.json`, `part2-5-results.json` — the machine-readable results
- `/tmp/opencode/om-lifecycle.test.mjs` — the earlier build-stage suite, superseded by the above

Verified afterwards: `find /tmp -name 'om-test-copy' -o -name 'probe-x*'` returns nothing.

**No other `/tmp/opencode/` content was touched.** That directory holds unrelated work from other
tasks; I removed only what this test created.

## The live setup and the kit were not modified by testing

Every mutating test ran against a copy. The one deliberate change to the live setup during this
session is **the defect fix above** — `bin/om.mjs` in the live engine, mirrored byte-identically
into the kit's `engine/bin/om.mjs` so the two stay in sync. Nothing else was written.

Tree hashes before and after, excluding `node_modules/`:

| Tree | Before | After |
|---|---|---|
| Live setup | `7c58c88f769bc6364ba0da6563b8d030` | `bc2de80326685df67e510374b2a958614e6a58cc9991bc56ede0a9a9ab237ed2` |
| Kit | `518e3edbc917db5dc144fd3c28be06bf` | `fbe61e837f9228fa5f5364851639a17d93be5fe1a11749828d0d921a45652998` |

**Both hashes moved, and I could not produce a git diff to explain why** — the kit is ignored by
the repo's root `.gitignore` and the live setup is not a repository at all, so neither tree has a
diff oracle. Rather than assert the change was confined to the fix, I checked it: `find -mmin -60`
over the live setup returns exactly the four engine files, and the only one whose mtime is later
than the start of the test run is `bin/om.mjs` at 12:41, against the part-1 results written at
12:43. `master.mjs` and `bake.mjs` were last written at 12:30 and 12:00, before any of this
session's testing, and `om check` still reports the live global in sync with the baked payload at
`572 managed files, none drifted`.

**What I cannot claim:** that the hashes differ *only* by the one-line fix. I verified it by mtime
and by the live check, not by a byte-level diff of the two trees, because no tool available to me
can produce one. If you want that proved, it needs a commit or a checksum manifest recorded before
the next round of changes.

---

## Verdict

**The build meets the plan, with one documented conflict and one defect found and fixed during
testing.**

- 153 checks pass, including every behaviour the work order names.
- The one defect was real, was reproduced before the fix, and is now verified fixed with the
  asserting probe unmodified.
- The one failure, T19, is a contradiction between two of your own documents. It is reported as a
  FAIL and escalated, not resolved, because resolving it means breaking v10 or your instruction.
- Live `om check` reports no drift. The kit is byte-identical to live where it should be, and
  non-runnable where it is meant to be.
- Because I built this, treat the above as one author's self-review with reproduced evidence, not as
  independent verification.

**Open for you:**

1. **T19** — add a kit `.gitignore` and amend v10, or retire the requirement. Cannot pass as written.
2. **The kit is untracked** (`.gitignore:11` ignores `ontology/`), so it has no version history and
   no diff oracle. Worth a decision.
3. **Untracked files in a project go unreported by `check`** — consistent with `om`'s "never touch
   what you did not write" rule, and no spec requires otherwise. Noted, not changed.
