# TASK-021 — v10 phase: close the assurance items, then reconcile to v10

Written before building. Step 0 at the end says build nothing until the owner answers it.
Companion to `plan.md` (the executed v9 build plan) — that plan stays as it is; this one covers
what comes after the big change.

**Read order:** `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` (now the plan of
record) → `agent-workspace/spec.md` (carries v10) → `roles-boundaries/spec.md` (the 2026-09-30
amendment makes v10 the plan of record) → `tasks-registry.md` entry 2 → this plan's siblings:
`recon-task.md`, `software-assurance-report.md`. If anything here disagrees with v10, v10 wins.

---

## 1. What changed

- **v10 is the plan of record.** The mirror (`video-editing-methodology-framework/`) is a **build
  kit**, not a second copy: it carries `live-global/`-equivalent content, the engine, the data
  workspace shape, and **anything else a builder needs** to reconstruct the four live pieces
  (spec lines 35–49).
- **The root repo exists now.** First commit `d1ff621` holds the OpenSpec architecture layer only.
  The 12 build kits are deliberately gitignored at the root (`agentic-frameworks/.gitignore`
  line 12, video kit; kits "held out of version control until the owner says to commit them").
- **`git status` at the root is clean except `M .gitignore`.**

## 2. The owner's four answers (2026-09-30)

1. **Commit the build kits now?** — *"we are not yet done so why commit? i will commit myself when
   we are done."* **Keep gated.** No commit, no un-ignore. The kits stay untracked; the owner
   commits at the end. The plan does not open this again.
2. **Sixteen skills or fifteen?** — *"Accept 16."* **The count is 16, by ruling.** The build has 16
   (14 surviving + `video-ffmpeg` + `video-remotion`). `task.md`'s "fifteen" is the v9-era wording
   and stays as history; the registry bar is amended (§6, item 5).
3. **Where does `methodology/` live?** — *"the build kit is anything needed to build to the setup,
   it is called a build kit not a duplicate of the live setup."* **Methodology is build-kit
   material**, like the knowledge base: carried by the kit, never installed into a target project.
   The v10 build-kit requirement's "anything else a builder would need" is read to include
   `methodology/` explicitly.
4. **Fix the installer count?** — *"pls check urself what the video agent the architect might
   mistake that is why you are writing a plan."* **Checked directly. Item 6 is real and it is a
   labeling defect.** Verified against the code and a fresh run:
   - `vedit.mjs:191-222` `writeInstructionFiles` returns `written` = 27 stamped (1 identity + 16
     skills + 10 commands) + 7 reference files + 8 mental-model files = **42**.
   - `vedit.mjs:642-648` prints that 42 on the **`instructions:`** line, whose own breakdown sums
     to **34**, and then prints a separate `mental model: 8 files` line.
   - So "instructions: 42" is the **whole-install total wrongly attributed** to instructions. All
     component counts (1/16/7/10/8) are correct. The line must count instructions only (34).

## 3. The six assurance items — closure work (v9 patches, before the recon)

The assurance agent's guidance was to close these **first**, then reconcile to v10. Each item
below has: the finding, the owner ruling/determination, the work, and its check. Where an item
touches the spec or engine, it is kept as small as possible and is itself v10-shaped.

### Item 1 — work not saved / 101 changed files

- **Finding:** 47 files were untracked, the mirror was its own repo, a fresh clone got nothing.
- **Determination:** resolved by the big change + owner's answer 1. The architecture layer is
  committed; the kits are gitignored by decision; the owner commits when the work is done.
- **Work:** none. The plan records the decision and does not re-open it.
- **Check:** `git status` (root) shows only `M .gitignore`; kit contents are untracked by intent.

### Item 2 — nine files still tell the agent to use deleted tools (F1)

- **Finding:** the **live global** (`~/.config/opencode/skills/video-*`, `commands/video-*`) is
  stale. 5 skills differ from the mirror (`video-edit-artifacts`, `video-editing`,
  `video-editing-vocabulary`, `video-error-escalation`, `video-work-flow`); 4 commands differ and
  are hollow. Global command sizes (verified bytes): `video-probe.md` 1267 vs mirror 6591,
  `video-edit.md` 1764 vs 19979, `video-validate.md` 1772 vs 15697; `video-checkpoint.md` also
  differs from the mirror. 8 of the 9 reference `tools/(probe|edit|validate)`, which no longer exist.
- **Status:** the corrected content already exists — in the mirror's commands and skills. This is a
  one-time **propagation**: the live global is made to match the mirror once; **after that, v10's
  direction governs (live global → mirror)**. The direction matters and is stated so nobody
  mistakes it: the stale-to-correct propagation is the last reverse copy.
- **Work:** overwrite the 5 global skills and 4 global commands with the mirror's content (the same
  bytes the engine would install for a fresh project, minus the per-install stamp). Then re-run the
  sweep below. Do **not** touch the hidden `.mental-model/video-editing/` (identical, frozen).
- **Check:** `rg "tools/(probe|edit|validate)" ~/.config/opencode/skills/video-* ~/.config/opencode/commands/video-*` → zero hits. The 5 skills + 4 commands are byte-identical to the mirror.

### Item 3 — nothing checks for drift

- **Finding (verified, not assumed):** I read the full 285-line `agent-workspace` spec. There is
  **no standing check** anywhere. All 27 `WHEN …` scenarios are reactive — they describe what
  happens *when a difference is found*, not a check that goes looking. Item 3 stands; the caveat
  is resolved.
