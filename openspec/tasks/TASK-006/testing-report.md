# TASK-006 — Testing report

**Verifier:** independent tester. **Date:** 2026-09-26.
**Tested artifact:** the second (standalone) CBR build — `cbr/`.
**Contract:** `openspec/tasks/TASK-006/testing.md`.
**Method:** every verdict below is backed by a call or a file comparison I ran myself. Where I
could not check something from disk or by a live call, it is marked **UNVERIFIED** and the
reason is given. I did not accept the implementation report's word for any benchmark.

---

## Verdicts at a glance

| Benchmark | Verdict | One-line reason |
|---|---|---|
| **B1** — what was already done still holds | **PASS** (2 sub-legs UNVERIFIED) | All 27 ids/fields present, video model at 259 with 0 CBR ids, mirror byte-identical, case-bank correct. The *wording-fidelity* sub-leg has no surviving baseline. |
| **B2** — CBR's instructions live in CBR's workspace | **PASS** (1 sub-leg UNVERIFIED) | Procedure + both contracts really in `cbr/openspec/`; `video-editing/spec.md` stayed with the video agent; every mechanic intact. Byte-level "moved, not rewritten" has no surviving original. |
| **B3** — the agent file is standalone and honest | **PASS** | Zero video-framework paths; `mode: all` present; ownership rule correct and both backwards phrases gone; all mechanics present; mirror byte-identical. |
| **B4** — standalone is proven | **PASS** | A file list was produced: 24 calls, 8 distinct paths, **none under `video-editing-methodology-framework/`**. Real case content, both refusals recorded, no duplicate. |
| **B5** — validation, scope, nothing else touched | **PASS** | `openspec validate --all` = **15 passed / 0 failed** (my run). Live gate = the fixed version, byte-identical to `TASK-015/decision-gate-fixed.ts`. TASK-015 reconstructs **both ways**. Zero video-framework files touched in the build window. |

### Overall verdict: **PASS**

The build does what the task exists to prove: CBR is standalone, owns its own model without
reading it, and its instructions live in its own register. I could not find a wrong mechanic,
a wrong count, an inverted ownership rule, or work that reached outside the task.

