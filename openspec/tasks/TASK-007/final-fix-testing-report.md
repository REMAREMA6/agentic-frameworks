# Final-fix testing report — TASK-007 two-row correction (CD6 / CD10)

**Date:** 2026-09-28
**Tester:** software-assurance-agent (independent; did not perform the fix)
**Pass under test:** the final-fix pass described by `final-fix-task.md`, executed by the fixer, reported in `final-fix-report.md`, coordinated by `final-fix-testing.md`.
**Artifact:** `ontology/mental-models/ontology-manager/mental-model.md`

**Overall verdict: PASS** — 7/7 benchmarks pass. The two-row fix is exactly what it claims to be: the two named fragments moved, nothing else on the two rows changed, nothing else in the model changed, the model was not rebuilt, the gates were not re-run, the records were updated honestly, and the framework is healthy.

---

## Core evidence — the before/after diff of the two rows

Both "before" states below are my **independent reconstruction**: I reversed the two declared edits on the current file and diffed character-by-character against the current text. The reconstruction is corroborated by a pre-fix quote in an untouched gate verdict (`gate-verdicts/FINAL-2/judge-traceability.md:326`, modified 2026-09-27 before any fix): *"CD6, S16 (line 25): 'test role versus primary concept before admitting'."* No pristine pre-fix copy of the whole model exists (no `.git`, no `.bak`; opencode `session_diff` JSONs are empty arrays; `snapshot/` dirs are git worktrees), so the rest of the "before" state is evidenced by the reconstruction matching the fixer's own before/after table in `build-report.md` A2 and by the untouched verdict quote.

### Line 25 (`CD6`) — four words removed, fence widened to reach the cited source

| | Text (cues cell) |
|---|---|
| **Before** | `S16 (test role versus primary concept before admitting)` ; fence: `— U96 §2 (§5.1), P96 §5.2.1, §5.3, §5.4` |
| **After** | `S16 (test role versus primary concept)` ; fence: `— U96 §2 (§5.1), P96 §5.2.1, §5.3, §5.4 (p96.txt 902-904 for the overturn clause)` |

Character-level diff on full line 25: exactly 2 changed blocks.
- Delete 17 chars: ` before admitting` — the four words are gone, and the rest of the S16 gloss is byte-identical.
- Insert 42 chars: ` (p96.txt 902-904 for the overturn clause)` — the line-level fence now reaches lines 903–904.

**The fence check:** `gate-evidence/p96.txt` lines 902–904 are the single 3-line paragraph of §5.3 Review. The 80-line-per-paragraph cap in `fence-rule.md` is not breached by citing it, so widening the fence (instead of the fixer stopping to say it could not) was the correct path. Body (ordering by overlap, middle-out, pricing both roads, stability), C4/C5, S14/S15/S17/S18, D5/D6, J6/J7/J8 all byte-identical.

### Line 29 (`CD10`) — one checklist clause cut, three insights and all citations kept

| | Text (body cell) |
|---|---|
| **Before** | `…is drafted to be necessary and sufficient as far as natural language allows, non-circular, with relationship to similar terms indicated, clarification carried as separate notes, and examples given.` |
| **After** | `…is drafted to be necessary and sufficient as far as natural language allows.` |

Character-level diff on full line 29: exactly 1 changed block — delete 121 chars (` non-circular, with relationship to similar terms indicated, clarification carried as separate notes, and examples given`).

Kept, intact and unweakened:
- **normative, not descriptive** ✓
- **judged only beside its siblings, dictionary sense suspended** ✓
- **written twice** — informal + meta-ontology precision ✓
- Citations all present: `C17; S12; S13 — U98 §4 (§1.5.3), P96 §5.2.2`, plus the J5 criteria `necessary-and-sufficient, non-circular, interdependent — P96 §5.2.2, U98 §4` and the `(feeds D1, D2, D6)` cell.

---

## Benchmark verdicts

### T1 — Only the two named fragments moved — **PASS**

The character-level reconstruction diff of the *whole* 105-line file shows the only differing lines are **25 and 29**. Line 25's delta is exactly the 17-char deletion + 42-char insertion above; line 29's delta is exactly the 121-char deletion above. No other row differs. The reconstruction's "before" text for line 25 matches the untouched pre-fix verdict quote; line 29's before text matches the fixer's table and the published guideline list framing. No out-of-brief correction smuggled in.

### T2 — Line 25 — **PASS**

Four words gone (17 chars), fence widened to reach `903-904`, no refusal needed because the 80-line cap is not breached. Body, decision and criteria cells byte-identical.

### T3 — Line 29 — **PASS**

Checklist clause gone; all three insights and all source citations survive. Cutting the citations would have been a fail — it did not happen.

### T4 — Nothing else moved — **PASS**

- `mental-model.md` is still **105 lines**.
- The whole-file reconstruction diff shows no row other than 25/29 changed. (Caveat below on why this is reconstruction, not a pristine-copy diff.)
- All **513 verdict files** are untouched — `find gate-verdicts -newermt "2026-09-28 00:00:00"` returns 0 files; no verdict was rewritten after the fix, so the gates were not re-run.
- `ontology.yaml` hash `4f1448769a3227c59ce4b518a1a80d10` and `permanent-rules.md` hash `acd81bd5abbcdf106f5a32f78f152470` — identical to the values recorded in the recon pass (`recon-testing-report.md`). Live data untouched.
- Only three files under the model area were touched by the fix pass (mental-model.md 03:39:11, rework-brief-cd6-cd10.md 03:44:xx, build-report.md 03:45:56 — local); no other file moved.

