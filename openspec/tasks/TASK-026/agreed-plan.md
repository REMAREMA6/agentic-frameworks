# TASK-026 — agreed plan: Judge: cognitive content

**Registry entry 11.** One agent, one plan, one build kit, one live setup.

**This plan wins over `TASK-026/plan.md`.** That file was researched line by line before this one was
written, and four of its claims did not survive. Section A says which. Nothing in it is built from.

`TASK-026/plan.md`, `TASK-026/task.md` and `TASK-026/testing.md` are kept for the record and are not
built from. The first is superseded by this file; the other two already carry SUPERSEDED banners.

---

## Ground rule: the built kits outrank the documents

**v10 is a stale reference.** It says every agent has **three** commands. All five built engines have
**four** — the fourth is `check`, which looks and never writes. The spec at
`openspec/specs/agent-workspace/spec.md` says nothing about a command count, so it does not contradict
v10; it never got that far. **The built code wins.**

Everything else v10 says was checked against the built kits and holds: the mirror shape, the
target-project shape, the five agents with no mental model including all three judges, the rule that an
identity file names no other agent, and the data workspace never being shipped.

Conventions taken **off disk**, not off any document, by comparing all five built kits:

| Thing | What all five do |
|---|---|
| Kit layout | `engine/{bin,lib,package.json}`, `live-global/{agent,skills}`, `data-workspace/README.md`, root `README.md` |
| Commands | `build` `init` `update` `check` |
| Env var | `<PREFIX>_LIVE_GLOBAL` |
| CLI file | `engine/bin/<prefix>.mjs` |
| Judges | exactly one skill, prefixed with its owner's name |
| `live-global/README.md` | present on only the two kits with no mental model |

That last row is a pattern, not a written rule: it fell out of building five kits. This judge has no
mental model and one skill, so it lands on the `decision` + `judge-traceability` shape exactly.

---

## A. What was checked in `TASK-026/plan.md`, and what came back

### Correct, and used

- The missing list: no engine, no README, no skills, no live setup, gitignored at `.gitignore:24`.
- The donor-skill claims, verified at exact lines of `decision-brain-precedence/SKILL.md`: line 15
  *"carries its own workspace's model with it"*, line 24 telling the reader to spawn the Decision
  agent, line 37 *"The Decision agent is the only reader"*, and line 3's description.
- Fork `decision/engine/`, not `product-management/engine/`.
- Kit needs no `openspec/` and no `plugins/` — `product-management` has neither.
- `task` must deny everything. **Already true** — no change needed.
- §9's four identity gaps. **All four genuinely missing**, confirmed by diffing against the sibling.

### Wrong, and not used

1. **§8's video skill does not exist.** Zero anywhere on the machine. `video-editing-agent.md`'s only
   two "judge" hits are plain English — *"you are not the judge of whether the work was good"* and
   *"You do not judge your own craft."* **Nothing video is touched and nothing video is invented to
   satisfy the sentence.** Identical defect to `TASK-025/plan.md` §8.

2. **§7's example is a misreading.** It calls *"one, two, or all three"* a leftover "in a table that
   now has two." That donor line is about the **three-part brain format** — mental model, ontology,
   knowledge base — under its own heading, and it is correct where it sits. The genuinely
   Decision-specific half of that line, `A scout reports whichever it found.`, was already replaced
   in TASK-025. Following §7's example would cut a correct sentence.

3. **§7.4 and §14.8 contradict each other** — "the rule must move not one word" against "no line is
   left over from the copy." **Resolution: only the four judge-wrong lines go; everything else stays
   word for word.**

4. **"TASK-025 was independently checked" is false.** It was built and tested by the same agent that
   wrote this file. The independently-checked build is entry 9, the Decision agent, where a separate
   agent found seven real problems. Corrected in the registry with a dated line, marked not deleted.

### One hazard it never mentions

§9 says the old folder is "removed completely." §13 says nothing belonging to another entry changes.
Between those two sits **177 real verdicts** — 13 in `.opencode/artifacts/` at the repo root, 164 in
`ontology/live-global/mental-model/ontology/gate-verdicts/`. **"Removed completely" is scoped to this
judge's own instruction files only.** No artifact file is read, moved, or deleted, in the repo root or
in ontology. A literal reading would destroy other entries' evidence.