- **Work — a standing drift check, as an engine capability.** Add a read-only `vedit check` (or
  `vedit status`) that: (a) recomputes the baked install payload from the live global, (b)
  compares it to what is actually installed in the current workspace, (c) reports divergence and
  what regenerating would change, and (d) writes nothing. It is the mechanism that would have
  caught F1 (stale live global) and the F6-class README inversion. Small, deterministic, no new
  source of truth — it derives from the existing baked artifact.
- **Check:** in a fresh folder, `vedit init`, then `vedit check` → "in sync". `vedit check` in the
  live-global home after Item 2 → "in sync". Deliberately edit one installed skill, re-run →
  reports exactly that file. The check exits non-zero on divergence but never writes.
- **Where it lands:** this is a v10-shaped engine addition, done as a patch so the recon walks a
  correct live setup. It is the plan's only new engine capability.

### Item 4 — methodology files (half of the old finding)

- **Finding:** installed instructions cite `methodology/framework/*` (editing-core.md,
  artifacts.md, validation/rules.toml) which no target project receives — v10's target shape has
  no methodology folder, and by the owner's answer 3 that is **correct**: methodology is build-kit
  material, not a target-project component.
- **Work:** (a) state in the build-kit requirement that "anything else a builder would need"
  includes `methodology/`; (b) cite the kit home (`video-editing-methodology-framework/methodology/`)
  as the resolution point for those references; (c) leave the targets untouched — the engine never
  delivers methodology into a project. `video-validate` already reads `rules.toml` from its
  `FRAMEWORK_ROOT`, which is the kit location — consistent, nothing to change there.
- **Check:** every citation of `methodology/framework/*` in installed skills resolves to the kit
  path; no target-project shape contains a methodology folder.

### Item 5 — sixteen skills where fifteen were expected

- **Determination:** owner's answer 2 — **accept 16**. The build produces 16; the authority for the
  number is the ruling, not `task.md`'s v9 wording.
- **Work:** amend the registry bar (§6) so the "done when" counts sixteen skills, with the ruling
  cited. `task.md` keeps "fifteen" as history (never rewrite history).
- **Check:** `ls ~/.config/opencode/skills/video-*` and the baked payload both show 16 skills.

### Item 6 — installer mislabels its own file count

- **Determination:** verified, it is a real labeling defect (§2, answer 4).
- **Work:** in `vedit.mjs` `cmdInit` (`:633-648`), print the **instruction** count (34) on the
  `instructions:` line and keep the mental-model line at 8, so the two lines sum to the true total
  42 and each line's number matches its own breakdown. One-line computation:
  `written - MODEL.length` for instructions; optionally a `total:` line.
- **Check:** fresh `vedit init` output reads "instructions: 34 files — 1 identity, 16 skills
  (+7 reference files), 10 commands" and "mental model: 8 files". Lint/embed compile pass.

## 4. Deferred to v10 — the four items v10 does solve (no v9 patch)

| item | why v10 covers it | recon row |
|---|---|---|
| mirror can't build live global / README teaches backwards | v10 §2 + "shippable README" requirement (lines 203–228) | 5, 12 |
| wrong folder names (`program/` `edits/` `mental-models/`) | v10 names `engine/` `data-workspace/` `live-global/` | 5 |
| live global not the source of truth | v10 states live global wins; payload regenerates (lines 116–118, 184–201) | 7, 11 |
| `openspec/` half of undelivered files | the 11:13 ruling: those citations are in the wrong layer — remove/heal the citations, not deliver the files. (Recorded as the owner's ruling relayed in the assurance agent's message; not found on disk — the recon notes it, nobody guesses.) | 10 |

## 5. Sequencing

1. **This plan is answered (step 0 below).**
2. **Patches close the six items** — Item 2 (live global propagation), Item 3 (standing check),
   Item 6 (count label), Item 5 (registry amend). Item 1 and Item 4 are ruling-records, executed by
   capture, not construction.
3. **Recon runs** against a correct live setup, per the existing `recon-task.md` (unchanged, not
   rewritten; its report is the work order).
4. **Builder executes the recon's recorded v10 gaps.**
5. **Software Assurance agent verifies the bump** against the same checklist rows.
6. **Registry entry 2 ticks** when the bar clears — and only then the owner commits the kits.

## 6. One line in the registry

`tasks-registry.md` "done when" counts **fifteen skills**; the owner ruled sixteen. Amend that
wording to **sixteen skills (owner ruling 2026-09-30)** so the bar matches reality and the ruling
is cited at the point of use.

## 7. What I am not doing

| | why |
|---|---|
| Committing the build kits | owner commits when done (§2 answer 1) |
| Rewriting `task.md`, `plan.md`, or any v9 file | never rewrite history |
| Fixing the `openspec/` citations by delivering files | 11:13 ruling — wrong layer |
| Building a methodology folder into target projects | owner answer 3 — build kit material |
| Touching the hidden mental model | frozen; identical to mirror; not part of any item |
| Deciding the drift check's flag names / output format | Builder's call within the item's check |
| Ticking the registry now | not done until the bar clears |

## 8. State

Everything told this session is in the plan: keep gated, accept 16, methodology is build-kit
material, check the count yourself (done — it is a real label defect). The six items from the
assurance agent are each closed to a concrete work + check. The four v10-covered items are
deferred with their recon rows. Nothing outside this plan has been changed.

## Step 0 — answer before any building begins

- Is the plan right, or does any item need re-opening?
- Item 3's standing check: add it as a patch (as written), or fold it into the v10 bump?
- Item 4: confirm "methodology is build-kit material, cited at its kit home" is the wanted reading.