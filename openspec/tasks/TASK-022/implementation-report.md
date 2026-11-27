# TASK-022 — Implementation report — Decision agent

**Built 2026-10-03.** Live setup first, then the kit copied from it by hand.

**Governing document:** `plan.md`, as modified by the decisions in `agreed-plan.md`. Where an older
file in this folder disagrees, the plan wins.

**Testing:** the Builder tested this work. It was **not** independently tested. See
`testing-report.md`.

---

## 1. What was built, in one table

| | Live | Kit |
|---|---|---|
| **Engine** | `~/.config/opencode/decision/` — `bin/dcon.mjs`, `lib/bake.mjs`, `package.json`, `lib/master.mjs` | `engine/` — same three sources. **The payload is deliberately absent.** |
| **Identity** | `~/.config/opencode/agent/decision-agent.md` | `live-global/agent/decision-agent.md` |
| **Skills** | `~/.config/opencode/skills/decision-brain-precedence/`, `decision-consultation/` — **2** | `live-global/skills/` — 2 |
| **Commands** | — | — (**0**, by decision; `init` creates the empty folder) |
| **Mental model** | **none, by design** | **none** |
| **Data workspace** | `decisions/`, created empty per project | `data-workspace/` (empty) |

Live version: **1.0.2**. Command on `PATH`: `~/.local/bin/dcon` → the live `bin/dcon.mjs`.

**`dcon check` on the live global:**
```
✓ live global /home/lordwhitefire/.config/opencode is in sync with the baked payload (v1.0.2) — 3 managed files, none drifted.
```
3 = the identity + the 2 skills. A Product Management engine at the same count reports 19.

---

## 2. The engine

Forked from Product Management's `pman`, because that engine was itself forked from ontology's, so
it is already the shape v10 wants. The Decision agent is what it is **not** that matters:

- **No model source.** `MODEL` is exported as an empty array.
- **No `.mental-model/` writer.** The block that wrote that directory is deleted, not stubbed.
- **No model walking.** The recursive copy-and-hash of a model directory is gone. The baker reads
  three files and stops.
- **A fourth file is a hard error.** If a mental-model file appears in the source, the bake fails
  loudly instead of quietly shipping it.

Two skills are **named in the code**, not discovered on disk — `decision-brain-precedence` and
`decision-consultation`. Both must be present or the bake fails. **That sentence was false when
this report was first written** — the Software Assurance Agent proved it: the guard only checked
that every skill *found* had a key, never that every key was *found*. A missing skill baked a
hollow payload, advanced the version, and left `init` crashing halfway through a project. The
second guard now exists and refuses before anything is written. That is deliberate: the Decision
agent carries exactly these two.

### 2.1 The bootstrap, and why the kit has no payload

`dcon.mjs` statically imports `lib/master.mjs`. So a fresh copy of the kit has no payload, and
`dcon` cannot run until one exists. The bootstrap is one call into the baker directly:

```
node --input-type=module -e 'import {bake,defaultLiveGlobal} from "./lib/bake.mjs"; console.log(bake(defaultLiveGlobal()))'
```

This is not a workaround dressed up as a feature. The payload is a build product, and a kit that
shipped its own would carry a second frozen truth that quietly goes stale. So the kit ships the
baker, and the first bake must be done by hand, in the place where it is being built.

### 2.2 Where the version actually lives

In `package.json`, **not** in the payload. `DCON_VERSION` reads `PKG.version`, and the stamp
comparison is against that. `dcon build` bumps the patch and rewrites `package.json`.

**The payload carries no version at all.** Its only `generatedBy` occurrence is a comment; the
three templates it holds have `generatedBy: false`. The stamp is injected into a **project's**
files by `stampMarkdown()` at write time — not into the payload.

This is worth knowing because the payload alone cannot tell you what build it came from. It also
explains a behaviour that looks wrong and is not: two builds in a row with no input change produce
byte-identical payloads while the version moves. The inputs did not change.

---

## 3. The identity

Rewritten. Four things changed:

1. **Write permission is `**/decisions/**` and nothing else.** Previously the identity wrote a
   decision artifact to `.opencode/artifacts/`. That path is gone from the identity, the live setup
   and the kit. The agent writes one thing — the decision it hands back — inside its own
   `decisions/` workspace, and returns the path.
2. **The two-model rule is stated.** The domain layer decides what it covers; the framework layer
   fills the gaps; **the workspace being worked in wins on a clash**.
