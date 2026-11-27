# TASK-025 — Independent software assurance report — Traceability Judge

**Tested 2026-10-03 by the Software Assurance Agent. Independent of the build.** The Builder built
this and self-tested it (`testing-report.md`, which says so plainly). This is the second, separate
pass. It did not read the Builder's results before forming its own expectations, and every claim
below was re-derived from the files.

**Verdict: no defect found.** Every mechanical claim in the Builder's two reports held up under an
independent run. The three places where `plan.md` was stale were handled soundly, and the entry's two
documented deviations from `plan.md` are justified on inspection.

**The judge itself was not run.** The owner was asked and declined (`ask-1791030035927-18hh`,
answered "No — file tests only"). So the one item `plan.md` §14.17 asks for — an end-to-end run in
which the judge answers a question and hands back a path — remains outstanding, exactly as the
Builder left it. Nothing in this report should be read as evidence that the judge works when
running.

---

## 1. What was tested, and how

All mutating runs happened on throwaway copies under `/tmp`, with `HOME` and `JTRACE_LIVE_GLOBAL`
pointed at a fake config root. **The live setup was only ever read.** The one command run against it
directly was `jtrace check`, which is read-only by design and by test.

| script | what it covers |
|---|---|
| `/tmp/opencode/jtrace-harness.sh` | 18 groups, 75 assertions: bootstrap, install, idempotency, all four commands, guards, kit shape, live check |
| `/tmp/opencode/idem2.sh` | focused idempotency — three consecutive `init` runs, contents and mtimes |
| `/tmp/opencode/vers.sh` | focused version paths — forward update, ahead-guard, drift, `--force`, data-folder isolation |

The harness starts from the **kit's** engine, which ships with no payload, and performs the
chicken-and-egg first bake by hand — so that path is exercised rather than skipped past.

---

## 2. Results

**Full run: 62 passed, 13 failed. All 13 were faults in my own harness, each traced and re-proven.
Nothing in the 13 belongs to the product.** §4 lists every one.

The things that matter most, all independently confirmed:

| check | result |
|---|---|
| **No mental model** | `init` into an empty folder writes **2 files** and creates an empty `judge-traceability/` and an empty `commands/`. **Zero** `.mental-model` paths anywhere. The payload carries `export const MODEL = []`. |
| **The old folder is gone** | **0** mentions of `.opencode/artifacts` in the identity, in its one skill, in the payload, or in any installed project file. No `artifacts/` directory exists anywhere. The single mention in each kit README is a statement that it *was removed* — which is the intended form. |
| **One place to write** | `edit` and `write` each deny `"*"` and allow exactly `**/judge-traceability/**`. `task: "*": deny`, so it cannot spawn. |
| **Pull the sheet out** | `build failed: live global is missing its skills: judge-traceability-brain-precedence` — exit non-zero, sheet named, **version held**, payload byte-identical. |
| **An undeclared sheet** | `build failed: live global has skills the payload has no key for: judge-traceability-rogue` — exit non-zero, version held. |
| **A half-copied sheet** | folder present, `SKILL.md` gone → refuses with `ENOENT`, **version held, payload untouched**. No hollow sheet is ever baked. *(The Builder listed this as untested. It holds.)* |
| **Idempotency** | three consecutive `init` runs: contents **byte-identical** every time (md5 `2c3f98cb…` on all three). mtime advances each run — that is `init`'s documented overwrite behaviour, not drift. |
| **Forward update** | project stamped `0.9.0` → `update` writes `Updating 0.9.0 → 1.0.1`. |
| **Ahead-guard** | project stamped `9.9.9` → `✓ Already up to date — this project is AHEAD of the engine` … `Nothing written.` |
| **Drift** | hand edit → `check` exits non-zero with `DRIFT — … has diverged from the baked payload`; plain `update` leaves the edit alone; `update --force` removes it. |
| **`check` is read-only** | contents and every mtime unchanged after a run. |
| **Data folder isolation** | a verdict file dropped into `judge-traceability/` survived `init`, `update`, `check` and `build` unchanged. The engine never touches it. |
| **Version discipline** | the raw `bake()` does **not** move the counter; `jtrace build` does, and only after a successful bake. Every failed bake held it. Matches the README. |
| **Live setup is healthy** | the live engine's own `jtrace check` → `live global /home/lordwhitefire/.config/opencode is in sync with the baked payload (v1.0.1) — 2 managed files, none drifted.` The live engine is **1.0.1**, not bumped by anything here. |
| **Kit matches live** | `engine/bin/jtrace.mjs`, `engine/lib/bake.mjs`, `engine/package.json`, the identity and the skill are all byte-identical between kit and live. Kit holds no payload. |
| **Nothing invented** | no `knowledge-base/`, no `commands/` in the kit, nothing loose at the kit root, exactly one identity and one skill in the kit. |
| **No video words** | `video`, `ffmpeg`, `remotion`, `clip`, `shot`, `Shorts` — **0** across 13 files: the payload, both installed project copies, both kit README files, `data-workspace/README.md`, and the kit engine. |
| **README accuracy** | every claim checked against behaviour. Including the ones that were false in TASK-022: the stamp goes into a **project's** files "at the moment they are written" and the payload carries no version at all (confirmed — the payload's only exports are `STAMPED` and `MODEL`); `init`'s hand-edit destruction is disclosed as a sharp edge; the un-baked engine's module-not-found error is documented as expected. |
| **Housekeeping** | `openspec validate --all` → **16 passed, 0 failed**. Kit is untracked and **uncommitted** (`?? judge-traceability/`, 0 commits), the `.gitignore` hold-out is gone, and the other hold-outs are untouched. |

