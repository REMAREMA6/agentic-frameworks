# TASK-025 — Testing report — Traceability Judge

**Tested 2026-10-03 by the same agent that built it.** That sentence is the most important one here.
Nothing below is an independent result.

---

## Disclosure — read this first

| | |
|---|---|
| `implementation-report.md` claims | **me, the Builder.** Self-certification. |
| this file | **me again**, on throwaway copies. Still self-certification. |
| an independent check | **has not happened.** No second agent has looked at this build. |

The Decision agent's build in the same week was checked by a separate Software Assurance Agent, which
found seven real problems in code the Builder had already declared passing. That is the normal
outcome of testing your own work, and it is why this entry stays unticked.

Two of the four sibling kits were never independently checked either, so this is not unusual. It is
still not the same as being right.

---

## 1. What was tested

All on throwaway copies under `/tmp`, with `HOME` and `JTRACE_LIVE_GLOBAL` pointed at a fake config
root, so the real live setup was never the thing under test.

The engine copy started with **no payload** and was bootstrapped by hand, so the chicken-and-egg
first bake was exercised rather than skipped past. A separate fresh copy was kept to confirm an
un-baked engine refuses to run.

**42 assertions across the 15 checks in `agreed-plan.md` §8. All pass.** The five that matter most:

| check | result |
|---|---|
| **4 — no mental model** | **zero** `.mental-model` paths anywhere; the payload carries `MODEL = []` |
| **9 — the old folder is gone** | **zero** mentions of `.opencode/artifacts` across all 4 copies of the identity, and no `artifacts/` directory exists anywhere |
| **10 — one place to write** | `edit` and `write` each deny `"*"` and allow exactly one path |
| **11 — pull the sheet out** | build refuses: non-zero exit, sheet named, **version held**, old payload untouched |
| **12 — video words** | **zero** across all 12 build-written files |

Check 11 is the one that matters most, because it is the only check that proves a guard is alive
rather than merely present. It is inherited from the Decision agent, where the same guard was added
after an independent test proved its absence could leave a project half-installed.

Plus **8 kit checks**, all pass: kit version equals live version (both 1.0.1), exactly one identity
in the kit, exactly one skill, root README present with none buried in `engine/`, no payload in the
kit, `live-global/` identical to live, no knowledge base invented, no `.opencode/artifacts/`
directory, and `openspec validate --all` at 16 passed / 0 failed.

---

## 2. Four tests of mine that were wrong

Kept, because a report showing only clean passes is not a report.

**A backwards assertion.** My first run of check 6 asserted the hand edit *survived* a version bump.
It is supposed to be **destroyed** — that is the documented behaviour of `update`. The assertion
passed on the wrong logic and I only caught it because the wording looked wrong on screen.

**A hardcoded version.** The same test asserted a stamp of `9.9.9`. `build` increments *after* a
successful bake, so the payload was `9.9.10`. The engine was right; my expectation was stale.

**A count that could have lied.** `$(grep -c ... || echo 0)` prints `0` *and then* `0` when the file
is missing, so the running total was malformed. It happened to reach the right answer. I re-ran that
check cleanly rather than trust it.

**A note that lied.** One kit check's failure branch printed "2 = live-global copy + README
reference?" — but the real count was **1**. The branch fired on any value other than 2, including the
correct one. Only 1 identity is in the kit, which is right; my message about it was nonsense.

A `set -u` interaction also crashed one script mid-run. Cosmetic, but it is why check 6 was re-run
from scratch rather than resumed.

---

## 3. What was NOT tested

**The judge was never run.** Nobody watched it answer a question, write a verdict, hand back a path,
or have a caller read that verdict back. Every assertion above is about files.

`plan.md` §14.17 asks for exactly that end-to-end run. The Decision agent entry handled the identical
requirement the same way — recorded as the owner's to confirm by use rather than a file-level test,
with the entry left unticked until it happens. The same applies here.

So these are **untested**, and nothing above should be read as evidence they work:

- that the judge honours a **caller-specified** path rather than its fallback
- that it writes **only** inside `judge-traceability/` in practice, as opposed to on paper
- **that the workspace's model wins a genuine disagreement.** The precedence rule is in the skill and
  the identity points at it, but no rule can be shown to work without meeting a real conflict.
- that the adapted brain-precedence skill still reads correctly to the judge, as opposed to merely
  containing the right sentences. Two sentences were rewritten by hand and **nobody has checked the
  result makes sense to the agent that will read it.**

Also untested: Windows and non-Linux (`HOME` override confirmed for Linux only), concurrent `jtrace`
runs, and a half-copied skill folder as distinct from a wholly missing one.

---

## 4. A note on the two stale-plan problems

Neither was a test failure, and neither is a defect in the build. Both are recorded because the
implementation report makes claims that a reader will want checked:

- **`plan.md` §9 said the judge writes to its data folder.** It could not have — the identity named
  that folder **zero** times and had an unrestricted `write: allow`. Rule 2 from the Decision agent's
  agreed plan was applied instead, and the identity was changed in four mechanical places.
- **`plan.md` §11 named the wrong donor.** I forked `decision/`, not `product-management/engine/`.
  `implementation-report.md` §3 explains why and §6 explains what that inherited.

If the owner disagrees with either call, the build is reversible: the identity diff is four hunks and
the engine is a rename away from being pman's.

---

## 5. Recommendation

**Do not tick entry 10.**

The mechanical core looks sound. 42 assertions and 8 kit checks pass, including the one that matters
— the missing-skill guard refuses a broken live setup instead of baking a hollow payload.

But the parts no file test can reach are exactly the parts that make this agent worth having. It has
never been asked a question. Its brain-precedence skill was rewritten by hand and never read by
anything. Until someone runs it with a real basis and watches the workspace's model win a real
disagreement, the entry stays unticked — the same verdict the Decision agent's independent test
reached, and for the same reason.