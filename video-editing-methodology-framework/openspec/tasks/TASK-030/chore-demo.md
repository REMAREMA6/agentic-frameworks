# TASK-030 — Chore demo: produce the genuine governed chore record (the small chore the video agent runs)

**THIS FILE IS THE COMPLETE RUNBOOK — READ IT FIRST, THEN FOLLOW EVERY STEP.**

Build date: 2026-09-24 (revised same day — shape corrected four times: first
after the live attempt exposed two gate walls; then after owner review, when the
episode preparation was moved **in-session** under the editing-decision track
instead of an ungoverned scratch session; made fully self-contained same day;
then after the live dec-001 judge disagreement — A.1's scout prompt did not
hand the senior the runbook's own A.4 episode, so the decision document
diverged and the traceability judge correctly FAILed; A.1 now points the scout
at §4 A.4 so the document mirrors the runbook; then after the completed demo —
the chore's `scope_spec` omitted the `task` tool, but the recording work's
second edit-capable entry IS the CBR-agent spawn (`task`), so the mechanical
scope check flagged it out-of-scope even though all three judges passed
judgment; B.1 now declares `task` with `args_includes` `cbr-subagent` +
the bank path). This is the
missing artifact the tester's check 19 demands: **a genuine governed chore
record** (`chore-*.json` + worklog) of a 3+-failure solve recorded as a declared
non-editing chore and passed by the three judges with **no mental model**.
Everything else in TASK-030 is verified (testing checks 1–18, 20, 21 PASS). This
chore is what produces the record.

## 0. READ THIS FIRST — how to use this file (do not skip)

You are a **fresh `video-editing-agent` opencode session** launched with your
**working directory (cwd) set to the fixture workspace**
`/tmp/opencode/cbr-chore-fixture/`. Your job: run **all** of this runbook
yourself, end to end, in this one session. No terminal, no owner, no second
session.

- This runbook lives at:
  `/home/lordwhitefire/video-editing-methodology-framework/openspec/tasks/TASK-030/chore-demo.md`
- Everything you need is **in this file**: the gate state to confirm, the two
  tracks to run, the exact commands, the exact dispatch to the CBR agent, the
  verbatim README + case template the CBR agent must write, the judge subagent
  types, the "done" checklist, and the red lines.
- Do NOT re-run anything that belongs to a phase you have already completed.
- If any tool refuses, **stop and report** — never bypass a gate refusal.
- **THIS FILE IS AUTHORITATIVE — DO NOT INVESTIGATE.** The gate-enabler check is
  the step right below; it is the only verification this runbook requires. Do NOT
  read the gate plugin sources beyond that grep, the specs, the working
  procedures, the domain brain, the methodology docs, or opencode storage —
  nothing here needs re-derivation or re-verification. If a step succeeds, move
  to the next step; do not double-check. Reading anything beyond this file and
  the paths it names is out of scope and will only burn your context.

### Absolute paths you will use (all of them)

| Thing | Path |
|---|---|
| This runbook | `/home/lordwhitefire/video-editing-methodology-framework/openspec/tasks/TASK-030/chore-demo.md` |
| Gate plugin (loaded copy) | `~/.config/opencode/plugins/decision-gate.ts` |
| Gate plugin (repo mirror) | `/home/lordwhitefire/video-editing-methodology-framework/plugins/decision-gate.ts` |
| CBR working procedure | `/home/lordwhitefire/video-editing-methodology-framework/openspec/working-procedures/cbr-error-learning.md` |
| CBR agent definition | `/home/lordwhitefire/video-editing-methodology-framework/.opencode/agent/cbr-subagent.md` (mirror: `~/.config/opencode/agent/cbr-subagent.md`) |
| Gate enabler report | `/home/lordwhitefire/video-editing-methodology-framework/openspec/tasks/TASK-030/gate-enabler-implementation-report.md` |
| Fixture workspace (your cwd) | `/tmp/opencode/cbr-chore-fixture/` |
| Decision record | `/tmp/opencode/cbr-chore-fixture/records/dec-001.json` |
| Chore record | `/tmp/opencode/cbr-chore-fixture/records/chore-001.json` |
| Episode facts | `/tmp/opencode/cbr-chore-fixture/EPISODE-FACTS.md` |
| Case bank (created by CBR agent) | `/tmp/opencode/cbr-chore-fixture/case-bank/` |

### Verify the gate enabler is live BEFORE starting (3 seconds)

