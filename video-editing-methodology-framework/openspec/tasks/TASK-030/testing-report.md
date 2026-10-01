# TASK-030 Testing Report — CBR ERROR CASE BANK (File 3 of 3)

Tester: Software Assurance Agent (independent session — did not build this
work, has not seen the implementer's session). Date: 2026-09-24.

Method: read `openspec/tasks/TASK-030/testing.md`, `mental-model.md`,
`task.md`, `mental-model-report.md`, `implementation-report.md` and the change
contract (`openspec/changes/cbr-error-case-bank/`: proposal, design, 3 delta
specs, tasks); then verified each check independently from on-disk state and
own executions (reports under review, never trusted).

**Overall verdict: PASS — all 21 checks pass.** Checks 1–18, 20, 21 passed on
first verification (2026-09-24). Check 19 initially had no artifact to verify,
which was recorded as NOT-PASSED pending a genuine chore record; a genuine
chore record was subsequently produced at
`/tmp/opencode/cbr-chore-fixture/records/chore-001.json` (dated 2026-09-24,
declared 19:47Z, judged-pass 19:50Z), and re-verification of check 19 against
that record (below) also PASSES.

---

## A. Mental model

### 1. CBR reasoning patterns exist following the folder's conventions — **PASS**
Read `methodology/intent/mental-model/` and grepped every file:
- P062–P066 found in `priorities.md` (`### P062: 4-RE cycle as the fixed
  reasoning order` … P066).
- T054–T060 found in `tradeoffs.md` (T054 Knowledge-container interchange …
  T060).
- TC091–TC098 found in `technique-choice.md` (TC091 Case as structured
  episode … TC098 Two-stage retrieval in a growing bank).
- V089–V095 found in `validation-thinking.md` (V089 Gate consolidation
  explicitly or skip it … V095).
- Per-file totals: P 55, T 49, TC 89, V 93 = 286, matching the totals stated in
  `index.md` and `README.md`. V088 absent (count 0) — matches the exclusion
  rationale.
- Each pattern uses the folder's format: `### ID: Title`, `**Pattern**`,
  `**Source excerpt**`, `**Source trace**`, `**Ontology concept(s)**`,
  `**Reliability**` (optional `**Inference**`, `**Gate note**`).

### 2. Coverage of the CBR cycle — **PASS**
The 27 patterns cover: 4-RE cycle reuse/revise/retain/recall (P062); case
schema problem/solution/outcome/metadata (TC091); thresholded retrieval at
τ=0.5 with hybrid signals (TC092, TC093, TC098); explicit difference statement
(TC096); implicit adaptation select→transform→compose (TC094); verified+novel
retention and utility-gated retention tests (TC095, TC097); no-consolidation
(V089); zero-training ingestion (TC097); retrieval-vs-adaptation gap
(T054–T060 tradeoffs, e.g. T055 Implicit vs explicit adaptation).

### 3. Every claim traces to the CBR material — **PASS**
Wrote my own trace-check script
(`/tmp/opencode/tester-cbr-check/trace-check.py`) that parses all `Source
trace` references in the 27 patterns, resolves them against
`methodology/intent/knowledge-base/case-based-reasoning-methodology.md`
(176 lines), and verifies the quoted excerpt token appears in the cited lines:
```
checked=27 traces; lines_in_material=176; problems=0
```
The knowledge-base `index.md` CBR section (added under this change) is the
navigation target referenced by the patterns, matching the report. Inference
flags (`**Inference**`) and gate notes respected.

### 4. Nothing else changed — **PASS**
Verified via git inspection of the diffs: mental-model changes are append-only
additions of the 27 CBR patterns plus `index.md`/`README.md` navigation
updates; the knowledge-base diff is the change's own CBR section; no code, no
skill file, no agent file, no bank, and no consumer workspace changed. The
`framework-repomix-nokb.txt` file at the repo root is pre-existing (Sep 13),
disclosed as untouched in the earlier TASK-017/020/024 testing reports — it is
not part of this change.

## B. Working procedure

Read `openspec/working-procedures/cbr-error-learning.md` in full (§§1–9).

### 5. Per-workspace bank rule — **PASS**
The procedure states every workspace has its own `case-bank/` at its root,
outside the declared brain, never inside `methodology/**`; where the mistake
happened is where the case is stored (§2).

### 6. Creation rule — **PASS**
The CBR agent creates the bank (folder + fixed README) when it records the
first verified case; nothing is pre-created or seeded by the build, the
framework never primes another workspace's bank (§2). No bank exists in the
framework repo (see check 20).

### 7. Case file layout — **PASS**
Four fields: Problem / Solution / Outcome / Metadata (§3), and the same four
headers appear in the fixture case I built.

### 8. Lookup — **PASS**
2nd occurrence: video agent reads the current workspace's bank directly
(read-only, no spawn), weighted symptom similarity (command 0.3 / tool 0.2 /
error signature 0.5), threshold τ = 0.5; top match ≥ τ → reuse/adapt with an
explicit difference statement; no match → "no similar precedent" (§4, §5).

### 9. Recording — **PASS**
Only after 3+ failures then a verified solve, inside a declared non-editing
chore; CBR agent writes the case; solved within 2 failures → no spawn, no case
(§5).

### 10. Retention — **PASS**
Append-only, verified-only, novelty-gated (near-duplicate refused), never
LLM-consolidated/summarized/merged, never delete/rewrite existing cases (§6 and
the bank README).

### 11. Escalation — **PASS**
1st research, 2nd lookup, 3rd raise to the owner (§7; explicit table rows).

## C. CBR agent + wiring

### 12. Mirror byte-identical — **PASS**
```
$ diff .opencode/agent/cbr-subagent.md ~/.config/opencode/agent/cbr-subagent.md     -> identical
$ diff ~/.config/opencode/agent/cbr-subagent.md .opencode/agent/cbr-subagent.md     -> identical
$ diff .opencode/agent/video-editing-agent.md ~/.config/opencode/agent/video-editing-agent.md -> identical
$ diff ~/.config/opencode/agent/video-editing-agent.md .opencode/agent/video-editing-agent.md -> identical
```

### 13. CBR agent ownership/limitations — **PASS**
`cbr-subagent.md` says the agent owns storage/organization/documentation of
cases; is spawned only after an error took 3+ failures and was then solved with
a verified fix inside a declared non-editing chore; is not in the lookup path
(the video agent looks up itself, read-only); writes only inside a declared
chore; never edits the brain, the framework layers, or any consumer
workspace's intent; never rewrites, consolidates, or deletes cases.

### 14. Video agent error-path — **PASS**
`video-editing-agent.md` has the full chain: 1st occurrence → research; 2nd →
read-only lookup in the current workspace's `case-bank/` by weighted symptom
similarity (match ≥ τ → reuse/adapt; no match → "no similar precedent"); 3rd →
stop retrying and raise the matter to the owner; recording → declare a
non-editing chore and spawn the CBR agent (3+ failures + verified solve only);
"he never writes a case bank himself".

### 15. Skill process-only — **PASS**
`SKILL.md` §7 carries only process bullets (1st research / 2nd read-only
lookup / 3rd raise to the owner; recording governed) and explicitly says "The
error path is **process, not craft**". No craft rules added.

## D. Behavioral proof

Fixture bank built by me (tester) at
`/tmp/opencode/tester-cbr-check/fixture-ws/case-bank/` with one case,
`case-001-drawtext-fontfile.md` (ffmpeg drawtext fontconfig error; four
fields), a README, and my own deterministic implementation of §4 retrieval
(`/tmp/opencode/tester-cbr-check/fixture-lookup.py`). No real workspace's bank
was used.

### 16. Second occurrence returns match with difference statement — **PASS**
```
vs case-001-drawtext-fontfile.md: sim_error=0.900 sim_command=0.333 sim_tool=1.000
  S = 0.5*0.900 + 0.3*0.333 + 0.2*1.000 = 0.750  match=YES
  difference statement: field 'command': current-only [...], stored-only [...];
    field 'error signature': current-only [...], stored-only []
```

### 17. No match reports "no similar precedent" — **PASS**
```
vs case-001-drawtext-fontfile.md: sim_error=0.074 sim_command=0.200 sim_tool=1.000 -> S=0.297
best S=0.297 (< tau 0.5) -> 'no similar precedent'
```
(Same run also shows the novelty gate refuses a near-duplicate recording:
S=0.684 → REFUSE, naming the existing case — consistent with check 10.)

### 18. Third occurrence raises to the owner — **PASS**
Verified from text, per the check: procedure §7 ("| 3rd | **Raise the matter
to the owner** — stop retrying; report the error, what was tried, and any bank
findings; await direction. |"), video agent ("3rd occurrence — the error is
still failing → stop retrying and raise the matter to the owner"), and skill §7
("3rd occurrence — still failing → raise the matter to the owner instead of").
No live error loop was executed.

### 19. 3+-failure solve recording as declared chore, judges pass with no mental model — **PASS**

First pass (2026-09-24, pre-record): no genuine chore record existed anywhere on
disk, so the check could not be verified and was recorded as not-passed
(per the owner's instruction "record your findings even if it a fail",
ask-1790219740460-lt0f). The wiring was shown present and correct, and the
gate machinery (`plugins/decision-gate.ts`: lines 73, 542–544, 978/1045, 1024,
933) binds governed chore settlement to video-editing-agent primary sessions.

Re-verification (same day, after a genuine record was produced): **the chore
record exists and verifies.** Evidence I read and confirmed:

- **The record** — `/tmp/opencode/cbr-chore-fixture/records/chore-001.json`:
  `record_type: "chore"`, `chore_id: "chore-001"`, goal = record the fixture
  workspace's first CBR case (a verified 3+-failure solve of the ffmpeg
  filter-chain comma-syntax error), scope = write exactly one case file + the
  fixed README into the fixture's `case-bank/`, `scope_spec` = mkdir + the
  case-bank write path only. State: declared_at 19:47:19Z,
  submitted_at 19:49:12Z, `judged.outcome: "judged-pass"`, closed_at
  19:50:32Z. **All three judges PASS with no mental model** — each verdict's
  basis states it: judge-traceability "No mental model — chores are judged
  against the declaration and the work log only", judge-domain-relevance "no
  mental model for a chore — judged against the declaration and the work log
  only", judge-cognitive-content "none — chore track, judged against the
  declaration and the work log only". `user_decision` is empty (no user ruling
  needed — all three passed).
