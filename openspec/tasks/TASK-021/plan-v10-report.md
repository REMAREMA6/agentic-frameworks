# TASK-021 — v10 phase: execution report

**What this reports on:** `plan-v10.md` — the work order written after the big change (v10 became the
plan of record; the root repo took its first commit; the build kits were gitignored). This is the
report of what that plan's items actually did. It is **not** the recon report — the recon
(`recon-task.md` → `recon-report.md`) has not been run and is left for later.

**Date:** 2026-09-30. **Nothing committed** — the build kits stay gitignored by owner ruling
("i will commit myself when we are done"); only the root `.gitignore`, this registry line, and the
TASK-021 report are modified in the root repo.

---

## Summary

Six items. **Four are done and verified on disk. Two are ruling-records or partly outstanding, and
this report says so rather than rounding them up.**

| # | item | state | how it was verified |
|---|---|---|---|
| 1 | work not saved (git) | **closed by decision** | kit still 0 tracked files; root `git status` = only `M .gitignore` |
| 2 | live global stale (F1) | **done** | all 16 skills + 10 commands byte-identical to mirror; sweep clean |
| 3 | no standing drift check | **done** | `vedit check` in-sync on both layouts; catches 4 kinds of drift; read-only |
| 4 | methodology home | **partly done** — ruling recorded; spec wording NOT yet updated | build-kit clause still names only the knowledge base |
| 5 | 16 vs 15 skills | **done** | registry amended; mirror + live global both 16 `video-` skills / 10 `video-` commands |
| 6 | installer miscounts its output | **done** | fresh `init` prints 34 / 8 / 42, each matching its breakdown |

---

## Item 1 — work not saved / git state — CLOSED BY DECISION

The finding (101 changed files, 47 untracked, a fresh clone got no agent) was real when the
assurance report was written. The big change addressed it: the root repo exists with its first
commit holding the OpenSpec architecture layer, and the 12 build kits are deliberately gitignored.
The owner ruled: **do not commit the kits yet; the owner commits when the work is done.**

**Verified now:** `git ls-files video-editing-methodology-framework/` → `0` (kit untracked, by
intent). Root `git status` shows only `M .gitignore`, `M openspec/tasks-registry.md`, and
`M openspec/tasks/TASK-021/implementation-report.md` — no kit file staged or committed. The item
needs no construction; it is a decision recorded and honoured.

## Item 2 — the live global was stale (F1) — DONE

**Finding.** The closeout that ended the tools conversion had made the *mirror* and a fresh target
project correct, but the **live global** — `~/.config/opencode/skills/video-*` and
`commands/video-*`, the surface OpenCode actually loads — was still the pre-conversion copy. 5
skills and 4 commands still named `tools/probe|edit|validate` and absolute paths into the deleted
`tools/` directory. Only the engine's `lib/master.mjs` had been re-synced; the config surface had
not.

**Work.** The 5 stale skills (`video-edit-artifacts`, `video-editing`, `video-editing-vocabulary`,
`video-error-escalation`, `video-work-flow`) and 4 stale commands (`video-checkpoint.md`,
`video-edit.md`, `video-probe.md`, `video-validate.md`) were overwritten from the mirror's correct
content. This is the **last** copy made in this direction; under v10 the live global is the source
and the mirror is rebuilt to match it, so drift now runs the other way. The frozen mental model was
not touched.

**Verified now:**
- Every one of the 16 skills and 10 commands in the live global is **byte-identical to the mirror**
  (`diff -rq` / `cmp`, all clean).
- A sweep for *prescriptive* tool use — anything telling the agent to run a deleted tool — returns
  **zero hits** across the mirror and the live global.