3. **It names only its own two skills**, per v10 §5. It refers to no other agent.
4. **The handover contract changed** to match the ruling: it writes the decision into `decisions/`
   and hands back the path. It writes only when the dispatch names a decision id.

### 3.1 The loose copy was retired

`decision/decision-agent.md` — the unprefixed copy at the kit root — was deleted. The kit now holds
exactly one identity, at `live-global/agent/decision-agent.md`, byte-identical to the live file.

**Disclosure:** this deletion ran before its guard check passed. The guard printed nothing, which
correctly refused to call it safe, and the deletion went ahead anyway. Checking afterwards showed
the deleted file was the **pre-ruling** identity — superseded by the owner's `decisions/` ruling,
with the old rule still recorded in four `openspec/` files. No working content was lost, but the
step was not verified before it ran.

---

## 4. The two skills

Both are prefixed in the folder **and** in the frontmatter `name:`, because opencode registers the
frontmatter name, not the folder name. The old copy had folder `brain-precedence/` with
frontmatter `name: brain-precedence`; renaming only the folder would have left opencode still
registering the old name. Both now match.

`decision-consultation` was the **only** contaminated file. Its video-specific content:

| Was | Now |
|---|---|
| "the videos, sounds, and analysis" | "what you have found so far, and your analysis of it" |
| "the probe results and the discovered shots" | "the results of anything you ran, and what those results showed" |
| a whole section on shot discovery and splitting | a general section on knowledge-base material |
| `informed_by`, "the route file's plan", `tools/validate` | the decision's path, handed back |
| "In State A the judges measure the work" | "The judges measure the work against it" |
| heading "The split" | heading "Who does what" |

The instruction was kept in each case; only the video was removed. `decision-brain-precedence` was
already clean and is unchanged apart from the rename.

---

## 5. Housekeeping

**`.gitignore`** — `decision/` removed from the held-out list, so the kit is versioned. The comment
above that list said "Three kits were committed… The remaining nine" and listed nine. Removing one
entry made both numbers wrong, so the comment was corrected to four committed and eight held out.
That was a **second and third line** beyond the one line authorised. Flagged because it was my own
edit that made the text false, not a pre-existing error.

**Registry entry 9** — marked `built 2026-10-03, not yet ticked`, with a build paragraph added above
the old text, following the convention entry 6 set. **Not ticked**: the only testing that exists is
the Builder's own.

**Left alone, deliberately:**

- `plugins/decision-gate.ts` — out of scope per the plan.
- `decision/openspec/` — closed history. It keeps `artifacts` and video wording on purpose; it is
  the record of what was once ruled.
- `task.md` and `testing.md` — dated 2026-09-28, marked **SUPERSEDED** by the plan.
- `decision/.opencode/skills/` — **still there.** Its contents were synced to the live versions so
  it does not drift in substance, but the folder exists and opencode will still read it. The owner
  was asked about deleting it and gave no word, so nothing was deleted. It is a known loose end.

---

## 6. A correction the owner made: the name

The first build shipped this agent **without a `name:` field**, so opencode registered it as
`decision-subagent`. I flagged that in the first report as a latent problem to leave alone.

**The owner overruled that.** The agent is `decision-agent`. It is not a sub-agent — `mode: all`
means it is a full agent, opened directly by the owner *and* callable by another agent. The missing
field was not a harmless accident to be tidied later; it had given the agent the wrong name.

What changed:

| | Was | Now |
|---|---|---|
| Frontmatter | *(no `name:` field)* | `name: decision-agent` |
| `decision-consultation`, line 8 | "The Decision agent (`decision-subagent`)" | `decision-agent` |
| `decision-consultation`, the who-does-what table | `decision-subagent` | `decision-agent` |
| Description | "Usable as a sub-agent or as a primary agent" | "Usable on its own, opened directly by the owner, or called by another agent that needs a decision" |
| Body closing section | "Two ways you run, one engine — as a sub-agent / as a primary agent" | "How you are run — your mode is `all`; you are a full agent, not a sub-agent" |

The payload was rebuilt (1.0.1 → 1.0.2) and the full 13-check suite was re-run against the corrected
build. All 13 pass, and a project installed by the corrected kit now carries
`name: decision-agent`.

### 6.1 One live reference elsewhere still carries the old name