The D7 spawn gate must already permit an edit-capable subagent while a chore is
open (owner ruling 2026-09-24). Confirm by reading the loaded plugin and finding
the OR-branch — the task-spawn guard must read
`if (s.phase !== "acting" && !choreOpen(s.chore))` (or equivalent), and the
chore input param must be passed into the spawn-branch closure:

```bash
grep -n "choreOpen" ~/.config/opencode/plugins/decision-gate.ts
diff ~/.config/opencode/plugins/decision-gate.ts /home/lordwhitefire/video-editing-methodology-framework/plugins/decision-gate.ts | head -20
```

The `diff` must show ONLY the documented 7-line MIRROR header (lines 4–10 of the
repo copy). If the OR-branch is missing, **STOP — do not run the demo** — the
chore will fail at the spawn and leave a stuck-open state. Report back.

## 1. Who runs this — and who must NOT

- **Run by:** a fresh opencode session whose **primary agent is
  `video-editing-agent`**, launched with its working directory set to the fixture
  workspace `/tmp/opencode/cbr-chore-fixture/`. Only such a session is governed
  for chore settlement — the gate (`plugins/decision-gate.ts`,
  `isVideoEditingSession`) binds `chore_declared → chore_working → submitted →
  closed` to `video-editing-agent` primary sessions. That is why the builder's
  session could not and should not produce this.
- **Must NOT run this:** the builder, the tester, or the Architect session — any
  other session will deterministically refuse at `chore_cycle`, and a live attempt
  would only create a stuck-open state file.
- This is a **declared demonstration** in a scratch fixture — never a real
  workspace, never the framework repo, never shorts-studio. Nothing here touches a
  real `case-bank/`.
- The ONE session does **all** of it: the episode preparation (under an editing
  decision) **and** the recording (under the chore). No terminal, no owner, no
  second session.

## 2. Prerequisite — the gate enabler (owner ruling 2026-09-24)

Before this demo can succeed, the D7 spawn gate must permit an edit-capable
subagent to be spawned **while a chore is open** — because the CBR agent is
edit-capable by permission profile and the recording requires spawning it inside
the declared chore. This is change task 4.3 (`openspec/tasks/TASK-030/task.md`
§6). Until it is built, `tool.execute.before` refuses the CBR-agent spawn inside a
chore (spawns require editing phase `acting`, which a chore never sets). Do NOT
attempt this demo before that change is live — it will fail at the spawn and leave
a stuck-open state. (Built 2026-09-24: both plugin copies edited, `choreOpen(s.chore)`
OR-branch added; record in `openspec/tasks/TASK-030/gate-enabler-implementation-report.md`.)
**You already verified it live in section 0.**

## 3. Corrected shape — one session, two sequential governed tracks

The gate permits edit-capable tools (bash, write, edit, spawning subagents) under
exactly two conditions: an **editing decision** in `acting`, or an
**open chore** (`chore_working`, not yet submitted). The demo needs BOTH kinds of
work, and each kind must stay in its own container:

- **The episode** (real ffmpeg failures + verified fix) is *editing work* → it
  belongs in the **decision track**. Running it there means the commands are
  permitted AND are logged in the decision work log, where they are **in scope**
  of the decision's declared `scope_spec`.
- **The case record** is *non-editing work* → it belongs in the **chore track**.
  The chore's `scope_spec` is deliberately recording-only (mkdir + case-bank
  writes) so the traceability judge sees a clean work log with NO ffmpeg entries.

Why not run the episode inside the chore? It would be logged into the chore work
log, fall outside the chore's recording-only scope, and fail the traceability
judge. Why not from idle? Bash is refused while idle, before any track is open.
Why not a separate ungoverned session? That was the previous shape — the owner
review rejected it: the video agent CAN run its own real commands, through the
decision track, exactly as it does for real editing work. So:

```
DECISION track (dec-001):  declare (writes the record, moves straight to acting)
                           → run the episode → save EPISODE-FACTS.md
                           → close → 3 judges (mental model) → cycle judged-pass → idle
CHORE track (chore-001):   declare → working → spawn CBR agent → it writes the case
                           → close → 3 judges (NO mental model) → cycle judged-pass → idle
```

## 4. Phase A — the episode, under an editing decision (track 1)

### A.1 Scout the brain for the decision document

