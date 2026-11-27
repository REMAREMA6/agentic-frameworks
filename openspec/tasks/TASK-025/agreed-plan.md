# Agreed Plan — the Traceability Judge

**Written in plain words on purpose, so anyone can read it.**
We agreed all of this together. Nothing here is a surprise.

**Where this disagrees with `plan.md`, this one wins.** That document is a stale draft. We are
building from what the Decision agent actually turned into, not from what this judge was supposed
to be.

---

## 1. What are we building?

There is an agent called the **Traceability Judge**. It is a checker. Somebody hands it some finished
work and some material that work is supposed to come from, and it asks one single question:

> Does the finished work trace back to a **specific line** in the material it was given?

It answers **PASS** or **FAIL**, names the exact lines it looked at, and hands back the path to what
it wrote. It never gives an overall grade. It never widens its question.

It has its instruction file already, installed and working. It has **never been properly installed as
a full agent**. We are doing that now.

We are building **two** things:

1. **The live setup** — the real, working copy on this computer.
2. **The kit** — a box containing everything needed to build the live setup again from scratch.

Think of it like a bicycle. The **live setup** is the bicycle you ride. The **kit** is the box with
the parts to build another one. You need both. A box alone is just cardboard.

---

## 2. The rules we agreed

**Rule 1 — The judge has no brain of its own.**
That is on purpose, not a mistake. A checker who brings their own opinions to the check is not
checking anything. It has no mental model, no framework, and no library of notes. It is **handed**
thinking and asked whether the work came from it. **Nothing is invented to fill the gap.**

**Rule 2 — It may only write in one place.**
It gets one folder to write in, called `judge-traceability/`. Right now its instruction file lets
it write **anywhere**, and names an old folder as where it puts its verdict when nobody tells it
where. **We do not use that old folder any more.** So we take it out completely — from the rules,
and from every sentence that mentions it. Same rule, same reason, as the Decision agent.

**Rule 3 — No video words. None.**
This agent is a general checker. It knows nothing about video and must never hint that it does. No
"video", "clips", "shots", "footage", nothing.

**Rule 4 — We build the real one first, then the box.**
The live setup is where the work happens. The kit is a copy of it, made afterwards to match.

**Rule 5 — I do the testing myself, and you watch.**
No pretending. Whatever I write will say out loud that I built it *and* tested it. If someone else
tests it later, that is a separate report and it says so.

**Rule 6 — Nothing goes into git.**
No committing. You look through it first, then decide.

---

## 3. Why we do it in this order

The other agents were built the same way. Their real setup came first, and the box was copied from
it afterwards.

We could try the other way round — build the box first. But the machine that copies files needs real
files to copy. Give it a box with nothing inside and it stops and says *"live global not found."* It
refuses on purpose, because a copy that looks right but was made from something nobody uses is worse
than no copy at all.

---

## 4. What the judge must **not** have

Every other agent has a **mental model** — a folder of expert thinking. Ours must not. Not one file
of it. Not in the kit, not in the working setup, not in the snapshot.

This is the one real difference between our machine and the other machines. Those look for a mental
model, and if it is missing they stop with an error. Ours must not look.

**"Nothing is invented to fill the gap."** If we find we have nothing to put somewhere, we leave it
empty. We do not make something up to fill a hole. That is a rule in this whole project.

The same goes for a **knowledge base** — the notes an agent learned from. We have no real source
material for this agent, so there is no knowledge base. **Not finding one is correct.** A builder who
cannot find that folder has done the job properly.

---

## 5. Step A — the live setup

### A1. Build the machine

We copy the newest, most worked-out machine we have — the Product Management one — and change five
things:

| Change | From | To |
|---|---|---|
| Command name | `pman` | `jtrace` |
| Settings variable | `PMAN_LIVE_GLOBAL` | `JTRACE_LIVE_GLOBAL` |
| Folder it writes work into | `product-management/` | `judge-traceability/` |
| Skill name prefix | `product-management-` | `judge-traceability-` |
| Mental model | required | **gone** |

**Why the prefix?** The skills folder is shared by every agent on this computer. If two agents both
had a skill called `build`, they would knock each other over. So every skill starts with its owner's
name. Ours starts with `judge-traceability-`.

### A2. Put the command where the computer can find it

`om`, `vedit`, `pman` and `dcon` are all little signposts in `~/.local/bin` pointing at their real
machine. We add one more, for `jtrace`.

### A3. Fix the instruction file

This is the file the Traceability Judge actually reads. Two changes:

**Change the rules.** It currently says *"you may write anywhere."* It now says *"you may write
anywhere inside `judge-traceability/`."* Nothing else is allowed.

**Fix the words.** The file names the old folder in plain English as well as in the rules. If we
changed only the rules, the file would disagree with itself. Every place it turns up gets rewritten.
We count them, we do not guess.

**Teach it its own sheet.** The judge has one instruction sheet and the file never mentions it. We
add its name so it knows it exists and can go read it.

**What we do not touch.** Its question. Its PASS/FAIL answer. Its verdict format. Its rule about
being resumed rather than re-spawned. Those are settled, and this build does not redesign them.

### A4. Install the one instruction sheet

It is called `judge-traceability-brain-precedence` — the rule for which brain wins when two disagree.
This judge is handed a brain to check against, so it needs that rule, and it carries **its own copy**.
Nobody else may point at it, and nobody else may edit it.

**Cleaning it — this is real work, not a rename.** The only copy of this sheet on this machine
belongs to the Decision agent, and two of its sentences are that agent's, not ours:

1. It tells the reader to go and spawn the Decision agent, and to follow a sheet called
   `decision-consultation`. Our judge must not do that. It is **handed** its material. That whole
   passage is rewritten to fit a judge.
2. It says *"The Decision agent is the only reader"* of a brain. That is **wrong for a judge** — the
   plan of record says the three judges are readers too. That sentence is corrected.

**Everything else stays exactly as it is.** The rule itself — both brains consulted, the workspace
wins a clash — does not move by one word. We are not rewriting somebody else's thinking. We are
removing two sentences that point at the wrong agent.

### A5. Take the snapshot, then check

The machine keeps a snapshot of all its files inside itself. Making that snapshot is called a **bake**.

The first snapshot is special: the machine cannot make its own first snapshot by itself, because it
looks for a file that the snapshot was supposed to create. Chicken and egg. So we call the part of
the machine that makes snapshots directly, by hand. After that, `jtrace build` works like any normal
build.

Then we run `jtrace check` to make sure nothing is broken or missing.

---

## 6. Step B — the kit

Now we copy the live setup into the box, so someone starting from nothing could rebuild it:

```
judge-traceability/
├── engine/          the machine, without the snapshot inside it
├── live-global/     a copy of the real agent file and its one sheet
├── data-workspace/  an empty folder + a README saying what goes in it
└── README.md        how to install it
```

**Why the kit's machine has no snapshot?** Because the snapshot is made from the real setup. A
snapshot inside the box would be a second copy of the truth, and two truths is one too many.

**We also move the loose copy.** Right now the instruction file sits at
`judge-traceability/.opencode/agent/`. It moves into the box at `live-global/agent/`. After that,
the live one is the only copy outside the box, and nothing loose is left behind — **one copy in the
box, not two.** Two copies drift apart. The Decision agent learned that the hard way.

---

## 7. Step C — tidying

- **Un-hide the folder from git.** `.gitignore` currently hides `judge-traceability/`. That is why
  the Product Management kit sat uncommitted until somebody fixed it. We remove **only that one
  line**. Every other entry stays exactly as it is.
- **Update the registry** — the file that lists all twelve agents, so the next session knows where
  things stand. Entry 10 records this plan's path, the settled names, and that the old `task.md` and
  `testing.md` in that folder are dated 2026-09-28 and are **superseded**.
- **No commit.**

---

## 8. Step D — checking the work

I test it. You watch. Here is everything I will check and show you:

1. Start in a brand-new empty folder. Run `jtrace init`.
2. It writes the instruction file and its one sheet, ready to use.
3. It creates one empty `judge-traceability/`.
4. **It writes no mental-model folder.** This is the big one.
5. Run it a second time — **nothing changes.**
6. Nudge the version up, run again — the files get rewritten.
7. `judge-traceability/` is never touched by any of that.
8. All four commands work: `build`, `init`, `update`, `check`.
9. **The old folder is gone from the instruction file** — zero mentions, not one.
10. The judge can write inside `judge-traceability/` and **nowhere else**.
11. **Pull a sheet out of the real setup — the machine must refuse to bake.** It stops, says which
    sheet is missing, and **the version does not move.**
12. **Count the video words.** Zero in the files we write.
13. No commands and no knowledge base exist for this agent.
14. Git no longer hides the folder.
15. The kit's machine is the same as the live machine, and the box holds no snapshot.

**Both reports will say plainly: the same person built this and tested it.** We do not claim an
independent check we did not do.

---

## 9. Two things we will flag but NOT do

**1. The old plan document gets a line wrong.**
`plan.md` says there is a `judge-traceability` sheet belonging to the video agent, and that we must
leave it alone. **No such sheet exists** — the video sheets only mention the judge by name. This is
harmless, because there is nothing to leave alone. We do not rewrite the Architect's document to fix
it. We note it in the registry and the report, and move on.

**2. The old design notes keep the old words.**
The `openspec/` folder records decisions that were already made and signed off. Those notes still
mention the old folder and still mention video. You told us: only clean the files this build writes.
So we leave the history alone. Rewriting finished history would be rewriting history, not fixing
anything that runs.

---

## 10. What we will not touch at all

- The judge's **question** and its PASS/FAIL answer — its behaviour is settled and this build does
  not redesign it
- The other finished kits
- The other agents
- Any mental model anywhere

---

## 11. The names, settled

| Thing | Name |
|---|---|
| The command you type | `jtrace` |
| The folder it writes work into | `judge-traceability/` |
| The settings variable | `JTRACE_LIVE_GLOBAL` |
| Its one sheet | `judge-traceability-brain-precedence` |

**Why that sheet is called after this agent and not after what it holds.** The folder it writes into
is named after **this agent**, and no other agent may use that name. When separate agents share a
folder name, nobody can tell later whose is whose.

---

## 12. One thing this agent does that is new work

It **carries its own copy** of the brain-precedence sheet. That sheet already exists — but the only
copy on this machine is the Decision agent's, and it tells the reader to go and spawn the Decision
agent, which our judge must never do. See A4.

The second piece of new work is teaching the instruction file about its own data folder. Right now
it does not mention `judge-traceability/` **at all** — not once — so it could never put a verdict
there even if we gave it permission. Telling it where its own work goes is part of this build.

---

## After this

1. Build the live setup.
2. Build the kit from it.
3. Write the implementation report.
4. Test it, with you watching.
5. Write the testing report — saying plainly that it is not independent.
6. **Nothing is ticked and nothing is committed.** You decide that.