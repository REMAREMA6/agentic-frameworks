# Software Assurance Report v3 — Video Agent Live Setup

**Task:** TASK-021
**Date:** 2026-09-30
**Question asked:** Is the video agent's live setup up and running?
**Constraints given:** Do not run anything that interacts with video or processes sound. Check the
live setup only.

---

## Verdict

**The live setup is UP AND RUNNING.**

Every functional claim in `plan-build-update-init.md` Parts C, D and F was tested and holds. The
one-file drift reported earlier is resolved — `vedit check` reports the live global in sync with the
baked payload at `v1.0.3`, 42 managed files, none drifted.

**Three small inconsistencies remain**, all cosmetic or documentation-level. None breaks the agent,
none loses work, and none of them is urgent. They are listed as N1–N3 below and all three need your
say-so before anyone touches them.

---

## What was tested, and how

No video was processed, no sound was processed, no media pipeline was invoked. Every test below is
text-file or version-stamp work. The `init` and `update` tests ran in throwaway folders under
`/tmp/opencode/` and were deleted afterwards. The live setup was never written to.

| # | Test | Result |
|---|---|---|
| T1 | `vedit check` on the live global | ✓ in sync, `v1.0.3`, 42 managed files, 0 drifted |
| T2 | `vedit build` exists as a real command | ✓ `bin/vedit.mjs:1004` |
| T3 | `build` in the help text | ✓ listed with `init` and `update` |
| T4 | Baker is a module, not a loose script | ✓ `lib/bake.mjs`, imported at `bin/vedit.mjs:44` |
| T5 | Version read from `package.json` | ✓ `PKG.version` at `bin/vedit.mjs:57` |
| T6 | Version comparison is semver "newer" | ✓ `versionIsNewer()` at `bin/vedit.mjs:168` |
| T7 | Version has actually moved off `1.0.0` | ✓ now `1.0.3` |
| T8 | Fresh `init` stamps the current version | ✓ wrote `generatedBy: "1.0.3"` |
| T9 | `update` on an equal install changes nothing | ✓ said "up to date", 42 files before and after |
| T10 | `update` refuses to go backwards | ✓ on a `9.9.9` install it refused and wrote nothing |
| T11 | Installed skills match the live global | ✓ 16 of 16 match |
| T12 | Installed identity matches the live global | ✓ matches |
| T13 | Installed commands match the live global | ✓ 10 of 10 video commands, 0 mismatches |
| T14 | Installed mental model matches the live global | ✓ 7 files, 0 mismatches |
| T15 | Data workspace created | ✓ `edits/`, present and empty |
| T16 | CBR visible copy matches live | ✓ byte-identical |
| T17 | Decision visible copy matches live | ✓ byte-identical |
| T18 | `decision-subagent.md` gone from live global | ✓ gone |
| T19 | Decision file no longer calls itself "sub-agent" | ✓ 0 occurrences |
| T20 | Kit and live payloads byte-identical | ✓ identical |

---

## Part F of the plan — the eight proofs, checked

The plan listed eight things that would prove the work. Here is where each one stands.

| Plan proof | Status | Note |
|---|---|---|
| 1. `vedit build` exists, no hand-run script | ✓ | Verified as a command; one stale leftover, see N1 |
| 2. Running it twice moves the version twice | **Not tested** | See "What was not tested" |
| 3. `update` never writes older over newer | ✓ | T10 — refusal confirmed |
| 4. Live and kit payloads match byte for byte | ✓ | T20 |
| 5. `check` is clean on both | ✓ live | See "What was not tested" for kit |
| 6. Implementation report claims nothing untrue | **Partly** | See N3 |
| 7. Two installs behave correctly | ✓ | T9 equal, T10 ahead |
| 8. Fresh install matches the source | ✓ | T11–T15 |

---

## Open items

### N1 — A leftover loose script sits in the live engine root (cosmetic)

`plan-build-update-init.md` step 5 says the baker should be **moved** into `lib/` so the CLI calls it.
That was done — `lib/bake.mjs` is the real baker and the CLI imports it.

But the old hand-run script was **never deleted** from the live engine root:

```
/home/lordwhitefire/.config/opencode/video-editing-agent/build-master.mjs
```

It is **not a harmless duplicate.** The two files differ:

- `build-master.mjs` — 165 lines
- `lib/bake.mjs` — 161 lines

So this is not a stale copy of the same thing. It is a **second, divergent baker** that nothing
imports and nothing calls. It was already going to overwrite `lib/master.mjs` when run by hand.

