# Deletion report — the video framework's own `decision-subagent.md`

**Task:** `openspec/tasks/TASK-019/delete-video-decision-agent-task.md`
**Plan of record:** `/home/lordwhitefire/Downloads/documentation-framework-review.md` §4.2, §4.3, §8, §9 (rulings 5, 7, 8, 10)
**Date:** 2026-09-27
**Scope:** one file deleted, one spec amended. Nothing else written. Separate from `report.md` (the frontmatter work).

---

## 1. Result

| | |
|---|---|
| **Deleted** | `video-editing-methodology-framework/.opencode/agent/decision-subagent.md` — 201 lines, 11,444 bytes, md5 `97c55623d53c6c7a55efba8e737bea26` |
| **Global agent** | `/home/lordwhitefire/.config/opencode/agent/decision-subagent.md` — **untouched**, verified byte-identical before and after: 113 lines, 6,388 bytes, md5 `44e349d5b91923b328a3f750e57ca80b` |
| **Amended** | `openspec/specs/roles-boundaries/spec.md` — the mirror discipline, §"Amendment, 2026-09-27" under Requirement: Every agent is mirrored byte-identically |
| **Remaining in that folder** | `judge-cognitive-content.md`, `judge-domain-relevance.md`, `judge-traceability.md`, `video-editing-agent.md` |

The directory now holds the three judges and the video agent. There is no Decision agent in the video framework.

**Not recoverable from git** — `agentic-frameworks/` is not a git work tree. A byte-identical safety copy of the deleted file is at
`/tmp/opencode/deleted-video-decision-subagent/decision-subagent.md` (md5 `97c55623…`, verified matching the pre-delete hash before the file was removed).

---

## 2. The evidence that the video agent still reaches its adviser

This is the finding that made the deletion safe, so here it is as execution rather than assertion.

The video agent spawns by **type name**, never by path. The gate's resolver walks four candidates in order and takes the first that exists. I replayed `decision-gate.ts:418-444` verbatim against the video framework root after the deletion:

```
  cand 1 missing  /home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/.opencode/agent/decision-subagent.md
  cand 2 missing  /home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/.opencode/agents/decision-subagent.md
  cand 3 missing  /home/lordwhitefire/video-editing-methodology-framework/.opencode/agent/decision-subagent.md
  cand 4 EXISTS   /home/lordwhitefire/.config/opencode/agent/decision-subagent.md
         -> RESOLVES HERE
```

Candidate 1 is the file I deleted. Candidate 2 (plural `agents/`) never existed. Candidate 3 is the stale `FRAMEWORK_ROOT` and does not exist either. Resolution therefore lands on the global engine, which is exactly the intended end state under ruling 5 — one generic consultant, not one per workspace.

**Nothing needed repointing.** No live spawn instruction, handoff, or skill names a path to the deleted file. The video agent's call sites (`video-editing-agent.md:88` consult, `:119` resume) name the type `decision-subagent` and are correct as written.

### 2.1 The classification flip — real, confirmed, and deliberately not "fixed"

Removing the file does change how the gate classifies the Decision agent. Measured both ways through the gate's own `readPermissionProfile` logic:

```
  BEFORE (video copy)  edit="deny" write="allow" aw="true"
                      gate:435 carve-out=HIT   ->  editCapable=false
  AFTER  (global)     edit=""  write=""  aw=undefined
                      gate:435 carve-out=miss  ->  editCapable=true
```

Two independent reasons, both confirmed:

- The video copy carried the literal string `artifact_writer: true` inside its frontmatter **description** and a scalar `edit: deny`, which hit the carve-out at `decision-gate.ts:435` → not edit-capable.
- The global agent's `edit:` is a **nested map** (deny `*`, allow `.opencode/artifacts/**`). The scalar regex `^([a-z_]+):\s*(.*)$` captures it as the empty string, so `perm["edit"]` is `""`, `deniesEditAndWrite` is false, and the gate returns **edit-capable** → the D7 spawn gate applies.

Per ruling 5 and ruling 10, the marker and the Decision agent being spawn-gated are the retired coupling. **I added no marker to the global agent and changed no permission.** Preserving the marker would have kept retired mechanics alive in a live file.

---

## 3. The five stale documents — named, not touched

