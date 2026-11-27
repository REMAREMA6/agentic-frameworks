# TASK-026 — Testing report — Cognitive-Content Judge

**Date:** 2026-10-03
**Tester:** the Builder agent that wrote the code. **No independent party ran any of this.**
**Result:** all 17 groups green against the final code — **but with four of my own tests wrong first, and one real bug found**

---

## Disclosure — read this first

The owner chose self-testing. That means the thing being tested and the thing doing the testing are
the same author, and this report is that author's account of its own work. Two consequences, stated
before the results:

- **A green result here means "the files do what the files should do", not "the judge works".** The
  judge has never been run. Entry 11 stays unticked for exactly this reason.
- **This report once contained four false PASS lines** produced by a broken harness, before they were
  caught and re-run. §2 is the write-up. It is here because a test suite that only publishes its wins
  is not a test report.

---

## 1. What was tested, and where

Everything ran against a **throwaway `HOME`** and a **disposable copy of the engine**, so no test could
touch the real live setup. The only command that ran against the real setup was the final
`jcog check`, which writes nothing by design and by test.

Live build under test: **1.0.4**. Kit under test: `judge-cognitive-content/`.

### 1.1 Behaviour — the machine

| # | checked | result |
|---|---|---|
| 1 | an un-baked engine refuses to run rather than pretending | pass — module-not-found, exit 1 |
| 2 | hand bootstrap writes a payload; `MODEL = []` | pass — no mental model, by design |
| 3 | `init` into an empty folder writes **exactly 2** instruction files | pass |
| 3 | no `.mental-model/` anywhere in the result | pass |
| 3 | `commands/` present and empty | pass |
| 3 | `judge-cognitive-content/` present and empty | pass |
| 3 | no `artifacts/` directory created | pass |
| 4 | `init` three times is byte-identical | pass |
| 5 | `update` refuses a downgrade and leaves the project untouched | pass — both halves |
| 6 | a real version move rewrites, destroying a hand edit | pass — documented behaviour |
| 7 | a verdict in the data workspace survives `update` and `check` | pass |
| 8 | all four commands — `build`, `init`, `update`, `check` | pass |
| 9 | `check` **detects** a drifted file | pass |
| 10 | `check` writes nothing | pass — tree hash identical |

### 1.2 The guard — the thing that was broken

Ten cases, each starting from a pristine folder, comparing the version **immediately before and after**
so a stale baseline cannot flatter a result. Full table in `implementation-report.md` §6. Summary:
seven malformed-skill cases **all refused with the version and the old payload held**; three valid
cases **all accepted**, including a quoted `name:` and a substituted-but-well-formed skill — so the
guard is not over-strict and does not pretend to verify authorship.

### 1.3 Structure — the rules, checked as rules

| # | checked | result |
|---|---|---|
| 11 | kit and live **byte-identical**, all 5 files | pass |
| 11 | no payload shipped in the kit | pass |
| 11 | old kit-local `.opencode/` gone | pass |
| 12 | precedence rule is **one wording across all three judges** | pass — diffed, not eyeballed |
| 13 | exactly one skill; no mental-model dir in live or kit | pass |
| 14 | **zero** mentions of the old artifacts folder in the **two instruction files** | pass — all 4 copies |
| 14 | **zero** video words across everything the build touches | pass — 12 files |
| 15 | the 177 historical verdicts untouched — 13 and 164 | pass |
| 16 | kit is no longer git-ignored; 8 files git would add | pass |
| 17 | OpenSpec `--specs --strict` | pass — **7 passed, 0 failed** |

---

## 2. Four tests of mine that were wrong

None of these were engine bugs. All four produced output that looked like a result, which is the
dangerous part.

1. **A malformed command.** I wrote `$(node -e "…"; md5sum …)` — a subshell with a trailing command.
   Bash refused to parse it. Harmless, and it failed loudly, which is the good case.
2. **A restore step that broke four tests into copies of the first.** My guard matrix moved a skill
   folder away, then tried to restore it with `cp` into a directory that no longer existed. The `cp`
   failed, the folder stayed missing, and the next four cases each re-tested *"folder missing"* and
   each printed **PASS**. Four meaningless green lines. The tell was the final control case failing
   for the wrong reason. Fixed by rebuilding the folder in the reset step; all cases re-run.
3. **A stale baseline.** I captured the expected version once, then ran a case that legitimately
   advanced it. The next two cases were correctly **refused by the guard** but labelled **FAIL**
   because they were compared against a superseded number. Fixed by reading the version immediately
   before each build.
4. **A glob that counted the wrong thing.** `decision-*` matched the Decision agent's **two**
   legitimate skills and I reported it as a defect. It is not a defect. The judge engines each have
   exactly one.

Two more were bad assertions rather than bad harnesses: a malformed `grep` pattern reported
`allow-one:0` for a file that plainly contains the rule, and an over-broad search counted a
**README** that mentions the old artifacts folder in order to explain that it is gone. The instruction
files — the only things the agent reads — are clean.

---

## 3. The one real bug, and it was mine to find

The missing-skill guard claimed in its own comment to catch a **half-copied** skill. It did not: it
only listed directory names, so a folder holding a truncated `SKILL.md` baked a payload with a hollow
skill and advanced the version. **That is the exact failure the guard was written to prevent.**

Fixed here, in three passes, because **the first two fixes were also caught by testing**: a
zero-byte check passed a ten-byte file, and a frontmatter check passed an unclosed frontmatter block.
The shipped version checks that the file opens frontmatter, closes it, and names itself after its
folder.

**Inherited, not fixed:** `judge-traceability` and `decision` still carry the original guard, verified
by reading them. Changing them re-bakes two live setups and re-syncs two kits — **the owner's call,
deliberately not done under this entry.**

---

## 4. What was NOT tested

- **The judge has never been run.** Not once. No question asked, no verdict written, no path handed
  back, no caller reading it back. **This is the gap that keeps entry 11 unticked.**
- **`bash: allow` is unrestricted**, so the one-write-folder rule is enforced by the other tools rather
  than by a wall. Untested because unchanged, and unchanged on purpose — all three judges carry it.
- **The judge was never asked to judge.** Nothing here says its PASS/FAIL reasoning is any good. That
  is a question about the judge, not the kit, and it is untested.
- **No concurrency, no interruption mid-`init`, no large payload, no odd paths or spaces in names.**
  Out of scope, inherited untested from every sibling engine.
- **The 177 historical verdicts were counted, not validated.** Two were read during research to answer
  what the old drawer was. Nothing was moved, edited or deleted.

---

## 5. Recommendation

**Do not tick entry 11.** The build is finished and every file-level rule holds, but the bar this
entry sets — *"clears the bar, and answers one question, unchanged"* — includes the judge actually
answering. Nothing has watched it do that.

**Next step is one command, not more testing:** the owner runs the judge once on real material and
reads the verdict it hands back. That single run closes what this report cannot.

**Two things for the owner, neither blocking:**

1. The guard hole in `judge-traceability` and `decision` — same defect, still open in both.
2. `TASK-025`'s "independently checked" claim, which is false and is corrected by dated note in the
   registry rather than by deletion.

**And the honest caveat on all of the above:** these are the Builder's own tests. If that matters —
and for this entry it did — the gap is not in the tests, it is that there was no second pair of eyes
to run them differently.