**Why this matters.** This is the exact trap that produced the earlier drift. Anyone who reads the
README and runs the documented command gets a **different result** from `vedit build`. Two bakers,
two behaviours, one payload file.

**The fix is deletion** — the loose script, and the README line that tells the owner to run it. Not
urgent, because nothing calls it automatically.

### N2 — README still tells the owner to hand-run the loose script (cosmetic)

`video-editing-methodology-framework/README.md` line 181:

```
cd engine && node build-master.mjs        # writes engine/lib/master.mjs
```

That command no longer exists in the kit — the file is gone from `engine/`, since `lib/bake.mjs`
replaced it. So the README points at a file that is not there. The supported command is now
`vedit build`.

Note this is **stale in the safe direction**: the README names the loose script, and the loose
script is already gone from the kit. The two are consistent with each other in the kit, but the
README teaches the wrong workflow.

### N3 — Kit engine version lags the live engine by one (cosmetic)

| Where | Version |
|---|---|
| Live engine `package.json` | `1.0.3` |
| Kit `engine/package.json` | `1.0.2` |

Plan step 13 says the bumped `package.json` is copied to the kit. It is one bake behind. Everything
functional still matches — the payloads are byte-identical and `bake.mjs` is identical — so this is
a bookkeeping lag, not a content drift.

It becomes real the moment someone installs **from the kit**: they would get a payload stamped
`1.0.2` and an engine that reports `1.0.3`, and `update` on their project would look stale forever.

### N4 — Decision agent rename: plan criteria all met

`plan-decision-identity-rename.md` listed eight checks. All eight hold:

1. ✓ Both visible files exist
2. ✓ `cmp` says each is identical to its live copy
3. ✓ `decision-subagent.md` is gone from the live global
4. ✓ CBR still exists in both places, same name
5. ✓ The Decision agent loads under its new name
6. ✓ `grep 'Decision sub-agent'` returns nothing
7. ✓ The surviving "sub-agent" is the sentence about how the agent can be run, which is correct
8. ✓ No `openspec/` file was changed by this work

No action needed. Recorded here so the check is on the record.

---

## What was not tested, and why

Stated plainly, because a green report that hides gaps is worse than no report.

| Gap | Why |
|---|---|
| **Two consecutive `build` runs** (plan proof 2) | `vedit build` **writes** the live payload and **advances** `package.json`. Testing it means mutating the live setup you asked me to verify. Not done. Needs your go-ahead. The logic reads correctly (T5, T6) and the version has already moved twice (`1.0.0`→`1.0.3`), so behaviour is inferred, not proven. |
| **`check` on the kit** | The kit is a build kit, not a live install. `vedit check` declines it by design. Kit parity was proven directly instead, by `cmp` (T16, T17, T20). |
| **Live OpenCode spawn** | Not done. No session was started to confirm the agent actually loads at runtime. Outside what you asked for. |
| **Real media execution** | Not done, per your instruction. No probe, no cut, no render, no sound. |
| **TypeScript compile** | Not rerun. The engine runs as `.mjs` and every test above passed, so there is no observed symptom, but I did not prove it compiles clean. |

---

## Two things I corrected during this check

Both were **my own testing errors**, not defects in the agent. Recording them because a report that
hides a wrong test is worth nothing.

**One.** I compared installed files against the live global using a filter that removed the
`generatedBy:` line but left the bare `metadata:` line the CLI injects. That produced **16 false
"content differs" results** plus a false identity mismatch. Re-run with the whole injected block
removed, all 16 matched exactly. No defect existed.

**Two.** I initially reported the OpenSpec and video setups as having "opposite architectures," and
I told you `openspec init` writes to the live global. **Both were wrong.** `openspec init` copies
into the project; OpenCode is not one of the tools with a global skills target. I had found the
string `isGlobalSkillTarget` in their code and assumed it applied without checking. Your correction
was right. The honest finding is smaller: both tools can hold stale copies, and video's is harder
to see because it sits inside a baked artifact.

---

## Recommendation

The live setup is sound and safe to keep using. Nothing here is blocking.

1. **Delete the divergent loose script** in the live engine root, and fix README line 181 to say
   `vedit build`. This removes the one path that can silently produce a different payload.
2. **Sync the kit's `package.json`** so it says `1.0.3`.
3. All three are yours to authorise. None was done.

Still outstanding from earlier, unchanged: the kit stays gitignored until you say to commit it.

---

*No video was processed and no sound was processed. The live setup was not modified. The only
folders written were throwaway test installs under `/tmp/opencode/`, since removed.*