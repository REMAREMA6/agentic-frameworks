# TASK-021 — Video editing agent, working plan

Written before building. Step 0 says build nothing until you have answered this.

Read order: `/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md` → `agent-workspace/spec.md`
→ `roles-boundaries/spec.md` → `tasks-registry.md` entry 2. If this plan disagrees with v9, v9 wins.

---

## 1. What you decided, and what I found underneath it

**One identity file, not four.** The three judges are not this workspace's. v9 §3 counts them as
three of the twelve agents, each standalone. They leave.

**The judges get their own folders now — three of them, one judge each.** Not developed — moved,
bytes unchanged, left alone. Their own entries develop them.

**A `video-` prefix on everything this workspace owns.** OpenSpec uses `openspec-*`. Ontology uses
`ontology-*` (I checked: all three are `ontology-build-update`, `ontology-decision-making`,
`ontology-validation`). Commands too. **Fourteen skills carry it, not fifteen** —
`mental-model-refinement` is the mental model agent's skill, not the video editor's, and it leaves.
The mental model also moves: v9 §1 puts it at the workspace root as one of the four parts, not
buried under `methodology/`.

**Declare, amend, close become commands — not tools.** And there are **two** declare commands,
one per flow.

Why two, and why I am confident: I recovered the old `decide_declare` from
`openspec/tasks/TASK-015/decision-gate-original.ts:505`. It refused any declaration missing
`informed_by` and `domain_consulted` — the mental-model citations, lines 520-522. `standard-work-flow`
has no mental model in play and spawns no decision agent, so **it can never supply those two
fields.** One declare command would either break State B or force a fake citation. Two commands,
two shapes:

| | State A — editing | State B — standard |
|---|---|---|
| decision artifact from the Decision agent | yes | no |
| `informed_by`, `domain_consulted` | **required** | **absent** — nothing to cite |
| fields | 8 | 6 |

Same for the judges. State A's basis is the decision artifact; State B's basis is the declaration
itself (`standard-work-flow:34-57`). **So I will not delete the seven dead `decide_*`/`chore_*`
references — I will replace them with real commands.** My earlier plan said delete. That was wrong
in its conclusion, right about the finding.

**A judges skill.** One skill that tells the video editor which judge answers which question, and
how to hand it its basis. The wiring moves out of the identity and into this skill — which is
where v9 §5 says it belongs. I put it in the **existing `edit-validation`, grown**, rather than a
near-identical sibling — but that split is your call, flagged in §3.

---

## 2. The commands

All prefixed (§3). Nine in all.

| command | does | where its behaviour comes from |
|---|---|---|
| `…-declare` | State A. Writes the decision record: id, scope, scope_spec, goal, reason, informed_by, domain_consulted, path. | `decision-gate-original.ts:505` |
| `…-declare-standard` | State B. Same, minus the two model fields. | `standard-work-flow` |
| `…-amend` | Appends an amendment. **Amend, never re-declare.** | `standard-work-flow:29-32` |
| `…-close` | Records completion. **Only after the judges pass.** | `video-work-flow:95-98` |
| `…-probe` | The Python script, wrapped. | `tools/probe` |
| `…-edit` | The Python script, wrapped. | `tools/edit` |
| `…-validate` | The Python script, wrapped. | `tools/validate` |
| `…-scope-check` | The declared scope against the work log. | ported out of the Decision plugin |
| `…-checkpoint` | The 50% context point. **A written instruction, not the old token watcher.** | `chunk-delegation` Step 2.5 |

Three things I will carry across carefully, because the old code shows what the fields meant:

- **`scope_spec`** was machine-checkable: a list of tool + arg tokens that a work entry must match
  to count as inside scope (`decision-gate-original.ts:513-518`). Tools are gone, so it now names
  **commands**. Same job.
- **Close follows the pass, it does not precede it.** The old `decide_close` description says so in
  its own words (line 579-581). That is what you said too.
- **`scope_check` survives**, in the same file as the dead code, untouched — your 2026-09-29 ruling
  authorised removing `declaration_check` and nothing else.

---

## 3. The prefix — `video-`, on everything

**Owner ruling: every skill and every command carries the `video` prefix.** All 23 items: the 14
skills that stay, the 9 commands. No exceptions. This is what makes the workspace self-identifying,
the way `openspec-*` and `ontology-*` are.

This **overrides** `task.md`'s "do not restructure, rename, or merge the skills". That clause said
the conversion was "deliberate and finished" — true, and this entry does not reopen the conversion.
The override is of the *naming* only: no skill is merged, split, or dropped. Two skills do leave,
but not because of the prefix — one was never the video editor's to begin with. Recorded as an owner
override dated 2026-09-29.

