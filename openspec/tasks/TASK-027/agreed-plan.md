# TASK-027 — Agreed plan — Domain-Relevance Judge

**This is the plan we build from.** It replaces `TASK-027/plan.md`.

Written in plain words on purpose. Short sentences. No clever phrasing.

**Date:** 2026-10-03

---

## 1. What this agent is

It answers **one** question:

> **Is the work about the task it was supposed to be about?**

It answers **PASS** or **FAIL**. Then it writes the verdict down and gives back the path.

**That is all it does.** We are not changing its behaviour. We are only giving it a machine, a kit, a
README and a skill, so it can be installed and run.

**The word "domain" does not mean a subject.** This judge knows no subject at all. Not video, not
trading, nothing. "Domain" here just means *the task that was declared*. Nothing in this build may
teach it any subject matter.

**It is the third of three judges.** The other two ask different questions and have their own kits. This
one never takes their questions and never gives an overall grade.

---

## 2. What exists right now

**Exists:**

- The folder `judge-domain-relevance/`.
- Its identity file, in the kit and live. **Both copies are byte-identical** — checked.
- Its habit of writing verdicts down.

**Missing — all of it is real work:**

- No machine. `~/.config/opencode/judge-domain-relevance/` does not exist.
- No skill. Not in the kit, not live.
- No README anywhere.
- The kit is not in kit shape. It holds one loose identity file and nothing else.
- `judge-domain-relevance/` is ignored by git, so it would never be committed.

**No knowledge base, and that is correct.** This judge answers one yes-or-no question. There is no source
material to gather, and **nothing is invented to fill the gap.** A builder who finds no
`knowledge-base/` folder has done it right.

---

## 3. The names — already settled by the owner

| | |
|---|---|
| Command-line tool | `jdom` |
| Data folder | `judge-domain-relevance/` |
| Environment variable | `JDOM_LIVE_GLOBAL` |
| Skill folder | `judge-domain-relevance-brain-precedence/` |

The skill lives in the shared global folder with every other agent's skills. Every skill there starts
with its owner's name, so two agents can never both have a skill called the same thing.

---

## 4. Where the machine comes from — this is the big change

**`plan.md` says: copy `decision/engine/`.**

**We do not do that.** We copy **`judge-cognitive-content/engine/`** instead, at version **1.0.4**.

Here is why, in plain words.

Yesterday we built the cognitive-content judge. Its machine is the Decision agent's machine with two
things already done to it: the mental model taken out, and the skill guard made stronger.

**The guard is the point.** A guard stops the build if a skill file is missing or broken.

The Decision agent's guard is **weak**. It only checks the folder is there. It never looks inside. So a
file that is empty, or cut off halfway, sails straight through — and then the version moves forward and
the project gets a broken judge. We proved this yesterday by testing it.

`plan.md` says the build must refuse a half-copied skill. **`decision/engine` cannot do that.** So the
plan tells us to copy one machine and then demands a thing that machine cannot do. Those two
instructions fight each other.

**Copying yesterday's machine instead gives us the fix for free**, already tested.

**Rule for this build: copy the newest fixed machine, not the oldest one.**

---

## 5. The identity file — four things to fix

The identity tells the judge who it is and what it may write. It needs four changes.

**1. `edit` is wrong.** It says `edit: deny` — no writing at all. Change it to deny everything, then
allow exactly one path: `**/judge-domain-relevance/**`.

**2. `write` is worse.** It says `write: allow` — **unrestricted.** The judge could write anywhere on
the machine. Change it the same way: deny everything, allow only `**/judge-domain-relevance/**`.

**3. The old folder is still in there.** The identity still tells the judge to fall back to writing
into `.opencode/artifacts/`. That habit is gone. Replace it with: if the caller gives no path, write to
`judge-domain-relevance/<check-id>/judge-domain-relevance.md`. The old path must appear **zero times**.

**4. The data folder is never named.** Right now the identity claims the judge writes to
`judge-domain-relevance/` but never says so anywhere in the body. **We checked: it appears 0 times.**
Name it. Also name the brain-precedence skill as the rule that settles a clash between two models.

**Already correct, leave alone:** `task` denies everything, so the judge cannot spawn another agent.
This identity got that one right on its own. The other two judges did not.

**Not changing:**

- The one question.
- PASS/FAIL.
- The verdict template.
- The rule that a follow-up question resumes the same session instead of starting a new judge.

---

## 6. The skill — copy, then adapt, then read it

We start from `judge-cognitive-content-brain-precedence` and adapt it. **Not** from the Decision agent's
copy this time — that one still needs the full rewrite, and yesterday's is already done and checked.

**What must change:**

1. The `name:` inside the file changes, **and** the folder name changes. opencode registers the name
   inside the file. Change only the folder and the old name stays registered.
2. The description changes to match this judge's question.

**What must NOT change — one sentence, exactly:**

> **Both models are consulted. The workspace you are working in wins on a clash.**

That sentence is the whole point of the skill. It is copied across word for word. After the build we
check all three judges that carry it still agree, word for word.

