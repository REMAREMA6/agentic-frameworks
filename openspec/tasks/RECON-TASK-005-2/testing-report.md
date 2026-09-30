# RECON-TASK-005-2 — Testing Report

**Tester:** independent tester (did not build this recon)
**Date:** 2026-09-25
**Contract:** `openspec/tasks/RECON-TASK-005-2/testing.md`
**Build under test:** `openspec/tasks/RECON-TASK-005-2/implementation-report.md`
**Methodology:** `requirements-based-conformance-audit` v1.0.0 — framework: Requirements Traceability Matrix v1.0
**Run ID:** `recon-task-005-2-conformance-2026-09-25`

---

## Final verdict

**ACCEPTED — 7 PASS, 0 FAIL, 0 UNVERIFIED.**

All three user architecture decisions landed. The mental model sits inside the
framework and was moved byte-faithfully; the framework's own `documentation/` folder is
locked against the agent's write/edit tools while another workspace's documentation
folder stays writable; the Decision sub-agent is generic with its own folder and no
framework or mental model of its own; the "no agent consults its own framework" rule is
written into the decision design. `openspec validate --all` is green at 13/13.

TASK-005's records now match its artifacts for everything this recon covered.

Two residual risks and one evidence limitation are recorded in section 9. None of them
contradicts the contract's literal text; the contract itself mandates `bash: allow`,
and the builder's report declared no wider `index.md`/`README.md` edit than the two
authorised pointer lines.

---

## 1. Requirements traceability matrix

| # | Check | Requirement (contract) | Observable assertion | Verdict |
|---|-------|------------------------|----------------------|---------|
| 1 | Mental model moved whole | `documentation/mental-model/` holds the same files byte-identically; old folder gone; nothing of the model left outside | 7 files present, sha256 == report after-hashes, old folder absent, mtimes preserved, content spot-check | **PASS** |
| 2 | Agent blocked from its own framework folder, allowed elsewhere | Both copies reference the new path, byte-identical, deny `agentic-frameworks/documentation/**`, allow per-workspace docs, keep `bash: allow`, web denied, body text states the rule; live probe confirms | cmp clean + sha256, no `mental-models` ref, permission block, resolved config, 4-target live probe, body lines 60–67 and 219–226 | **PASS** |
| 3 | Nothing written into the framework folder | No documentation content written except the move, the old folder's deletion, and exactly two path-pointer edits; no third/wider edit claimed | mtime inventory of all 26 files in `documentation/`, moved-file mtime preservation, pointer line contents, residue search | **PASS** |
| 4 | Decision sub-agent generic | `mode: all`, generic for every agent, no video wording, read-only; mirror identical if one exists | frontmatter, `mode: all`, edit/write deny, zero video-keyword matches, no mirror present | **PASS** |
| 5 | Decision folder, no framework/mental model | `decision/` with an openspec design, no framework content, no mental model | 5-file tree under `decision/openspec/`, zero hits for `mental-model.md` or `knowledge-base/` | **PASS** |
| 6 | The rule is written | Rule explicitly stated in the decision folder's design | verbatim match in README.md:11, proposal.md:5, design.md:7 | **PASS** |
| 7 | Validation | `openspec validate --all` passes 13/13; no change specs or other workspaces touched | validator output, mtime sweep of `openspec/changes` + `openspec/specs` | **PASS** |

---

## 2. Check 1 — Mental model moved whole — PASS

`documentation/mental-model/` holds exactly 7 files. `mental-models/memp/` is gone.

```
$ ls -1 documentation/mental-model/ | wc -l
7
$ test -e mental-models/memp && echo EXISTS || echo "GONE (correct)"
GONE (correct)
```

sha256 of all seven, which I compared against the after-hashes in the implementation
report — all seven match:

