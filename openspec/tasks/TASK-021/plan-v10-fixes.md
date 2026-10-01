# TASK-021 — v10 fix plan

Written in plain terms. Every line stands on its own; you do not need to open any other file.

## The one rule this plan serves

The video agent is **installed** into a workspace. The build kit is **not** present at runtime.
So no installed file — skill, command, or identity — may point into the build kit. If the
agent follows a path and finds nothing, we shipped a broken instruction.

## The standing rule: never touch openspec

`openspec/` is not working material and not clutter. It is the **system design** — everything
the architecture decided, and the record of how and why it was decided. The architecture
controls how things are done here.

So: **nothing in any `openspec/` folder is deleted, moved, renamed, or edited by this work.**
Not the superseded documents, not the old procedures, not the archived change proposals, not
the task reports. If something in there looks stale or wrong, it is still the design of record,
and it stays. Deleting any of it would leave decisions in the system with no trace of why they
were made, which makes the whole thing hard to explain to anyone reading it later.

This overrides any earlier suggestion in this plan to remove or relocate anything under
`openspec/`. The only exception is this plan file, which you have asked to be updated.

## The full ordered list of work

1. `video-editing/SKILL.md` — 14 x "decision sub-agent" becomes **Decision agent**
2. `video-editing/SKILL.md` — 2 x "decision-subagent" becomes **Decision agent**
3. `video-editing/SKILL.md` — line 105 "owns that protocol; you consult it by name and do not
   read its files" becomes **"Consult the Decision agent for decisions."**
4. `video-editing/SKILL.md` — line 78, the sentence ending "in the framework workspace and in any consumer workspace alike", is old-world wording and is removed
5. `video-work-flow/SKILL.md` — "decision-subagent" becomes **Decision agent**
6. `video-work-flow/SKILL.md` — 8 x "the decider" becomes **Decision agent**
7. `video-route-file/SKILL.md` — wrong name becomes **Decision agent**
8. `video-error-escalation/SKILL.md` — keep the 1st step: research it, fix it, verify the fix
9. `video-error-escalation/SKILL.md` — keep the 2nd step: it happened again, consult the CBR agent
10. `video-error-escalation/SKILL.md` — keep the 3rd step: stop, tell the owner
11. `video-error-escalation/SKILL.md` — keep "never retry a third time silently"
12. `video-error-escalation/SKILL.md` — delete the case bank
13. `video-error-escalation/SKILL.md` — delete the weights
14. `video-error-escalation/SKILL.md` — delete Jaccard
15. `video-error-escalation/SKILL.md` — delete tau = 0.5 and the two-row match table
16. `video-error-escalation/SKILL.md` — delete the four case fields
17. `video-error-escalation/SKILL.md` — delete "the CBR agent is the only writer"
18. `video-error-escalation/SKILL.md` — delete 4 of the 5 Never lines
19. `video-error-escalation/SKILL.md` — delete the note about the original document
20. `/cbr` — create one new file taking everything cut from items 12 to 19
21. `/cbr` — write one line in it: it cannot be installed until CBR has a kit
22. All text in the skills and identities — "CBR sub-agent" becomes **CBR agent**, and never inside `openspec/`
23. `~/.config/opencode/agent/cbr-subagent.md` — renamed to `cbr-agent.md`
24. `agentic-frameworks/.opencode/agent/cbr-subagent.md` — renamed to `cbr-agent.md`
25. `cbr-agent.md` — replace the 3 old-name path references inside it with the new name
26. `~/.config/opencode/video-editing-agent/build-master.mjs` — replace with the kit's working `engine/build-master.mjs`. The live copy reads `agent/`, `skills/`, `commands/` and `.mental-model/video-editing`; the broken one reads four paths that do not exist in the live global, so it would bake nothing
27. `~/.config/opencode/mental-model/video-editing/` — delete. It holds one stray `index.md` and none of the seven files the model actually has; nothing reads it and its own text carries the stale 288 count
28. `openspec/specs/agent/decision-subagent/` — not touching
29. `openspec/archives/2026-09-19-workspace-brain-and-entry/specs/agent/decision-subagent/` — not touching
30. `openspec/changes/remove-validate-layer/specs/agent/decision-subagent/` — not touching
31. `openspec/changes/archive/2026-09-13-decision-governance-enforcement/` — not touching
32. `openspec/changes/archive/2026-09-21-workspace-brain-and-entry/specs/agent/decision-subagent/` — not touching
33. `openspec/changes/archive/2026-09-19-domain-brain-declared-block/specs/agent/decision-subagent/` — not touching
34. Recon report — 286 stays, note only that the real count is 291
35. The video spec's "decision sub-agent" — not touching
36. The video spec's `tools/probe`, `tools/edit`, `tools/validate` — not touching
37. The 273 superseded `openspec/` documents — not touching
38. Reports, SA sign-off, commit — not touching
39. Write this list into `plan-v10-fixes.md`
40. Verify no installed file contains a build-kit path
41. Verify no installed file references a document that is not installed
42. Verify the build produces 42 files and installs into a folder that has never seen this kit
43. Verify the installed copy matches the live global
44. Verify the validator passes with the build kit's rule file deleted
45. Verify the scope-check skill names the command and never the tool
46. Verify all three skills say "Decision agent" and never "decision sub-agent" or "the decider"
47. Verify the main skill says "Consult the Decision agent for decisions." and nothing further
48. Verify no skill contains "framework workspace" or "consumer workspace alike"
49. Verify `video-error-escalation` holds only the 3 steps, the never-retry line, and no case
    bank, no weights, no tau, no Jaccard, no case fields