**One naming call, so nothing reads twice:** where a name already begins with `video-`, the prefix
is already there and I do not double it. So `video-editing` stays `video-editing`, not
`video-video-editing`. Every other skill gains it.

### The rule, stated once, so nothing slips

**Every skill and every command in this workspace begins with `video-`. No exceptions. 16 skills,
9 commands, 25 files.** The 14 existing skills, the 2 tool skills, the 9 commands. If a name I have
written above does not start `video-`, it is a mistake, not an exception.

**Checked, not assumed — step 14:**

```
ls .opencode/skills/   | grep -v '^video-'   # must print nothing
ls .opencode/commands/ | grep -v '^video-'   # must print nothing
```

Two commands, both must come back empty. A single unprefixed file means the workspace cannot be
identified by its own contents, which is the whole point of the prefix.

### Skills — 14 after the prefix, plus 2 tool skills = 16

| was | now |
|---|---|
| `video-editing` | `video-editing` (already prefixed) |
| `video-work-flow` | `video-work-flow` (already prefixed) |
| `standard-work-flow` | `video-standard-work-flow` |
| `editing-vocabulary` | `video-editing-vocabulary` |
| `edit-artifacts` | `video-edit-artifacts` |
| `edit-validation` | `video-edit-validation` |
| `route-file` | `video-route-file` |
| `framework-principles` | `video-framework-principles` |
| `entry-file` | `video-entry-file` |
| `scope-check` | `video-scope-check` |
| `error-escalation` | `video-error-escalation` |
| `chunk-delegation` | `video-chunk-delegation` |
| `pdf-ocr` | `video-pdf-ocr` |
| `web-fetching` | `video-web-fetching` |

**`mental-model-refinement` is not on this list and does not get a prefix — it leaves.** You told
the Architect it is not the video editor's skill: it is for the **mental model agent**, whose whole
job is working on mental models across workspaces. It is **not a handoff** — a handoff would be the
video editor contacting another agent, which v9:66 forbids. It is simply the wrong agent's skill.
It goes to `agentic-frameworks/mental-model-agent/.opencode/skills/`, beside that workspace's
existing `mental-model-gates`. Bytes unchanged.

That is why the count is **14, not the 15** `task.md` states. It is the one place this plan departs
from the task's number, it is your ruling that causes it, and it is recorded rather than absorbed.

The `name:` in the frontmatter changes with the folder, and every skill that names another skill
changes that name too — otherwise the renamed skills point at names that no longer exist, which is
the dead-pointer fault already found once in this workspace. **The sweep in step 13 covers this:**
it searches the old names and expects zero hits.

### Tool skills — 2 more, from the tool documentation

**Your answer: the tool documentation becomes tool skills.** A tool skill is a skill that documents
how to use one particular tool. So the loose files under `methodology/tool-skill/` stop being loose
files and become skills in this workspace, like everything else.

| source | becomes | what is in it |
|---|---|---|
| `methodology/tool-skill/ffmpeg/` (4 files) | `video-ffmpeg` | **the operation→reference map for ffmpeg**, then awesome-ffmpeg, ffmpeg-wiki, official-docs, man-pages |
| `methodology/tool-skill/remotion/` (3 files) | `video-remotion` | **the operation→reference map for Remotion**, then repo-examples, official-docs, api-reference |

**`index.md` is the most useful file in the folder, not the least.** I nearly wrote it off. It is
not a list of documents — it is a **routing map**: *"you need to cut a clip, or concatenate, or
encode, or render a composition → here is the exact reference and the exact section that answers
it"* (its table, lines 16-29). Without it the agent has four ffmpeg documents and no way to know
which one to open, and would guess — which is the one thing the folder exists to stop.

**So it goes at the front of the two skills, split by tool**, and the seven reference files ride
behind it. It is not a third skill and it is not discarded. The "one thing I did not decide for
you" note from before is now settled by reading it.

**This settles the question I had left open.** I had been asking whether the engine should install
the framework documents as separate files. It should not — **they become skills.** So the engine's
payload is just the four things in v9: identity, skills, commands, mental model, plus the empty
data workspace. No loose documents, no fifth thing. One rule, and the engine does not need to
know the difference between a "skill" and a "document".

**16 skills in all** — 14, plus these 2.

### Commands — 9, all new

`video-declare` · `video-declare-standard` · `video-amend` · `video-close` · `video-probe` ·
`video-edit` · `video-validate` · `video-scope-check` · `video-checkpoint`

### The judges skill — deliberately thin