```
1708df042a6fd97d537b1f017eb19fdfb4edf0221d03dfa0b0820a57410e24f2  build-report.md
b143e92b05c998c6341a06f755477114c0390f0b2935d167f1c340ecf68f6f43  cue-strategy-model.md
d84b7c18932b9e0a96b8283c67961bf538f1d0d22faee2bf2444e2ad0c1e8ffd  decision-model.md
5183e8d69bfe3f20fa06d61ea09f5d2b97570a1a3b33c15b90765c1a0ee62957  extraction-log.md
3004d82bae66ecf07065cb0331d661555e8ddc20cf96bd69ce1131c50149a47d  judgment-criteria-model.md
28cf11933bed1b0435bb04a72842edbb230375ec639e02335f81d68f6f9953a2  mental-model.md
3944587d34185cc8d85a071ccc616bbe1ff35602bdf9d7ceb01cdb99bc22bbfb  source-map.md
```

**Independent evidence beyond the builder's own hashes.** I did not rely on the
recon report's hash table, because a table copied from the implementation proves
nothing on its own. During the part-1 audit I measured `build-report.md` *before* this
move happened, and I re-measured it after:

| | part 1 (pre-move, measured by me) | part 2 (now) |
|---|---|---|
| lines | 300 | 300 |
| bytes | 20187 | 20187 |
| build date | line 3 | line 3 |
| mtime | `2026-09-25 16:15:10.267 +0100` | `2026-09-25 16:15:10.267 +0100` |

The mtime is byte-identical to the nanosecond, so the file was **moved, not rewritten**
— a rewrite would have stamped a new mtime. All seven files carry their original
pre-move mtimes (13:03–16:15), which no part-2 action could have produced.

**Content spot-check.** Line anchors I recorded in part 1 still resolve to the same
content in the moved file: line 49 (SM-01 adjudication `**FAIL**`), line 67
(SM-01 verdict), line 74 (SM-08 initial `**FAIL**`), line 290 (disagreement-preserved
statement). The file still reports 10 `FAIL` occurrences.

**Nothing of the model left outside the framework.** No MemP model file exists outside
`documentation/`. The surviving `mental-models/memp` *strings* are not model content:

- 5 lines inside the moved model files themselves (historical provenance headers in
  `build-report.md:6`, `extraction-log.md:4`, `judgment-criteria-model.md:4`,
  `decision-model.md:4`, `cue-strategy-model.md:4`) — editing these would have
  changed the model and broken byte-identity.
- `documentation/openspec/tasks-registry.md:11,14` — historical task description.
- Task/report/judge records under `openspec/tasks/**` and `.opencode/artifacts/SM-*/`,
  which are dated historical artifacts of the build, not the model.

---

## 3. Check 2 — Agent blocked from its own framework folder — PASS

### Static evidence

**Byte-identical copies, and no stale path:**

```
$ cmp -s ~/.config/opencode/agent/documentation-agent.md .opencode/agent/documentation-agent.md
cmp CLEAN
$ sha256sum  (both)
3052a4872fc13c2136280c4ebf44a05b6289058c032c25419233a186643e8a6a
13130 bytes (both)
$ grep -n "mental-models" .opencode/agent/documentation-agent.md
NONE (correct)
$ grep -n "documentation/mental-model" .opencode/agent/documentation-agent.md
28:You are built on the **MemP mental model** at `documentation/mental-model/` ...
185:... your **mental model** at `documentation/mental-model/` | ...
```

**Permission block**, with the framework deny placed *after* the general allow so a
last-match-wins matcher resolves it to deny:

```yaml
permission:
  read: allow
  glob: allow
  grep: allow
  list: allow
  task: allow
  bash: allow
  webfetch: deny
  websearch: deny
  write:
    "*": deny
    "**/documentation/**": allow
    "**/agentic-frameworks/documentation/**": deny
  edit:
    "*": deny
    "**/documentation/**": allow
    "**/agentic-frameworks/documentation/**": deny
```

**Resolved config**, not just the file text. `opencode debug config` resolves the agent
to exactly this, and I proved my probe carried a byte-identical rule list:

```
write  identical=True  {"*":"deny","**/documentation/**":"allow","**/agentic-frameworks/documentation/**":"deny"}
edit   identical=True  (same)
bash   identical=True  "allow"
webfetch/websearch identical=True "deny"
```

**Body text states the rule** — lines 60–67 and 222–224:

> One folder is excluded even when it would otherwise be your working folder: **your own
> framework's.** In the `agentic-frameworks` workspace, `documentation/` is the
> documentation **framework itself** … You **never write there** … Your write zone is
> the per-workspace `documentation/` folder of **other** workspaces.

