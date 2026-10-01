# TASK-002 — Testing: INTENT knowledge base (materials housed as-is)

You are the tester for TASK-002. You did NOT build this task. Verify the work independently
against the benchmarks below and the implementation report if one was provided. For every
check, run it yourself and record what you observed, then Pass/Fail. Do not trust the
implementer's word — the file system is the evidence.

Context you need: this repo is a **video editing methodology framework**. TASK-001 built the
container. TASK-002 fills the **knowledge base** part of the intent brain: 10 source
material captures as-is + 2 indexes + the brain index. The `ontology/` and `mental-model/`
folders must REMAIN empty stubs — that is expected (TASK-003/004 fill them later from these
materials). The tool-skill layer, tools, and agent must remain untouched.

## Checks

Run every check in the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Record observations and Pass/Fail for each.

### C1 — All files exist (BM1)
Verify on disk, at their exact paths:
- `methodology/intent/knowledge-base/murch-rule-of-six.md`
- `methodology/intent/knowledge-base/wikipedia-rhythm.md`
- `methodology/intent/knowledge-base/palomar-editing-primer.md`
- `methodology/intent/knowledge-base/studiobinder-rhythm.md`
- `methodology/intent/knowledge-base/editmentor-rhythm-pacing.md`
- `methodology/intent/knowledge-base/direct-paper.md`
- `methodology/intent/knowledge-base/techniques/filmdaft-techniques.md`
- `methodology/intent/knowledge-base/techniques/miracamp-techniques.md`
- `methodology/intent/knowledge-base/techniques/filmlifestyle-techniques.md`
- `methodology/intent/knowledge-base/techniques/wacom-techniques.md`
- `methodology/intent/knowledge-base/index.md`
- `methodology/intent/knowledge-base/techniques/index.md`
- `methodology/intent/index.md`
Pass if all 13 exist; fail if any is missing.

### C2 — Materials are downloaded, real, as-is (BM2)
The task required the Builder to DOWNLOAD the actual sources from the web — NOT reconstruct
them from memory, training knowledge, or improvisation. Verify the capture against the real
public source (you must fetch the source yourself to compare):

For each of the 10 capture files:
1. The file contains the ACTUAL source material (verbatim or faithful and substantive) —
   compare against the live source by fetching it.
2. The file is NOT a vague paraphrase, invented content, or an empty stub (a file that is
   only an attribution block + a "could not fetch" note is FAIL unless the implementation
   report documents a genuine fetch failure for that source).
3. The file does NOT contain "do X, do Y" editing commands authored by the implementer.

Per-material expectations:
- Murch "In the Blink of an Eye" — Rule of Six priorities (emotion, story, rhythm,
  eye-trace, 2D plane, 3D space) with the sacrifice-from-the-bottom understanding.
- Wikipedia external/internal rhythm — the editing-rhythm distinction.
- Palomar — continuity and shot-length-to-genre pacing.
- StudioBinder — shot-length/rhythm data.
- EditMentor — rhythm and pacing.
- DIRECT — rule + rejecting validator; reject-and-fix normal (https://arxiv.org/pdf/2604.04875).
- FilmDaft, Miracamp, FilmLifestyle, Wacom — technique references (techniques and when to
  use them).

Record a per-file verdict (PASS = real downloaded material, faithful and substantive;
FAIL = reconstructed from memory / invented / rule-ified / empty). Pass C2 only if ALL 10
are PASS. To pass, the content must substantially match the live source; a memory-flavored
generic text that resembles the topic but is not the actual source is a FAIL.

### C3 — Attribution present (BM3)
Open each of the 10 capture files. Each MUST open with an attribution block: title,
author/site, source URL, date accessed. Grep the knowledge-base for URLs to confirm every
capture carries one. Pass if every capture file has a complete attribution block; fail
otherwise.

### C4 — Indexes are pointers, not rewrites (BM4)
Open `methodology/intent/knowledge-base/index.md` and
`methodology/intent/knowledge-base/techniques/index.md`. Verify each is a navigation map
(what each material teaches / technique → when to use it → source file), NOT a restatement
of craft substance as new rules. The indexes must be shorter than the captured materials
they point to (compare line counts). Pass if both are pointer maps and secondary to the
materials; fail if an index restates rules.

### C5 — Brain index correct (BM5)
Open `methodology/intent/index.md`. From it alone you must be able to tell:
- The intent is a brain of three parts: knowledge base, ontology, mental model.
- The ontology and mental model are derived from the knowledge base and live in
  `ontology/` / `mental-model/` (named as stubs awaiting TASK-003/004).
- An agent navigates the brain in this order: mental model → ontology → knowledge base.
Pass if all three are present and understandable; fail otherwise.

### C6 — Layer discipline (BM6)
Recursive grep across `methodology/intent/knowledge-base/` AND `methodology/intent/index.md`
for:
- tool syntax: `ffmpeg`, `npx remotion`, `-vf `, `-ss `, `remotion`
- consumer names: `shorts-studio`
Pass if ZERO matches; fail on any hit. (A URL containing "filmdaft.com" or an attribution
line is fine; a command or a consumer name is not.)

### C7 — Scope held (BM7)
Verify this task did NOT do later work:
- `methodology/intent/ontology/index.md` still contains only a placeholder stub (no
  concepts, no relations, no map content).
- `methodology/intent/mental-model/index.md` still contains only a placeholder stub (no
  reasoning patterns).
- `tools/` does NOT exist (no probe/edit/validate implementations).
- `.opencode/agent/video-editing-agent.md` does NOT exist.
Pass if scope held; fail if any later content was built. (Record any breach — it may be a
genuine error or an intentional change, but it must be visible.)

### C8 — Mental-model and ontology readiness (forward-looking)
The captures must be usable as the SOURCE for the ontology and mental model agents
(TASK-003/004). Spot check: open at least two captures (e.g. `murch-rule-of-six.md` and
`direct-paper.md`) and confirm they are substantive enough that a reader unfamiliar with the
originals could derive the key concepts from them. Pass if the material is substantive;
fail if it is a stub, single-link placeholder, or near-empty.

## Verdict

After all checks:
- If C1–C8 all pass, overall verdict: **PASS**.
- If any of C1–C8 fail, overall verdict: **FAIL** and list exactly what failed, with
  observed evidence, so the implementer can fix it.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-002/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.