---

## B. The eight rules this build follows

1. **No mental model.** It is not a method and owns no model. `MODEL = []`. The engine never writes
   `.mental-model/`, never requires one, and never sweeps one.
2. **One place to write.** Only `judge-cognitive-content/`. Enforced by `edit` and `write` both
   denying `"*"` and allowing exactly `**/judge-cognitive-content/**`, and named in the body.
3. **No video words.** `video`, `ffmpeg`, `remotion`, `clip`, `shot`, `Shorts Studio` — count
   reported.
4. **Live first, then kit.** The kit is copied by hand from the live setup, never the reverse.
5. **Tested by the Builder, and disclosed.** The owner chose self-testing on 2026-10-03 after being
   told a second agent found seven real bugs in the Decision build and self-testing finds none. Every
   test of mine that is wrong goes in the report.
6. **No tick, no commit.** Entry 11 stays unticked. Nothing is committed without the owner asking.
7. **Nothing invented to fill a gap.** No knowledge base, no commands, no plugin, no `openspec/`.
8. **The kit matches the live setup byte for byte**, in the same pass. A drifted kit is a defect.

---

## C. Settled names

| | |
|---|---|
| CLI | `jcog` — from *cognition*, because the question is whether the thinking is real |
| Data folder | `judge-cognitive-content/` — named for the agent, shared by nobody |
| Env var | `JCOG_LIVE_GLOBAL` |
| Skill | `judge-cognitive-content-brain-precedence/` |

---

## D. What gets built, in order

1. **Prove the fork's lineage.** Copy `judge-traceability/engine`, then diff against
   `decision/engine` and confirm the only differences are the intended ones. Checked, not asserted.
2. **Build the live engine first.** Nine renames plus the prose, plus the indentation left untidy at
   `jtrace.mjs:664,671,680-683`. Bootstrap the payload by hand, then `jcog build` → 1.0.1, symlink
   `~/.local/bin/jcog`.
3. **Fix the identity's four gaps**, mirroring the Rule 2 diff applied to `judge-traceability`. The
   one question, PASS/FAIL, the verdict template and the session rules stay byte-identical.
4. **Fork the skill** from `judge-traceability-brain-precedence`, which already has zero judge-wrong
   lines. Change only the name and the two `judge-traceability` references. **The precedence rule
   moves not one word.** Then **read the finished file** and report what that found.
5. **Copy the kit by hand.** `decision` + `judge-traceability` shape. The old loose `.opencode/`
   inside the kit goes — byte-identical to live, so nothing is lost.
6. **Un-ignore the kit.** Comment block becomes: four committed, **two** built-not-committed, **six**
   hold-outs.
7. **Test on throwaway copies.** Fake home, fake global, hand-bootstrapped so the first-bake
   chicken-and-egg is actually exercised.
8. **Both reports, then registry entry 11** — including the dated correction of claim 4 in §A.

---

## E. Never touched

The 177 verdicts. Ontology. `judge-traceability`. The video framework. No tick. No commit.

---

## F. What "done" means, and what it cannot settle

Done: the kit is a real build kit in the `decision`/`judge-traceability` shape; the engine works from
nothing and writes no `.mental-model`; running twice changes nothing; the README is at the kit root
with none buried in `engine/`; kit and live are byte-identical at the same version; the guard against a
missing or half-copied skill is **alive**, not merely present — it refuses, names the skill, holds the
version and leaves the payload untouched; all four commands work; the identity can write in exactly
one place and names that folder in its body; the old `.opencode/artifacts/` path appears in **no**
instruction file; zero video words; the kit is tracked and not ignored; the judge still answers exactly
one question.

**Two things no file test can settle, and this plan does not pretend to.** Whether the judge really
writes into `judge-cognitive-content/` and hands back the path, and whether the workspace's model wins
a real disagreement. Both need the agent **run**. The file-level facts behind them are checked; the
rest is the owner watching it work. **Entry 11 stays unticked until that happens.**