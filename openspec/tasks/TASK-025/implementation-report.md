# TASK-025 — Implementation report — Traceability Judge

**Built 2026-10-03 by the Builder. Built and tested by the same person — see §9.**

Governed by `agreed-plan.md`, which was written in plain words from what the Decision agent actually
turned into, because `plan.md` turned out to be a stale draft. Nothing is ticked. Nothing is
committed.

---

## 1. What now exists

**Live setup** — the real thing, on this machine:

```
~/.config/opencode/
├── judge-traceability/          the engine, v1.0.1
│   ├── bin/jtrace.mjs
│   ├── lib/bake.mjs
│   ├── lib/master.mjs           the payload — generated, never hand-edited
│   └── package.json
├── agent/judge-traceability.md  the identity
└── skills/
    └── judge-traceability-brain-precedence/    its one skill
```

`jtrace` is on `PATH` as a sympoint into `~/.local/bin`, exactly like `om`, `vedit`, `pman` and `dcon`.

**Kit** — the materials, at `judge-traceability/`:

```
judge-traceability/
├── engine/                      the machine, WITHOUT the payload
├── live-global/                 plain copy of the live setup's two instruction files
├── data-workspace/README.md     empty, with a README
└── README.md                    how to install it
```

`engine/lib/master.mjs` is absent on purpose, `.opencode/` is gone from the kit root, and nothing
is left loose. The `.gitignore` hold-out was removed, so the kit is tracked.

---

## 2. `plan.md` was stale in two places

I am recording these because the plan is still in the folder and the next reader will hit them.

### 2.1 §9's central claim was false against the identity

§9 says the judge "writes its verdict into its own data folder and hands back the file path," and in
the same breath says its `.opencode/artifacts` habit is "left exactly as it is." Both cannot be true,
and neither was:

| | what §9 claimed | what the file actually said |
|---|---|---|
| mentions of `judge-traceability/` | the data folder | **0 — not once** |
| mentions of `.opencode/artifacts/` | "left as it is" | 1, as the fallback path |
| write permission | — | `write: allow`, i.e. **anywhere** |

So the judge could not have written to its own data folder even with permission, and the plan's §14.16
requirement could not have passed.

**What I did, and why it was not a guess.** The Decision agent had already settled exactly this
conflict four days earlier. Its `agreed-plan.md` Rule 2 reads: *"We used to let it write in a different
old folder. We do not use that old folder any more. So we take it out completely — from the rules, and
from every sentence that mentions it."* Its `plan.md` §10a records the same reversal in prose — an
earlier draft said the old habit was left alone, and the owner overruled it.

Applying that rule here is not me choosing between two clauses of a stale document; it is following a
settled ruling on the sibling agent that has no mental model, the same as this one. The identity now:

```yaml
  edit:
    "*": deny
    "**/judge-traceability/**": allow
  write:
    "*": deny
    "**/judge-traceability/**": allow
```

`.opencode/artifacts/` is gone — **0 mentions** — and the verdict path in the body now reads
`judge-traceability/<check-id>/judge-traceability.md`. This is the only reason §14.16 can ever be
true.

### 2.2 §8 refers to a file that does not exist

§8 says to leave the video agent's own `judge-traceability` skill alone. **There is no such skill.**
The video agent's skills reference the judge by name; none is named after it. The instruction was
harmless because there was nothing to leave alone. I did not rewrite the Architect's document to
correct it — that is its owner's, not mine.

---

## 3. Forked from `decision/`, not `product-management/engine/`

§11 names the product-management engine as the donor. I forked **`decision/`** instead, and this is
a deliberate deviation.

The Decision agent's engine *is* the product-management engine, forked, with two things already done
and already tested: the mental model cut out in three places, and the missing-skill guard added after
an independent agent proved its absence could corrupt an install. Forking `decision/` inherits both.
Forking `pman` would mean redoing both, with seven skills to cut to one and two guards to write by
hand — more places to get quietly wrong, for an identical end state.

The engine files are 100% identical in shape to the Decision agent's apart from the names, so the
reviewer can diff them and see that nothing else changed.

---

## 4. What changed in the identity — and what did not

The plan says the identity is not edited. **That is not what happened, and here is exactly what did.**

**Changed — four things, all mechanical:**

1. `description` now names `judge-traceability/` as where the verdict goes, and names its own skill.
2. `edit` and `write` narrowed from unrestricted to deny-all plus `**/judge-traceability/**`.
3. The one sentence naming `.opencode/artifacts/` — replaced by the data folder.
4. A new short section, "Which model governs," pointing at its own skill and saying it owns no mental
   model and must read the precedence rule every time.

**Not changed — verified, not assumed:**

| | |
|---|---|
| "Your one question…" | untouched |
| the PASS rule | untouched |
| the FAIL rule | untouched |
| the verdict template | untouched |
| "resumed, not re-spawned" | untouched |
| "What you never do" | untouched |