You were clear about this, and my earlier draft had it wrong. **This skill does not tell the
judges how to judge.** It does not say what to check, what to look for, or which judge answers
which question. The judges already know how to judge. Telling them how is the video agent doing
their job for them, which is not its work.

**All it does, in short:**

1. When the work is finished, take it to the three judges.
2. Give each one **two things: the declaration, and the work.**
3. Tell them to judge it. **Nothing else.**

**"The declaration"** is what the video agent decided it would do. **"The work"** is what it then
did. Those two, and no more.

Not every tool call. Not every file. Not a summary you wrote of the work — the work itself, as it
was done. **If handing it over starts needing a paragraph of explanation, the video agent is doing
the judges' job and the skill has gone wrong.**

I had written a three-row table of what each judge answers. **That table is being removed.** It was
me deciding things that are not mine, and it put judging instructions in the video agent's mouth.
The three flow skills already have their own judge tables — those stay, they are the flow's own
text, and this is a different thing.

### Conformance check against v9

I read the plan back against `agentic-framework-plan-v9.md` line by line, and corrected two things.

**v9 §1 — the four parts, and where the mental model goes.** v9:5-10 says the workspace holds four
things: the engine, the instructions, the mental model, the data workspace. It names no directory,
but it makes them **peers** — the model is one of the workspace's four parts, not a document buried
inside a fifth. The realized configuration, the one you showed me, is:

```
<workspace>/mental-models/<agent>/          ← mirror, at the workspace root
~/.config/opencode/mental-models/<agent>/   ← global, what the engine installs
```

So **the model does not belong at `methodology/intent/mental-model/`.** `methodology/` is not one
of the four parts; it is a fifth thing, and the model is buried inside it. It moves to
`mental-models/video-editing/` at the workspace root, and the engine installs it to
`~/.config/opencode/mental-models/video-editing/`.

**This supersedes "never moved" — on location only.** The freeze was about the model's *content*,
and the content is untouched: the same 8 files, byte for byte. Moving a frozen artifact to the
place its own specification says it goes is not editing it. I will not read it, and I will not
change a byte.

**v9 §3 — which agents have a mental model.** v9:26-36 lists video editing among the 7. It is not
one of the 5 without (v9:38-42), and the judges are in that 5. So this workspace **keeps** its
model and the judge folders are **correctly model-less**. Nothing to change.

**v9 §4 and §5 — who may read a mental model, and who may be linked.** "Nobody reads their own"
(v9:48). Two things follow, and the second is the one I got wrong last time:

- **The identity does not point at the model** — confirmed, good.
- **`mental-model-refinement` is not a handoff and not a link — it is the wrong agent's skill.** I
  had it as a v9:66 near-miss. It is not a miss at all; it is a **misplaced skill**. The mental
  model agent is the agent that works on mental models, so the skill that teaches refining one is
  its skill, sitting in its workspace. That is a move, not a rewrite. See §3.
- **`video-editing` names `methodology/intent/mental-model`.** This is the one genuine v9 §4
  question left: the edit plan asks the editor to record which mental-model pattern informed each
  decision. The Decision agent reads the model and hands back a decision artifact; whether the
  editor may repeat those citations, or must cite the **artifact** instead, is a real question and
  **step 15 checks it** rather than me deciding it now.

**One thing I am reporting and not fixing.** The model carries **87 hits** for `judge`,
`decision agent`, `CBR`, `spawn`, `consult`. I read the surrounding lines: they are **build
history** — "TASK-006 moved the 27 patterns to CBR", "all three judges passed". A record of how the
model was made, not instructions to the agent. But v9:66 says the model is thinking only, and a
build diary is arguably outside that. **I am not touching it** — reshaping the model you froze to
suit my reading of a clause is not mine to do. Reported. If you want it brought to the letter of
v9:66, that is a separate entry with a different owner.

---

## 4. Your three answers

**Q1 — prefix everywhere. ANSWERED.** Recorded above.

**Q2 — three folders, one judge each. ANSWERED.**

```
agentic-frameworks/judge-traceability/.opencode/agent/judge-traceability.md
agentic-frameworks/judge-cognitive-content/.opencode/agent/judge-cognitive-content.md
agentic-frameworks/judge-domain-relevance/.opencode/agent/judge-domain-relevance.md
```

Bytes unchanged, nothing developed, nothing added. Their own entries develop them.

**Q3 — the one-open lock stays. ANSWERED, and it is the load-bearing rule of this whole entry.**

> If one declares, they cannot declare again. They can only **amend**, or **close** — and close
> only after the judges pass their judgements.

So `video-declare` is a **gate**, not a note:

