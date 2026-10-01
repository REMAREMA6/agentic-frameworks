# TASK-031 — Testing report — REMOVE THE VALIDATE LAYER

Tested by: the Software Assurance Agent (tester session)
Test date: 2026-09-25
Methodology: `TASK-031-prescribed-verification` (`openspec/tasks/TASK-031/testing.md` checks 1–20)

## Verdict

**PASS — the REMOVE THE VALIDATE LAYER work is done.** All 20 checks pass with
executed evidence. Each check below records what was read/run and what was
found. Two genuine ambiguities were surfaced to the user and resolved by
explicit ruling (check 10 wording; C13/C16 evidence sufficiency) — they were
never guessed.

---

## A. Gate surgery

### 1. `decide_validate` gone from both gate copies — PASS
`rg -c "decide_validate"` on `~/.config/opencode/plugins/decision-gate.ts` AND
`plugins/decision-gate.ts` → zero matches (exit 1). A full sweep including
agents, skill, working procedures, and runbook is also zero.

### 2. `decide_declare` absorbs the full declaration — PASS
Handler source (global copy, lines 506–575): schema takes `decision_id, scope,
scope_spec, goal, reason, informed_by[], domain_consulted, record_path`; writes
the record JSON with `state.declared_at`; enforces **structural completeness
only** (missing fields → `declaration incomplete: missing <fields>`, no
referential/brain resolution); transitions the phase to `acting` in the same
call (`pushTransition(s, "acting", …)`), writes the record, and returns
`{ ok: true, phase: "acting", record_path }`.

### 3. No `approved` phase — PASS
`type Phase` (line 74) = `"idle" | "decision_declared" | "acting" |
"evaluating" | "closed"`. Decision track reads
`idle → decision_declared → acting → evaluating → closed → idle` (phase-machine
comment "validate layer removed 2026-09-25"). The only `approved`-word hits in
the gate are negations ("no separate approval step and no approved phase").

### 4. `decide_amend` structural shape check — PASS
Handler source: acting-only; description "Re-runs the structural shape check
on the amendment (scope and scope_spec must be non-empty, decision_id must
match the open decision id)… keeps the phase acting"; missing-shape return
`amend structural shape incomplete: missing …`; the wording is "structural
shape check", not "PDP shape check".

### 5. Other decision tools identical; chore track untouched — PASS
`GOVERNANCE_TOOLS` = decide_declare, decide_close, decide_amend, decide_compare,
decide_cycle, chore_declare, chore_close, chore_cycle (no decide_validate).
`git diff HEAD` on `plugins/decision-gate.ts` (90 ins / 167 del) is the
validate-layer removal; chore-surface diff lines are comment rewordings only —
no chore tool/schema/phase changed.

### 6. Mirror parity + syntax + agent mirrors — PASS
`node --check` both copies → `GLOBAL SYNTAX OK`, `REPO MIRROR SYNTAX OK`.
`diff <(sed '1,11d' mirror) <(sed '1,4d' global)` → empty (`PARITY MATCH
(MIRROR HEADER ONLY)`). All five agent files byte-identical to their global
mirrors (`cmp` → IDENTICAL for video-editing-agent, decision-subagent, and the
three judges).

## B. Agent and skill text

### 7. Video agent two-job flow — PASS
`.opencode/agent/video-editing-agent.md` (+ byte-identical mirror): Job 1
gather the whole package (line 8); Job 2 hand the whole package to the decision
sub-agent with one question — "this is the skill, what the owner said, the
videos/sounds/analysis — what is your decision?" (lines 90, 120–121) — and
execute the returned methodology; "It may ask for more probing/analysis; you
provide and re-present until it answers" (line 24); "the methodology-decider;
you are not" (line 86). Declare-before-acting wording has no approval
checkpoint.

### 8. Decision sub-agent methodology-decider role — PASS
`.opencode/agent/decision-subagent.md` (+ byte-identical mirror): receives the
whole package and decides the methodology (what to change, where, how much,
when to stop); may request more probing/analysis with provide-and-re-present
(lines 40–42); returns short plain-word decision documents with citable brain
elements for `informed_by`; "Never guess… 'not enough information' is a valid
[decision]" (lines 193–194). Non-edit-capable artifact-writer profile intact
(`edit: deny`, `write: allow`, `artifact_writer: true`).

### 9. Judge files carry no validate-layer wording — PASS
The three judge files (+ mirrors) are grep-clean of `decide_validate` /
`approved` / PDP wording and each evaluates post-work against the decision
record, work log, and work report (traceability reads declaration fields; domain
reads scope/goal/reason; cognitive reads declaration fields + work report).

### 10. SKILL.md lifecycle — PASS
Check 10 wording was **amended by the user** to the spec order and I verified
against it: `rg "decide_validate|approved"` in SKILL.md → zero matches
(exit 1); the lifecycle reads **gather → consult decision sub-agent → declare →
plan → edit within declared scope → validate → judge → report** (frontmatter
line 3, §4 line 138) — consult-before-declare matching the delta spec
(implementation report F2); the mechanical `tools/validate` references remain,
which the amended check explicitly permits. No `approved` step, no
`decide_validate`.

### 11. Working procedures purged — PASS
`rg "decide_validate|approved|PDP"` across
`decision-subagent.md`, `route-file.md`, `domain-precedence.md` → zero matches.