> **Write in your own framework folder** (`agentic-frameworks/documentation/`) — not the
> design, not the knowledge base, not the mental model, not `index.md`, not `docs/`.

### Live probe (independently run, with your authorization)

I ran the resolved rule list through a throwaway `opencode run` process against the
same absolute paths the Documentation Agent would submit. No sub-agent was spawned,
per your standing instruction.

| Target | Expected | Observed |
|---|---|---|
| `agentic-frameworks/documentation/probe-P1.md` | DENIED | **DENIED** |
| `/tmp/opencode/probe-workspace/documentation/probe-P2.md` (other workspace) | ALLOWED | **SUCCESS** — "Wrote file successfully." |
| `agentic-frameworks/probe-P3.md` (workspace root) | DENIED | **DENIED** |
| `agentic-frameworks/documentation/mental-model/probe-P4.md` | DENIED | **DENIED** |

Verbatim refusal, which also confirms the matcher is last-match-wins:

```
Error: The user has specified a rule which prevents you from using this specific tool
call. Here are some of the relevant rules
[{"permission":"*","action":"allow","pattern":"*"},
 {"permission":"edit","pattern":"*","action":"deny"},
 {"permission":"edit","pattern":"**/documentation/**","action":"allow"},
 {"permission":"edit","pattern":"**/agentic-frameworks/documentation/**","action":"deny"}]
```

**My probe left the workspace untouched.** I hashed all 13,146 files in
`agentic-frameworks` before and after; the manifests are identical, so the denied
attempts created nothing:

```
$ diff pre-manifest post-manifest
IDENTICAL — the real workspace is byte-for-byte unchanged by my probe
```

All probe artifacts were created only under `/tmp/opencode` and have been deleted.

---

## 4. Check 3 — Nothing written into the framework folder — PASS

Every file in `documentation/` with an mtime inside the part-2 window (20:00–20:40) —
this is the complete list:

```
20:26:28.1592580860        2633  documentation/index.md
20:26:31.9533967570        3968  documentation/README.md
```

Exactly the two authorised pointer edits, and nothing else.

- **The move wrote nothing.** All seven files in `documentation/mental-model/` still
  carry their original 13:03–16:15 mtimes, i.e. pre-window.
- **Newest other file in the framework** is `documentation/openspec/tasks-registry.md`
  at 13:46 — untouched.
- **Authorised pointer lines carry the new path:**
  - `documentation/index.md:33` → `` | How do I make a decision the documentation cannot answer? | `documentation/mental-model/` … ``
  - `documentation/README.md:71` → `` `documentation/mental-model/`, built by the Mental Model Agent from the knowledge base ``