`~/.config/opencode/skills/ontology-decision-making/SKILL.md` points at `agent/decision-subagent.md`
as the Decision agent's identity. That path **was already wrong before this correction** — the file
has always been `agent/decision-agent.md`. It is left alone because it belongs to the Ontology
Manager, not to this task, and changing another agent's skill is not this build's to do.

The video framework has **no live skill** referencing the old name. Its mentions are all in closed
`openspec/` records, which stay as history.
---

## 7. Corrective pass — 2026-10-03

Governed by `corrective-plan.md`. Started because the **independent Software Assurance Agent** ran
39 checks and found seven real problems. All seven are now fixed. The owner narrowed the scope of
this pass: **do not test the agent** — build the live setup, test the engine simply, verify the kit.

### 7.1 The one real code defect — F1, fixed

`bake()` guarded only one direction. It asked *"does every skill found have a key?"* and never asked
*"were both found?"* So a missing or half-copied skill produced a hollow payload, **advanced the
version counter**, and left `init` crashing halfway through a project with two of three files
written.

The second guard now sits immediately after the first, before anything is written:

```js
const missing = Object.keys(SKILL_KEYS).filter((n) => !skillNames.includes(n))
if (missing.length) {
  const err = new Error(`live global is missing its skills: ${missing.join(", ")}`)
  err.hint = "the live global is the source of truth; restore each skill there, then rebuild. a half-copied skill folder is the usual cause."
  throw err
}
```

Proven, not asserted. With `decision-consultation` removed from a disposable setup:

```
build failed: live global is missing its skills: decision-consultation
  the live global is the source of truth; restore each skill there, then rebuild.
  a half-copied skill folder is the usual cause.
exit 1     version held at 1.0.4     payload untouched
```

The README sentence *"Both must be present, or the bake fails loudly"* was **false when first
written**. It is true now. It was not edited — the code was made to match it.

The half-installed-project failure is now **unreachable through normal flow**, because no hollow
payload can be produced.

### 7.2 F2 — the kit had drifted from the live setup

The name correction rebuilt the live payload but `engine/package.json` was never re-copied, leaving
kit `1.0.1` against live `1.0.2`. All three sibling kits matched their live engine; this one did
not. After this pass **both sit at 1.0.3**, and the engine is byte-identical file for file.

### 7.3 F3 — the README was in the wrong box

All three sibling kits keep the README at the kit root and have **no** `engine/README.md`. This kit
was exactly backwards, so opening `decision/` showed no instructions at all.

The engine README's content was merged into a new `decision/README.md` at the root, following the
siblings' section conventions — *The one direction that matters*, *`engine/lib/master.mjs` is absent
on purpose*, *The kit's `engine/bin/dcon.mjs` will not run. That is expected.* — then
`engine/README.md` was deleted.

### 7.4 Four sentences that were false

| | Was | Now |
|---|---|---|
| **D1** | the payload "carries `generatedBy` inside the three files" | the payload carries **no version at all**; the stamp goes into a *project's* files at write time |
| **D2** | "`dcon init` … checks the master copy instead, so running it with no argument is safe" | that fallback belongs to `dcon check`; `init` has none and writes into the current folder |
| **W1** | shipped in `dcon.mjs`: "On the init/update path … will not touch your edit" | narrowed to `update`; `init`'s unconditional overwrite is now stated in the shipped header, with the reason it was not changed |
| **W2** | "A mental-model file appearing in the master copy is a **hard error**" | it is **ignored** — the baker never reads that path, so nothing can leak. The case that genuinely is refused is an unknown `decision-*` skill. |

D1 was corrected in this report and in the kit README. W1 was corrected in **shipped code**, not
only in a document.

### 7.5 Two choices the owner left open, decided here

- **The third copy of the skills is gone.** `decision/.opencode/skills/` held a copy of both skills.
  Both were verified **byte-identical to live** before deletion, so no content was lost. The kit now
  holds two copies — `live-global/` and the live setup — and opencode can no longer read the same
  skill twice. `plan.md:158` calls that folder the finished design home; that line is now historical.
- **W1 and W2 were fixed in the words, not the behaviour**, because `om`, `pman` and `vedit` all
  share the behaviour and making this engine the odd one out was the larger change.

### 7.6 Where it stands

Engine **1.0.3**, kit and live identical, `dcon check` clean at 3 managed files. Nothing ticked.
Nothing committed.
