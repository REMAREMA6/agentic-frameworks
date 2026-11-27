# TASK-027 — Testing report — Domain-Relevance Judge

**Run:** 2026-10-03
**By:** the Builder. **Self-test.** No independent agent checked any of this.
**Result:** guard **11/11**. Machine **71/71**. OpenSpec **pass**. Zero engine defects found.

---

## 1. What was run, and where

Every test ran on a **throwaway copy** in `/tmp`. The real `~/.config/opencode` was never the subject
of a test, and `jdom init` was never pointed at a real workspace. Two disposable machines were built:
one for the guard matrix, one for the behavioural suite.

The suites are reproducible scripts: `/tmp/opencode/jd3-tests.sh` (behavioural) and the guard matrix
inline in the build log. They copy from the kit, so they test the kit as shipped.

---

## 2. The guard — 11 cases

Each case starts from a known-good baked payload, breaks one thing, runs `jdom build`, and checks
**three** things: the build failed, the version did not move, and the payload is byte-identical.

| # | Broken thing | Expected | Got |
|---|---|---|---|
| 1 | skill folder deleted | refuse | refused, held |
| 2 | `SKILL.md` deleted | refuse | refused, held |
| 3 | `SKILL.md` zero bytes | refuse | refused, held |
| 4 | `SKILL.md` a ten-byte stub | refuse | refused, held |
| 5 | no frontmatter at all | refuse | refused, held |
| 6 | frontmatter opened, never closed | refuse | refused, held |
| 7 | `name:` ≠ folder name | refuse | refused, held |
| 8 | complete good skill | accept | accepted |
| 9 | good skill, `name:` quoted | accept | accepted |
| 10 | another agent's skill, renamed into place | accept | accepted |
| 11 | a skill the payload has no key for | refuse **and name it** | refused, named `judge-domain-relevance-extra` |

After all eleven, a pristine skill still baked normally — the guard is strict, not broken.

Case 11 is the one worth keeping: an undeclared skill must not be silently ignored, because a silently
ignored skill is a judge that lost its precedence rule.

---

## 3. The machine — 71 assertions

| Area | Assertions | Result |
|---|---|---|
| Bootstrap and first build | 6 | pass |
| `init` on a fresh project | 18 | pass |
| `init` twice — the sharp edge | 4 | pass |
| `update` forward only | 12 | pass |
| Downgrade refused, with and without `--force` | 5 | pass |
| `--force` at equal version | 4 | pass |
| A refused bake moves nothing | 5 | pass |
| Command surface | 14 | pass |
| `init` with no path | 2 | pass |
| OpenSpec `validate --specs --strict` | 1 | pass |

The ones that carry the most weight:

- **`init` writes no `.mental-model/`** — searched the whole project tree, zero hits. This judge owns
  no mental model and must not acquire one by accident.
- **`init` writes no payload** — no `master.mjs` anywhere in the project.
- **Installed files equal live apart from the stamp.** Both files compared byte-for-byte with the
  `metadata: generatedBy` block removed.
- **`update` refuses to go backwards**, and `--force` refuses too. The project kept its version.
- **A refused bake holds everything.** Version unchanged, payload md5 unchanged, and the error names
  the missing skill.
- **`check` writes nothing** — verified by md5 of every file before and after, not by timing.

---

## 4. Three runs failed before they passed, and all three were our mistakes

This is the part worth reading. The engine was not changed to make any test pass.