50. Verify the CBR procedure is not in the video kit
51. Verify the live `build-master.mjs` bakes the same payload the CLI already uses
52. Verify the 2 moved documents are in the Decision kit and not in the video kit
53. Verify both CBR identity files are named `cbr-agent.md` and name that same path inside
    themselves

## What items 1 to 25 mean, in plain terms

**The Decision agent's name — items 1 to 7.**
The plan of record calls it the **Decision agent**, and never "sub-agent". The older wording in
the video kit said "decision sub-agent" about fifteen times and "the decider" eight times. That
reads like a routine helper rather than the one authority that decides. All three skills are
brought to the same name, and the one line that said the Decision agent "owns that protocol" is
replaced with a statement of the video agent's own duty: **decisions are the Decision agent's,
hand it the question, do not go looking at how it decides.** That is the whole of what the
video kit says about the Decision agent.

**The error-escalation skill — items 8 to 19.**
The skill is a copy of the CBR agent's job, and an incomplete copy. The video agent was told to
search a case bank by "weighted similarity" and was never given the weights. It also carried the
CBR agent's own writing rules. None of that is the video agent's work. So the skill keeps only
the three steps and the one line that is genuinely about escalation, and everything belonging to
the CBR agent is cut. **The skill is not deleted.** It stays, because the video spec still
requires failures to be raised to the owner, and this is where that lives.

**One file in CBR — items 20 and 21.**
Everything cut from the video kit goes into one new file in `/cbr`, so the procedure stops being
half-copied into the video kit and lives in one place instead. One line notes that it cannot be
installed until CBR has a kit of its own: CBR currently holds only `mental-model/` and
`openspec/`, with no `live-global/`, no `engine/`, no `data-workspace/`, no `README.md`. **No kit
is being built for `/cbr` or `/decision`.**

**The CBR agent's name — items 22 to 25.**
You ruled that the name is **CBR agent** and that the identity file is renamed, not just the
wording inside it. The two identity files are renamed, and they remain byte-identical with each
other. The text inside already said "CBR agent" — the filename was the only thing wrong, which
is why the rename was all that needed. Three lines still name the old path and are corrected in
item 25. No new agent, no behaviour change, same file with the correct name.

**The openspec locations — items 26 to 31.**
Six places in the video kit hold Decision agent material. All six are inside `openspec/`, so the
standing rule above covers them. They stay exactly where they are: no move, no rename, no edit,
not read as working material. Confirmed twice and settled.

**Notes and limits — items 32 to 36.**
The recon is a record of what an agent did, so the 286 stays and the true count of 291 is
recorded here instead. The video spec still says "decision sub-agent" and still names
`tools/probe`, `tools/edit` and `tools/validate`; it is architecture and is not touched. So are
the 273 superseded documents, the reports, the sign-off, and the commit.