Each of these describes an agent the plan no longer has. Per instruction: **file and line, changed nothing.**

### 3.1 `.opencode/agent/video-editing-agent.md`
Calls the adviser a *senior* who owns the method, and makes the junior a non-reasoner.

| Line | What it says |
|---|---|
| 10 | hands the package "to the **decision sub-agent**" |
| 20 | "hand it to the **decision sub-agent**, execute the returned…" |
| 22 | "**The decision sub-agent (the senior):** does the thinking — you hand it the whole…" |
| 33 | knowledge of how the gate works "belongs to the **decision sub-agent**" |
| 53 | before dispatching "to the **decision sub-agent**" |
| 78 | each discovery/labeling decision "is consulted through the **decision sub-agent**" |
| 85 | "**Job 2 — Hand the package to the decision sub-agent** and execute" |
| 86 | "The sub-agent is the **methodology-decider**; you are not." |
| 88 | consult: "**resume the decision sub-agent** (`decision-subagent`)" |
| 91 | "It **decides the methodology**" |
| 119 | "**resume the same decision sub-agent session**" |
| 155 | "**decision sub-agent's** directive, you do **not** silently override it" |
| 163 | "that is the **decision sub-agent's** job" — the junior does not reason about the edit |

Lines 86, 91 and 163 are the load-bearing conflict: the global consultant *consults a mental model and hands the decision back*; this file casts it as the agent that decides methodology and is obeyed.

### 3.2 `.opencode/skills/video-editing/SKILL.md`

| Line | What it says |
|---|---|
| 53 | "hand it to the **decision sub-agent**, who **decides the methodology**; you execute it" |
| 61 | consult: hand the whole package to the decision sub-agent |
| 63 | "**decides the methodology** (what to change, where, how much, when to stop)" |
| 64 | craft judgment "consulted from the **read-only decision sub-agent**" — calls it *read-only*, which the global agent is not |
| 94 | "**decision sub-agent is the only reader**" (of the brain) |
| 97, 106 | spawn the decision sub-agent with the whole package |
| 138 | workflow: `probe → … → consult decision sub-agent → declare → …` |
| 146, 152, 175, 188, 223, 281 | judgment, the declaration question, and mental-model/ontology input all routed through it |

### 3.3 `openspec/specs/agent/decision-subagent/spec.md`
A live spec for a deleted agent — every requirement is written against the senior editor.

| Line | What it says |
|---|---|
| 5 | "the **read-only reasoner** the video editing agent…" |
| 14 | Requirement: "Decision sub-agent is a **read-only reasoner**" |
| 23, 28 | scenarios scoped to "**the video editing agent**" spawning it |
| 33 | Requirement: it scouts the current workspace for a brain |
| 56 | navigates the declared domain brain, framework brain as fallback |
| 75 | Requirement: it returns **decision documents** |
| 84 | the video editing agent asks a craft question |
| 108, 125 | requirements on the decision document's `Domain consulted` evidence |

### 3.4 `openspec/working-procedures/decision-subagent.md`

| Line | What it says |
|---|---|
| 6 | "consults for the methodology, and the **only reader of the brain**" |
| 7 | "The methodology … **is decided against**" it |
| 13 | `Agent file: /home/lordwhitefire/video-editing-methodology-framework/.opencode/agent/decision-subagent.md` — **an absolute path that was already stale** (pre-dates the move under `agentic-frameworks/`) and now names a deleted file |
| 36 | craft dispatch: "**decide the methodology** for one edit" |
| 70, 78 | owns "the methodology"; "**Decision / methodology** — what the edit should be" |

### 3.5 `methodology/framework/artifacts.md` and `methodology/framework/skeleton.md`
These define the **decision-document shape**, and the shape still carries the judge handoff the plan retired.

- `artifacts.md:125` — "**informed by (brain element — cited for the judge)**"; `:127` "**this is the judge's basis**"; `:134-137` judge verdicts embedded in the document; `:148` "**the judge's basis**"; `:151,158` the comparison check and judges compare against it.
- `skeleton.md:129` "**the judges' mental-model evaluation**"; `:193-196` what is judged and the evaluation step that must pass; `:210` `decide_compare` "is **not** the work evaluation and **not** a substitute for the judges"; `:214-222` all three judges must agree, the user is called only on disagreement.