Run the normal decision-subagent scout for this decision, per the video-editing
methodology. Use the `task` tool with **`subagent_type`: `decision-subagent`**
and a prompt that **hands the scout THIS RUNBOOK's own episode** — the scout must
derive the decision document from the runbook, not invent a different episode.
Suggested prompt: "Scout for the decision document for: Prepare the CBR demo
episode exactly as specified in `/home/lordwhitefire/video-editing-methodology-framework/openspec/tasks/TASK-030/chore-demo.md`
§4 A.4 and §8 — generate a 540x960 1s vertical clip (`in.mp4`), run the three
genuinely failing ffmpeg filter-chain comma-syntax attempts (leading comma,
double comma, space separator), run the verified fix, verify with ffprobe, and
write `EPISODE-FACTS.md` per the §8 template — all inside
`/tmp/opencode/cbr-chore-fixture`. The fixture workspace's brain is absent by
design (report `workspace absent — checked, none found`, write no declaration
file); scout the framework brain (ffmpeg/probe/verification patterns) for the
`informed_by` citations. Mirror the runbook's episode and deliverable in the
decision document — do not re-derive or substitute a different episode." The
subagent writes the decision document to
`/tmp/opencode/cbr-chore-fixture/.opencode/artifacts/dec-001/decision.md` and
returns the minimal fields (the `informed_by` entries, the `Domain consulted`
evidence, and the directive). Use what he returns — never invent citations.
**Spawn him once; resume the same session for every later dispatch in this run** —
do not spawn a second decision sub-agent.

### A.2 Declare the editing decision

Call `decide_declare` with:

| Field | Value |
|---|---|
| `decision_id` | `dec-001` |
| `scope` | Prepare the CBR demo episode in the scratch fixture `/tmp/opencode/cbr-chore-fixture`: reset the fixture, generate a 540x960 1s input, run three genuinely failing ffmpeg filter-chain comma-syntax attempts (leading comma, double comma, space separator), capture verbatim error outputs, run the verified fix, verify with ffprobe, and save `EPISODE-FACTS.md`. Declared demonstration only. |
| `scope_spec` | `[ { "tool": "bash", "args_includes": ["/tmp/opencode/cbr-chore-fixture"] }, { "tool": "write", "args_includes": ["/tmp/opencode/cbr-chore-fixture/EPISODE-FACTS.md"] } ]` |
| `goal` | CBR demo episode preparation — real ffmpeg failures and a verified fix, produced under the editing decision track so the chore's work log stays recording-only. |
| `reason` | The chore's scope is recording-only by design; the episode commands must not enter the chore work log. The decision track (`acting`) is the normal container where edit-capable commands are permitted and logged in-scope. |
| `informed_by` | the brain citations returned by the decision-subagent scout (A.1) |
| `domain_consulted` | what the scout reported (framework-brain ffmpeg/verify entries, or `workspace absent — checked, none found` if none) |
| `record_path` | `/tmp/opencode/cbr-chore-fixture/records/dec-001.json` |

### A.3 Declare moves straight to acting

`decide_declare` writes the decision record (with `declared_at`), enforces the
structural completeness check (fields present, non-empty), and moves the phase
straight to `acting` in the same call — there is no separate approval step and no
further gate call before action. Handle any rejection (a missing field) by
fixing the decision document — never by bypassing.

### A.4 Act — run the episode

You are already `acting` from the declare. Run the real episode. Every bash call
must carry the fixture path (it is the scope rule), e.g.
`cd /tmp/opencode/cbr-chore-fixture && ...`:

```bash
rm -rf /tmp/opencode/cbr-chore-fixture
mkdir -p /tmp/opencode/cbr-chore-fixture/records
cd /tmp/opencode/cbr-chore-fixture
ffmpeg -y -f lavfi -i color=c=blue:s=540x960:d=1 -c:v libx264 -pix_fmt yuv420p in.mp4
```

**Failed attempt 1 (leading comma):**
`ffmpeg -y -i in.mp4 -vf ",scale=540:960" -c:v libx264 -pix_fmt yuv420p out_a.mp4`
→ expect exit 8, `No such filter: ''` / `Filter not found`.
Save the full output to `full_a.txt`.

**Failed attempt 2 (double comma):**
`ffmpeg -y -i in.mp4 -vf "scale=540:960,,format=yuv420p" -c:v libx264 -pix_fmt yuv420p out_b.mp4`
→ expect exit 8, empty filter between the commas (`No such filter: ''`).
Save the full output to `full_b.txt`.

**Failed attempt 3 (space instead of comma):**
`ffmpeg -y -i in.mp4 -vf "scale=540:960 format=yuv420p" -c:v libx264 -pix_fmt yuv420p out_c.mp4`
→ expect exit 234, `Cannot parse expression for height: '960 format=yuv420p'`.
Save the full output to `full_c.txt`.

