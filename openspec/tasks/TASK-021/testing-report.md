# TASK-021 — testing report

Date: 2026-09-30
Subject: `/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/`
Method: hand-run and black-box only. No test suite was written, per the testing contract.

## Result

**24 engine assertions passed, 0 failed.** Every v9 conformance sweep passed. One real gap was
found by black-box testing and closed.

## Engine — declaration lifecycle

All run against the installed CLI at `~/.local/bin/vedit`, not against internals.

| # | Assertion | Expected | Result |
|---|---|---|---|
| 1 | video-flow declare with every field | 0 | PASS |
| 2 | a second declare while one is open | 1 | PASS |
| 3 | amend without `--reason` | 1 | PASS |
| 4 | amend with a wrong `--decision-id` | 1 | PASS |
| 5 | valid amend | 0 | PASS |
| 6 | close missing two verdicts | 1 | PASS |
| 7 | close with a `FAIL` verdict | 1 | PASS |
| 8 | close with three `PASS` verdicts | 0 | PASS |
| 9 | after close, lock released and `--scope-spec '[]'` accepted | 0 | PASS |
| 10 | missing fields refused **and named** | 1 | PASS |
| 11 | video flow without `informed_by`/`domain_consulted` | 1 | PASS |
| 12 | `--scope-spec` that is not JSON | 1 | PASS |
| 13 | `--scope-spec` that is JSON but not an array | 1 | PASS |
| 14 | `--scope-spec` entry with no `tool` string | 1 | PASS |
| 15 | `status` | 0 | PASS |

**One open declaration at a time** is enforced, and the lock is released only by a three-PASS
close. A `FAIL` verdict leaves the declaration open — asserted twice, and confirmed by `status`
still reporting `OPEN`.

### Refusal precedence

The lock is checked **before** field validation. A second declare is refused for the reason that
matters — one is already open — not for whatever else is wrong with its fields. Verified: a second
declare that was *also* missing `informed_by` and `domain_consulted` was refused with the lock
message, not the field message.

## Engine — scope check

The `scope_check` logic is byte-identical to the original. Exercised through the
CLI with fixture files.

| Assertion | Expected | Result |
|---|---|---|
| work inside the declared scope | PASS, exit 0 | PASS |
| work outside it, naming the tool and timestamp | FAIL, exit 1 | PASS |
| work done **before** an amendment, judged by the scope in force at the time | FAIL, exit 1 | PASS |
| same work **after** the amendment, governed by the new scope | PASS, exit 0 | PASS |

The third case is the one that matters: an amendment taken *after* the drift does not
retroactively make the drift compliant. The FAIL names the call rather than just the count.

## Engine — install shape and determinism

| Assertion | Result |
|---|---|
| `init` writes 1 identity, 16 skills, 7 reference files, 9 commands, 8 model files, empty `edits/` — 41 files | PASS |
| two fresh installs are byte-identical (`diff -r`) | PASS |
| still byte-identical after `update` | PASS |
| still byte-identical after `update --force` | PASS |
| `update` when already current is a no-op | PASS |
| a stamped skill from an older version is removed, and its empty folder | PASS |
| an **unstamped** hand-written skill is preserved | PASS |
| `generatedBy` absent from all 8 model files | PASS |
| installed identity, 16 skills and 9 commands match source apart from the stamp | PASS |
| 7 reference files byte-identical, unstamped | PASS |
| 8 model files byte-identical, unstamped | PASS |
| unwritable target reports cleanly, no stack trace | PASS |
| `--version` and `--help` | PASS |

The unstamped-preserved case is the safety property that matters most: `update` removes files it
wrote, and nothing else. A test file or a local override in `.opencode/skills/` survives.

## v9 conformance sweeps

| Sweep | Result |
|---|---|
| identity names no other agent (judges, decision agent, openspec, cbr) | 0 occurrences each |
| identity uses no junior/senior hierarchy | 0 occurrences each |
| no `decide_*`, `chore_*`, `decision-gate`, `declaration_check` in the live workspace | 0 files each |
| all skills prefixed `video-*` | 0 non-prefixed |
| all commands prefixed `video-*` | 0 non-prefixed |
| no `video-video` doubling | 0 |
| skill directory name matches frontmatter `name:` | 16/16 |
| the three judges are in their own workspaces, absent here | PASS |
| every absolute path cited by the identity and skills resolves | 16/17 |
| master is current — regeneration is a no-op | PASS |

The one unresolved path is `openspec/working-procedures/cbr-error-learning.md`, a known report-only
finding. The real file exists under the CBR workspace.

## Tools exercised live

Not just path-checked — actually run.

- `tools/probe` on a generated 4-second 320×240 30 fps clip: returned real JSON ground truth.
- `tools/validate` on a deliberately malformed plan: returned `FAIL` and named the invariant
  (`I2 element-inside-window — B1 in S1/B1 : beat B1 has no duration_frames`) rather than a stack
  trace.
- All three tools resolve `rules.toml` from their own location via the absolute path, and are
  executable.

## The gap black-box testing found

`video-probe`, `video-edit` and `video-validate` invoked `tools/*` by **relative** path. `vedit
init` does not install `tools/`, so an agent launched in a project directory would have run a
command that does not exist there. No unit test would have caught this; it only appeared by asking
what an installed workspace can actually execute.

Installing `tools/` alone would have been worse — `tools/validate` self-locates its repo root and
reads `methodology/framework/validation/rules.toml` from there, so a `tools/` copy in a project
would have lost its rules default. The framework stays in the mirror; the invocation sites now
carry absolute paths.

## Global installation

| Assertion | Result |
|---|---|
| `vedit` on PATH, reports `1.0.0` | PASS |
| global `init` into a clean directory produces the full 41-file shape | PASS |
| global identity, 16 skills, 9 commands and 8 model files byte-identical to the mirror | PASS |
| global copies carry no vedit stamp | PASS |
| no `video-video` names globally | PASS |

## Not verified

- **No real edit was performed.** No media was cut. The tools were run individually, not chained
  into a full edit, and no judgement is made about whether a completed edit passes the framework.
- **`declaration_check` removal was not verified at runtime**, only statically and by TypeScript
  check. The live global plugin is still loaded by the current session; a reload is needed before
  its absence can be observed. The stale `run-v7test.mjs` is the only harness that exercised it,
  and the owner chose to leave it broken.
- **Judge dispatch was not exercised.** The three judges were moved and their wiring checked
  statically; no judge was actually run against real work.
- The 87 build-history references inside the frozen mental model were counted, not audited.