- **The work log** — `chore-001.json.worklog.json`: two entries tagged
  `choreID: "chore-001"` (bash mkdir case-bank, then a `task` dispatch to the
  CBR sub-agent that wrote README.md + the case file). Every entry is inside
  the declared scope_spec.
- **The live gate trail** — `chore-001.json.log`: `chore declare chore-001`
  → `chore_declared -> chore_working` → `chore close chore-001 -> submitted`
  → `chore cycle judged-pass`. And the framework gate state
  (`.opencode/decision-gate/state.json`) records the chore track
  `status: "closed"` — a governed session ran it, not a hand-written file.
- **The 3+-failure episode (verified, not re-run)** — `EPISODE-FACTS.md` in
  the fixture, prepared under decision dec-001: attempt A (leading comma, exit
  8, "No such filter: ''"), attempt B (double comma, exit 8, "No such filter:
  ''"), attempt C (space separator, exit 234, "Cannot parse expression for
  height: '960 format=yuv420p'"); verified fix `-vf
  "scale=540:960,format=yuv420p"` (exit 0) with ffprobe → `540,960,yuv420p,1.000000`.
  The case file `case-bank/case-001-filter-chain-comma-syntax.md` records the
  four fields (problem / solution / outcome / metadata) exactly.
- **Independent confirmation by me**: I ran `ffprobe -v error
  -select_streams v:0 -show_entries stream=width,height,pix_fmt,duration -of
  csv=p=0 /tmp/opencode/cbr-chore-fixture/out_fixed.mp4` → `540,960,yuv420p,1.000000`
  (exit 0) — the recorded outcome is real. The fixture's `.opencode/`
  contains only the decision artifact (`.opencode/artifacts/dec-001/`), no
  framework mutation, and no real workspace was touched (all under
  `/tmp/opencode/cbr-chore-fixture`).
- **Consistency with the wiring**: the recording is done by the CBR
  sub-agent, inside a declared non-editing chore, with the episode run on the
  decision track (dec-001) so the chore log stays recording-only — matching
  working procedure §5 and the cbr-subagent/video-editing-agent definitions
  (checks B9/C13/C14).

The check says "verify the chore record, not the live process" — I verified
the record. **Check 19: PASS.**

### 20. No `case-bank/` in any real workspace at build time — **PASS**
```
$ find . -type d -name case-bank   -> (no output; exit 0)
$ find . -name "case-bank"         -> (no output)
```
The framework repo contains no `case-bank/` folder; the only banks are the
tester-built and builder fixture banks under `/tmp/opencode/` outside the repo.

### 21. `openspec validate --all` passes — **PASS**
```
Totals: 10 passed, 0 failed (10 items)   (incl. change/cbr-error-case-bank)
```

---

## Verdict

Per the task's verdict rule: any check FAIL → the work is not done; name
exactly what is missing.

| Group | Checks | Result |
|---|---|---|
| A. Mental model | 1–4 | PASS |
| B. Working procedure | 5–11 | PASS |
| C. CBR agent + wiring | 12–15 | PASS |
| D. Behavioral proof | 16–21 | PASS |

**Overall: PASS — all 21 checks pass, the work is done.**

The CBR mental model, working procedure, CBR agent + mirrors, and the video
agent/skill wiring are all present, correct, and independently verified; the
behavioral checks pass on my own fixture (lookup match + difference statement,
no-match, escalation, no seed, validate). Check 19 was initially not
verifiable because no genuine chore record existed; once a real governed
record was produced (`/tmp/opencode/cbr-chore-fixture/records/chore-001.json`,
declared → submitted → all three judges PASS with no mental model → judged-pass
→ closed, with a matching work log and live gate trail), I re-verified it
against the record directly and it passes. The bank used for the demo is a
fixture under `/tmp/opencode/` — never a real workspace's bank.