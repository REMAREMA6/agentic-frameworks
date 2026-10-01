# TASK-021 — Software Assurance Report v2

**Supersedes:** `software-assurance-report.md` (v1, 10:29), which assessed the agent against **v9**.
**Subject of this report:** the video editing agent as it stands after the Builder's patch session
(12:17–13:07) and after `recon-report.md`.
**Authority walked against:** `openspec/specs/agent-workspace/spec.md` (294 lines) and
`agentic-framework-plan-v10.md`.
**Method:** independent re-measurement on disk. Every claim below was checked by reading the disk,
not by reading a report. Where I disagree with a report, I say so and show the measurement.

---

## Verdict: NOT READY — but materially closer

Two of the three real defects are genuinely fixed, and one important safeguard that did not exist
before now does. That is real progress and it is verified.

It is still not ready, for two different reasons:

1. **The work is still not saved.** The mirror is not merely untracked — it is now *explicitly
   excluded from version control*, and the comment explaining that exclusion has been rewritten to
   say the opposite.
2. **The v10 gaps are recorded, not fixed.** The recon did its job precisely. It wrote down five gaps
   and changed nothing, as instructed. Nothing has been built from that work order yet.

**And one new problem was introduced by the fix itself** — the new drift check reports the mirror as
broken when it is not. See **N1**. That is the most consequential finding in this report, because
the check was added specifically to stop this class of problem recurring.

---

## Part 1 — What is genuinely fixed (verified)

### F1 — the live global was stale. **FIXED.** ✅

v1 found 9 files in the live global (4 commands, 5 skills) still carrying content the mirror had
moved past, three of them with a hardcoded absolute path to a deleted tool.

Measured now:

- **0 of 9 differ.** Every live `commands/video-*.md` and every live `skills/video-*/SKILL.md` is now
  byte-identical to its mirror counterpart. (Was 9.)
- **The dead absolute paths are gone.** `video-probe.md:10`, `video-edit.md:10` and
  `video-validate.md:10-11` now read *"Converted from the standalone `tools/edit` script. Nothing
  depends on a `tools/` directory…"* — provenance, not instruction. The three commands previously
  named a path that does not exist and would have failed on invocation.
- **The live global passes its own check:**
  ```
  vedit check ~/.config/opencode
  ✓ live global is in sync with the baked payload (v1.0.0) — 42 managed files, none drifted.
  ```

This is a correct, complete fix. The Builder's claim is accurate.

### A standing drift check now exists. **NEW — and it is the right idea.** ✅

v1's third remediation step asked for a check that compares the baked payload against the live
global and fails when they diverge, because nothing of the kind existed and that absence is *why*
F1 went unnoticed for so long. That now exists:

```
vedit check [path]   the standing drift check — read-only, writes nothing
```

Verified read-only by execution. The implementation is sound: it distinguishes `missing` from
`changed`, reports counts, and writes nothing. **Caveat in N1 — it misfires on the mirror.**

### F4 — the installer mislabelled its own file count. **FIXED.** ✅

v1 found `vedit init` printing a hardcoded count that disagreed with what it installed. The label is
now computed from the payload at `bin/vedit.mjs:796` (`${STAMPED.COMMANDS.length} commands`), so it
cannot drift from reality again. The Builder's claim is accurate.

### Data workspace on the target side ✅

`vedit init` now creates the empty per-target data workspace, and `build-master.mjs` contains no
reference to it — so no work product is ever baked into the payload. This satisfies v10's
data-per-workspace requirement on the install side.

---

## Part 2 — What is still open

### F2 — the work is still not saved. **OPEN, and now formally excluded.** ❌

The Builder is straightforward about this one and says the owner will handle it at commit time.
Correct, and it is still the largest single risk. One thing is **not** as reported, though:

v1 said the mirror was *untracked*. It is worse than that. The mirror is now **actively ignored by
git**:

```
$ git check-ignore -v video-editing-methodology-framework/README.md
.gitignore:12:video-editing-methodology-framework/   video-editing-methodology-framework/README.md
```

`git ls-files` returns **0 tracked files** for `program/`, `README.md`, `mental-models/` and
`.opencode/` alike. A fresh clone of this repository contains no video agent at all.

Compounding it — see **N4**: the `.gitignore` comment above that rule was rewritten today to say the
kits are *"part of this repo, committed on the owner's explicit signal, not before"*, while the rule
two lines below still ignores all of them. The comment now describes an intention the rule does not
implement.

### The five v10 gaps — recorded, not fixed ❌

The recon was instructed to change nothing and prescribe no fix, and it honoured that. So these are
open by design, not by fault. Confirmed still present on disk:

| Row | Gap | Measured now |
|---|---|---|
| 5 | Kit folders not under v10 names | `.opencode/`, `program/`, `edits/` — no `live-global/`, `engine/`, `data-workspace/` |
| 7 | Payload baked from the mirror, not the live global | `build-master.mjs:14` still `WORKSPACE = path.join(HERE, "..")` |
| 10 | A plugin belonging to this agent sits outside the enumerated layout | `~/.config/opencode/plugins/checkpoint-50.ts` present, 7492 bytes, 28 Sep |
| 11 | The arrangement is mirror-first | unchanged; a live-global edit still would not reach the payload |
| 12 | README does not reconstruct the four pieces | `live-global` 0, `engine/` 0, `data-workspace` 0, `knowledge` **0** occurrences |