- `video-declare` while one is open → **refused.** One open declaration at a time.
- `video-amend` → the only way to widen the work. Appends to the amendment trail; the declaration
  keeps its identity.
- `video-close` → **refused unless all three judges have returned PASS.** Three verdicts, in the
  record, before it will close.

The old code had the shape and I am not rebuilding the rest of it. The narrow line I will not cross
past your ruling: the old plugin also **blocked every edit-capable tool call** until you declared
(`decision-gate-original.ts:943-955`), and made code move the agent between states. The lock you
asked for governs the four declaration commands only. `video-probe`, `video-edit`, `video-validate`
and `video-checkpoint` are not gated by an open declaration. **If you want the wider block too,
say so and I will treat that as a further ruling — I will not assume it.**

## 5. The steps

Nothing is marked done. Nothing is built before §4 is answered — **§4 is now answered, so building
may begin.**

**1 — Delete `declaration_check`.** The function, its registration, and the "ruling 17" comment
above it. The `declaration-check` skill. No replacement. **`scope_check` in the same file is not
touched.** Check: the name is gone project-wide; `scope_check` is byte-identical.

**2 — Move the judges out**, to the three folders in §4. Bytes unchanged, nothing developed.
Check: `.opencode/agent/` holds one file; each judge folder holds one file; the three are
byte-identical to what they were.

**3 — Move out the nine skills** that are not this agent's:
- the six `openspec-*` → the Architect's entry
- `brain-precedence` + `decision-consultation` → the Decision agent's entry
- **`mental-model-refinement` → `agentic-frameworks/mental-model-agent/.opencode/skills/`**, which
  already exists and already holds `mental-model-gates`

**Not rewritten** — bytes unchanged. Where the first eight go is their owners' business; the ninth
has a named destination because you named it. Check: 14 remain; `mental-model-refinement` is
byte-identical in its new home.

**4 — Apply the prefix to the 14 skills** (§3 table). Folder name, `name:` in the frontmatter, and
every cross-reference between skills. Check: all 14 start `video-`, no skill names a tool, and no
skill names another skill that does not exist.

**5 — Move the mental model to where v9 puts it.** `methodology/intent/mental-model/` →
**`mental-models/video-editing/`**, at the workspace root, one of the four parts. The engine will
install it to `~/.config/opencode/mental-models/video-editing/`. **Content byte-identical: 8 files,
never read, never edited.** Check: the old path is gone, the new path holds the same 8 files with
the same checksums, and nothing else was moved with it.

**6 — Rewrite the identity.** Three changes, each traceable:
- names no other agent (v9:64) — it currently does, about 25 times
- no junior, no senior (your ruling) — it says "junior editor" in four places
- names no tool (v9:66) — the tool section goes, wiring moves to skills

Both copies get the same bytes, per TASK-020 §14.

**7 — Fix the paths.** 43 point at `/home/lordwhitefire/video-editing-methodology-framework/`,
which does not exist. Two more point at `cbr-error-learning.md`, which is genuinely gone — I will
**report** that, not invent the file. The model references change too, because the model moved in
step 5. Fixing a prefix is only half the job: an engine that installs this agent into a project
cannot ship paths pointing back at the mirror, so the paths get settled together with the engine in
step 11. Check: every path resolves, listed.

**8 — Build the four declaration commands.** The lock from Q3 is the core of this step:
`video-declare` refuses a second declare · `video-amend` appends · `video-close` refuses without
three PASSes. **Hand-run, not just written:** declare, then try to declare again and be refused;
amend, then declare again and still be refused; try to close with two verdicts and be refused; add
the third, still be refused if any is FAIL; all three PASS, then it closes.

**9 — Build the five working commands** — `video-probe`, `video-edit`, `video-validate`,
`video-scope-check`, `video-checkpoint`. Each runs and answers, PASS and FAIL both, on real input.

**10 — Build the skills that teach the commands, plus the 2 tool skills.** Three parts:

- **Every command gets a skill** saying how to use it.
- **`video-edit-validation`** — the thin judges hand-off skill (§3). When the work is done, hand
  the judges **the declaration and the work**, tell them to judge it, nothing more.
- **`video-ffmpeg` and `video-remotion`** — the two tool skills. **The operation→reference map
  goes first in each**, then the reference files behind it. This is the part that stops the agent
  guessing which of four ffmpeg documents answers its question.

Check: the judges skill is short and contains **no judging instructions**; each tool skill opens
with its map; every command has a skill; all 16 start `video-`.

**11 — Build the engine.** Same shape as `ontology/program/` — the one that passed its entry.
`bin/`, `lib/master.mjs`, `build-master.mjs`, version in `package.json`, never hand-edited. It
writes the identity, the prefixed skills, the prefixed commands, the mental model, and creates
**one empty data workspace**. Nothing else.

