# Agreed Plan — the Decision Agent

**Written in plain words on purpose, so anyone can read it.**
We agreed all of this together. Nothing here is a surprise.

---

## 1. What are we building?

There is an agent called the **Decision agent**. It is a helper. Other agents come to it and
ask a hard question. It reads their thinking, works out the answer, and gives the answer back.

We already gave this helper its brain (its instruction file) and its two instruction sheets.
It has **never been properly installed**. We are doing that now.

We are building **two** things:

1. **The live setup** — the real, working copy on this computer.
2. **The kit** — a box containing everything needed to build the live setup again from scratch.

Think of it like a bicycle. The **live setup** is the bicycle you ride. The **kit** is the box
with the parts to build another one. You need both. A box alone is just cardboard.

---

## 2. The rules we agreed

**Rule 1 — The Decision agent has no brain of its own.**
That is on purpose, not a mistake. It is a helper. A helper who has their own opinions just
makes things up. It has no mental model, no framework, and no library of notes.

**Rule 2 — It may only write in one place.**
It gets one folder to write in, called `decisions/`. We used to let it write in a different
old folder. **We do not use that old folder any more.** So we take it out completely — from
the rules, and from every sentence that mentions it.

**Rule 3 — No video words. None.**
This agent is a general helper. It knows nothing about video and must never hint that it does.
No "video", "clips", "shots", "footage", nothing. We checked and found some leftovers. We clean
them out.

**Rule 4 — We build the real one first, then the box.**
The live setup is where the work happens. The kit is a copy of it, made afterwards to match.

**Rule 5 — I do the testing myself, and you watch.**
No pretending. Whatever I write will say out loud that I built it *and* tested it.

**Rule 6 — Nothing goes into git.**
No committing. You look through it first, then decide.

---

## 3. Why we do it in this order

The other three agents were built the same way. Their real setup came first, and the box was
copied from it afterwards.

We could try the other way round — build the box first. But the machine that copies files
needs real files to copy. Give it a box with nothing inside and it stops and says
*"live global not found."* It refuses on purpose, because a copy that looks right but was
made from something nobody uses is worse than no copy at all.

---

## 4. What the Decision agent must **not** have

Every other agent has a **mental model** — a folder of expert thinking. Ours must not. Not one
file of it. Not in the kit, not in the working setup, not in the snapshot.

This is the one real difference between our machine and the other three machines. Those three
look for a mental model, and if it is missing they stop with an error. Ours must not look.

**"Nothing is invented to fill the gap."** If we find we have nothing to put somewhere, we leave
it empty. We do not make something up to fill a hole. That is a rule in this whole project.

The same goes for a **knowledge base** — the notes an agent learned from. We have no real source
material for this agent, so there is no knowledge base. **Not finding one is correct.** A builder
who cannot find that folder has done the job properly.

---

## 5. Step A — the live setup

### A1. Build the machine

We copy the newest, most worked-out machine we have — the Product Management one — and change
five things:

| Change | From | To |
|---|---|---|
| Command name | `pman` | `dcon` |
| Settings variable | `PMAN_LIVE_GLOBAL` | `DCON_LIVE_GLOBAL` |
| Folder it writes work into | `product-management/` | `decisions/` |
| Skill name prefix | `product-management-` | `decision-` |
| Mental model | required | **gone** |

**Why the prefix?** The skills folder is shared by every agent on this computer. If two agents
both had a skill called `build`, they would knock each other over. So every skill starts with
its owner's name. Ours start with `decision-`.

**One naming trap.** We have a skill called `brain-precedence`. In the shared folder it must
become **`decision-brain-precedence`**, or it would not follow the naming rule and another
agent's skills would be safer than ours. Its contents stay exactly the same — it is our own copy
and nobody else may edit it.

### A2. Put the command where the computer can find it

`om`, `vedit`, and `pman` are all little signposts in `~/.local/bin` pointing at their real
machine. We add one more, for `dcon`.

### A3. Fix the instruction file

This is the file the Decision agent actually reads. Two changes:

**Change the rules.** It currently says *"you may write anywhere inside the old folder."*
It now says *"you may write anywhere inside `decisions/`."* Nothing else is allowed.

**Fix the words.** The file talks about the old folder in **four places** in plain English as
well as in the rules. If we changed only the rules, the file would disagree with itself.
All four get rewritten.

**Tell it about its own sheets.** The Decision agent has two instruction sheets, and the file
never mentions them. We add their names so it knows they exist and can go read them.

### A4. Install the two instruction sheets

- `brain-precedence` becomes `decision-brain-precedence` — **and** its own `name:` line inside
  the file is changed to match, because that is how the machine finds it.
- `decision-consultation` keeps its name — it already starts with `decision-`.