Row 7 is the one that matters most and it is unchanged. The build still reads the mirror, so the
live global remains off the pipeline — the drift can still happen, it would just be *detected* now
(see N1 for how well).

### F5 — decided, not applied ❌

The Builder reports this settled. **The decision exists; the change was not made.**

- The ruling is recorded: `plan-v10.md:30` — *"Accept 16."*
- `tasks-registry.md:60` was updated to **"16 skills"**.
- **`tasks-registry.md:232` still reads "The video editing agent — fifteen."**

The same file states both numbers. `plan-v10.md:115` assigned the work — *"amend the registry bar so
the 'done when' counts sixteen skills"* — and it was not done. This is a one-line edit.

---

## Part 3 — New findings (in neither the v1 report nor the recon)

### N1 — The new drift check reports the mirror as broken, and the mirror is not broken. **HIGH.**

This is the finding that matters most, because the check was added to catch exactly this class of
problem and it currently cries wolf on the build kit.

Run it against the mirror:

```
$ vedit check video-editing-methodology-framework/
  DRIFT — target project … has diverged from the baked payload (v1.0.0).
    missing (8):  .mental-model/video-editing/{README,index,priorities,…}.md
    changed (27): .opencode/agent/video-editing-agent.md
                  .opencode/skills/video-{ffmpeg,pdf-ocr,chunk-delegation,…}/SKILL.md
```

**Those 27 files are byte-identical to the live global.** Verified directly:

| File | `live global` vs `mirror` |
|---|---|
| `video-ffmpeg/SKILL.md` | IDENTICAL |
| `video-pdf-ocr/SKILL.md` | IDENTICAL |
| `video-chunk-delegation/SKILL.md` | IDENTICAL |
| `video-editing-agent.md` | IDENTICAL |

The 8 "missing" files are the mental model, which the mirror carries at `mental-models/video-editing/`
(visible, plural) while a target project carries it at `.mental-model/video-editing/` (hidden,
singular).

**Cause:** the check compares **by path**. v10 §2 (45–49) and the spec (169–171) both say explicitly
that the mirror and the live global are compared *by content and intent, not by diffing paths*, and
that the hidden-vs-visible difference is deliberate. The check does the one thing the architecture
says not to do.

**Why it matters:** the single most valuable check v10 could have is "do the mirror and the live
global still agree?" Row 11 of the recon answers that today by hand-comparing files. The shipped tool
reports the opposite, so it cannot be used for that purpose — and a reader who trusts it will
conclude the kit is broken when it is not. Either the check needs a content-mode for the mirror, or
it must refuse to run against a path whose layout is not a target project.

### N2 — The stale citation is misrouted, not missing. **MEDIUM.**

The recon records (Row 10) that `skills/video-editing/SKILL.md:280` points at
`openspec/working-procedures/cbr-error-learning.md` and that *"no such file exists anywhere in the
kit."* That is accurate as scoped to the kit — but the file is not gone:

```
/home/lordwhitefire/agentic-frameworks/cbr/openspec/working-procedures/cbr-error-learning.md
```

It lives in the **CBR agent's workspace**. The line hardcodes an absolute path into the *video*
mirror, so it can never resolve for anyone — including whoever clones the kit.

The finding is right; the implied remedy is not obvious from the recon's wording. A Builder could
"satisfy" it by recreating the file inside the kit. The correct fix is a path correction (or dropping
the pointer, since `video-error-escalation/SKILL.md` already carries the whole procedure). Worth
stating explicitly in the work order so the wrong fix is not chosen.

### N3 — A generator that cannot run is still shipped in the live engine. **MEDIUM.**

```
~/.config/opencode/video-editing-agent/
  bin/  build-master.mjs  lib/  package.json
```

`build-master.mjs:14` in the live engine is still `WORKSPACE = path.join(HERE, "..")`, which resolves
to `~/.config/opencode/` — and it then looks for `~/.config/opencode/.opencode/agent/…` and
`~/.config/opencode/mental-models/…`, neither of which exists. Run from the live engine it fails
immediately. Its own header already says *"Delete it once the master is agreed."*

The recon did not record this as a gap in its own right. It is the one shipped file in the live
engine that cannot function at all, and it is the file a reader would reach for to "regenerate the
master" — which is precisely the confusion F6 was about.

### N4 — The `.gitignore` comment contradicts the rule beneath it. **LOW.**

```
-# ---- The 12 agent build kits: never in this repo's commits ----
+# ---- The 12 agent build kits: part of this repo, committed on the
+# owner's explicit signal, not before ----
```

The rewritten comment describes kits that are staged for this repository. The active rule two lines
below still excludes all twelve. Comment and behaviour now point in opposite directions, which is
the kind of thing that gets acted on by a later reader.