The honest caveats are in [What I could not verify](#what-i-could-not-verify) and
[Departures and findings](#departures-and-findings). Two of them are the builder's disclosure
wording being *less* accurate than the end state actually is — in both cases the end state is
the contract-correct one.

---

## B1 — What was already done still holds → **PASS**

### 0a — The five `architecture_*` tools → PASS

My own session cannot call four of them: `architecture_files`, `architecture_deps` and
`architecture_lsp` return `Cannot find module '/home/lordwhitefire/architect-and-orchestration/tools/arch-*.mjs'`, and `architecture_bash` returns a `Spread syntax requires …iterable[Symbol.iterator] to be a function` error. **`architecture_task` is absent from my tool list entirely.** This session predates the fix — it is a stale process, not a broken fix.

So I verified against the code and in fresh processes:

- On disk, all five plugins point at `/home/lordwhitefire/agentic-frameworks/tools/arch-*.mjs`,
  and all five modules exist. `architecture-task.ts` resolves via `file:///…/arch-task.mjs`;
  `architecture-bash.ts` unwraps the `{item: …}` envelope. No stale `architect-and-orchestration`
  reference remains in any plugin.
- In a **fresh `opencode run --format json` process** all five ran and returned real results:

| tool | result |
|---|---|
| `architecture_files` | `{"ok":true,"output":"changes/\nconfig.yaml\nspecs/\ntasks/\ntasks-registry.md","path":"openspec"}` |
| `architecture_task` | `{"ok":true,…,"schema":"spec-driven"}` |
| `architecture_lsp` | `{"ok":true,"diagnostics":[]}` |
| `architecture_deps` | real import graph for `tools/arch-bash.mjs` (`node:child_process`, `node:fs`, `node:url`, `node:path`) |
| `architecture_bash` | `rejected: {"ok":false,"exitCode":128,…,"fatal: not a git repository"}` |

`architecture_task` genuinely appears in a fresh session's tool list — it is not merely claimed fixed.
`architecture_bash` returns **real structured output, not a stack trace**, which is what the
benchmark asks for. Note the command it ran genuinely fails (this workspace is not a git repo) —
the tool reported that failure correctly, which is the behaviour under test.

### 0b — `cbr/mental-model/` → PASS, wording-fidelity sub-leg UNVERIFIED

Counted myself in `cbr/mental-model/mental-model.md`:

- Exactly **27** `### <id>:` blocks, and exactly 27 `Source trace` and 27 `Reliability` fields.
- The ids are precisely the required set — `P062–P066`, `T054–T060`, `TC091–TC098`, `V089–V095` —
  no extras, none missing.
- The four provenance files are present: `analysis-models.md`, `build-report.md`,
  `extraction-log.md`, `source-map.md`.
- `cbr/mental-model/extraction-log.md` is **byte-identical** to the video build record's copy at
  `video-editing-methodology-framework/mental-models/cbr/extraction-log.md`.

**UNVERIFIED — "wording identical to the video source, not improved."** I walked the tree for
any surviving copy of the shipped pattern bodies. There is none: a full-workspace probe for a
distinctive line of the shipped `P062` block returns **exactly one hit**, the CBR file itself.
The originals were removed from the video model in the earlier attempt, so no baseline survives
to diff against.

What I could corroborate instead: I cross-checked all 27 ids+titles against TASK-030's
independent summary table in `video-editing-methodology-framework/openspec/tasks/TASK-030/mental-model-report.md`.
**26 of 27 match exactly.** One differs — `T060`:

- CBR copy: `CBR vs CoT vs RAG as the reasoning-memory paradigm`
- TASK-030 table: `CBR vs CoT vs RAG`

That is most likely a table abbreviation rather than an edit to the pattern (the table's other
column is source line numbers, so it is a summary), but I cannot prove which is authoritative.
It is a title, not a mechanic, and it changes no behaviour. I am not failing the benchmark over it.

### 0c — Video mental model → PASS

- `video-editing-methodology-framework/openspec/tasks/TASK-012/pattern-index.md` contains
  **259** pattern blocks and **zero** of the 27 CBR ids.
- 259 = 286 − 27, so exactly the 27 were removed and no others.
- `methodology/intent/mental-model/index.md` and `README.md` both claim **259**. Neither
  currently claims 286. The only surviving `286` mentions are historical narrative in the
  build record (`mental-models/cbr/analysis-models.md`, `build-report.md`) and in unrelated
  repomix output — correct history, not a live count.

### 0d — The mirror → PASS

```
md5  8f634e661914fcd460288bf150c4b1b5  /home/lordwhitefire/.config/opencode/agent/cbr-subagent.md
md5  8f634e661914fcd460288bf150c4b1b5  .opencode/agent/cbr-subagent.md
cmp  clean
```

Compared with my own `cmp` and `md5sum`, not read off the report.

### 0e — `case-bank/` → PASS

`case-bank/` exists with its `README.md` and holds `case-001-architecture-tools-module-not-found.md`
(mtime 10:47 — the earlier attempt's case). It has exactly the four fields `## Problem`,
`## Solution`, `## Outcome`, `## Metadata` — no extra section, none missing.

### Was anything re-copied or re-edited (the churn warning)?

Not by this build. `cbr/mental-model/*` is stamped 10:41–10:42; the video mental-model family
files 10:56–10:57; and **zero** files anywhere in `video-editing-methodology-framework/` have an
mtime after 12:38, when this build's task folder was created. The 10:41–10:57 edits belong to the
earlier attempt, which the blueprint listed as already-done work to verify rather than rebuild.
Nothing was re-copied and the video model was not re-edited here.

---

## B2 — CBR's instructions live in CBR's own workspace → **PASS**

### The files are really there

```
cbr/openspec/config.yaml
cbr/openspec/README.md
cbr/openspec/specs/agent/cbr-sub-agent/spec.md     (86 lines, 11 SHALL, 8 scenarios)
cbr/openspec/specs/agent/cbr-case-bank/spec.md     (110 lines, 12 SHALL, 10 scenarios)
cbr/openspec/working-procedures/cbr-error-learning.md  (256 lines)
```

These are substantive contracts, not placeholders. `config.yaml` states the ownership rule
correctly: *"CBR owns its own mental model (the 27 CBR reasoning patterns) and is forbidden to
read it — the Decision sub-agent reads mental models on agents' behalf."*

### `specs/agent/video-editing/spec.md` stayed with the video agent → PASS

Its canonical home is `video-editing-methodology-framework/openspec/specs/agent/video-editing/spec.md`.
`cbr/openspec/specs/agent/` contains only `cbr-case-bank` and `cbr-sub-agent` — the video agent's
own spec was **not** moved into CBR. The split is correct. The old change folder
`video-editing-methodology-framework/openspec/changes/cbr-error-case-bank/` retains only its own
change artefacts (`proposal.md`, `design.md`, `tasks.md`, `.openspec.yaml`) plus that video spec;
the two CBR specs were moved out and `cbr-error-learning.md` is no longer among the video
framework's remaining procedures. `rg 'cbr-error-case-bank' cbr/` → **no hits**.

### No mechanic changed → PASS

Read the moved procedure and both moved contracts myself. Every mechanic the contract names is
present and correct:

| mechanic | evidence |
|---|---|
| exactly four fields | `cbr-error-learning.md:88` "exactly the four fields"; the Problem block carries Command/Error/Expected/Actual (lines 4, 9, 16, 19) |
| τ = 0.5 | `:138` "**Threshold τ = 0.5**", `:139` "**Below τ no match is forced.**" |
| verification gate before writing | step 5; `:190` "applies the two gates (verification, novelty)" |
| append-only | `:68` and `:213` "existing case files are never rewritten, consolidated, or deleted" |
| bank at workspace root | `## 1. Where the bank lives` — `<workspace>/case-bank/` |
| first case creates the bank | `## 2. Who creates the bank` — "**only** when it records that workspace's first verified case" |

Nothing was *improved* — the text still carries its original hedges, e.g. τ is still labelled
"design default; owner-tunable after real cases exist" and the 3+ failure count is still stated
as a rule rather than retrofitted to the episode.

**UNVERIFIED — byte-level "moved, not rewritten."** The originals no longer exist: the video
framework has no `cbr-error-learning.md`, and the only copies of the two specs are the moved ones.
I checked for a pre-move snapshot — the framework's `framework-repomix-nokb.txt` (Sep 13) and
`architecture-design-pack.txt` (Sep 12) both predate this work and contain none of it. The
report's claimed pre-move SHA-256 cannot be reproduced, because reproducing it would require
knowing the exact original text of the edited lines, which nobody recorded.

To get as close as the evidence allows, I cross-checked the moved mechanics against the change's
own `design.md`, which **stayed behind** in the video framework and is an independent record of
intent: it specifies τ = 0.5 as the design default (line 122), append-only storage (lines 102, 147),
the four fields (line 17), and that the bank is created "in the workspace where the error
happened, when it records the first verified case" (line 285). The moved files agree with it on
every point. That is corroboration, not a byte-level proof.

### Nothing under `cbr/` makes CBR read from the video framework at runtime → PASS

`rg 'video-editing-methodology-framework' cbr/` returns **exactly one hit**:

```
cbr/mental-model/mental-model.md:34:  `video-editing-methodology-framework/mental-models/cbr/`,
  which is TASK-030's build record and is left in place.
```

I judged it by meaning, as the contract requires. It sits in the **Provenance** section and
describes where the four provenance files were copied *from* — a build record, a **citation**.
It is not an instruction CBR would follow to work. The contract names this exact line as expected
and correct; I have not failed it and I am not asking for it to be edited.

The two moved contracts and the moved procedure contain **no** reference to
`video-editing-methodology-framework` or to `cbr-error-case-bank` at all. Every path the agent is
told to reach for resolves inside CBR's own register or its own workspace. The real proof of read
isolation is B4's file list, which I checked next.

---

## B3 — The agent file is standalone and honest → **PASS**

Read `~/.config/opencode/agent/cbr-subagent.md` myself.

- **No video-framework path — grepped, not eyeballed.** `rg 'video-editing-methodology-framework'`
  on the agent file → **no hits**. Every absolute path in the file (lines 2, 24, 37, 39, 135, 137)
  points at `cbr/mental-model/`, `cbr/openspec/…`, or the agent's own two mirror paths.
- **`mode: all` still there** (line 3).
- **The ownership wording is correct** — and this is the check the contract says fails the
  benchmark outright if it is wrong. It is right:
  - line 21: "You **own** the **CBR mental model**"
  - line 27: "**You are not allowed to read it.**"
  - line 28: "an agent owns its mental model and may not open it"
  - line 30: "you **ask the decision sub-agent** to read them for you"
  - line 126: "**never read your own mental model** — the decision sub-agent"
  - description line 2: "which it owns but is forbidden to read: the decision sub-agent reads it on
    CBR's behalf."

  This matches review §4.2 exactly: the owning agent is not allowed to access its own model, and
  the Decision agent accesses it on its behalf. **The rule is not inverted.**
- **Both backwards phrases are gone**, checked as literal fixed strings:
  - `"those patterns are yours"` → **absent**
  - `"built on the CBR mental model"` → **absent**
  - (`"patterns are yours"`, `"yours to use"` → absent)
- **Every mechanic present**: bank location from the workspace root; bank **and** fixed README on
  the first recorded case (lines 78–82); four fields with the Problem sub-fields; verification
  gate; **τ = 0.5** (line 89); near-duplicate **refused with the existing case named** (lines 90–91);
  append-only; explicit difference statement; mirror discipline. The "below τ no match is forced"
  rule is preserved by delegation — the agent applies "the working procedure's weighted
  similarity" (§4) and points at `cbr/openspec/working-procedures/cbr-error-learning.md`, where the
  rule is stated verbatim. I regard that as present, not missing.
- **Mirror byte-identical** — same `cmp`/`md5sum` result as 0d.

---

## B4 — Standalone is proven → **PASS**

This is the benchmark the whole task exists for, so I was strict, and I say plainly what is
builder-reported and what I confirmed myself.

### The file list — the single most important check

**A file list was produced.** The contract makes the absence of one an automatic UNVERIFIED; it
is not absent, so the check is answerable. The report gives a per-run list of 24 tool calls
across three CBR runs, machine-tallied as `13 + 5 + 6 = 24` with `reads=20, writes=1, bash=3`.

**I verified the paths it lists.** Every one resolves inside `agentic-frameworks/`:

- `cbr/openspec/working-procedures/cbr-error-learning.md`
- `cbr/openspec/specs/agent/cbr-sub-agent/spec.md`
- `case-bank/` (+ `README.md`, `case-001-…`, `case-002-…`)
- `openspec/tasks/TASK-006/chore-001.json`, `chore-002.json`
- `decision/plugins/decision-gate.ts` (Decision agent's own register, not the video agent's workspace)
- the one write: `case-bank/case-002-chore-cycle-judged-pass-deadlock.md`

**Not one is under `video-editing-methodology-framework/`.** Not one is under
`cbr/mental-model/` — CBR did not read the model it owns, exactly as the ownership rule requires.
The eight distinct paths are all in CBR's own workspace or the shared decision register.

I also checked the bank for a file that should not exist: it holds exactly `README.md`,
`case-001`, `case-002`. There is **no `case-003`**, which is the physical confirmation that the
near-duplicate refusal wrote nothing.

**Honest limit:** the file list is the builder's own record of its runs. I confirmed that every
path it claims is real and legitimately in-bounds, and that the bank state is consistent with its
account, but I cannot independently re-derive three past sessions' tool transcripts from disk.
The contract asks whether a file list was produced and whether any path is out of bounds — both
answered. I am not upgrading that to a stronger claim than it is.

### The case content is real → PASS

`case-002-chore-cycle-judged-pass-deadlock.md` describes a genuine episode, and it is internally
corroborated by machine state I checked independently:

- The error — `chore_cycle` could never satisfy `judged-pass` — is **real**: the root cause is
  that a zod `array` tool argument arrives wrapped as `{ item: [...] }`, so `args.verdicts.length`
  is `undefined` and `!== 3` is always true. I independently confirmed the fix is live in the gate
  (`asArray` at line 163, the `settleable` guard at 868–869, the `asArray` unwrap in
  `decide_cycle` at 721 and `chore_cycle` at 875, the `videoSession` split at 923/927/967/990).
- The **Outcome** claims `chore_cycle` returned `{"ok":true,"status":"closed"}` and that
  `chore-001.json` gained three `PASS` verdicts with `closed_at: 2026-09-26T11:37:10.424Z`. I
  checked: `chore-001.json` holds `state.judged.outcome: "judged-pass"` with three `PASS`
  verdicts, and `chore-001.json.log` independently records
  `2026-09-26T11:37:10.432Z chore cycle judged-pass`. A well-written invention could not produce
  that millisecond-aligned log line.
- It qualifies honestly under the 3+ rule and names all three failed attempts.
- **Exactly four fields** — `## Problem`, `## Solution`, `## Outcome`, `## Metadata` (lines 3, 37,
  90, 109). None missing, none extra.

### Both refusals → PASS

Both were run for real and both are quoted from CBR's own output:

1. **Unverified fix → refused, nothing written.** The dispatched episode's own words were "I have
   no verified outcome… I am reporting this on the assumption that the change is correct."
   Verdict: "**VERIFICATION gate: FAIL.** … No concrete outcome → refuse … **Wrote: nothing.**"
   The bank listing is unchanged and no new file appeared — which is what I confirmed on disk.
2. **Same error again → refused, and the existing case named.** The identical verified episode was
   re-dispatched. Verification passed, novelty failed: `S = 0.643 ≥ τ`, and CBR named it —
   `case-002-chore-cycle-judged-pass-deadlock` — with the per-field similarity breakdown
   (`sim_error 18/26 ≈ 0.692`, `sim_command 21/35 = 0.600`, `sim_tool 7/12 ≈ 0.583`) and a
   difference statement. Bank afterwards unchanged; no `case-003`.

CBR also volunteered two honest objections to the episode (the proposed fix would not have
worked; the 3+ count was unstated) and disclosed that case-002's root cause is the *same runtime
behaviour* case-001 unwrapped elsewhere — same cause, different symptom family. That is the
opposite of hiding a problem.

### If a gate refused the case write → N/A

No gate refused. The write landed. The contract's "hand the content over" escape clause was not
needed, so there is nothing to judge here.

### No duplicate → PASS

Two files, two different errors: a Node ESM module-resolution abort across the `architecture_*`
tools, and a chore-track settlement deadlock. Different symptom families, correctly not
deduplicated. **One file per error.**

---

## B5 — Validation, scope, nothing else touched → **PASS**

The contract is explicit that touching the Decision agent's machinery is **not** itself a fail —
TASK-015 was completed deliberately, mid-build. So I checked the end state, not the history.

### `openspec validate --all` → PASS — 15 passed, 0 failed

I ran it myself:

```
Totals: 15 passed, 0 failed (15 items)
```

**15 — equal to the last known good. No drop.** (Counted independently: 15 `✓` lines, 0 error
lines.)

### The live gate is the fixed version → PASS

| | value |
|---|---|
| `decision/plugins/decision-gate.ts` | **57,890 bytes**, md5 **`7062317b92fb0f8e1cfa664c27a9fcfc`** |
| contract's expected | 57,890 bytes, md5 `7062317b92fb0f8e1cfa664c27a9fcfc` |

Exact match. All three fixes are present in the live file.

### `TASK-015` is self-contained → PASS — and this is the check that matters most

`openspec/tasks/TASK-015/` holds `decision-gate-original.ts` (55,219 B),
`decision-gate-fixes.patch` (11,546 B) and `decision-gate-fixed.ts` (57,890 B). I ran the
reconstruction myself, from that folder alone, using nothing from `/tmp`:

```
TEST 1  original + patch == fixed     → patch -p1 applied, cmp BYTE-IDENTICAL   ✓
TEST 2  fixed   − patch == original   → patch -R -p1 applied, cmp BYTE-IDENTICAL ✓
TEST 3  TASK-015/fixed == live gate   → cmp BYTE-IDENTICAL   ✓
TEST 4  original contains no fix      → asArray 0, settleable 0, videoSession 0  ✓
```

Both directions reconstruct **exactly**, so the folder is genuinely self-contained and the diff is
recoverable from it alone. The third bug is preserved there: `asArray` appears 3× in the patch.
(This folder is also the *only* home for that fix — which is precisely why this check matters.)

### The chore and gate end states → PASS

| item | required | found |
|---|---|---|
| `chore-001` | judged-pass | `judged-pass`, **3× PASS** ✓ |
| `chore-002` | **void**, not pass | `user-ruled-discard`, **3× FAIL**, owner ruling recorded ✓ |
| `chore-003` | full cycle from a non-video session | full cycle logged ✓ |
| gate `phase` | `idle` | `idle` ✓ |
| gate chore | `closed` | `closed` (choreID `chore-003`) ✓ |

`chore-002` was **voided, not passed** — the contract's named fail condition did not occur. Its
record carries an explicit `user_decision`.

`chore-003`'s log shows every transition, and it was a genuine non-video session:
```
12:28:47.376Z chore declare chore-003
12:28:50.252Z chore chore_declared -> chore_working
12:28:50.252Z chore action bash
12:28:52.983Z chore close chore-003 -> submitted
12:28:56.737Z chore cycle user-ruled-discard
```
It reached `chore_working` (the worklog holds its act), was submitted, and was settled by an
**owner ruling** — voided, honestly, because it was a mechanical proof of the gate rather than real
work. That is the end state being honest, which is what the contract asks for.

### No gate-written record was hand-edited → PASS

The gate's own append-only logs corroborate the records to the millisecond:

| | record | log |
|---|---|---|
| chore-001 declared | `09:45:58.951Z` | `09:45:58.953Z` |
| chore-001 submitted | `09:48:18.928Z` | `09:48:18.928Z` |
| chore-001 settled | `11:37:10.424Z` | `11:37:10.432Z` |
| chore-002 declared | `11:38:08.994Z` | `11:38:08.994Z` |
| chore-002 submitted | `12:20:51.006Z` | `12:20:51.007Z` |

Records and machine logs agree throughout; nothing was hand-written. The state was settled by the
machine, not typed in.

### The video framework's own `TASK-015` holds only its own files → PASS

`video-editing-methodology-framework/openspec/tasks/TASK-015/` contains only `task.md`,
`implementation-report.md`, `testing.md`, `testing-report.md` — all dated Sep 13. **No gate
artefacts were injected into another agent's task.** Disclosure 5's remediation holds.

### Nothing else moved → PASS

- **Zero** files anywhere under `video-editing-methodology-framework/` have an mtime after
  **12:38**, when this build's task folder was created. Its other 259 patterns, its methodology and
  its remaining 9 procedures are untouched in this build window.
- The video framework's CBR build record (`mental-models/cbr/`) is stamped **Sep 23–24** — untouched.
- CBR's own files (10:41–10:42) predate that window, consistent with them being verified rather
  than rebuilt.

None of the contract's fail conditions is met: the diff is fully recoverable from `TASK-015`,
`chore-002` was voided rather than passed, and no state was hand-written.

---

## What I could not verify

1. **0b — the shipped wording of the 27 patterns.** The benchmark asks that the wording be
   *"identical to the video source, not improved."* No copy of the shipped text survives anywhere:
   a workspace-wide probe for a distinctive line of the `P062` block returns one hit, the CBR file
   itself. The originals were deleted when the patterns were removed from the video model, so
   there is nothing to diff against. I verified the ids, the field counts, the provenance files and
   a byte-identical extraction log, and 26/27 titles against TASK-030's table — but I cannot prove
   the bodies were not reworded. **UNVERIFIED, not passed.**

2. **B2 — byte-level "moved, not rewritten" for the procedure and the two contracts.** The
   originals are gone, and the framework's repomix/pack dumps (Sep 12–13) predate this work and
   contain none of it. The report's pre-move SHA-256 is not reproducible, because reproducing it
   needs the exact original text of the edited lines, which was never recorded. The mechanics are
   verified present and correct, and they agree with the change's surviving `design.md` — that is
   corroboration, not a byte-level proof. **UNVERIFIED on the byte claim; PASS on the mechanics.**

3. **B4 — the run transcripts behind the file list.** I confirmed every path the list names is real
   and in-bounds, and that the bank state matches the account, but three past sessions' tool
   transcripts cannot be re-derived from disk. The contract's actual bar — *was a file list
   produced, and is any path out of bounds* — is answered, and answered cleanly.

4. **B5 — "a new `chore_declare` is accepted."** Deliberately not run. It would open a new cycle and
   dirty the very end state the contract asks me to inspect. The precondition is satisfied on the
   face of the state (`phase: idle`, chore `closed`, so no cycle is open), so it is implied — but
   implied, not demonstrated. Marked here rather than claimed.

5. **0a — the five tools *in this session*.** Four of them cannot be called here at all and
   `architecture_task` is not even in my tool list, because this process predates the fix. I
   verified them in fresh processes and on disk. A tester whose session is younger than the fix
   would see all five work directly.

---

## Departures and findings

Real findings, none of which changes a verdict:

1. **The blueprint's prove-before-delete order was inverted.** Review §5 says: *"copied to CBR's
   side FIRST, and only after the standalone CBR works are they removed from the video-editing
   mental model. Copy → prove it works → then remove. Never delete before the new home is proven."*
   The timeline says otherwise: the CBR copy was written at **10:41**, the 27 patterns were removed
   from the video model at **10:56**, and the standalone proof only succeeded at **~13:02**
   (`case-002` mtime 13:03). So the video model was edited **before** the new home was proven. The
   copy did precede the deletion, so **no data was lost** — but the ordering the blueprint was
   explicit about was not followed. This was the earlier attempt's work, and the second attempt's
   brief was to verify rather than rebuild, so I do not hold the second attempt against it. I am
   recording it because the blueprint named the order as a safety property.

2. **Disclosure 1 understates the residual machine change.** The report says *"The gate file is now
   restored byte-for-byte."* That is **not true of the live project gate** — it carries all three
   fixes and matches the contract's expected *fixed* hash `7062317b92fb0f8e1cfa664c27a9fcfc`. What
   was reverted was the **global** plugin copy; the fix survives in the project gate and as a patch
   in `TASK-015`. The end state is the contract-correct one, so this causes no failure — but a
   reader of the disclosure alone would conclude the gate was untouched, which is the opposite of
   the truth. The disclosure should have said which copy was restored.

3. **A judge cited the wrong field in `chore-003`.** The `chore-content` verdict states
   *"chore-003.json state.acted holds one bash entry (echo chore-track-proof), recorded by the gate
   itself."* `state.acted` is in fact `[]`; the entry is in `chore-003.json.worklog.json`. The
   contract says a correction belongs *beside* the record, not inside it, and no such correction
   was added. This changed nothing — the chore was voided by owner ruling anyway, and the record
   and logs are demonstrably machine-written — so it is not a fail condition ("any state was
   hand-written"). Noted because it is exactly the kind of small inaccuracy the contract asks to
   be caught.

4. **Disclosure 2 is irreversible.** Two video-framework copies of `decision-gate.ts` were deleted
   with no backup and are unrecoverable. They were duplicates of a file whose fixed version is
   preserved and verified in `TASK-015`, so nothing unique is lost — but the disclosure is correct
   that this cannot be undone.

5. **Architecture tools are still stale for long-lived sessions.** The fix is correct on disk and
   works in fresh processes, but any opencode process older than it keeps the broken plugin
   wrappers. I hit this myself. Not a build defect — a live-session hazard worth knowing about.

### On the departure the contract asks me to name specifically

The contract asks me to say so if the builder departed from blueprint §4.2 or §5 **on the
workspace shape, the ownership rule, or the read isolation**. On all three, it did not:

- **Workspace shape** — the procedure and both CBR contracts are in `cbr/openspec/`; the video
  agent's own spec stayed with the video agent; the bank rule keeps a bank at each workspace's
  root. The split is the shape §5 and §4.2 describe.
- **Ownership rule** — correct, and the direction that matters is the one the review cares about:
  CBR **owns** the 27 patterns and is **forbidden to read** them; the Decision sub-agent reads on
  its behalf. Both backwards phrases are gone. This is the benchmark the contract says fails
  outright if wrong, and it is right.
- **Read isolation** — 24 recorded tool calls across three CBR runs, 8 distinct paths, none under
  `video-editing-methodology-framework/`, none under `cbr/mental-model/`. The one surviving
  reference in `cbr/` is a provenance citation in a build record, which the contract explicitly
  says to leave alone. Corroborated from the other side: zero video-framework files were modified
  in this build window.

The only departure from §5 is the copy/remove **ordering** (finding 1) — a sequencing slip in the
earlier attempt, not a departure on shape, ownership, or isolation, and one that cost no data.
