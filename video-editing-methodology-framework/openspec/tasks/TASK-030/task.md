# TASK-030 — File 2 of 3 — CBR ERROR CASE BANK: build the rest (for the Builder)

This is the **Builder's task** for the CBR ERROR CASE BANK work (change
`openspec/changes/cbr-error-case-bank/` — proposal, 3 delta specs, design, tasks;
`openspec validate --all` 10/10 PASS). File 1 (`mental-model.md`) is already
done — the CBR mental model exists. Your job is everything else. You do **not**
redo the mental model; you build on top of it.

Read the change's proposal, design, and the three spec files first — they are
the law. This file is the plain-language job description. The specs are the
contract; where this file and the specs disagree, the specs win and you flag it.

## What to build

### 1. Working procedure — `openspec/working-procedures/cbr-error-learning.md`

The rules of play for the whole CBR error-learning flow. It must specify, in
plain steps:

- **Where the bank lives:** every workspace the video editing agent works in has
  its own `case-bank/` at that workspace's root, outside that workspace's
  declared brain. Where the mistake happened is where the case is stored.
- **Who creates the bank:** the CBR agent, and only when it records its first
  verified case in a workspace — folder + a short README defining the case
  fields and retention rules. Nothing is pre-created by the build, nothing is
  seeded, the framework never creates or primes another workspace's bank.
- **Case file layout:** one plain markdown file per solved error with the four
  fields — problem (command, error, expected vs actual), solution (verified
  fix), outcome (how verified), metadata (date, workspace, tool, files).
- **Lookup:** on the 2nd occurrence of an error the video agent itself (read-
  only, no sub-agent spawn) searches the current workspace's bank by symptom
  similarity — command, tool, error signature (error signature weighted most) —
  and returns the top match at or above the threshold τ (default 0.5) with an
  explicit difference statement, or "no similar precedent" below the threshold.
- **Recording:** after an error took 3+ failures and was then solved with a
  verified fix, the video agent declares a non-editing chore, spawns the CBR
  agent, and the CBR agent writes the case file into the current workspace's
  bank inside the chore. Solved within 2 failures → no spawn, no case.
- **Retention rules:** append-only, verified-only, novelty-gated (near-duplicate
  → refused), never LLM-consolidated, never delete/rewrite existing cases.
- **Escalation:** 1st occurrence research; 2nd lookup; 3rd raise the matter to
  the owner.
- **Export:** the export mechanism (see item 2) documented here.

### 2. Export mechanism

A plain way to merge a workspace's cases into one readable document (e.g.
`<workspace>/case-bank/export-YYYY-MM-DD.md`) that never modifies the bank
itself — the artifact the owner can hand to the mental-model process later.

### 3. CBR agent — `.opencode/agent/cbr-subagent.md` + global mirror

The CBR agent definition. It owns everything about case-based reasoning:
how cases are stored, where the current workspace's bank lives, how the bank is
organized, and documenting solved errors. Built on top of the CBR mental model.
Constraints (from the spec):

- Spawned only after a 3+-failure verified solve (recording path).
- Not in the lookup path — the video agent looks up directly.
- Writes only inside a declared non-editing chore (chore track, judged with no
  mental model).
- Never edits the brain, framework layers, or any consumer workspace's intent;
  never rewrites, consolidates, or deletes cases.
- Project copy byte-identical to the global mirror at
  `~/.config/opencode/agent/cbr-subagent.md` — deploy and verify with `diff`.

### 4. Video agent + skill wiring (process-only)

- `.opencode/agent/video-editing-agent.md`: add the error-path steps — 1st
  occurrence research; 2nd occurrence read-only lookup in the current
  workspace's bank (reuse/adapt a match + verify, else research); 3rd
  occurrence raise the matter to the owner; spawn the CBR agent only after
  3+ failures + solve; never write any case bank itself.
- `.opencode/skills/video-editing/SKILL.md`: add the matching process-only
  bullet(s) — no craft rules added.
- If the CBR agent's mirror (item 3) already exists in `~/.config/opencode/`,
  sync it; never break the existing mirror discipline.

### 5. Verification (your own, before hand-off)

