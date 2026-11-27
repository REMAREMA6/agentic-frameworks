# TASK-022 — Testing report — Decision agent

**Tested 2026-10-03 by the same agent that built it, and independently by the Software Assurance
Agent.** Both are recorded here. Where they disagree, the independent run wins.

---

## Disclosure — read this first

Two different kinds of testing happened, and they are not the same thing.

| | Who | What it means |
|---|---|---|
| `implementation-report.md` claims | **me, the Builder** | self-certification. The agent that wrote the code wrote the test list and declared it passing. |
| `software-assurance-report.md` | **Software Assurance Agent** | independent. It read my claims, used them as the test list, and **re-derived every one from a run**. |
| this file, §3 | **me again**, after the fixes | still self-certification. Fixing code and re-testing it yourself is not independence. |

**No agent was ever run.** The owner ruled that out of scope for this pass. See §5.

---

## 1. The independent run — 39 checks, 33 passed

`software-assurance-report.md` is the stronger document and is **not summarised away** here. Its
verdict: **entry 9 must not be ticked.** Seven findings, all of which I then independently
re-verified myself before touching anything — I did not take that report on trust:

| | Finding | My own re-check |
|---|---|---|
| **F1** | bake does not fail when a skill is missing | **confirmed** — `bake.mjs:87` checked only one direction |
| **F2** | kit engine drifted, 1.0.1 vs 1.0.2 | **confirmed** |
| **F3** | README in the wrong box, inverted vs all 3 siblings | **confirmed** |
| **D1** | payload is not version-stamped | **confirmed** — zero real stamps |
| **D2** | README credits `init` with `check`'s fallback | **confirmed** — `cmdInit` has no such branch |
| **W1** | `init` silently destroys hand edits | **confirmed**, and `pman` behaves identically — inherited, not a regression |
| **W2** | stray `.mental-model` is ignored, not refused | **confirmed** — the baker never looks for it |

It also **closed two gaps I had claimed were untested**: a newer engine moving an older project
forward, and `update --force` over a partial install. Both pass. My gap list was padding.

---

## 2. What this pass fixed

All seven. Detail in `implementation-report.md` §7. In short:

- **F1** — a second guard now refuses a missing skill before anything is written.
- **F2** — kit and live both at 1.0.3, byte-identical.
- **F3** — one README at the kit root, siblings' shape; `engine/README.md` gone.
- **D1, D2, W1, W2** — four false statements corrected, one of them in **shipped code**.

The third copy of the skills at `decision/.opencode/skills/` was deleted after being verified
byte-identical to live.

---

## 3. Builder tests after the fixes — 23 assertions, all passing

Run on **copies under `/tmp`**, never against the real setup. The engine tests used a **fresh kit
copy with no payload**, so the bootstrap path was exercised rather than skipped past.

### Engine — 13 assertions

| # | Check | Result |
|---|---|---|
| T1 | live setup clean | **pass** |
| T2 | a fresh kit copy with no payload refuses to run | **pass** |
| T3 | the one-time hand step builds it | **pass** |
| T4 | `dcon build` moves the version forward | **pass** — 1.0.3 → 1.0.4 |
| T5 | `init` writes exactly 3 files, creates `decisions/`, no `.mental-model` | **pass** ×3 |
| T6 | `check` on the new project is in sync | **pass** |
| **T7** | **the F1 regression — remove a skill, the build must refuse** | **pass ×4** |
| T8 | `check` writes nothing — bytes *and* mtimes identical | **pass** |
| T9 | drift detected with exit 1, file named, `--force` restores it | **pass** ×3 |
| T10 | no `.mental-model` path anywhere | **pass** |

**T7 is the test that matters.** It is the only one that proves F1 is actually dead rather than
merely hidden. Four separate assertions: non-zero exit, the missing skill named, **the version does
not move**, and an actionable hint.

### Kit — 10 checks

All pass: engine byte-identical to live (3 files), versions equal at 1.0.3, exactly one identity,
no payload shipped, root README present with no buried one, `live-global/` identical to live,
`decision/` not git-ignored with no hold-out line left, zero video words across all 12
build-written files, no `.opencode/artifacts/` directory, and `openspec validate --all` at
16 passed / 0 failed.

---

## 4. Two tests of mine that were wrong

Kept, because a report showing only clean passes is not a report.

**The first F1 test proved nothing.** It downgraded the **payload** to simulate an old engine — but
the version lives in `package.json`, not the payload. `lib/master.mjs` contains no version numbers at
all. The test could not fail, and it did not. Rewritten to downgrade `package.json`, the real
refusal appeared.

**The override test reported a false FAIL.** `echo "x"` appended to a file with no trailing newline,
so the marker concatenated onto the last line and `grep -q '^x$'` could never match. The override
had worked all along.

Neither was an engine bug. Both were tests that could produce the wrong verdict.

---

## 5. Not tested — the honest gaps

**The agent is never run.** By the owner's instruction for this pass. Nothing spawned
`decision-agent`; nobody watched it decide, cite a basis, hand back a path, or write into
`decisions/`. The engine's file mechanics are tested. The agent's **behaviour** is not.

**The two-model precedence is never shown winning a real disagreement.** The rule is present in the
identity and stated in four places in the skill — the Software Assurance Agent confirmed that — but
no test can prove a rule works without exercising it against a genuine conflict.

Also untested: Windows / non-Linux (the `HOME` override was confirmed for Linux only), concurrent
`dcon` runs, and `init` over a partially-installed project by a *newer* engine.

**The `init`-overwrites-hand-edits behaviour is unchanged and now documented**, not fixed. It is
deliberate: `om`, `pman` and `vedit` all behave the same way.

---

## 6. Recommendation

**Do not tick entry 9.**

The mechanical core is sound — the independent agent's 33 of 39, plus these 23, plus its closing of
two gaps I had listed as open. F1 was the only defect that could corrupt an install, and it is dead.

What is missing cannot be supplied by more file tests. Someone independent has to **run the agent**
with a question that puts two brains in genuine conflict, and watch the workspace's own model win —
and then confirm a real decision lands in `decisions/` with its path handed back.

Until that happens, entry 9 stays unticked, exactly as the Software Assurance Agent ruled.