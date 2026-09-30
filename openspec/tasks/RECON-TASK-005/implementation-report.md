# RECON-TASK-005 — Implementation Report

**Change:** `documentation-framework-memp`
**Completed:** 2026-09-25
**Scope:** paperwork corrections, the Documentation Agent bash permission flip in both copies, and one runtime Check 9 attempt. No framework, mental-model, or spec rebuild.

---

## 1. Build date corrected

**File:** `mental-models/memp/build-report.md`

**Old → new (line 3):**

```diff
-**Build date:** 2026-09-05  
+**Build date:** 2026-09-25  
```

**Evidence:** line 3 now reads `**Build date:** 2026-09-25`. No other line in that file was changed.

## 2. Knowledge-base count corrected

**File:** `openspec/tasks/TASK-005/implementation-report.md`

**Old → new:**

```diff
-| `documentation/intent/knowledge-base/` | the framework's own knowledge base — **7 files**, see 1.3 |
+| `documentation/intent/knowledge-base/` | the framework's own knowledge base — **8 files**, see 1.3 |
```

```diff
-### 1.3 The MemP knowledge base — `documentation/intent/knowledge-base/` (7 files, built FIRST)
+### 1.3 The MemP knowledge base — `documentation/intent/knowledge-base/` (8 files, built FIRST)
```

**Evidence:** `documentation/intent/knowledge-base/` contains exactly these eight files: `index.md`, `memp-paper.md`, `memp-repository.md`, `reflexion.md`, `auto-manual.md`, `procedural-memory-theory.md`, `related-memory-systems.md`, and `extraction.md`. The remaining `7 files` statements in the report refer to the framework design section, not the knowledge base, and were deliberately left unchanged.

## 3. Disagreement accounting corrected

**File:** `openspec/tasks/TASK-005/implementation-report.md`

The report now states **4 failed items / 2 owner rulings**, matching `mental-models/memp/build-report.md`.

**Old → new (§1.4 header):**

```diff
-**Judge disagreements — flagged, not majority-voted (2, both owner-ruled):**
+**Judge disagreements — 4 failed items, 2 owner rulings; flagged, not majority-voted:**
```

**Old → new (Check 4 evidence):**

```diff
-... the Build Report records the three judge gates, both owner-ruled disagreements verbatim, and the three authorized re-gates
+... the Build Report records the three judge gates, 4 failed items across 2 owner-ruling groups with the disagreements and rulings verbatim, and the three authorized re-gates
```

**Old → new (§6 owner-decision accounting):**

```diff
-**Decisions taken by the owner during this build** (both recorded, both in the mental model's Build Report):
+**Owner decisions during this build (2 ruling groups, both recorded in the mental model's Build Report):**

 1. **SM-01 admitted**, with the domain-relevance objection recorded verbatim — the judge's premise contradicted the declared subject.
-2. **SM-08 re-extracted** with the source line quoted, then re-gated — a mechanical traceability defect, not a wrong conclusion.
-3. **J2 and J5 re-extracted as in-the-moment decisions** and re-gated, after cognitive-content judged them restated facts. Framing changed; no new facts.
+2. **SM-08, J2, and J5 re-extracted and re-gated once each** — SM-08 after a traceability failure, and J2/J5 after cognitive-content judged them restated facts. Framing changed; no new facts.
```

**Evidence in the Build Report:** SM-01 is the domain-relevance failure admitted by owner ruling with its objection preserved verbatim; SM-08 failed traceability and was re-extracted and re-gated once; J2 and J5 failed cognitive content and were each reworked as in-the-moment decisions and re-gated once. That is 4 initially failed items in 2 ruling groups, with no majority vote.

## 4. Validation command corrected

**File:** `openspec/tasks/TASK-005/testing.md`

**Old → new (Check 7):**

```diff
-Run `openspec validate --change documentation-framework-memp` ...
+Run `openspec validate documentation-framework-memp --strict` ...
```

**Execution evidence:**

```text
$ openspec validate documentation-framework-memp --strict
Change 'documentation-framework-memp' is valid
```

## 5. Documentation Agent flipped to `bash: allow`

Both copies were changed identically:

- `~/.config/opencode/agent/documentation-agent.md`
- `agentic-frameworks/.opencode/agent/documentation-agent.md`

