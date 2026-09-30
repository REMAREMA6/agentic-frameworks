# TASK-019 — agent definition files: pin removal and frontmatter quoting

**Date:** 2026-09-27
**By:** implementation agent
**Instruction:** `openspec/tasks/TASK-019/task.md`
**Status:** both problems fixed. 8 pin lines removed, 12 frontmatter headers quoted, 23 agent files
now strict-parseable, 0 pins remaining.

---

## The most important line

**The table matched reality. All three axes — count, names, value — exactly as stated, no
difference to report.**

Verified against disk before any edit:

| | Task said | Disk | |
|---|---|---|---|
| Count | five | **5** | match |
| Who | three judges, Mental Model Agent, Architect | `judge-cognitive-content`, `judge-traceability`, `judge-domain-relevance`, `mental-model-agent`, `openspec-architect` | match |
| Value | (implied) | **`opencode/big-pickle`**, all five | match |

---

## Problem 1 — five agents pin a model. Fixed.

**The decision stands and is now enforced by absence:** no agent names a model; every agent
inherits the session's. A pin silently overrides the session, and it already caused the incident
you described — an independent test that ran on a different model than the session, with nothing
flagging it. **A pin is invisible by design. That was the problem, and absence is the fix.**

The `model:` line was deleted outright. No comment, no placeholder, no empty value — a file with no
`model:` key inherits, and that absence is the entire intent. Matched the Ontology Manager
precedent, which carries no `model:` key and is byte-identical to its mirror.

| Agent | Global | Mirror |
|---|---|---|
| `judge-cognitive-content` | removed | removed |
| `judge-traceability` | removed | removed |
| `judge-domain-relevance` | removed | removed |
| `mental-model-agent` | removed | — (global only) |
| `openspec-architect` | removed | — (global only) |

**8 lines, 8 files.** Now: `rg '^model:' ~/.config/opencode/agent/` returns nothing. 0 pins remain
across all 23 agent files.

---

## Problem 2 — one header would not parse. It was twelve.

**You said one. Disk said twelve.** Every one of them fails a strict PyYAML parse with
`ScannerError: mapping values are not allowed here`. Same mechanism each time: an unquoted
description scalar containing a colon followed by a space, which a strict reader resolves as a key
and a nested structure rather than as prose.

| File | The colon |
|---|---|
| `decision-subagent.md` (global) | "it does not make that decision **itself: it** spawns the Decision sub-agent" |
| `cbr-subagent.md` | "case-based reasoning**: h**ow solved operational errors are stored" |
| `documentation-agent.md` | "documentation folder**: r**eads a small index" |
| `judge-cognitive-content.md` | "Artifact-writer**: e**dit denied" |
| `judge-domain-relevance.md` | "Artifact-writer**: e**dit denied" |
| `judge-traceability.md` | "Artifact-writer**: e**dit denied" |

Each in a global copy and, where one exists, its mirror — 12 files. **`ontology-manager.md` is
clean**: its colon-space sits inside an already-quoted description, which is the shape your fix
now gives the rest.

**One mistake copied twelve times, as you said.** Every file parses today only because the loader
is lenient, and the failure would surface at spawn time with an error pointing at the wrong thing —
an agent that will not start.

**Unquoted `#`: zero occurrences.** Checked across all 23 files, in every unquoted scalar. That
half of the defect class does not exist here.

### The fix, and the proof the words did not change

Double-quoted style, chosen from the data: 8 of the 12 descriptions contain apostrophes, so
single-quoting would have needed doubling; `documentation-agent.md` contains two literal double
quotes and **no file contains a backslash**, so `\"` escaping is unambiguous and there is no
escape-sequence ambiguity to reason about.

Per your rule, the description was captured before the change and re-read by a strict parser
after, and the two compared:

```
cbr-subagent.md            pre-strict=fails  -> strict=OK   1099B   OK
decision-subagent.md       pre-strict=fails  -> strict=OK    774B   OK
documentation-agent.md     pre-strict=fails  -> strict=OK    811B   OK
judge-cognitive-content.md pre-strict=fails  -> strict=OK    474B   OK
judge-domain-relevance.md  pre-strict=fails  -> strict=OK    395B   OK
judge-traceability.md      pre-strict=fails  -> strict=OK    439B   OK
   (plus the 6 mirror copies, all identical results)

ALL 12 DESCRIPTIONS BYTE-IDENTICAL AFTER QUOTING: True
```

The pre-image is the string the loader yields today; the post-image is what a strict parser yields
from the quoted file. **Not one character differs.** The value is unchanged; only its delimiting
changed, which is precisely why this is safe to do twelve times at once.

---

## Where I stopped and asked, and what you decided

I found the identical defect in nine files beyond the decision agent and did not widen on my own.
You authorised all twelve, on the reasoning that fixing one leaves eleven that look fine and are
not — a stricter loader would break on a file everyone believes is done, and the next agent
written would copy the pattern from the eleven left behind. That reasoning is recorded here
because it is the reason the fix is complete rather than partial.

**Scope as executed: 15 files touched** — 8 pin removals and 12 quoting fixes, overlapping on the
three judges.

---

## Named, not touched

- **`alpha-mini.md`** — named per your instruction, and **it is already clean**: strict parse
  passes, no colon-space, no unquoted `#`, nothing to fix. It never carried this defect. Out of
  scope and unmodified.
- **`tester-readonly-agent.md`'s `bash: deny`** — correct, it is a fixture, and the spec now says
  so. Not touched.
- **The video agent's permission block** — not touched.
- **Adding a `bash` line to the software-assurance or video agent** — not done. Both already
  inherit it, and adding a block risks narrowing them.
- **The 513 gate verdicts and `.opencode/artifacts/`** — these contain per-decision copies of the
  judge files. They are historical records, not agent definitions, and not touched. Worth knowing
  they exist, so a future sweep of "any file named judge-traceability.md" does not wander into
  them.

## One correction to the task's premises

**`decision-subagent.md` in the video framework is not a mirror of the global one.** Same filename,
different agent: global is 113 lines, `mode: all`, the generic decision consultant; the video copy
is 201 lines, `mode: subagent`, "the senior editor" who decides methodology for the video agent. They
differ by 299 lines and were never byte-identical.

I applied the same quoting fix to each, independently, and **did not impose byte-identity on that
pair** — doing so would have deleted the video framework's agent. Every genuine mirror pair is
byte-identical and verified so:

```
cbr-subagent.md              IDENTICAL
documentation-agent.md       IDENTICAL
judge-cognitive-content.md   IDENTICAL
judge-traceability.md        IDENTICAL
judge-domain-relevance.md    IDENTICAL
video-editing-agent.md       IDENTICAL
ontology-manager.md          IDENTICAL
decision-subagent.md         DIFFERS  (distinct agent, not a mirror)
```

## Final state

| Check | Result |
|---|---|
| Agent files scanned | **23** |
| Strict-parse failures | **0** (was 12) |
| `model:` pins remaining | **0** (was 8) |
| Unquoted `: ` / ` #` scalars remaining | **0** |
| Genuine mirror pairs byte-identical | **7 of 7** |
| Descriptions whose text changed | **0 of 12** |