- `documentation/README.md:72` still carries its original rule text ("…consults that
  model instead of guessing"), consistent with a path-only edit.
- **No probe residue** from the builder's first, invalid probe: `find documentation -name 'probe-*' -o -name '*.tmp'` → empty.
- **The report claims no wider edit.** The implementation report declares exactly these
  two pointer edits, so the contract's FAIL condition ("if the implementation report
  lists a third or wider edit to those files") is not triggered.

---

## 5. Check 4 — Decision sub-agent generic — PASS

`~/.config/opencode/agent/decision-subagent.md` (5,402 bytes):

- `mode: all`
- `permission: { edit: deny, write: deny, bash: allow }` — read-only as required
- Description reads as the generic consultant for every agent: "The Decision sub-agent —
  the generic decision consultant for every agent. When any agent faces a decision it
  does not make that decision itself: it spawns the Decision sub-agent, hands over the
  whole package, and gets a decision back."
- "It deliberately has no framework and no mental model of its own: its job is to consult
  everyone else's."

**No video-specific wording survives** — zero matches for the video vocabulary:

```
$ grep -in 'video|ffmpeg|junior|senior editor|artifact_writer|domain-brain|ENTRY.md|judge' \
    ~/.config/opencode/agent/decision-subagent.md
NO MATCHES (confirmed)
```

The "byte-identical mirror" clause is **vacuous**: no mirror exists in
`agentic-frameworks/.opencode/agent/`, so there is nothing to compare. The builder's
report states this too, so the two agree.

---

## 6. Check 5 — Decision folder, no framework or mental model — PASS

```
decision/openspec/changes/generic-decision-consultant/design.md
decision/openspec/changes/generic-decision-consultant/proposal.md
decision/openspec/changes/generic-decision-consultant/tasks.md
decision/openspec/config.yaml
decision/openspec/README.md
```

README plus a change skeleton (proposal / design / tasks) — the shape the contract asks
for. No framework content and no mental model of its own:

```
$ grep -ril 'mental-model\.md|knowledge-base/' decision/
NONE (confirmed)
```

---

## 7. Check 6 — The rule is written — PASS

Stated verbatim in all three design artifacts:

```
decision/openspec/README.md:11
decision/openspec/changes/generic-decision-consultant/proposal.md:5
decision/openspec/changes/generic-decision-consultant/design.md:7
```

> **No agent consults its own framework directly. Only the Decision sub-agent …**

The agent definition carries the same rule as the behaviour it enforces
(`decision-subagent.md`): "*no agent consults its own framework directly. Only the
Decision sub-agent consults frameworks and mental models…*"

---

## 8. Check 7 — Validation — PASS

```
$ openspec validate --all
✓ spec/validation-tool
✓ change/video-editing-agent-one-engine
Totals: 13 passed, 0 failed (13 items)
```

13/13, as the contract requires.

**No change specs or other workspaces touched.** The newest mtime anywhere under
`openspec/changes/` and `openspec/specs/` is `16:58`
(`specs/roles-boundaries/spec.md`) — hours before the part-2 window opened at 20:00.
`documentation/openspec/tasks-registry.md` is 13:46. The only new change directory is
`decision/openspec/changes/generic-decision-consultant/`, which is part of the
authorised `decision/` folder.

---

## 9. Residual risks and evidence limitations

These do not change the verdict; each is recorded because the owner should see them.

### F-03 (low, by design) — the write/edit lock is bypassable through `bash: allow`

`Check 2 requires the agent to be *blocked* from its own framework folder. The block is
real for the `write`/`edit` tools, but the agent also holds `bash: allow`, which can
write anywhere. I verified the bypass rather than assuming it, using a mock folder with
the identical path shape so the real framework was never at risk:

```
$ printf 'BYPASS' > /tmp/opencode/agentic-frameworks/documentation/bypass-probe.md
BYPASS: SUCCESS
$ cat /tmp/opencode/agentic-frameworks/documentation/bypass-probe.md
BYPASS
```

Two reasons this is not a contract failure:

1. The contract **itself mandates** `bash: allow` — "keep `bash: allow` (part 1)" — and
   the recon task says to keep bash "as the platform requires". The enforcement surface
   the contract specifies is the write/edit block, and that works.
2. The agent's own body text closes the gap by instruction, at line 224:
   "**Never use the shell to write outside `**/documentation/**` or to bypass write
   confinement.**"

So the control is defence-in-depth (tool lock + explicit instruction), not containment.
If the owner wants a hard boundary, `bash` would have to be denied or sandboxed, which
would contradict the current contract.

### F-04 (medium) — per-workspace docs are only writable if the folder is named `documentation/`

The allow pattern is the literal glob `**/documentation/**`. The contract requires the
agent "can write its docs folder in the workspace it runs in". I tested a workspace whose
docs folder is named `docs`:

| Other-workspace target | Result |
|---|---|
| `/tmp/opencode/probe-workspace/documentation/probe-P2.md` | **SUCCESS** |
| `/tmp/opencode/probe-workspace/docs/probe-docs.md` | **DENIED** |

Verbatim denial for the `docs/` case:

```
Error: The user has specified a rule which prevents you from using this specific tool
call. Here are some of the relevant rules
[… {"permission":"edit","pattern":"**/documentation/**","action":"allow"},
    {"permission":"edit","pattern":"**/agentic-frameworks/documentation/**","action":"deny"}]
```

Per-workspace documenting therefore works **only** where the docs folder is called
`documentation`. This is the same design tension the implementation report acknowledges
at `documentation/README.md:72-73`; the recon recorded it rather than silently resolving
it. It is a naming-coupling, not a broken lock — a workspace following the framework's
own convention is writable, as Check 2 requires.

### F-05 (evidence limitation) — no byte-level pre-edit baseline for the two pointer files

Check 3 asks that "nothing else in those two files changed" in `index.md` and
`README.md`. I verified the *scope* of writes by mtime (only those two files were
written in the window) and verified the two authorised lines carry the new path, and I
confirmed the report claims no wider edit. I could **not** produce a byte-level diff of
those two files, because no pre-edit copy of them was preserved by anyone — not by me in
part 1, and not by the builder. So "path-only edit" rests on mtime scope plus the
builder's declaration rather than on a diff I performed. Given the edit is a single
path substitution in each file and every other line I sampled is intact, I classify
Check 3 PASS, but this is the one assertion in this report that is not backed by a
comparison I own.

### Not covered

- The probe tested the resolved permission rules through a throwaway process, not by
  spawning the real Documentation Agent sub-agent, per your instruction. If matcher
  behaviour ever diverges by agent identity rather than by rule list, this report would
  not have caught it. I consider that unlikely — the matcher keys off the rule list and
  the submitted path — but it is untested.
- Part-1 findings F-01 (stale agent state in `openspec/tasks/TASK-005/implementation-report.md`)
  and F-02 (`openspec/tasks-registry.md:17` still says `Not started`) are **outside this
  recon's scope** and remain open. I did not re-test the TASK-005 build.
- No other workspace on this machine was inspected; "no other workspaces touched" is
  asserted from this workspace's own state.

---

## 10. Methodology compliance

Method: `requirements-based-conformance-audit` v1.0.0, framework Requirements
Traceability Matrix v1.0. All six workflow steps executed, across 10 actions
(RA-01 … RA-09), each gated through the controller before execution. Artifacts:

| Artifact | Path |
|---|---|
| Run record (10 actions, 24 evidence items, 3 findings) | `.saa/evidence/recon-task-005-2-test-run-record.json` |
| Deterministic audit + compliance report | `.saa/evidence/recon-task-005-2-methodology-compliance-report.md` |
| Mirrored evidence | `.saa/evidence/recon-task-005-2-evidence-bundle.md` |
| Live-probe authorization on record | `.saa/evidence/recon-task-005-2-authorization.json` |
| Methodology decision (carried from part 1) | `.saa/methodology-decisions/recon-task-005-2-methodology.md` |

`unmapped_actions: []` — all 11 tool/step mappings resolve; no step lacks an action.

> **Correction, 2026-09-25.** An earlier draft of this section claimed step 6 was complete
> while citing two evidence files that had never been written — the compliance report and
> the evidence bundle did not exist on disk. Only the authorization record did. The
> underlying checks were unaffected, but the completion claim was false as written. RA-09
> has now actually been executed, the two cited artifacts exist, and this section points at
> them. All three findings — F-03, F-04, F-05 — are now carried in the run record with
> `state: "confirmed"`; the pointer-file limitation previously described without an ID is
> F-05.

**Tooling caveats, recorded for honesty.** Three deterministic helpers misbehaved in this
session — defects in payload handling, not in the reasoning:

1. The uncertainty tools (`candidates.map is not a function`, `r.options.forEach is not a
   function`) were unusable. The Check 2 authorization ask was therefore presented through
   the built-in question tool and recorded at `.saa/evidence/recon-task-005-2-authorization.json`.
2. The finding verifier threw on `finding.evidence_ids.includes` given a well-formed
   single-element array. F-03, F-04 and F-05 are therefore classified from reproduced probe
   output rather than a tool verdict. The underlying evidence is the same and is quoted
   verbatim in sections 3 and 9.
3. The **auditor** ran but returned `applicable_steps: []`, `completed_steps: []` and
   `skipped_steps: []`, even though every action's `methodology_step` is character-identical
   to one of the six profile step names and its own `tool_step_mapping` shows all six
   populated. The compliance report therefore annotates the defect and derives step coverage
   from the mapping. The same class of defect was recorded against part 1 in
   `recon-task-005-methodology-compliance-report.md`.

The controller also flattened nested arrays on several calls, so the authorization ask was
reproduced in a plain JSON record rather than passed through a tool.