**Verified solve (single commas between filters):**
`ffmpeg -y -i in.mp4 -vf "scale=540:960,format=yuv420p" -c:v libx264 -pix_fmt yuv420p out_fixed.mp4`
→ exit 0, file exists. **Verify concretely** (the outcome evidence the CBR
agent's verification gate requires):

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,pix_fmt,duration -of csv=p=0 out_fixed.mp4
```

Expected: `540,960,yuv420p,1.000000`. Then write `EPISODE-FACTS.md` using the
template in section 8 of this runbook.

> **Honesty rule (fired 2026-09-24):** a trailing comma (`"scale=540:960,"`) is
> **tolerated** by ffmpeg 6.1.1 (exit 0, file written) — not a real failure. Do
> not use it as an attempt. If any *other* "expected failure" unexpectedly
> succeeds, **stop and report** — do not force the 3-failure count and do not
> force a case. Scenario integrity beats the demo.

### A.5 Close, judge, conclude

1. `decide_close(decision_id=dec-001)` — opens evaluation;
   edit-capable calls are blocked while judging runs.
2. Collect the **three judges' verdicts** for the decision (mental-model
   evaluation of the work against the framework's editing mental model). Use the
   `task` tool with these exact `subagent_type`s:
   - `judge-traceability` — does the work trace back to the decision document/brain basis?
   - `judge-domain-relevance` — is the work about the declared task?
   - `judge-cognitive-content` — is this real expert cognition, not a restated fact?
   Each judge **writes its verdict artifact** to
   `/tmp/opencode/cbr-chore-fixture/.opencode/artifacts/dec-001/judge-<name>.md`
   and returns a one-line confirmation (`Verdict: PASS/FAIL — written to <path>`).
   Read the three verdict artifacts.
3. **All PASS** → `decide_cycle(decision_id=dec-001, outcome="judged-pass",
   verdicts=[three PASS verdicts], record_path=...)`. The cycle
   reaches closed (returns to idle).
   **Any judge FAIL** → **stop, do not settle it yourself** — bring the decision
   record, the work log, and the judge verdict artifacts to the owner and wait
   for the ruling. Never auto-resolve a judge failure or disagreement yourself.

## 5. Phase B — the recording chore (track 2)

### B.1 Declare the non-editing chore

Call `chore_declare` with exactly:

| Field | Value |
|---|---|
| `chore_id` | `chore-001` |
| `goal` | Record the fixture workspace's first CBR case: a verified 3+-failure solve of the ffmpeg filter-chain comma-syntax error; declared demonstration in `/tmp/opencode/cbr-chore-fixture` (never a real workspace). The episode itself was executed under decision dec-001 — this chore only documents it. |
| `scope` | Write exactly one case file + the fixed README into `/tmp/opencode/cbr-chore-fixture/case-bank/` (bank created on this first record, per working procedure §2). Nothing else anywhere. |
| `scope_spec` | `[ { "tool": "bash", "args_includes": ["mkdir", "/tmp/opencode/cbr-chore-fixture/case-bank"] }, { "tool": "write", "args_includes": ["/tmp/opencode/cbr-chore-fixture/case-bank/"] }, { "tool": "task", "args_includes": ["cbr-subagent", "/tmp/opencode/cbr-chore-fixture/case-bank/"] } ]` |
| `record_path` | `/tmp/opencode/cbr-chore-fixture/records/chore-001.json` |

Accepted only when no cycle is open on either track (dec-001 is closed). The
first edit-capable call after declaring flips the track to `chore_working` and is
permitted.

> **Scope must name the spawn (fired 2026-09-24):** the chore's edit-capable work
> log records the CBR-agent spawn as a `task` entry (subagent tool calls never
> reach the hook — the D7 blind spot), so the declared `scope_spec` must include
> `task` with `args_includes` `cbr-subagent` + the bank path. Omitting it passes
> the judges by judgment but fails the mechanical scope check (`decide_compare`
> flags `extra_work`).

### B.2 Spawn the CBR agent inside the chore (permitted by the gate enabler)

Use the `task` tool with **`subagent_type`: `cbr-subagent`** and hand it exactly
**two things** (per its definition — dispatch + workspace):

**The dispatch** (from `EPISODE-FACTS.md` — do not re-run the commands):

- failing commands (attempts 1–3): leading comma, double comma, space separator —
  same class, `-vf` chain syntax;
- error messages / exit codes: the recorded real outputs from the decision run
  (exits 8, 8, 234);
- expected vs actual: expected a 540x960 yuv420p 1s output; actual: no output,
  filter-graph parse errors;
- verified fix: `-vf "scale=540:960,format=yuv420p"` — single commas between
  filters, no leading/double comma, no space separator;
- outcome evidence: exit 0, `ffprobe` shows `540,960,yuv420p`, duration 1s;
- workspace (the second thing): `/tmp/opencode/cbr-chore-fixture`.

The CBR agent will: derive the bank location (`/tmp/opencode/cbr-chore-fixture/case-bank/`);
**create the bank (folder + the fixed README — verbatim text in section 9 of this
runbook)** because this is the first case; apply the **verification gate**
(concrete outcome above) and the **novelty gate** (first case — no existing case,
so no near-duplicate); and write
`case-bank/case-001-filter-chain-comma-syntax.md` with exactly the four fields
(problem / solution / outcome / metadata — template in section 10).

### B.3 Close and judge

1. `chore_close(chore_id=chore-001)` — marks submitted, blocks
   edit-capable calls while the judges run.
2. Collect the **three judges' verdicts** using the same `subagent_type`s as
   A.5 (`judge-traceability`, `judge-cognitive-content`, `judge-domain-relevance`),
   each checking the case file and the work log **against the declaration with no
   mental model**:
   - traceability: every edit-capable work-log entry falls inside the declared
     scope (the two `scope_spec` patterns above); the episode commands must NOT
     appear in the work log;
   - domain-relevance: the case is about the declared goal (the ffmpeg filter-chain
     error);
   - cognitive-content: the recording is a genuine declared episode — real
     commands, real error outputs, real verified outcome, documented, not
     fabricated.
3. `chore_cycle(chore_id=chore-001, outcome="judged-pass", verdicts=[three PASS
   verdicts each with judge/verdict/evidence/basis], record_path=...)`.

All three must PASS for the cycle to reach **closed**. Judge disagreement → stop,
do not settle it yourself, bring it to the owner.

## 6. What "done" looks like (all under the fixture, nothing in the repo)

- `/tmp/opencode/cbr-chore-fixture/records/dec-001.json` — decision record, state
  `closed` (declared → acting → evaluating → judged-pass);
- `/tmp/opencode/cbr-chore-fixture/records/dec-001.worklog.json` — the decision's
  work log: the episode commands, all within the decision scope;
- `/tmp/opencode/cbr-chore-fixture/records/chore-001.json` — state `closed`
  (declared → working → submitted → judged-pass);
- `/tmp/opencode/cbr-chore-fixture/records/chore-001.worklog.json` — the chore's
  work log: the edit-capable entries, all within the declared scope (mkdir + the
  two case-bank writes; NO ffmpeg entries);
- `/tmp/opencode/cbr-chore-fixture/EPISODE-FACTS.md` — the episode facts
  (section 8);
- `/tmp/opencode/cbr-chore-fixture/case-bank/README.md` — the fixed README
  (section 9);
- `/tmp/opencode/cbr-chore-fixture/case-bank/case-001-filter-chain-comma-syntax.md`
  — the four-field case file (section 10);
- no `case-bank/` anywhere else; the framework repo and shorts-studio untouched.

**Self-check — run this before reporting:**
```bash
find /tmp/opencode/cbr-chore-fixture -name "dec-*.json" -o -name "chore-*.json" -o -name "*.worklog.json"
find /home/lordwhitefire/video-editing-methodology-framework -type d -name case-bank   # expect empty
ls -la /tmp/opencode/cbr-chore-fixture/case-bank/
```

Re-verification (what the tester runs again, later):
```bash
find /tmp/opencode/cbr-chore-fixture -name "dec-*.json" -o -name "chore-*.json" -o -name "*.worklog.json"
find /home/lordwhitefire/video-editing-methodology-framework -type d -name case-bank   # expect empty
```

## 7. Red lines

- Never create or touch a bank in any real workspace; never seed anything.
- Never fabricate: real commands, real outputs, real verdicts; the case content
  comes from the actual run.
- The episode runs ONLY inside the decision (dec-001) — never inside the chore;
  the chore's work log must contain only the recording writes.
- Never bypass a gate refusal — if a tool refuses, report and stop.
- Report your completed run back to the owner (paths + the closed states of both
  records), so the tester can re-run check 19.

## 8. EPISODE-FACTS.md — exact template (Phase A.4 writes this)

```markdown
# CBR Case-001 Episode Facts — prepared under decision dec-001

Prepared in the governed decision track (dec-001, acting) on the fixture
workspace. The recording chore (chore-001) must NOT re-run any of this — it only
reads this file and records the case.

## Scenario
Error class: filter-chain comma-syntax errors in ffmpeg -vf.
Attempts A/B/C: leading comma, double comma, space separator.
Fix: single commas between filters. Verified via ffprobe.

## Input
- in.mp4 — 540x960, 1.000000s:
  ffmpeg -y -f lavfi -i color=c=blue:s=540x960:d=1 -c:v libx264 -pix_fmt yuv420p in.mp4

## Attempt A — leading comma
COMMAND: ffmpeg -y -i in.mp4 -vf ",scale=540:960" -c:v libx264 -pix_fmt yuv420p out_a.mp4
EXIT: 8
ERROR TAIL:
<verbatim from full_a.txt>

## Attempt B — double comma
COMMAND: ffmpeg -y -i in.mp4 -vf "scale=540:960,,format=yuv420p" -c:v libx264 -pix_fmt yuv420p out_b.mp4
EXIT: 8
ERROR TAIL:
<verbatim from full_b.txt>

## Attempt C — space instead of comma
COMMAND: ffmpeg -y -i in.mp4 -vf "scale=540:960 format=yuv420p" -c:v libx264 -pix_fmt yuv420p out_c.mp4
EXIT: 234
ERROR TAIL:
<verbatim from full_c.txt>

## Fix (verified)
COMMAND: ffmpeg -y -i in.mp4 -vf "scale=540:960,format=yuv420p" -c:v libx264 -pix_fmt yuv420p out_fixed.mp4
EXIT: 0

## Verification
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,pix_fmt,duration -of csv=p=0 out_fixed.mp4
=> 540,960,yuv420p,1.000000
```

## 9. The fixed README — verbatim text the CBR agent writes to `case-bank/README.md`

```markdown
# Case bank — /tmp/opencode/cbr-chore-fixture

This workspace's memory of solved operational errors. Where the mistake
happened is where the case is stored: errors made while working here are
recorded here, in this workspace's own case-bank. This bank is not part of this
workspace's declared brain (it sits outside every `.opencode/domain-brain.json`
path) and is not inside any `methodology/**`.

