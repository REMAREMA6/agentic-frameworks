# TASK-022 — Fixing the mistakes — plan v2

**Written 2026-10-03, in plain words on purpose.**

---

## Why this second plan exists

I built the Decision agent. Then a **different agent** whose only job is checking software came
in and tested everything itself.

It did not trust me. It redid every test from scratch.

It found **7 real mistakes.** This plan is about fixing those 7 and nothing else.

---

## What you told me to do

- Build the live setup. ✅
- Test the engine — **simply**. ✅
- Check the build kit is okay. ✅
- **Do not test the agent itself.** So we never switch it on and watch it work.
- Still: **nothing ticked, nothing saved.** Those are yours to decide.

---

## Three choices I made so we are not waiting

You closed the question box, so I picked these instead of stopping. Change any of them and I will
swap it.

**1. The spare copy of the instruction sheets — I will delete it.**

Right now there are **three** copies of each sheet. That means your computer may read the same
sheet twice and get confused about which one is real. Two copies is enough: the real one, and the
one in the kit. So I delete the spare.

**2. The "my edits get wiped" problem — I will fix the words, not the machine.**

If you hand-edit a Decision file and then run `init` again, your edit is gone. Silently.

The other three agents (`om`, `pman`, `vedit`) all do exactly the same thing. If I make `dcon`
behave differently, it becomes the odd one out. So instead I will **tell the truth in the
documents**: the protection belongs to `update`, not `init`.

**3. The "brain file" promise — I will fix the words, not add new code.**

My README promised a loud shout if a stray brain file appeared. It does not shout. It just looks
past it.

**Good news:** the safety still worked — the brain text never got into anything, because the
machine never reads that file at all. Only the promise was wrong. So I fix the promise.

---

# Step 1 — Fix the 7

Order matters. Do the code first, then build, then copy to the kit.

## Fix 1 — the safety catch that caught nothing

**The mistake.** I told you: *"Both sheets must be there, or the build fails loudly."*
That was not true. I never checked it.

**Why it failed.** My catch asked the wrong question:

> "For every sheet I **found**, do I know what to do with it?"

It never asked:

> "Did I find **both** sheets?"

**What went wrong because of it.** If one sheet went missing, the machine:

1. Built happily and said "1 skills" ✅
2. **Moved the version number forward** — so the broken build now looks like the newest one
3. Started installing, wrote one sheet, then **crashed halfway**
4. Left the project **broken**, missing an eye

**The fix.** Add the missing question, in the same place, in the same style:

```js
const missing = Object.keys(SKILL_KEYS).filter((n) => !skillNames.includes(n))
if (missing.length) {
  const err = new Error(`live global is missing its skills: ${missing.join(", ")}`)
  err.hint = "the live global is the source of truth; restore each skill there, then rebuild"
  throw err
}
```

It goes **before any writing happens**. So if a sheet is missing, it refuses and the version number
does not move.

---

## Fix 2 — the two boxes had different numbers

I made the machine once, then copied the parts into the kit box.

Then I fixed the agent's name. But I only fixed the **real** box. The **kit** box still had the
old number on it.

The other three kits? All matched. Mine was the only one out of step.

**The fix.** After the rebuild, copy the whole engine across so both carry the same number.

---

## Fix 3 — the instruction book was in the wrong box

Every other kit keeps its instruction book at the **top**, where you can see it.

Mine was buried inside.

So if you opened the Decision kit folder, you would find **no instructions at all**.

**The fix.** Put one `README.md` at the top of the kit, in the same shape the other three use —
same section names, same kind of length. Then delete the buried one, because no other kit has a
buried one.

---

## Fixes 4 to 7 — four sentences that are not true

No code changes here. Just words that lied.

**Fix 4.** I said the machine stamps its version inside its own parts. **It does not.** The version
lives in `package.json`. Fix the README and the implementation report.

**Fix 5.** I said "`init` checks the folder first, so it is safe." **`init` does no such check.**
That trick belongs to `check`, not `init`. `init` just writes into whatever folder you are in.

**Fix 6.** This one is in **shipped code**, not just a document — the notes at the top of
`dcon.mjs`. It says a hand edit is safe. It is safe for `update`. It is **not** safe for `init`.
Narrow the words and say so.

**Fix 7.** I said a stray brain file causes a loud refusal. It does not — it is quietly ignored.
The README will now say that, and will name the thing that *is* loudly refused: an unknown
`decision-*` skill.

---

# Step 2 — Test the engine, simply

Ten checks. All on **copies** in a throwaway folder. **Never** on the real setup.

| # | What we check |
|---|---|
| 1 | `dcon check` on the live setup — all clean |
| 2 | A fresh kit copy with no engine inside **refuses to run** |
| 3 | The one-time hand step builds it |
| 4 | `dcon build` moves the version forward |
| 5 | `dcon init` in an empty folder — 3 files, `decisions/`, no brain folder |
| 6 | `dcon check` on that new project — clean |
| 7 | **The important one.** Delete one sheet → the build now **refuses loudly**, says which one, and the version **does not move** |
| 8 | `dcon check` never writes anything |
| 9 | A deliberate edit is spotted, then `update --force` puts it back |
| 10 | No brain folder anywhere |

**Check 7 is the one that matters most.** It is the test that proves mistake 1 is really dead and
not just hidden.

---

# Step 3 — Check the kit is okay

1. The kit's engine is **identical** to the real engine — all three files, byte for byte
2. The kit's version **equals** the real version
3. Exactly **one** identity file inside the kit
4. No built copy shipped inside the kit
5. `README.md` at the top; no buried one
6. The kit's copy of the agent and sheets are identical to the real ones
7. `git check-ignore` does not say `decision/` is ignored
8. No video words in anything we wrote
9. No `.opencode/artifacts/` folder anywhere
10. `openspec validate --all` passes

---

# Step 4 — Write the reports

- A **new implementation report** for this pass, showing mistake 1 before and after.
- The **testing report** rewritten. Same honest note: *I tested my own work, nobody else did.*
- **Registry entry 9** updated, still **not ticked**.

---

# What we are NOT doing

Two things on the original list stay unfinished, and **no test on files can ever finish them**:

- **We never switch the agent on.** Nobody asks `decision-agent` a real question and watches.
- **We never see the two-brain rule work.** Nobody sets up two brains that disagree and watches
  the workspace one win.

So the task stays **unticked**. The Software Assurance Agent said the same thing, and this plan
does not change it.

---

**Nothing has been changed yet.** Step 1 starts when you say go.