**Then someone reads the finished file.** Not just searches it. Yesterday this caught real problems
twice. We report what reading found, even when it is "nothing".

**One thing this skill must never gain:** opinions about *how good* the work was. Staying on task is its
whole job. Quality is nobody's question here.

**Nothing else is added.** No `scope-check`, no `declaration-check`. Those belong to the video agent.

---

## 7. A trap — do not "fix" this

The skill contains a line saying a brain folder may hold **one, two, or all three** parts.

**That sentence is correct. Leave it alone.**

It is not describing this judge's own table. It describes *other* brains — a workspace's brain may have
a mental model, an ontology, a knowledge base, or any combination. The line after it says only what is
actually there governs, and **what is absent is not invented.** For a judge that owns none of the three,
that is exactly right.

`plan.md` calls this line a leftover mistake to be cleaned up. **It is not a mistake.** Yesterday a
builder nearly deleted a correct sentence for the same reason. Following `plan.md` here would break a
working skill.

---

## 8. The kit shape

```
judge-domain-relevance/
├── engine/
│   ├── bin/jdom.mjs
│   ├── lib/bake.mjs
│   └── package.json
├── live-global/
│   ├── agent/judge-domain-relevance.md
│   ├── skills/judge-domain-relevance-brain-precedence/SKILL.md
│   └── README.md
├── data-workspace/
│   └── README.md
└── README.md
```

- **One README at the kit root.** Not one buried in `engine/`.
- **No payload in the kit.** `engine/lib/master.mjs` is a build product. Shipping it puts a second
  frozen copy of the truth in the box. The version lives in `package.json`.
- No kit-local `openspec/`.

**After `jdom init`, a project looks like this:**

```
<project>/
├── .opencode/
│   ├── agent/judge-domain-relevance.md
│   ├── skills/judge-domain-relevance-brain-precedence/SKILL.md
│   └── commands/          empty on purpose
└── judge-domain-relevance/    empty on purpose
```

**No `.mental-model/` folder is ever created**, because this judge owns no mental model. The machines
that expect one stop with an error when it is missing. This one must not.

---

## 9. Four commands

v10 names three: `build`, `init`, `update`. The built machines all have **four** — the fourth is `check`,
which looks at whether the installed files still match and changes nothing.

`jdom` gets all four: **`build`, `init`, `update`, `check`.**

---

## 10. The guard must be tested, not just present

Yesterday we learned the difference. A guard can be **present** and still not work.

So we test it properly. Each case starts from a good copy, and we check the version **immediately
before and after** — that way a stale number cannot make a failure look like a pass.

**These must all be REFUSED, version held, old payload untouched:**

1. Skill folder deleted.
2. `SKILL.md` deleted.
3. `SKILL.md` zero bytes.
4. `SKILL.md` ten bytes — a stub.
5. No frontmatter at all.
6. Frontmatter opened but never closed — what an interrupted copy looks like.
7. `name:` inside the file does not match the folder name.

**These must all be ACCEPTED** — otherwise the guard is too strict and blocks real work:

8. A complete, good skill.
9. A good skill with the `name:` in quotes.
10. A different agent's good skill, renamed to match. The guard checks validity, not authorship.

**Also test:** adding a skill the engine has no key for must be refused and named.

---

## 11. The live setup comes first

```
~/.config/opencode/
├── judge-domain-relevance/          the machine
├── agent/judge-domain-relevance.md  already here — we edit it in place
└── skills/
    └── judge-domain-relevance-brain-precedence/
```

**Build live first. Copy the kit from it by hand.** A copy taken the other way round is a copy of
nothing.

**When the live machine changes, the kit's copy changes in the same pass.** An earlier build left the
two at different versions and the kit drifted.

**The live setup is the real one.** The kit is kept matching it by copying files, never by comparing
file lists.

`jdom` goes on `PATH` at `~/.local/bin/jdom`.

---

## 12. Git

- Remove the hold-out on `judge-domain-relevance/`, so the kit is tracked.
- **Also update the comment block**, because the counts change. It now says two judges are
  built-not-committed and six are held out. After this build it is **three and five.** Leaving the
  comment alone would make it a lie.
- Every other hold-out stays exactly as it is.
- **No commit without the owner asking.** If asked, use `git commit -F`, and never add a
  `Co-Authored-By` line.
- No secrets, no generated files.

---

## 13. 172 old verdicts — leave them alone

This judge wrote verdicts into the old folder for a long time. **172 of them still exist:**

- **7** in `.opencode/artifacts/` at the repository root.
- **165** in the ontology kit's `gate-verdicts/`.

**We count them and we do not touch them.** Some are this judge's. Some belong to other judges. They are
history.

New verdicts go to `judge-domain-relevance/`. The old ones stay where they are. Moving or deleting them
is not part of this task and would be damage.

---

## 14. One honest limit

`bash: allow` is still unrestricted. That means the single-write-folder rule is a rule the other tools
enforce, not a wall the machine cannot cross.