**Cleaning `decision-consultation`.** We found more than the seven words we first counted. It
also used words that belong to the video framework, and it had a whole section about video
work with no general version to replace it.

- The seven words go.
- The video-only words go: `informed_by`, "route file", "raw footage", "shot list",
  "tools/validate", "the split".
- The video-only **section** goes.

**Important:** the skill's real instructions survive. Only the *examples* change. A sentence that
said *"send the videos and sounds"* becomes *"send what you found."* The meaning stays. The agent
still knows exactly how to do its job.

`brain-precedence` needs **no** cleaning. We checked — it is already clean.

### A5. Take the snapshot, then check

The machine keeps a snapshot of all its files inside itself. Making that snapshot is called a
**bake**.

The first snapshot is special: the machine cannot make its own first snapshot by itself,
because it looks for a file that the snapshot was supposed to create. Chicken and egg. So we
call the part of the machine that makes snapshots directly, by hand. After that, `dcon build`
works like any normal build.

Then we run `dcon check` to make sure nothing is broken or missing.

---

## 6. Step B — the kit

Now we copy the live setup into the box, so someone starting from nothing could rebuild it:

```
decision/
├── engine/          the machine, without the snapshot inside it
├── live-global/     a copy of the real agent file and both sheets
├── data-workspace/  an empty folder + a README saying what goes in it
└── README.md        how to install it
```

**Why the kit's machine has no snapshot?** Because the snapshot is made from the real setup.
A snapshot inside the box would be a second copy of the truth, and two truths is one too many.

**We also retire the loose copy.** There is a copy of the instruction file sitting loose at the
top of the `decision/` folder. It moves into the kit. After that, the live one is the only copy
outside the box.

---

## 7. Step C — tidying

- **Un-hide the folder from git.** `.gitignore` currently hides `decision/`. That is why the
  Product Management kit sat uncommitted until somebody fixed it. We remove **only that one
  line**. Every other entry stays exactly as it is.
- **Update the registry** — the file that lists all twelve agents, so the next session knows
  where things stand.
- **No commit.**

---

## 8. Step D — checking the work

I test it. You watch. Here is everything I will check and show you:

1. Start in a brand-new empty folder. Run `dcon init`.
2. It writes the instruction file and both sheets, ready to use.
3. It creates one empty `decisions/`.
4. **It writes no mental-model folder.** This is the big one.
5. Run it a second time — **nothing changes.**
6. Nudge the version up, run again — the files get rewritten.
7. `decisions/` is never touched by any of that.
8. All four commands work: `build`, `init`, `update`, `check`.
9. **Count the video words.** Zero in the files we write. I will also report the count in the
   old design notes, separately, so you can see exactly what was left behind and why.
10. No commands and no knowledge base exist for this agent.
11. Git no longer hides the folder.

**Both reports will say plainly: the same person built this and tested it.** We do not claim
an independent check we did not do.

---

## 9. Two things we will flag but NOT do

**1. A third copy of the sheets.**
Right now the two sheets live in a folder inside `decision/`. After this build they will also
live in the real setup and in the kit — three places. Three places drift apart. We should
delete the old one, the same way we retire the loose instruction file. **But it is a deletion,
so we wait for your word.**

**2. The old design notes keep the old words.**
The `openspec/` folder records decisions that were already made and signed off. Those notes
still mention the old folder and still mention video. You told us: only clean the files this
build writes. So we leave the history alone. Rewriting finished history would be rewriting
history, not fixing anything that runs.

---

## 10. What we will not touch at all

- The `decision-gate` plugin — you ruled it is not part of this agent
- The other three finished kits
- The other agents — the mental-model agent, the judges
- Any mental model anywhere

---

## 11. The names, settled

| Thing | Name |
|---|---|
| The command you type | `dcon` |
| The folder it writes work into | `decisions/` |
| The settings variable | `DCON_LIVE_GLOBAL` |
| Sheet one | `decision-brain-precedence` |
| Sheet two | `decision-consultation` |

---

## 12. One thing this agent does that is new work

It reads **two** sets of thinking, not one:

1. The thinking belonging to the agent that asked.
2. The thinking belonging to the workspace it is standing in — if that workspace has any.

**When they disagree, the workspace wins.** The workspace is more specific, so it decides.

The sheet `brain-precedence` already explains this. The instruction file also already says it,
in its own words. So the real work is small: name the two sheets so the agent knows they are
there, and install them. Then prove it — show the workspace's thinking winning a real
disagreement.

---

## After this

1. Build the live setup.
2. Build the kit from it.
3. Write the implementation report.
4. Test it, with you watching.
5. Write the testing report — saying plainly that it is not independent.
6. **Nothing is ticked and nothing is committed.** You decide that.