---

## 3. The two documented deviations from `plan.md` — both sound

**`plan.md` §9 was false about the identity.** It claimed the judge writes into `judge-traceability/`
while also saying the `.opencode/artifacts` habit was "left as it is". Both could not be true, and
neither was: the identity named `judge-traceability/` **zero** times and its `write` was unrestricted.
Verified against the file as built. Applying the Decision agent's settled Rule 2 was correct, and it
is the only reason the data-folder requirement can ever be met.

**`plan.md` §11 named the wrong donor.** The engine was forked from `decision/`, not
`product-management/engine/`. Verified by diff: after normalising the names away, the two engines
differ only where they must — one skill instead of two, the identity filename, and the hint text that
no longer demands a `.mental-model/`. Both fixes `decision/` already carried (mental model cut,
missing-skill guard present at `bake.mjs:99`) came along for free. Forking `pman` would have meant
re-cutting seven skills to one and hand-writing the guard that F1 of TASK-022 proved necessary.

`plan.md` §8's reference to a video `judge-traceability` skill is confirmed to point at nothing —
the video skills name the judge but none is named after it. Harmless, as recorded.

---

## 4. The 13 failures in my own harness, and what each really was

Kept because a report showing only clean passes is not a report.

**One bug of mine caused six of them.** I compared snapshots by hashing a shell variable with
`printf '%s' "$A"` against a live stream with `snap | md5sum`. The first has no trailing newline, the
second does, so the two hashes could never match — on unchanged files. Proven directly: the same
snapshot content hashed `77cc0d65…` one way and `5d691e9d…` the other, while a re-snap matched the
second exactly. This produced the false failures at T4 (contents), T6 (nothing overwritten — which
*passed* spuriously), T7 (no contents changed) and T8 (file restored). The valid comparison, on the
real init-twice case, shows byte-identical files.

**Four were the version bump belonging to the wrong layer.** I expected the raw `bake()` to advance
the counter. It does not — `jtrace build` does, after a successful bake. Confirmed by running both.
My expectation was stale; the engine was right. This cascaded into T13's version assertion.

**Three came from the wrong stamp format.** The stamp is `generatedBy: "1.0.5"`, not
`name@version`. My `sed` therefore matched nothing, so T5's forward move and T6's ahead-state were
never actually created — the two tests were vacuous, not failing. Both re-run properly in §2.