**All three judges carry this.** Changing it here alone would make the three inconsistent. So it is
written down in the kit README and **left alone.** Tightening it is the owner's decision, for all three
at once.

---

## 15. Not part of this work

- The judge's behaviour and its one question.
- Its identity beyond the write rules.
- Mental models. None built, moved or edited.
- The other agents. The two finished judges stay exactly as they are.
- The 172 old verdicts.
- `bash: allow`.
- The video agent and everything in it.
- Renaming this folder. It keeps the number TASK-027.

---

## 16. How we build it, in order

> **Amended during the build, 2026-10-03.** Steps 2 and 3/4 were in the wrong order, and the engine
> caught it. The guard refused the first bootstrap because the skill did not exist yet — which is
> the guard working, not the plan being broken. **The skill must exist before the first bake.** The
> corrected order is below, and it is the order the build actually ran in.

1. Build the **live machine** from yesterday's fixed engine. Rename it to `jdom`.
2. Copy the skill, adapt it, **read it**, report what reading found. *(moved up — the first bake
   needs it.)*
3. Fix the identity — the four things in section 5.
4. Hand-bootstrap it, then `jdom build`.
5. Re-bake. Check the payload has one skill and no mental model.
6. Copy the kit from live, by hand.
7. Un-ignore the kit. Update the `.gitignore` counts.
8. Test everything on throwaway copies — including the whole guard matrix in section 10.
9. Write both reports. Say plainly what was not tested.
10. Update registry entry 12 with a dated note. **Do not tick it. Do not commit.**

---

## 17. What "done" means

**The machine:**

1. Four commands work: `build`, `init`, `update`, `check`.
2. `init` in an empty folder writes the identity plus one skill, creates an empty
   `judge-domain-relevance/` and an empty `commands/`, and writes **no** `.mental-model/`.
3. Running `init` three times changes nothing. Files are byte-identical.
4. `update` refuses to go backwards.
5. A real version move rewrites the files, and a hand edit is destroyed — as documented.
6. The data folder is never touched by any command.
7. `check` spots a drifted file and writes nothing itself.

**The guard:** all of section 10 — the ten cases, **plus** the eleventh this build added: a skill the
payload has no key for must be refused **and named**. Eleven, each one checked properly.

**The files:**

8. Kit and live are byte-identical, same version. A kit that drifted from live is a defect.
9. No payload in the kit.
10. The precedence sentence is word-for-word identical across all three judges.
11. `edit`, `write` and `task` all deny everything. `edit` and `write` allow exactly
    `**/judge-domain-relevance/**`. The body names that folder.
12. `.opencode/artifacts/` appears in **no** instruction file.
13. **Zero** video words anywhere: no `video`, `ffmpeg`, `remotion`, `clip`, `shot`, `Shorts Studio`.
14. No mental model anywhere — kit, live, or a set-up project.
15. No knowledge base invented.

**The agent:**

16. It still answers exactly one question, and writes exactly one verdict. Same as before the build.
17. The skill was **read**, not just searched, and what reading found is written down.
18. The identity names no other agent.

**The record:**

19. The 172 old verdicts are untouched.
20. The two finished judges are untouched.
21. Both reports exist and say what was not tested.
22. Nothing ticked. Nothing committed.

**Two things this bar cannot settle, and does not pretend to.**

Whether the judge actually writes into `judge-domain-relevance/` and hands back the path, and whether
the workspace's model really wins a live disagreement. Both need the agent to be **run**. The file-level
facts behind them are all checked above. What is left is the owner watching it work.

---

## 18. What this plan changed from `plan.md`, and why

| `plan.md` said | We do this instead | Why |
|---|---|---|
| Copy `decision/engine/` | Copy `judge-cognitive-content/engine` @ 1.0.4 | The Decision guard cannot catch a half-copied skill, and this plan demands it can. We proved that yesterday. |
| The video agent has its own copy of this skill — leave it alone | There is no such file | Checked. It does not exist. |
| `TASK-025` was independently checked | It was self-tested | False. Its own assurance report says NOT READY. |
| The "one, two, or all three" line is a leftover to fix | Leave it exactly as it is | It is correct. "Fixing" it breaks a working skill. |
| Nothing said about old verdicts | 172 of them, counted, left alone | They are history and not ours to move. |
| Only the hold-out line changes in `.gitignore` | The comment block changes too | The counts would otherwise become a lie. |
| A separate session tests it | **The owner chose self-testing** | Same as TASK-026. The owner decides, and the owner decided. |

**That decision is now closed.** The owner chose **self-testing** for this task too: the Builder tests
the Builder's own work. Two consequences, both carried into the reports. First, the reports must say
plainly that **no independent agent checked any of this** — there is no separate tester and no
assurance report. Second, `plan.md`'s claim that a separate session tests this one is **false**, the
same way TASK-025's independent-check claim was false. Entry 12 stays unticked on a build alone
either way.

---

**Build from this file. Where it and `plan.md` disagree, this file wins.**