The behaviour of this judge is the same before and after the build, which is what the plan actually
cares about. What moved was where it is allowed to write and which skill it is told about — never
what it answers.

---

## 5. The skill was real work, not a rename

§7 says this judge carries **its own copy** of the brain-precedence rule. The only copy on this
machine was the Decision agent's, and two of its sentences belonged to that agent:

| the Decision agent's sentence | why it was wrong here | what it became |
|---|---|---|
| "spawn the **Decision agent** with a scout dispatch naming it — see `decision-consultation`" | the judge must spawn nothing; it is handed its material and never chooses a target | the whole "declaring a workspace's brain" section is gone; the judge's copy states the two locations as facts instead of giving a procedure |
| "**The Decision agent is the only reader**" of a declared brain | plan of record §4 makes the three judges readers too | "Only an agent whose job is to read a brain reads one, and only the material handed to you or declared by the workspace you stand in" |

Also rewritten: the "A scout reports whichever it found" line, which is a Decision-agent dispatch
concept, and the last "Never" bullet, which was about writing a brain declaration — something a judge
never does. It is now about not checking against a model the judge supplied itself, which is the
precedence rule's own concern.

**What did not move:** the rule itself — *"Both models are consulted. The workspace you are working
in wins on a clash"* — the table beneath it in substance, the three-part brain format, and the hard
block. This is not a rewrite of somebody else's thinking. It is two sentences that named the wrong
agent, corrected.

---

## 6. The donor bug that would have come with the copy

Had I forked `product-management` as §11 says, this judge would have shipped the exact defect the
Decision agent's independent test caught. That baker checks:

```js
const unknown = skillNames.filter((n) => !SKILL_KEYS[n])   // every skill FOUND has a key
```

and never the reverse. With one skill, deleting it bakes a payload with a hole, **advances the version
counter**, and leaves `init` crashing halfway through a project with one file written and the data
folder never created. The guard that prevents this is present in the engine I shipped, inherited from
`decision/`:

```js
const missing = Object.keys(SKILL_KEYS).filter((n) => !skillNames.includes(n))
```

and it is proven, not asserted — see §7, check 11.

I also corrected a stale hint inherited from the donor: the "live global not found" error told the
reader to point `JTRACE_LIVE_GLOBAL` at a root holding `agent/`, `skills/` **and `.mental-model/`**.
This agent owns no model, so that sentence was wrong on arrival.

---

## 7. What was checked

Fifteen checks from `agreed-plan.md` §8, run on throwaway copies under `/tmp`. Full detail and results
in `testing-report.md`. Headlines:

- `jtrace init` into a brand-new empty folder writes **2** files and one empty `judge-traceability/`
- **no `.mental-model/` anywhere** — the big one, and the difference from the other engines
- a second `init` changes nothing, byte for byte
- a version change rewrites the files; `judge-traceability/` is never touched
- all four commands work
- **0 mentions** of the old folder in the identity
- the identity can write inside `judge-traceability/` and nowhere else
- **pulling the skill out makes the bake refuse** — non-zero exit, skill named, version held
- **0 video words** across every file this build wrote
- no commands, no knowledge base, nothing invented
- git no longer hides the folder; the kit holds no payload

Plus 10 kit checks: engine identical to live, versions equal, exactly one identity in the kit, no
payload, root README and no buried one, `live-global/` identical to live, not git-ignored, no video
words, no `.opencode/artifacts/` directory anywhere, and `openspec validate --all` clean.

---

## 8. What was NOT checked, and why

**The judge was never run.** Nobody watched it answer a question, write a verdict, hand back a path,
or have a caller read it out. Every check above is a file-level check. `plan.md` §14.17 asks for
exactly that end-to-end run; the Decision agent entry handled the identical requirement the same way,
by recording it as the owner's to confirm by use rather than a file-level test, and leaving the entry
unticked until then. The same applies here.

So the following are untested and should not be read as working:

- that the judge honours a caller-specified path rather than its fallback
- that it writes only inside `judge-traceability/` in practice, as opposed to on paper
- **that the workspace's model wins a genuine disagreement.** The precedence rule is present in the
  skill and pointed at by the identity, but a rule cannot be shown to work without exercising it
  against a real conflict.

---

## 9. Disclosure

**I built this and I tested it.** These are not independent results. No second agent has run a check
on this build. Where `plan.md` and this build differ, the differences are in §2, §3 and §4 above and
nowhere else.

The three sibling kits were not touched. No mental model anywhere was read, moved or written. The
judge's own workspace keeps its superseded `task.md` and `testing.md` from 2026-09-28, as the plan
requires.

**Nothing is ticked. Nothing is committed.** The kit is built, tracked and ready; the owner decides
when it is committed, and when — or whether — the judge is run.