**Two were the payload's real shape.** I grepped for a `JUDGE_TRACEABILITY_IDENTITY` export that does
not exist; the payload holds `STAMPED` and `MODEL` only. And the installed files legitimately differ
from their source by an injected `metadata:` frontmatter block, plus a trailing newline on the skill.

**One was `init`'s documented semantics.** It rewrites unconditionally, so mtime moves. The README
says so in plain words under "Two sharp edges, on purpose".

Two harness crashes of my own, both fixed before the run that counts: I deleted the directory the
script was standing in, and the first draft's bootstrap ran with a broken `cd`.

---

## 5. Observations — real, minor, none blocking

**1. `bash: allow` undercuts "may write nowhere else", on paper only.** `edit` and `write` are
correctly restricted, but an unrestricted shell can write anywhere. This is **inherited, not
introduced**: all three judges carry `bash: allow`, and `judge-traceability` is the *strictest* of
them — its two siblings still have an unrestricted `write: allow`. Improving it here alone would make
the three inconsistent. Owner's call, and out of this task's scope.

**2. The ahead-guard exits 0.** `update` prints a clear refusal and writes nothing, but returns
success, so a script cannot detect the skip. Verified the donor behaves identically (`dcon` on an
ahead project: `rc=0`, same wording), so this is the house pattern across all four engines.

**3. `bash: allow` plus `mode: all`** — the identity grants the shell and every mode. Noted for the
same reason as (1).

**4. The judge's skill copy has no trailing newline.** Inherited from the Decision agent's copy.
Cosmetic; the payload adds one on install.

**5. The kit READMEs mention `.opencode/artifacts/` once each.** Both are statements that it was
removed. `agreed-plan.md` §8 check 9 asks for zero mentions *in the instruction file*, and the
instruction file has zero. Documentation of a removal is not a use of it — and the Decision agent's
accepted README does the same.

---

## 6. Still untested, and must not be read as working

- **The judge has never been asked a question.** Owner declined the end-to-end run. Nobody has watched
  it answer, write a verdict, hand back a path, or have a caller read that verdict out.
- **That it honours a caller-specified path** rather than its `judge-traceability/<check-id>/` fallback.
- **That it writes only inside `judge-traceability/` in practice.** Confirmed on paper; the shell hole
  in observation 1 means paper is all there is until it runs.
- **That the workspace's model wins a genuine disagreement.** The precedence rule is present and the
  identity points at it every time, but a rule cannot be shown to work without meeting a real clash.
- **That the adapted skill still reads correctly to the agent that will read it.** I verified the
  *edits* are exactly the two sentences claimed, that every Decision-agent passage is gone
  (`Decision agent`, `decision-consultation`, `only reader`, `scout` — all 0), and that the rule
  itself moved not one word. Whether the result *makes sense* to the judge is a reading, not a grep.
- Non-Linux, concurrent `jtrace` runs, and an empty-but-present `SKILL.md` (the guard checks presence,
  not content).

---

## 7. Recommendation

**Entry 10 stays unticked.** That is now the owner's decision rather than the Builder's, and it is the
right one: the file-level bar is met and the behavioural bar is untouched.

The mechanical core is sound. The guard that F1 of TASK-022 proved necessary is alive here and was
tested three ways — sheet removed, sheet undeclared, sheet half-copied — and held the version every
time. The README is accurate on every claim I could test, including the two that were false in the
sibling build. Nothing leaked: the three sibling kits are untouched, no mental model was read, moved
or written, and the kit is uncommitted.

Two things are worth the owner's attention before any future tick: the judge's behaviour has still
never been observed, and `bash: allow` means its one write path is enforced by convention rather than
by the tool boundary.

---

## 8. Note on the ask record

The owner chose "file tests only" through the native question surface. The matching
`ask_uncertainty_resolve` call could not be completed: the ask tool did not return its option ids, and
its three accepted forms were tried without success. The decision is recorded here from the native
answer rather than guessed into the registry. **Ask `ask-1791030035927-18hh` is therefore formally
still open**, and should be closed against this report.