The general consultant writes a plain artifact and carries no such sections. Per instruction I did not add them to it.

---

## 4. Reported, not fixed

### 4.1 `FRAMEWORK_ROOT` points at a folder that does not exist

`~/.config/opencode/plugins/decision-gate.ts:65`

```ts
const FRAMEWORK_ROOT = "/home/lordwhitefire/video-editing-methodology-framework"
```

The framework actually lives at `/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework`. The directory at the configured path is absent, so candidate 3 in §2 never resolves.

Harmless today — resolution falls through to the global file — but a stale root that happens to be harmless is still stale. It is also a live hazard: it is candidate 3 of 4, so if that directory is ever created it silently takes precedence over the global engine. **Not fixed here.**

### 4.2 The mirror gap against ruling 8

Ruling 8: all twelve agent files get a byte-identical mirror in the agentic framework, no exceptions.

After this deletion the **Decision agent has no mirror anywhere.** It is the only one of the twelve. The video framework's copy was never a mirror — it differed from the global on 299 lines, and its own spec set described a different agent entirely — so deleting it removed a file that was not the mirror ruling 8 asks for, and did not create one either.

Recorded in `openspec/specs/roles-boundaries/spec.md` under a dated amendment that states three things:

1. The video framework's Decision agent is gone on purpose and must not be recreated.
2. **Its absence is correct, not a drift** — it is the inverse of the existing "a mirror drifts" scenario, which is about a mirror that exists and is wrong.
3. The Decision agent's missing mirror is a real open gap against ruling 8, tracked separately.

**No mirror created in this pass.**

---

## 5. The real finding — the plan is ahead of the code

Two pieces of live machinery still implement decisions the plan has already overturned. Neither is patched here. Both are written up so each can become a task.

### 5.1 Drift A — the gate still scans for the retired marker

**What the code does today.** `decision-gate.ts` detects `artifact_writer` by a **raw substring scan of the entire frontmatter block**, not by a parsed key:

- `:388-391` — the comment states it plainly: the marker "appears in the agent file's DESCRIPTION text … NOT as a permission key … Scanned as a substring of the whole frontmatter."
- `:392` — `if (fm[1].includes("artifact_writer: true")) profile["artifact_writer"] = "true"`
- `:415` — the contract comment: an artifact-writer must be edit-deny **and** carry the marker in its frontmatter text
- `:432` — the same requirement restated
- `:435` — `if (perm["edit"] === "deny" && perm["artifact_writer"] === "true") return false`

**What the plan says should happen.** Ruling 5 makes the Decision agent a generic consultant with its own workspace, and it must be able to act anywhere an agent spawns it. Ruling 10 moves the gate into that agent's own machinery. Neither leaves room for a hand-carved "not an editor" exemption keyed on a magic word hidden in prose.

**Therefore the change needed:** the marker, the `:415`/`:432` contract, and the `:435` carve-out all belong to the retired coupling and should be removed — but *how* is not this pass's call, and neither is the broader question of what the gate classifies once the coupling is gone. **The gate is therefore reporting a retirement it has not performed, and it is now doing so against a file that does not have the marker.**

Two defects worth naming inside it: the scan is **substring, not key-based**, so any agent whose description merely mentions the phrase is silently exempt; and `perm["edit"]` is captured by a **scalar** regex, so a legitimate nested `edit:` permission map is read as the empty string and grants edit capability. That second one is what flipped in §2.1.

### 5.2 Drift B — the judges still require a section the plan removed

**What the code does today.** Two of the three judges are wired to a named section of the decision document:

- `.opencode/agent/judge-traceability.md` — `:27` one question is whether the work traces to "the decision document's **FOR THE JUDGE** basis"; `:35` that section records basis and precedence; `:42` the evidence is the `FOR THE JUDGE` section; **`:47` "The decision document's FOR THE JUDGE section is the only source of truth you act on"**; `:55` the verdict.
- `.opencode/agent/judge-cognitive-content.md` — `:27` the one question; `:35` "the decision document's **FOR THE JUDGE** section is what you inspect"; `:42` the evidence; `:48` "you judge only the cognitive content of the decision document's basis"; `:52` the PASS criterion; `:69` the verdict.