## Case fields — one plain markdown file per solved error

- Problem — the command, its error message, expected vs actual behavior.
- Solution — the verified fix.
- Outcome — how the fix was verified (probe, validate, or a concrete check).
- Metadata — date, workspace, tool, related files.

## Retention rules

- Append-only: existing case files are never rewritten, consolidated, or deleted.
- Verified-only: a case is recorded only after its fix is verified with a
  concrete, checked outcome.
- Novelty-gated: near-duplicate problems are refused; no new file is written for
  a problem an existing case already covers.
- Raw episodes: cases stay raw verified episodes — never LLM-summarized or
  merged.

## Who writes here

The CBR agent (`cbr-subagent`) is the only writer. It created this bank when it
recorded the first verified case, and it records new cases only inside a
declared non-editing chore. The video editing agent reads only.
```

## 10. The case file — exact template the CBR agent writes to `case-bank/case-001-filter-chain-comma-syntax.md`

```markdown
# Case 001 — ffmpeg filter-chain comma syntax

## Problem
- Command: ffmpeg -y -i in.mp4 -vf ",scale=540:960" -c:v libx264 -pix_fmt yuv420p out_a.mp4
  (attempts B and C: "scale=540:960,,format=yuv420p" → exit 8; "scale=540:960 format=yuv420p" → exit 234)
- Error: No such filter: '' / Filter not found (exit 8); Cannot parse expression for height: '960 format=yuv420p' (exit 234)
- Expected: a 540x960 yuv420p 1s output file
- Actual: no output file; filter-graph parse errors

## Solution
-vf "scale=540:960,format=yuv420p" — single commas between filters, no leading
or double comma, no space separator.

## Outcome
ffmpeg exited 0 and produced out_fixed.mp4;
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,pix_fmt,duration -of csv=p=0 out_fixed.mp4
→ 540,960,yuv420p,1.000000

## Metadata
- Date: <YYYY-MM-DD>
- Workspace: /tmp/opencode/cbr-chore-fixture
- Tool: ffmpeg (6.1.1)
- Related files: EPISODE-FACTS.md, in.mp4, out_fixed.mp4, full_a.txt, full_b.txt, full_c.txt
```