**Run 1 — 16 failures.** All from two wrong assumptions in the test: it assumed the kit's
`package.json` starts at `1.0.0` (it carries whatever version live was at copy time, `1.0.1` — the
donor's kit does the same), and it compared installed files to live with plain `cmp`, missing that
`init` adds a `metadata: generatedBy` stamp. Fixed by computing versions and stripping the stamp.

**Run 2 — 9 failures.** Two causes. `check` was called with no path, which checks the **current
directory** — our repository root, which has no judge files, so it correctly reported DRIFT about
something that was never the subject. And `update` had been handed a version equal to the project's,
so it refused; the test had assumed it would move. Fixed by passing the live global explicitly and
by deriving versions.

**Run 3 — 3 failures.** `--force` was tested while the engine's payload was *older* than the project,
where refusing is the correct behaviour, and a version was compared against one computed a moment too
late. Fixed the sequencing.

To be clear about what this does and does not mean: the failures were in the test, and each was traced
to the real behaviour before being corrected. But a builder who fixes a test to match the code has
proven nothing by that act alone — which is why the four sharp edges in §6 were each confirmed
against the **donor**, so we know they are inherited rather than introduced here.

---

## 5. File-level checks

| Check | Result |
|---|---|
| Kit and live byte-identical, all 5 files | pass |
| No payload in the kit | pass |
| No `.opencode/` in the kit | pass |
| Kit tracked by git, hold-out count reads 5 | pass |
| Precedence sentence identical across all 3 judges | pass — one distinct wording |
| `edit`/`write` allow exactly one folder, `task` denies | pass |
| `.opencode/artifacts` in no instruction file | pass — 0 of 4 copies |
| Zero video words, kit + live + payload | pass — 0 hits |
| No mental model anywhere | pass |
| 172 old verdicts untouched | pass — 7 root, 165 ontology |
| Other judges' engines untouched | pass — jtrace 1.0.1, decision 1.0.3, jcog 1.0.4 |
| Both `.mjs` files pass `node --check` | pass |
| Zero donor identifiers in the engine | pass |
| Zero donor leftovers in the skill | pass |

One self-inflicted fix worth recording: two of my own READMEs said *"Not video, not trading, nothing."*
The words were a denial, but the rule is a mechanical count and it read 2. Naming a subject even to
refuse it buys nothing, so both now say *"No field, no craft, nothing."*

---

## 6. Sharp edges confirmed, not assumed

Each was checked on the donor as well, so we know whether it is ours or inherited.

| Behaviour | jdom | jcog (donor) | Verdict |
|---|---|---|---|
| `init` twice overwrites a hand edit, no backup | yes | yes | inherited, documented |
| `update` refuses a downgrade | yes | same message | inherited, correct |
| `--force` also refuses a downgrade | yes | yes | inherited, correct — re-bake first |
| Unknown command prints help, **exits 0** | yes | yes | inherited — a script gets no failure signal |
| `check` with no path checks the cwd | yes | — | inherited |

None of these is a TASK-027 defect. They are documented in the kit README so the next person does not
have to rediscover them.

---

## 7. What was NOT tested, plainly

- **The judge was never run.** Nobody has watched it receive a declaration and a work record, decide
  PASS or FAIL, write `judge-domain-relevance/<check-id>/judge-domain-relevance.md`, and return
  `Verdict: PASS|FAIL — written to <path>`. **Its actual behaviour is untested.** Everything checked
  here is the file and the machine around it.
- **No real verdict was ever produced**, so nothing proves the answer would be right, or that the
  judge stays inside its one question in a live exchange.
- **Whether the workspace's model really wins a live disagreement** is untested. The precedence
  sentence is verified identical across all three judges, which is a file fact, not a behaviour.
- **No end-to-end install into a real project.** Disposable projects only.
- **No test of the judge's ability to refuse** when handed no declaration. The instruction says FAIL;
  nothing proves it does.
- **No independent verification of any kind.** Self-test, by the owner's decision.
- **The other two judges were checked only for being untouched** — not re-tested.

---

## 8. What the owner should do next

Run the judge on one real piece of work and watch three things: that it writes inside
`judge-domain-relevance/` and nowhere else, that it returns exactly one line, and that it answers only
its own question and does not wander into the traceability or cognitive-content judges' territory.

Until that has happened once by eye, entry 12 stays unticked. That is the point of leaving it unticked.