- No `case-bank/` folder exists anywhere at build time (you do NOT create one).
- The lookup skeleton is in place (the working procedure + agent steps), and a
  **fixture bank** the test builds itself (e.g. scratch workspace or
  `/tmp/opencode`) demonstrates: 2nd-occurrence lookup returns a match with a
  difference statement; no-match reports "no similar precedent"; 3rd occurrence
  raises to the owner; a 3+-failure solve records a case inside a declared
  chore that the three judges pass with no mental model; easy solve (within 2
  failures) records nothing; near-duplicate recording is refused; banks stay in
  the workspace where recorded.
- `openspec validate --all` passes.

### 6. Gate enabler — owner ruling 2026-09-24 (addendum)

The testing verdict found **check 19 FAIL — no genuine governed chore record
exists anywhere**. Root cause (verified against the live gate source): the D7
spawn gate (`plugins/decision-gate.ts`, `tool.execute.before` `task` branch, lines
1008–1017) permits edit-capable subagent spawns only while the editing phase is
`acting` — and a chore never sets that phase (separate track, single lock), so the
CBR agent (edit-capable by permission profile) could never be spawned inside a
declared recording chore in a governed session.

Owner ruling: **allow an edit-capable subagent to be spawned while a chore is
open.** Build:

- In `plugins/decision-gate.ts`, `tool.execute.before` `task` branch: the
  edit-capable spawn that today requires `s.phase === "acting"` is additionally
  allowed when `choreOpen(s.chore)` is true (chore declared or working, not
  submitted). No name-based exceptions; `agentPermissionEditCapable` (lines
  453–482) stays generic; the chore OR-branch (primary agent's own edits during
  `chore_working`, lines 1019–1031) stays untouched; the editing lifecycle is
  unchanged. Deploy the **loaded global copy first**
  (`~/.config/opencode/plugins/decision-gate.ts`), then sync the repo mirror
  `plugins/decision-gate.ts` byte-identical apart from its MIRROR header (the
  existing discipline: `diff` both ways).
- Then run the chore-demo (`openspec/tasks/TASK-030/chore-demo.md`): in a real
  governed video-editing-agent session, the CBR agent is spawned inside the
  declared chore, writes the case file, the chore closes, and the three judges
  pass it with no mental model. That genuine record is the missing artifact
  testing check 19 verifies.

Note: the chore's `scope_spec` should cover exactly the writes the CBR agent will
make (mkdir + case-bank README + case file under `/tmp/opencode/cbr-chore-fixture/`)
so the work log traces; the episode itself (3 real failing commands + verified fix)
is prepared in the scratch `/tmp` session *before* the chore — the chore only
documents it.

## Benchmarks — the tester will check these

After this work is done:

1. When a command fails a second time in a workspace (fixture), the video agent
   looks up that workspace's bank itself and reuses a matched fix — no re-
   derivation from scratch, no CBR-agent spawn for the lookup.
2. When the same error fails a third time without a verified solve, the agent
   raises the matter to the owner instead of retrying.
3. After an error took 3+ failures and was then solved, a declared non-editing
   chore records the case: the CBR agent writes the file into the workspace
   where the error happened, and the three judges pass it with no mental model.
   An error solved within 2 failures records nothing.
4. A near-duplicate recording attempt and an unresolved-error recording attempt
   are both refused; existing cases are never rewritten or consolidated.
5. Each workspace's `case-bank/` is readable by the video agent; a case
   recorded in the framework lands only in the framework's bank, a case recorded
   in a consumer workspace lands only in that workspace's own bank.
6. No `case-bank/` folder is pre-created anywhere, nothing is seeded, and the
   CBR agent is the only writer.
7. `openspec validate --all` passes and all reports exist.
8. **Gate enabler (owner ruling 2026-09-24):** in a governed video-editing-agent
   session, a declared non-editing chore can spawn the CBR agent (edit-capable) —
   the spawn gate allows it while the chore is open — the CBR agent's writes and
   the primary agent's own edits during the chore are governed, and the chore
   closes with the three judges passing it with no mental model. The global gate
   and the repo mirror are byte-identical apart from the MIRROR header. No
   name-based exception was added (classification stays by permission profile).

## Report

Write your report to `openspec/tasks/TASK-030/implementation-report.md` — what
you built, where, how you verified each benchmark, and the exact output of your
verification runs.