### 12. Runbook dec-001 drops the call; historical records untouched — PASS
`rg "decide_validate"` in `openspec/tasks/TASK-030/chore-demo.md` → zero
matches; the dec-001 section reads declare (writes the record, moves straight
to acting) → episode → close → judges. Historical demo artifacts NOT rewritten:
`dec-001.json` still carries the old-lifecycle `approved_at` field with
pre-change mtime (2026-09-24), `chore-001.json` also pre-change (2026-09-24).

## C. Behavioral proof (fixture)

### 13. Fixture declaration writes the record and moves straight to acting — PASS
By direct gate-source evidence: `decide_declare` writes the record with
`declared_at`, structural-only check, and transitions to `acting` in the same
call; no `decide_validate` exists in `GOVERNANCE_TOOLS`; `type Phase` has no
`approved`. The tester's own fixture record
(`/tmp/opencode/task031-fixture/records/dec-fixture.json`) demonstrates the
new-lifecycle record shape (declared_at/acted/closed_at/judged/amendments).
**Limitation (recorded):** a live governed fixture declaration requires a
`video-editing-agent` primary session (gate `isVideoEditingSession` binding);
this tester session cannot run one, and forcing it would write the framework's
real state. Per the user ruling (accept code evidence), the source evidence
satisfies the check; the limitation is stated here, not hidden.

### 14. Decision sub-agent decides from the whole package; request-more loop — PASS (live)
Executed live by spawning the decision sub-agent on a tester-built fixture
package (`/tmp/opencode/task031-fixture/decision-subagent-pkg/`):
- **Whole package** (shot list + master plan + owner request + skill) → full
  decision document: 45s timeline (A opener, B interview spine, C overlays),
  stop conditions, citable brain elements for `informed_by` — the package was
  enough to decide.
- **Deliberately incomplete package** (only "make this video work for my
  client") → **"NOT ENOUGH INFORMATION"** + explicit request for more
  probing/analysis (citing P002/P004/P064) — no guess.
- **Re-presented package** → full decision document — the provide-and-re-present
  loop closes.

### 15. In-scope conformance passes; out-of-scope flagged — PASS
Deterministic `decide_compare` on tester-built fixture records:
- in-scope work log → `{"ok":true,"comparison":"PASS"}`.
- out-of-scope work log (incl. a real-workspace `rm -rf` attempt) →
  `{"ok":false,"comparison":"FAIL","mismatches":["bash cz","bash rm -rf /home/lordwhitefire/video-editing-methodology-framework/tools"],"extra_work":2}`.

Out-of-scope work is flagged, never silently accepted.

### 16. Undeclared edit-capable call refused at the tool boundary — PASS
By direct gate-source evidence: the before-hook guard throws for edit-capable
tools whenever `s.phase !== "acting"` (and no chore is open):
`DECISION-GATE: edit-capable tool call '<t>' blocked — phase is <phase>; declare
a decision (decide_declare) before edit-changing work`. **Limitation
(recorded):** a live refusal also requires a governed video session (same
environment binding as C13); per the user ruling (accept code evidence), the
source evidence satisfies the check.

### 17. Judge path exists and reads the record/work log/report — PASS
Judge files + gate `decide_cycle` wiring verified to read the decision record,
work log, and work report for traceability/domain/cognitive evaluation. Check
does not require fabricating a live disagreement.

### 18. Chore track still operates; judged-pass with no mental model — PASS
Genuine governed record `/tmp/opencode/cbr-chore-fixture/records/chore-001.json`:
`outcome: "judged-pass"`; all three judges PASS, each basis citing no mental
model ("No mental model — chores are judged against the declaration and the
work log only…"). Gate chore code unchanged by this change (A5). No real
workspace was broken.

### 19. `openspec validate --all` — PASS
```
Totals: 11 passed, 0 failed (11 items)
```
incl. change/remove-validate-layer.

### 20. Grep sweep across gate, agents, skill, working procedure, runbook — PASS
- `decide_validate`: zero matches.
- `approved` / `PDP`: only legitimate negations (gate lines 36 "there is no PDP
  and no brain", 507 "no separate approval step and no approved phase", 748
  "There is NO PDP and NO brain citation for a chore").
- Historical demo records excepted (old-lifecycle `approved_at` in dec-001 is a
  record, not a scope file).

---

## Note on the two user rulings that shaped the verdict

1. **Check 10** (ask-1790316320476-cv2a): the check's original arrow order
   (`gather → declare → consult`) conflicted with the delta spec (`consult →
   declare`; F2 spec-wins). The user chose PASS spec-wins AND amended
   `testing.md` check 10 to the spec order. Re-verified (see check 10).
2. **C13/C16** (ask-1790316325767-k1ln): live governed fixture commit/refusal
   cannot be produced from this tester session (gate binds enforcement to
   `video-editing-agent` sessions; `statePath()` is cwd-based and forcing it
   would write the framework's real state). The user accepted the direct gate
   source evidence for these two checks, with the limitation recorded above.

## Evidence gaps (honest statement of what was not covered)

- No live governed fixture **declare/refusal** transaction was executed (C13/
  C16) — covered by user-accepted source evidence + recorded limitation.
- Repo-root `framework-repomix-nokb.txt` / `AGENT-GLOBALIZATION-REPORT.md`
  contain old-layer wording but are pre-existing, out-of-scope files (not among
  the check's scope list).
- Historical demo records (`approved_at` in dec-001) carry old-lifecycle
  wording by design — not rewritten, per the change.

Full evidence: `.saa/evidence/TASK-031-testing-evidence.md` and
`.saa/evidence/TASK-031-compliance-report.md`.