**`.opencode/agent/judge-domain-relevance.md` is not coupled** to the section — it reads the decision document and brain material generally (`:41`, `:46`, `:67`). So the drift is **two judges, not three**, which is worth stating precisely so a task scoped to it does not churn the third file.

**What the plan says should happen.** Ruling 7: the judges have no mental model of their own; they **check work against** a mental model. They are not coupled to the Decision agent's output format. The section is an output contract the plan no longer specifies.

**Therefore the change needed:** the `FOR THE JUDGE` requirement has to go from both judge files, and the basis they check needs a new source. **Where that source comes from — the decision document, the decision record, the declared brain element, or something else — is a design decision this pass does not make and was instructed not to make.** The general consultant was not modified to satisfy them.

**The consequence, stated plainly:** as the code stands after this deletion, if the video agent consults the global Decision agent, the returned artifact carries no `FOR THE JUDGE` section, and two of its three judges are looking for one. The judges will report a failure that is a defect in the judge files, not in the work. This is known, reported, and unpatched — it is the cost of executing the plan ahead of the code, and the owner has ruled it a separate task.

---

## 6. Further findings — named, not fixed

- **Two more live procedures point at the deleted file by path**, beyond the five named documents:
  - `openspec/working-procedures/domain-precedence.md:109` — "framework brain — see `.opencode/agent/decision-subagent.md`"
  - `openspec/working-procedures/workspace-entry-file.md:57` — "exists — see `.opencode/agent/decision-subagent.md`"
  Both are now dead pointers. Not in the named five; not touched.
- **`openspec/tasks-registry.md:555-556` asserts a mirror relationship that never existed** — "Deploy `.opencode/agent/decision-subagent.md` … byte-identical with the [global]". The two files differed on 299 lines. A registry line stating as verified something untrue is drift in the register, and the deletion makes the line's claim unrepairable rather than merely wrong. Not touched.
- **`openspec/tasks-registry.md:238` and `:393`** also describe the deleted file as present. Not touched.
- The archived proposal `openspec/archives/2026-09-19-workspace-brain-and-entry/2026-09-19-proposal.md:45,54` names the file. **Deliberately left alone** — it is the historical record of what was true at the time, and rewriting history is not a cleanup.

---

## 7. Boundaries honoured

| Thing | Status |
|---|---|
| The five stale documents (§3) | **Named, not touched** — file and line recorded |
| `decision-gate.ts` | **Drift reported (§5.1), not changed** |
| The three judge files | **Drift reported (§5.2), not changed** — two are actually coupled |
| `FOR THE JUDGE` in the general consultant | **Not added** |
| `artifact_writer` marker anywhere | **Not added** — retired coupling left retired |
| Global `decision-subagent.md` | **Untouched**, hash verified identical |
| Creating the missing mirror | **Not created** — gap recorded (§4.2) |
| Stale `FRAMEWORK_ROOT` | **Reported (§4.1), not fixed** |
| `FRAMEWORK_ROOT`'s precedence hazard | Reported, not fixed |
| `openspec/tasks/TASK-019/report.md` (frontmatter) | **Untouched** — its own report, sealed for the Tester |
| The two dead path pointers in other procedures | Reported (§6), not fixed |
| `openspec/tasks-registry.md` | Reported (§6), not fixed |
| Archives and history | Left intact |

**Files written by this pass: exactly two** — this report, and the dated amendment to `openspec/specs/roles-boundaries/spec.md`. One file deleted.

---

## 8. For the Tester

- [x] `video-editing-methodology-framework/.opencode/agent/decision-subagent.md` is gone; the four remaining files in that folder are intact.
- [x] Global `decision-subagent.md` unchanged: 113 lines, 6,388 bytes, md5 `44e349d5b91923b328a3f750e57ca80b`.
- [x] Resolver walk replays verbatim and lands on candidate 4, the global file (§2).
- [x] Spawn-by-name call sites need no change and were not changed.
- [x] `roles-boundaries/spec.md` amendment present, dated, and states both that the absence is correct and that the missing mirror is a real gap.
- [x] No marker added; no permission changed; no gate line changed; no judge line changed.
- [x] Two dead path pointers in other working procedures are reported, not fixed.
- [ ] **Known open, unpatched:** the gate still scans for the retired marker (§5.1) and two judges still require a retired section (§5.2). Both are separate tasks.
