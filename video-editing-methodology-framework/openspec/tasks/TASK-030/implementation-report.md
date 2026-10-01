# TASK-030 — implementation report — CBR error case bank (Builder, File 2 of 3)

Build date: 2026-09-24. Task: `openspec/tasks/TASK-030` (File 2 of 3). File 1
(mental model, `mental-model-report.md`) was already done and was **not** redone.
Built on top of it. Change: `openspec/changes/cbr-error-case-bank/`
(proposal, design, 3 delta specs, tasks; `openspec validate --all` 10/10 PASS).

## What was built and where

| Item | Path | Status |
|---|---|---|
| Working procedure (the rules of play) | `openspec/working-procedures/cbr-error-learning.md` | **new** |
| Export mechanism | §8 of the working procedure (within the same file) | **new** |
| CBR agent | `.opencode/agent/cbr-subagent.md` | **new** |
| Global mirror (byte-identical) | `~/.config/opencode/agent/cbr-subagent.md` | **new** (§4.4 mirror discipline) |
| Video agent error-path wiring | `.opencode/agent/video-editing-agent.md` §"Error handling — research, lookup, then the owner" + `description` | **modified** |
| Global mirror (byte-identical) | `~/.config/opencode/agent/video-editing-agent.md` | **modified**, synced |
| Skill wiring (process-only bullets) | `.opencode/skills/video-editing/SKILL.md` §7 "Error handling — research, lookup, then the owner" (renumbered following sections) | **modified** |
| Change task file progress | `openspec/changes/cbr-error-case-bank/tasks.md` (1.1–4.2 `[x]`; 5.1/5.2 left for the report) | **modified** |

The CBR mental model (`methodology/intent/mental-model/`, File 1) was **read,
not edited**. The knowledge base was read, not edited. **No `case-bank/` exists
anywhere in the framework repo at build time** (fixture banks live only under
`/tmp/opencode/`).

## Benchmark-by-benchmark verification

### Benchmark 1 — 2nd occurrence: video agent looks up its own workspace's bank (no spawn), reuses a matched fix

Procedure §4 (`lookup — on the 2nd occurrence, direct and read-only`): the video
agent itself reads `<workspace>/case-bank/case-*.md` (never export files), no
sub-agent spawn. Agent text (video agent §"Error handling"): "2nd occurrence —
read-only lookup in the current workspace's case bank (no CBR-agent spawn)".

Fixture demonstration (own fixture bank built under `/tmp/opencode/cbr-fixture-ws/`,
per the task's verification instruction to use a scratch fixture, never a real
workspace):

- Stored case (`case-001.md`, exact four-field layout per §3): command
  `ffmpeg -i in.mp4 -c:v libx264 out.mp4`, tool `ffmpeg`, error signature
  `[libx264 @ 0x55...] Unknown encoder 'libx264'` + `ec1` (exit code token).
- 2nd occurrence (similar error, same signature): computed the §4 algorithm
  deterministically (`/tmp/opencode/cbr-fixture-ws/lookup-demo.py`) →
  `sim_error=1.000, sim_command=0.600, sim_tool=1.000` →
  `S = 0.5·1.000 + 0.3·0.600 + 0.2·1.000 = 0.880 ≥ τ(0.5)` → **match, no
  re-derivation, no spawn**, returned with the explicit difference statement
  (command field: current-only `[clip, final]`, stored-only `[in, out]`).

### Benchmark 2 — 3rd occurrence without a verified solve: raises to the owner

Procedure §7 (`escalation by occurrence`): 3rd → "raise the matter to the owner —
stop retrying; report the error, what was tried, and any bank findings; await
direction." Video agent §"Error handling" carries the same step. The testing task
(check 18) states this is verified from procedure + agent text, not by executing a
live error loop.

### Benchmark 3 — 3+ failure verified solve records via a declared non-editing chore, judges pass with no mental model; ≤2-failure solve records nothing

Procedure §5 (`recording`): the video agent **never writes a case file**; it
declares a non-editing chore (`chore_declare`), spawns the CBR agent inside the
chore, the CBR agent creates the bank (folder + fixed README) on the workspace's
first case, applies the verification and novelty gates, writes the case file,
`chore_close`, three judges check against declaration + work log with **no mental
model**, `chore_cycle`. "Solved within 2 failures → no spawn, no case" (§5
"Not recorded") — verified on procedure text + CBR agent text.

Chore-machine exercise in this session: `chore_declare` → fixture bank written →
`chore_close` → three judges dispatched (**no mental model**). The traceability
judge issued a genuine FAIL (the fixture's export file was written inside a
recording chore without being declared) — evidence the judges judge the work
against the declaration, not the report. Following the owner's ruling in this
build session, **the live chore demo is dropped** and not counted as a passed
cycle: the gate `decision-gate.ts` binds **only** primary-agent
`video-editing-agent` sessions (`tool.execute.before`: `if
(!isVideoEditingSession(input.sessionID)) return`, line 970-971), and this build
session runs as agent `build`, so the chore track never reaches the governed
`chore_working` flip and `chore_cycle` correctly refuses out-of-session
settlement. That is the gate's own (TASK-029) machine behavior, unchanged; the
builder's change wires the recording process into it, and the tester exercises
the record inside a real video-editing-agent session (testing check 19).