- The only remaining occurrences of the string `tools/(probe|edit|validate)` are **provenance lines**
  inside the three converted commands ("Converted from the standalone `tools/edit` script… nothing
  depends on a `tools/` directory"). Those are correct history, not instructions, and are left.

## Item 3 — nothing checked for drift — DONE

**Finding, verified against the spec.** The 285-line `agent-workspace` spec has **no standing
check**. All 27 `WHEN …` scenarios are reactive — "WHEN a difference is found" — so the rule "if the
two disagree, the live global wins" only fires once someone already knows. Nothing was required to go
looking. The item stands.

**Work.** Added **`vedit check`** to the engine (`program/bin/vedit.mjs`): a read-only standing
drift check. It recomputes the baked payload and reports every managed file that has drifted,
missing, or carries the wrong version. It writes nothing, repairs nothing, prompts for nothing, and
exits non-zero on drift. It auto-detects the two layouts — a target project's `.opencode/…` stamped
files, and a live global's unstamped `skills/`, `commands/`, `agent/` at the config root — so the
same command checks both. The engine's header comment was updated to stay honest: init/update read
only the `generatedBy` stamp, and `check` is the one command that reads content, purely to report.

**Verified now:**
- A fresh `vedit init` project → `check` → `in sync — 42 managed files, none drifted` (exit 0).
- The real live global → `check` → `in sync — 42 managed files, none drifted` (exit 0).
- Drift is caught and **named by path**: a hand-edited skill, a deleted command, and a tampered
  mental-model file are each detected.
- **The F1 replay:** re-injecting the exact stale `tools/validate` line into a copy of the live
  global is caught and named (`commands/video-checkpoint.md`) — the check that would have found F1
  before a human did.
- `check` is read-only: a full before/after hash of the workspace shows only the 3 files deliberately
  drifted changed; two consecutive runs produce identical output.
- `vedit --help` lists the new command; the installed `vedit` on PATH runs it.

## Item 4 — methodology home — PARTLY DONE, SPEC WORDING OUTSTANDING

**Ruling (owner, recorded).** "The build kit is anything needed to build to the setup, it is called a
build kit not a duplicate of the live setup." So `methodology/` is **build-kit material**, like the
knowledge base: it lives in the mirror and is cited at its kit home, and it is **not** installed into
a target project. v10's target-project shape correctly has no methodology folder. `video-validate`
already reads `rules.toml` from its `FRAMEWORK_ROOT` (the kit), which is consistent.

**Done:** the ruling is recorded in `plan-v10.md` and in the implementation report. No methodology
folder was added to any target, and nothing was deleted.

**Outstanding:** the build-kit requirement in the spec (`agent-workspace/spec.md` line 159-160)
still reads "anything else a builder would need … (for this system: **the knowledge base**)" — it
does **not** yet name `methodology/`. The plan listed naming it as work; that edit has not been
made. It is a one-line spec amendment and remains open.

## Item 5 — sixteen skills where fifteen were expected — DONE

**Ruling (owner):** "Accept 16." The count is **sixteen** — the 14 surviving skills plus the two
tool skills `video-ffmpeg` and `video-remotion`. The earlier "fifteen" was v9-era wording.

**Work.** `tasks-registry.md` "done when" amended to **sixteen skills**, with the ruling and its
date cited at the point of use. `task.md` keeps "fifteen" as history (never rewrite history).

**Verified now:** mirror and live global each hold **16 `video-` skills and 10 `video-` commands**,
and the `video-` prefix holds on every one of them.

## Item 6 — the installer mislabels its own file count — DONE

**Finding, checked directly (the owner asked for this to be verified, not assumed).** In
`vedit.mjs`, `writeInstructionFiles` returns `written` = 27 stamped (1 identity + 16 skills + 10
commands) + 7 reference files + 8 mental-model files = **42**. `cmdInit` printed that same `42` on
the **`instructions:`** line, whose own breakdown sums to **34**, then printed a separate
`mental model: 8` line. So the 42 was the **whole-install total wrongly attributed** to instructions.
All the component counts (1 / 16 / 7 / 10 / 8) were correct; the **label** was wrong.

**Work.** `cmdInit` now prints `instructions: 34` (matching its breakdown), keeps `mental model: 8`,
and adds `total: 42`, so each line matches its own numbers and the two sum to the true total. The
`vedit update` summary had the same defect (`✓ Wrote 42 instruction files`) and is fixed the same
way.

**Verified now:** a fresh `vedit init` prints
`instructions: 34 files — 1 identity, 16 skills (+7 reference files), 10 commands`,
`mental model: 8 files, written verbatim`, `total: 42 files`. Two fresh `init` runs are
`diff -r`-byte-identical (the install stays deterministic). The baked payload was untouched by these
engine edits — `master.mjs` still builds to 16 skills / 10 commands / 8 model files, is unchanged
by the change, and two consecutive builds are byte-identical. The embedded python in the three
converted commands still compiles after the propagation.

---

## Changes made this session (all outside the build kits except the engine source)

- Live global: 5 skills + 4 commands overwritten from the mirror (Item 2).
- Engine `program/bin/vedit.mjs` + the re-synced copy at `~/.config/opencode/video-editing-agent/bin/vedit.mjs`:
  init/update count labels fixed (Item 6); `vedit check` added and wired into usage/switch/header
  (Item 3). `~/.local/bin/vedit` symlink given its exec bit so `vedit` runs from PATH.
- `openspec/tasks-registry.md`: done-when amended to sixteen skills (Item 5).
- `openspec/tasks/TASK-021/implementation-report.md`: new section "Live-global propagation and the
  standing drift check — 2026-09-30" recording Items 2, 3, 5, 6.

## Left open

- **Item 4 spec wording** — name `methodology/` in the build-kit requirement (one line, line 159-160
  of `agent-workspace/spec.md`).
- **The recon** — `recon-task.md` is queued and untouched; `recon-report.md` does not exist. Per the
  owner's instruction the recon is left for later.
- **Committing the kits** — the owner's call, when the work is done. Not done here.

## Honest note

The one place this report does not round up is **Item 4**: the ruling is on record and nothing was
mis-built, but the spec sentence that should name `methodology/` as build-kit material has not been
edited yet. The plan listed it as work; it is not done, and it is recorded as outstanding above
rather than counted among the finished items.