**Open, for step 11:** the skills point at framework documents — `methodology/framework/*`,
`methodology/tool-skill/*`, `openspec/working-procedures/*`. None of those is one of v9's four
things. Either the engine installs them, or the installed agent points back at the mirror, and
v9 §2 says the live one is not trapped in one folder. **My recommendation: the engine installs
exactly the documents the skills name** — not the 291-file knowledge base, not the ontology.
**Still unanswered — tell me if that is wrong.**

**12 — Delete the dead weight.** `node_modules/`, `.opencode/node_modules/` (66 MB), the two
`package.json` files, `plugins/checkpoint-50.ts`, and `tools/` once its scripts are in the payload.

**13 — README.** Install, run, what each part is, what each command does, the sharp edges.

**14 — The sweep.** Four things, each searched on its own:

- every removed name — `declaration_check`, `declaration-check`, the six `openspec-*`, the two
  Decision skills, `mental-model-refinement` — across the identity, all skills, the commands, the
  README, the engine and the docs together
- each of the **15 pre-prefix skill names**, expecting zero hits
- the old `methodology/tool-skill/` path, which the two tool skills replaced
- the old `methodology/intent/mental-model/` path, which step 5 emptied

Then the prefix check from §3, which must print nothing:

```
ls .opencode/skills/   | grep -v '^video-'
ls .opencode/commands/ | grep -v '^video-'
```

Results as a table, **including the hits I left alone** — the frozen mental model, and TASK-021's
own files, which name the deleted things because they describe the deletion.

**15 — Build it twice into two fresh folders and diff them.** This is the check that matters. The
two worst bugs in TASK-020 — one that deleted 22 live model files, one whose 1 KB read window
could never see a marker — were both found this way and neither by reading the code. Re-running
over your own output is not this check.

**16 — Check the skills against v9 §4 and §5 one more time, after the renames.** Two things:
- does any skill tell the video agent to read its **own** mental model, or send it to the
  mental-model agent? After step 3 the answer should be no — but `video-editing` still names the
  model, so check it.
- the edit plan's provenance field: does the editor cite **the Decision agent's artifact**, or does
  it go and read the model? v9:48 says the editor never reads its own model.

This is a **check, not a rewrite.** If a skill fails, the finding goes in the report and the fix is
your call.

**17 — The report**, with my own mistakes in it. TASK-020's most useful paragraph is the two
destructive bugs it wrote down. Same here.

---

## 6. What I am not doing

| | why |
|---|---|
| **Reading or editing the mental model** | content frozen. **Never read, never edited.** It does move — to `mental-models/video-editing/`, because v9 §1 puts it at the workspace root as one of the four parts. Moving is not editing, and the 8 files stay byte-identical. |
| **Wiring this agent to read its own model** | v9:48. Shipping it and reading it are opposite acts. |
| **Moving the nine skills** | eight go to their owners' entries; `mental-model-refinement` goes to the mental-model agent's, which you named. Bytes unchanged either way. |
| **Deciding the judges-skill split myself** | whether the judges live in the grown `video-edit-validation` or in a skill of their own is a design call, not a mechanical one. Flagged in §3; your answer, not mine. |
| **Touching `decision/plugins/decision-gate.ts` beyond the one removal** | one authorised exception, 2026-09-29. |
| **Fixing the `openspec-*` split** | real — the global copies differ by one line of frontmatter in all six. Reported, not fixed. |
| **Creating `cbr-error-learning.md`** | genuinely missing. Report it. |
| **Rebuilding the token watcher** | retired 2026-09-28. Its knowledge is in `chunk-delegation` Step 2.5. |
| **Touching `.saa/` and `openspec/`** | another agent's machinery and the Architect's data, sitting in this mirror. |
| **Ticking the registry** | not asked. |

---

## 7. State

Everything you have told me is now in the plan:

- `video-` prefix on **every** skill and command — 16 skills, 9 commands, 25 files, with a check
  that fails if one is unprefixed
- three judge folders, one judge each
- the one-open lock: declare → amend or close only, close only after three PASSes
- `mental-model-refinement` leaves for the mental-model agent
- the mental model moves to `mental-models/video-editing/`
- the tool documentation becomes two tool skills, `video-ffmpeg` and `video-remotion`, each opening
  with the operation→reference map
- the judges skill is thin: hand over **the declaration and the work**, tell them to judge it. No
  judging instructions.

**Nothing is left open that blocks steps 1-11.** Step 0 stays open until you say the plan is right.

Nothing outside this folder has been changed.