---

## Part 4 — The Builder's summary to the owner, checked

| Claim | Verdict |
|---|---|
| F1 fixed | **Accurate.** Verified 0/9 stale, dead paths gone, `vedit check` clean on the live global. |
| F4 fixed | **Accurate.** Count now computed, not hardcoded. |
| F5 settled | **Not applied.** Ruling recorded; `tasks-registry.md:232` still says fifteen. |
| F6 / F3 are gaps | **Accurate, and correctly scoped as v10 gaps.** Recorded only — nothing built from them. |
| F2 open, owner commits | **Accurate, and understated.** Untracked has become actively gitignored (N4). |
| Kit missing the `checkpoint-50` plugin | **Inverted — this is not a gap.** |

On that last one. The recon raises it twice with opposite conclusions. Row 5 treats the kit's empty
`.opencode/plugins/` as material the kit is missing. Row 10 treats `checkpoint-50.ts` being live as a
violation of *"instructions are skills and commands — never tools."* Under v10 the second reading is
the right one: the correct outcome is to **delete the plugin from the live global**, not to add it to
the kit. `video-checkpoint-50.md:10-11` already says so — *"The plugin is gone."* `tasks-registry.md:102`
lists it among the tools that were to be retired and become commands, and it is still live.

**On "the SA report wasn't a complete sweep."** Half right. F4 genuinely traced to no requirement —
that criticism is fair and v1 said so itself. F5 does **not**: it traces to `tasks-registry.md:110`
and `:232`, a real bar the build was measured against. That specific claim should not be relied on.

---

## Part 5 — What I did not verify

- **No live OpenCode spawn.** Whether the agent behaves correctly when actually loaded is still
  static analysis only. Unchanged from v1.
- **No media execution.** `video-probe`, `video-edit`, `video-validate` were not run against footage.
  The commands' *content* defect is fixed (F1); their *runtime behaviour* remains unverified. Fixing
  the three commands may itself warrant a re-read before sign-off.
- **`vedit check` was run read-only** against two paths. Its behaviour against a target project that
  has genuinely drifted was not exercised — only the clean case and the false-positive case.
- **I did not re-run the methodology audit.** v1's disclosure stands: its `evidence_summary` was
  hand-edited and the tool's verbatim 25-entry output is preserved beside it. This report is a
  separate artifact and does not alter that record.
- **The five v10 gaps were confirmed present, not re-derived.** I verified the recon's evidence for
  each; I did not re-walk all 12 rows independently.

---

## Part 6 — What has to happen, in order

1. **Apply the F5 ruling** — one line, `tasks-registry.md:232`, fifteen → sixteen. The decision is
   already made; only the text is missing.
2. **Fix N1** before the drift check is relied on by anyone. Right now it reports the kit is broken
   when it is not, and a false positive on the one check that was added to catch real drift will get
   that check ignored.
3. **Correct the `.gitignore` comment or the rule** (N4) — they currently disagree about whether the
   kits belong in this repository.
4. **Then, and only then, commit** (F2). Committing a `.gitignore` that describes an intention it
   does not implement bakes the confusion into history.
5. **Build from the recon work order** — rows 5, 7, 10, 11, 12. Row 7 first among them: the build
   still reads the mirror, so the live global is still off the pipeline. **Fixing the build direction
   before the recon's other items are settled is safe now** — unlike in v1, the live global is
   currently in sync with the payload, so a repoint cannot ship stale content. That risk has passed.
6. **N2 — state the path-correction remedy in the work order**, so the dangling citation is not
   "fixed" by recreating a file that already exists elsewhere.
7. **N3 — delete the dead `build-master.mjs` from the live engine**, or fix its paths. It is the only
   shipped file in the engine that cannot run, and it invites exactly the confusion F6 describes.

---

## Evidence index

| # | What was measured | How |
|---|---|---|
| F1 | live global vs mirror, all 26 instruction files | byte comparison per file |
| F1 | 3 commands' dead paths replaced | read the lines |
| Drift check | live global clean; mirror false positive | `vedit check` on both paths, read-only |
| Mirror false positive | 27 "changed" files are identical | byte comparison, 4 files incl. identity |
| F2 | mirror not in version control | `git check-ignore -v`, `git ls-files`, `.gitignore` diff |
| F5 | registry states 16 and fifteen | read `tasks-registry.md:60`, `:232`, `plan-v10.md:30`,`:115` |
| F6 / Row 7 | build still reads the mirror | read `build-master.mjs:14`, `:17-20` |
| Row 12 | README lacks v10 vocabulary | grep counts, 0 for all four terms |
| Row 10 | plugin still live | file present, 7492 bytes |
| N2 | cited file exists in the CBR workspace | filesystem search |
| N3 | dead generator in the live engine | listed, path logic read |

**Findings in this report:** 2 fixed, 3 open, 4 new. **Confirmed by execution, not inferred:** F1,
F4, the drift check's existence, N1, N3. **Recorded, not verified:** the five v10 gaps (evidence
checked, derivations not re-walked).