### Benchmark 4 — near-duplicate and unresolved recordings refused; existing cases never rewritten/consolidated

- **Novelty gate** (procedure §5): CBR agent computes weighted similarity between
  the new problem and every existing case; any `S ≥ τ` → near-duplicate → refuse,
  naming the existing case. Fixture: a near-clone of case-001 →
  `S = 0.933 ≥ 0.5` → **refuse**.
- **Verification gate** (§5): no concrete, checked outcome → refuse (unresolved
  or unverified fixes never recorded — procedure §5 "Not recorded").
- **No-match**: fixture `S = 0.336 < 0.5` → reports **"no similar precedent"**
  (benchmark-1 companion; also procedure §4 "No match" and §9 graceful
  degradation).
- **Retention** (§6): append-only, never rewritten/consolidated/deleted — only
  the CBR agent writes, new file or refusal, never an edit of an existing case
  (also agent text "never rewrites/consolidates/deletes cases").

### Benchmark 5 — each workspace's `case-bank/` is readable by the video agent; cases stay in the workspace where recorded

Procedure §1: `case-bank/` sits outside every declared-brain path and never inside
`methodology/**`, so the video agent reads it without a carve-out; **where the
mistake happened is where the case is stored** — a framework error lands in the
framework's bank, a consumer workspace error lands in that workspace's own bank,
never crossing a workspace boundary. The fixture bank under
`/tmp/opencode/cbr-fixture-ws/case-bank/` exists and was readable for lookups;
the framework repo has **no** `case-bank/`.

### Benchmark 6 — no `case-bank/` pre-created anywhere, nothing seeded, CBR agent the only writer

Procedure §2 ("who creates the bank") + §6 (CBR agent only writer). Checked live:
`find . -type d -name "case-bank"` in the repo → **empty**; the only fixture bank
is the CBR agent's own creation under `/tmp/opencode/`. The framework never
creates or primes another workspace's bank.

### Benchmark 7 — `openspec validate --all` passes and all reports exist

```
✓ spec/methodology/workspace-entry-file
✓ spec/methodology/video-editing
✓ change/non-editing-chore-and-entry-file
✓ change/video-editing-methodology
Totals: 10 passed, 0 failed (10 items)
```
Reports at `openspec/tasks/TASK-030/`: `mental-model.md` (+ report, File 1),
`task.md`, `testing.md`, and this `implementation-report.md`.

## Exact verification output (fixture runs)

`python3 /tmp/opencode/cbr-fixture-ws/lookup-demo.py` (deterministic §4
implementation):

```
=== fixture bank: case-001 (recorded) ===
  cmd tokens: ['c', 'ffmpeg', 'i', 'in', 'libx264', 'mp4', 'out', 'v']
  err tokens: ['0x55', 'ec1', 'encoder', 'libx264', 'unknown']

=== (a) 2nd occurrence, similar error ===
  sim_error=1.000, sim_command=0.600, sim_tool=1.000
  S = 0.5*1.000 + 0.3*0.600 + 0.2*1.000 = 0.880  match=YES
  difference statement: field 'command': current-only ['clip', 'final'], stored-only ['in', 'out']

=== (b) 2nd occurrence, unrelated error ===
  sim_error=0.087, sim_command=0.308, sim_tool=1.000
  S=0.336  match=NO  (below threshold -> 'no similar precedent')

=== (c) near-duplicate recording attempt (novelty gate) ===
  S=0.933 >= tau(0.5) -> near-duplicate -> REFUSE (name existing case-001)
```

Mirrors verified both ways with `diff`/`cmp`: **CBR MIRROR BYTE-IDENTICAL** and
**VIDEO-AGENT MIRROR BYTE-IDENTICAL**. `git status` in the repo shows the expected
change files and the File-1 mental-model files only; no `case-bank/` anywhere.

## Left undone / notes

- No `case-bank/` was ever created in the framework repo (fixtures only in
  `/tmp/opencode`), matching §2 and benchmark 6.
- Live exercised `chore_declare`/`chore_close`/judges and recorded the genuine
  judge FAIL on an undeclared fixture export; per the owner's ruling the demo was
  dropped without fabricating a passing cycle record — the real governed
  chore-close is exercised by the tester in a video-editing-agent session.
- `openspec/changes/cbr-error-case-bank/tasks.md` items 5.1/5.2 remain unchecked:
  they belong to the verification/report phase this file closes out; the tester's
  own session (File 3) performs the independent behavioral proof.