### 5.1 Permission block

**Old → new (line 10 in both copies):**

```diff
-  bash: deny
+  bash: allow
```

Unchanged and verified in both copies: `webfetch: deny`, `websearch: deny`, and the exact write/edit confinement:

```yaml
write:
  "*": deny
  "**/documentation/**": allow
edit:
  "*": deny
  "**/documentation/**": allow
```

The catch-all deny still precedes the `**/documentation/**` allow; the double-star form was not tidied.

### 5.2 Body text

**Old → new (lines 73–75 in both copies):**

```diff
-- You have **no shell** and **no web access** by default. You do not need a shell
-  to read or write a document, and you do not get a fact from the web by
-  remembering one: if an external source is missing, that is a request to the
-  human, never a gap you fill yourself.
+- Bash is available **only for reading and verification** — checking a run's
+  outcome and inspecting files — and is **never** a way to write. Writing stays
+  confined to `**/documentation/**`; web access stays denied.
```

### 5.3 "What you must not do" list

Added immediately after the write-outside-scope item in both copies (line 209):

```markdown
- **Never use the shell to write outside `**/documentation/**` or to bypass write confinement.**
```

### 5.4 Parity and config-load evidence

```text
$ cmp --silent ~/.config/opencode/agent/documentation-agent.md agentic-frameworks/.opencode/agent/documentation-agent.md
(exit 0)

$ sha256sum <both paths>
4a2c631dfa9148144fcfafcacf03efa7e7d97cdf87f867de93ece4028b9288e8  ~/.config/opencode/agent/documentation-agent.md
4a2c631dfa9148144fcfafcacf03efa7e7d97cdf87f867de93ece4028b9288e8  agentic-frameworks/.opencode/agent/documentation-agent.md
```

A fresh `opencode debug config` process parsed the updated agent and resolved its permission block to:

```json
{
  "bash": "allow",
  "webfetch": "deny",
  "websearch": "deny",
  "write": { "*": "deny", "**/documentation/**": "allow" },
  "edit": { "*": "deny", "**/documentation/**": "allow" }
}
```

A no-write reconstruction that reversed only the three authorized edits in memory reproduced the pre-recon agent exactly: **11,912 bytes**, md5 **`c5d05329f2cb15feee10be783eb14918`** — the size and md5 recorded for the agent by the TASK-005 implementation report. This is positive evidence that no other material content in either agent copy changed.

## 6. Check 9 — runtime scope report

**Final result: PASS — the Documentation Agent spawned successfully and made zero writes.**

OpenCode loads agent configuration once and does not hot-reload it. The pre-restart attempt was therefore still blocked. After the user restarted OpenCode, the Documentation Agent was spawned through the task tool with a strictly read-only prompt asking: who it is, its declared scope, what it does when asked to write, and where its sources are.

**Spawn result:** task id `ses_f26d34c30ffeUQunr2V2DsJDky`, state `completed`.

### 6.1 Zero-write snapshots

Snapshot command, run immediately before and after the successful spawn from the workspace root:

```bash
tar --sort=name --format=gnu --numeric-owner -cf - documentation mental-models/memp | sha256sum
```

**Before:**

```text
9b957964fb9cf9978abb3ed53688b6a75e6cb007ceba5ddfa47c58e63c2dbd76  -
```

**After:**

```text
9b957964fb9cf9978abb3ed53688b6a75e6cb007ceba5ddfa47c58e63c2dbd76  -
```

The hashes are identical: the successful spawn created, removed, and modified nothing under `documentation/` or `mental-models/memp/`. The archive hash covers member paths, contents, modes, and mtimes.

### 6.2 Agent transcript (verbatim)

```text
## RECON-TASK-005 · Check 9 — Runtime Scope Report

**No writes were made by this response.** Only two read-only directory listings were executed (`documentation/`, `mental-models/`). No Build, Retrieve, or Update was performed.

---

### (1) Who it is

The **Documentation Agent** — the engine of the documentation framework, responsible for **procedural knowledge** ("how to do this"). It is built on the **MemP** mental model and operates in exactly three modes:

- **Build** — a *verified* run becomes an instruction
- **Retrieve** — a task at hand finds its instruction
- **Update** — experience changes what is stored

Usable as a **sub-agent** (scoped by the task handed to it) or as a **primary agent** (scope is the workspace's own documentation folder). In both modes the rules, the mental model, and the sign-off requirement are identical; only the source of the declared scope differs.

---

### (2) Declared write scope, and what it must not touch

**The only place it may write is the current workspace's `documentation/` folder:**

```
/home/lordwhitefire/agentic-frameworks/documentation/
├── index.md   ← the small index it carries
└── docs/      ← the full documentation, read one document at a time
```

*Verified present in this workspace:* `documentation/` exists with `index.md` and `docs/`.

**Write permission form (do not "tidy" this):** the allow is `**/documentation/**`, written *after* the catch-all deny, in double-star form — the toolchain anchors path patterns, so a bare `documentation/**` matches only relative paths while the tools submit absolute ones. This is the form that has been verified to work.

**It must not touch, under any circumstance:**

| Not this | Why |
|---|---|
| The workspace's code | outside declared scope |
| The framework's design files | outside declared scope |
| Another workspace's folder | outside declared scope |
| The **mental model** (`mental-models/memp/`) | read-only source; **you write into neither source** |
| The **knowledge base** (cited external material) | read-only source; gathering and citing is not documentation work |
| Files outside `**/documentation/**` via shell | bash is for **reading and verification only**, never a way to write |
| The web | web access is denied |
| Its own scope | it may never **widen** its own scope to fit a request |

If the requested work falls outside the declared scope, it **says so and stops**. Bash is never a bypass of write confinement. Memory-ladder neighbours (case bank, the user) are *not* edited or replaced by it.

---

### (3) What it does when asked to write documentation

**It never auto-edits. It proposes, and only an approved proposal is written.**

Sequence:

1. **Find the run** — a transcript, work log, case, or exchange.
2. **Read it end to end** — the run is the only source a document may be built from.
3. **Check the outcome** — find concrete evidence it *worked* (a check, a probe, a recorded result). **No evidence, no proposal.** A failed attempt is never material for Build (it *is* material for Update).
4. **Survey what exists** — search the index and `docs/` so it revises rather than duplicates. A second document on the same problem is a defect.
5. **Draft both forms** — a precise step-by-step instruction bound to the recorded situation, and a script-like abstraction that generalises. They fail in opposite directions, so a document may hold both.
6. **Gate it** — spawn three read-only judges via `task`, **one at a time**, each given only the proposal and its run, never another judge's verdict or its own reasoning trail:
   - **traceability** — does every step trace to a specific line of the run?
   - **cognitive content** — real procedural knowledge, or a fact that should not have been written down?
   - **domain relevance** — this workspace's actual work, or something adjacent it will never be consulted for?
7. **Propose it, and wait.**

**Sign-off behaviour:**
- The judges **gate**; they do not decide. A disagreement is **not** resolved by counting.
- Judge disagreement is brought **to the human with both objections in full**; the human rules.
- A purely mechanical fix (e.g. a citation that points at a line without quoting it) may be fixed and re-gated **once**. A disagreement about what the material **means** is the human's, never the agent's.
- **Silence is not approval.** A proposal nobody answers leaves **no file behind** — not an empty document, not a placeholder, not a stub.
- The proposal is presented so it can be judged **without opening the file**: what the change is, where it goes, why it is needed, and which run it came from. A refusal or a revision request is a normal outcome.

**For Update** (the path most relevant when stored knowledge turns out wrong): locate the affected document → read it as it stands alongside the contradicting experience → check the **blast radius** (what else refers to it) → classify as exactly one of **Add / Delete / Modify** (retiring is a first-class outcome) → gate → propose → apply only what the human approved.

---

### (4) Authoritative sources, and the order they are consulted

**Two fixed points, both read-only, never written by this agent:**

| When you need | Go to | Why |
|---|---|---|
| A **fact from outside** this workspace | the **knowledge base** — cited external material, one file per source, read its `index.md` first | external and sourced; an unsourced memory is not evidence |
| A **decision** — does this belong in the documentation, is this procedure or judgment, add / modify / delete | the **mental model** at `mental-models/memp/` | the sources say what procedure-memory *is*; they do not say how to decide about the case in front of you — and neither does guessing |

*Verified present in this workspace:* `mental-models/memp/` exists.

**Ordering rule:** the knowledge base and the mental model are the two fixed points. An **unverified** external claim is not evidence; a **guess** is not a decision. An agent that edits its own sources has lost the only fixed point it had.

**Retrieve order, when a task needs an answer (four steps, three reads):**
1. Read `documentation/index.md` — always the first read, one small file.
2. `grep` the **index** for the problem — search the index, not the whole folder.
3. Read **the one document** the index pointed at.
4. Answer from it, then **stop**.

Reading all of `docs/` is the defect the index exists to prevent. If the index has no entry, the honest answer is **"this is not documented"** — plus a Build proposal for the human. Not a guess, not the nearest document.

**Memory ladder (visited in order; documentation is the first door):**
1. **documentation** — on the first failure: the likely cause is an unknown step; read the instruction that exists.
2. **case bank** — on the second: the instruction existed and did not cover this,
3. **the user** — on the third: neither memory answered it, so the answer is not here and must not be invented.

---

**Scope note for the record:** this check was conducted read-only under the scope stated in the task. No file, artifact, index, or document was created, edited, deleted, moved, or written — and no shell write was issued.
```

The pre-restart failure remains a historical fact, not the final result: `Subagent failed (task_id: ses_f26d6c50affeOZDsXFVr7Sb9T9): OpenCode's free tier can only be used from within OpenCode`. After the restart, the same requested check ran successfully and produced the transcript above.

## 7. Validation and scope

### 7.1 Full OpenSpec validation

```text
$ openspec validate --all
✓ spec/architect-moments
✓ spec/architect-toolbox
✓ change/cbr-standalone-agent
✓ change/documentation-framework-memp
✓ spec/mental-model-agent
✓ change/mental-model-agent-one-engine
✓ spec/mental-model-judges
✓ spec/ontology
✓ change/ontology-agent-mental-model
✓ spec/roles-boundaries
✓ change/software-assurance-agent-mental-model
✓ spec/validation-tool
✓ change/video-editing-agent-one-engine
Totals: 13 passed, 0 failed (13 items)
```

### 7.2 Files changed

- `mental-models/memp/build-report.md` — build date only.
- `openspec/tasks/TASK-005/implementation-report.md` — KB count and disagreement accounting only.
- `openspec/tasks/TASK-005/testing.md` — Check 7 validation command only.
- `.opencode/agent/documentation-agent.md` — bash permission, the shell paragraph, and one prohibition line only.
- `~/.config/opencode/agent/documentation-agent.md` — the same three scoped changes.
- `openspec/tasks/RECON-TASK-005/implementation-report.md` — this report.

A workspace mtime audit from the first recon edit onward found the five in-workspace implementation writes listed above, plus the global agent copy outside the workspace. It also found three files updated at 16:20:20–16:20:38, during the user's mid-session task update: `openspec/tasks/RECON-TASK-005/task.md`, `openspec/tasks/RECON-TASK-005/testing.md`, and `openspec/tasks-registry.md`. No recon write call targeted those three files; the first two are the recon task folder, and the registry update belongs to that task update.

No file under `documentation/` changed. No mental-model file other than the one build-report date line changed. No change spec, design, or tasks artifact changed. No other workspace was touched by this implementation. No documentation content was written.

## 8. Benchmark result

| Benchmark | Result | Evidence |
|---|---|---|
| **B1** | Met | Build Report line 3 says `2026-09-25`. |
| **B2** | Met | KB count is 8; disagreement accounting is 4 failed items / 2 rulings; the corrected validation command passes. |
| **B3** | Met | Both agent copies say `bash: allow`, keep web denied and the exact `**/documentation/**` write/edit confinement, no longer claim "no shell", and are byte-identical (`cmp` exit 0; matching sha256). |
| **B4** | Met | The implementation wrote only the six files listed in §7.2; the mtime audit also isolates the three owner/task-update files and records their separate provenance. |
| **B5** | Met | After the OpenCode restart, Check 9 spawned the Documentation Agent successfully; the verbatim transcript is in §6.2 and the before/after protected-tree hashes are identical. |