## What was already done and verified before this list

- Absolute `methodology/framework/` paths — none left
- `video-validate` on a fresh install — PASS, exit 0, with the build kit's rule file deleted
- `.saa/` — deleted; an identical copy already exists one folder up
- The five leftover files at the kit root — all deleted
- The orphan lock file — deleted
- The two dead ignore rules — removed
- The plugin — deleted, and the README records why
- The two reference forms — inlined into the skills that use them, both subfolders gone, every
  path pointer removed
- The two long paths to the ffmpeg and Remotion reference folders — removed
- The stale duplicate loose `video-work-flow` skill — deleted from the live global
- The two Decision process documents — moved to
  `/home/lordwhitefire/agentic-frameworks/decision/openspec/working-procedures/`
- The one broken document reference in each of two skills — rewritten without naming a file that
  is not installed
- The scope-check skill — now teaches the `video-scope-check` command and never tells the agent
  to call the tool

**The two rules together, so they are not confused later:**
- A **form** is never in a subfolder. It is written into the bottom of the skill that uses it.
- A **reference document** may be in a `references/` subfolder inside its own skill, and the
  skill names it relatively. No long paths.

## One thing I have to report, not fix

The task registry still records the video agent as having **fifteen** skills. It has sixteen.
You told me this was already corrected. I checked and it has not been — the line still reads
"fifteen." I have not touched it, because you told me not to touch the registry and told me
sign-off is not my business. Flagging it so it is not lost.

## Not in this plan, by your instruction

- The recon, implementation, testing and plan reports are records of what agents did. They are
  not edited.
- Software assurance sign-off is not part of this work.
- Committing the kit is the owner's business. Nothing is committed.
- No kit is built for `/cbr` or `/decision`. One file goes into `/cbr` and nothing else.

## 54. `vedit build` becomes a real CLI command

The loose `build-master.mjs` is no longer run by hand. It moves into `lib/bake.mjs` as an internal
module imported by the CLI. `bin/vedit.mjs` gains `cmdBuild()` and the `build` command in the
dispatch. The command reads the live global, bakes the payload, bumps the package version in a way
that keeps the counter moving only after a successful bake, then re-bakes so the payload and counter
agree. Help text and usage are updated. The kit engine receives the same changes; the old
`build-master.mjs` is removed from the kit engine root.

Status: DONE (Part B).

## 55. Automatic version counter

The version lives in `package.json` (the single source read as `VEDIT_VERSION`). Every successful
`vedit build` bumps it: 1.0.0 → 1.0.1 → 1.0.2. The bump happens after the initial bake succeeds, so
a failed bake does not advance the counter, and the second bake ensures the payload header and
counter never disagree. The kit's `package.json` mirrors the live one.

Status: DONE (Part C).

## 56. Correct version comparison in `update`

`getVersionStatus()` now uses a part-by-part version comparison (`versionIsNewer`). `needsUpdate`
becomes true only when the payload version is strictly newer than the installed `generatedBy`
stamp. A new `isDowngrade` flag causes `cmdUpdate()` to refuse to rewrite when the installed stamp
is ahead of the payload (equal or newer). The refusal prints what is installed and what the engine
build is, and `--force` does not override it. The progress line no longer prints a backwards
version. This implements the age rule from the v10 plan: only a newer payload moves an install
forward.

Status: DONE (Part D).

## 57. Bake becomes an internal module

`lib/bake.mjs` exports `bake(liveGlobal)`. The CLI imports it. The kit engine gets the same module.
`build-master.mjs` remains only as historical reference if present elsewhere; the engine roots no
longer rely on running it by hand.

Status: DONE (Part B).

## 58. Verification of lifecycle rules

- Two `build` runs in a row increment the version.
- `init` stamps the current version.
- `update` on an older install writes the newer files.
- `update` on an equal install reports "up to date" and changes nothing.
- `update` on a newer install refuses downgrade and leaves files untouched; `--force` does not override.
- A fresh install from the live CLI matches the source (ignoring the injected `metadata`/`generatedBy` stamp).
- `vedit check` reports no drift on both live and kit.
- Live and kit payloads are byte-identical after a build.

All passed.

Status: DONE (Part F).