### T5 — The record — **PASS**

- `build-report.md` carries **dated amendment A2 — 2026-09-27** stating what changed, at which lines (`mental-model.md:25`, `mental-model.md:29`), that gates were **not re-run** ("No verdict file was written and no row's gate status changed — both rows remain admitted"), and **why** a correction to an admitted row needs no new gate (same reasoning as A1 for D7).
- **Both rows are off the "awaiting rework" list**: the status bullet is struck through and re-read as "REWORKED … No longer awaiting rework"; the status cell in the build report's decision list is now "NOT a defect"; `rework-brief-cd6-cd10.md` line 5 says both rows are no longer awaiting rework.
- The amendment is honest about scope: it names the two edits and it names the **unfixed residue** at `mental-model.md:42` ("before admitting" survives in the narrative) as deliberately not a target.

### T6 — The rows are findable now — **PASS**

- `build-report.md` A2 and `rework-brief-cd6-cd10.md` both give the line number alongside every gate label (`CD6 — mental-model.md:25`, `CD10 — mental-model.md:29`).
- Codes `CD6` and `CD10` are **not deleted**: `gate-verdicts/CD6/` and `gate-verdicts/CD10/` exist and are indexed by them; an existing lab index entry for CD6 is preserved verbatim.

### T7 — The framework's health — **PASS**

- `openspec validate --all` → **14 passed, 0 failed (14 items)**. Pass threshold is 14. ✓
- Engine files (`~/.config/opencode/agent/ontology-manager.md` and `ontology/.opencode/agent/ontology-manager.md`): grants `bash` ✓, names the mental model ✓, routes through the Decision agent ✓, "not allowed to read it" refusal present ✓, pinned `model:` line remains removed (the only `^model` hit is line 72, mid-sentence prose, not a pin) ✓, mirror **byte-identical** (`diff` clean) ✓.
- **The fixer did not touch the engine**: the opencode log shows the last engine write during today's activity was run `d77d4388` at `02:13:02Z` — an openspec-architect session working in `shorts-studio` with external access — which is **after** the recon test (`01:40Z`) but **before** the final-fix pass began (~`02:35Z` when `final-fix-task.md` was created; model edit at `02:39Z`). No engine write appears in the final-fix window (`02:35Z–02:46Z`). The fixer's own run (`f59455f5`) last wrote the engine at `01:13Z` (the recon R1 fix). The 3-byte size delta between the recon record (9,074 bytes) and today (9,077 bytes) is thus attributable to the earlier non-fixer run, not the fix pass; all required engine probes still pass and the mirror is identical.
- The other five agents still pinning a model is **TASK-019**, noted and not treated as a finding against this task.

---

## What I could not check, and why

1. **No pristine byte-level copy of the whole pre-fix model exists** (no `.git`, no `.bak`, opencode `session_diff` JSONs are empty, `snapshot/` dirs are git worktrees). The claim "no other row changed" therefore rests on:
   - the whole-file reconstruction diff (reverse exactly the two declared edits → only lines 25/29 differ),
   - the untouched pre-fix verdict quote for line 25,
   - the 105-line count,
   - file mtimes (only three files moved),
   - and the fixer's own table, which matched my reconstruction exactly.
   This is strong, but it is reconstruction, not a byte-diff against an authenticated original.
2. **Live operational re-run of the engine's step-3 behaviour** was not independently re-executed by me (already recorded in the recon pass: the agent is not in my registry and CLI-spawn with the engine is not available to me). Engine **content** is verified on disk; the live route is not re-run here.
3. The 3-byte engine delta (9,074 → 9,077) occurred at `02:13:02Z` by run `d77d4388`, outside the final-fix window; I confirmed it is not the fixer's work and all required properties still hold, but I did not diff the exact changed bytes (no pre-`02:13Z` copy survives).

---

## Notes

- The unfixed residue at `mental-model.md:42` ("before admitting a candidate…") is **open and disclosed** in A2 and in the rework brief; it is not a named target of this fix and stays for the owner to rule on. It is not a defect of the fix pass.
- As instructed, I fixed nothing and changed no other file.

## Files consulted (read-only)

- `openspec/tasks/TASK-007/final-fix-testing.md`, `final-fix-task.md`, `final-fix-report.md`, `final-fix-testing-report.md` (this file — the only write)
- `ontology/mental-models/ontology-manager/mental-model.md`, `build-report.md`, `rework-brief-cd6-cd10.md`, `fence-rule.md`, `gate-evidence/p96.txt`, `gate-verdicts/CD6/`, `gate-verdicts/CD10/`, `gate-verdicts/FINAL-2/judge-traceability.md`, `gate-verdicts/FINAL-2/judge-domain-relevance.md`
- `openspec/tasks/TASK-007/recon-testing-report.md` (prior pass, for recon-recorded hashes)
- `ontology/ontology.yaml`, `ontology/permanent-rules.md` (hash-only checks)
- `/home/lordwhitefire/.config/opencode/agent/ontology-manager.md` + mirror (hash/probe-only checks)
- `/home/lordwhitefire/.local/share/opencode/log/opencode.log` (write-attribution checks)