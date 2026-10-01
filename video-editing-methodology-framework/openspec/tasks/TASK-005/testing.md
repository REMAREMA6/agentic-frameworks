# TASK-005 — Testing: TOOL-SKILL LIBRARY (ffmpeg + Remotion references as-is + task→reference map)

You are the tester for TASK-005. You did NOT build this task. Verify the work independently
against the benchmarks below and the implementation report. For every check, run it yourself
and record what you observed, then Pass/Fail. Do not trust the implementer's word — the
file system is the evidence.

Context you need: the tool-skill layer (`methodology/tool-skill/`) is the THIRD framework
layer, next to framework/ (container) and intent/ (the brain: knowledge base + ontology +
mental model). It holds technical how-to for the editing engines (ffmpeg and Remotion),
kept AS-IS, so the editing agent operates its engines correctly and does not guess. The
intent brain must stay craft-only (no tool syntax); the framework layer must contain neither
craft nor tool syntax.

**Critical context — engines are ALREADY INSTALLED and this task must NOT touch them:**
- ffmpeg/ffprobe 6.1.1 at `/usr/bin/ffmpeg`, `/usr/bin/ffprobe`.
- Remotion 4.0.495 in `/home/lordwhitefire/shorts-studio` (`node_modules/remotion`,
  `node_modules/@remotion/*`, `"remotion": "^4.0.0"` in its package.json).
This task captured references ONLY — no installs, no downloads of binaries, no touching of
any node_modules or system packages.

## Checks

Run every check in the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Record observations and Pass/Fail for each.

### C1 — References exist (BM1)
Verify on disk at their exact paths:
- `methodology/tool-skill/ffmpeg/official-docs.md`
- `methodology/tool-skill/ffmpeg/ffmpeg-wiki.md`
- `methodology/tool-skill/ffmpeg/awesome-ffmpeg.md`
- `methodology/tool-skill/ffmpeg/man-pages.md`
- `methodology/tool-skill/remotion/official-docs.md`
- `methodology/tool-skill/remotion/api-reference.md`
- `methodology/tool-skill/remotion/repo-examples.md`
Pass if all seven exist with substantive content (not empty or one-line stubs); fail if any
is missing or a stub.

### C2 — Captured as-is, attributed, truthful scope notes (BM1)
Open each of the seven captures:
1. **Attribution** — each capture carries at least a source identity: for web sources a
   URL + title (access date is a plus); for the man pages the engine version.
2. **Not reconstructed from memory** — spot-check at least three captures for content that
   only the real source would have: e.g. ffmpeg wiki concat/encoding specifics, awesome-
   ffmpeg sections, Remotion API pages (function names, props, CLI flags). If a capture
   reads like a generic paraphrase with no source-specific detail, fail.
3. **Truthful scope notes** — where a capture covers only part of a source, it SAYS so
   (e.g. "wiki pages relevant to the task list below were captured; XX of the full list").
   A capture claiming to be the full article/page while covering less is a FAIL (this was
   the TASK-002 Wacom defect — it must not recur).
Pass if all three hold for the spot-checked captures; fail on any defect.

### C3 — Man pages match the INSTALLED engine (BM2)
Run `ffmpeg -version` and confirm 6.1.1 (or the installed version). Open
`methodology/tool-skill/ffmpeg/man-pages.md`:
1. It states the version it captured.
2. The captured options/flags/syntax match what the installed `ffmpeg -h` / `man ffmpeg`
   actually says (spot-check at least two options the man capture documents — run the
   installed engine to confirm they exist and behave as documented).
Pass if the man capture documents the installed engine accurately; fail if it documents a
different version or invents flags the installed engine lacks.

### C4 — Task→reference map (BM3)
Open `methodology/tool-skill/index.md`:
1. It is a real lookup table (NOT the 6-line placeholder; a stub left in place is a FAIL).
2. It covers AT LEAST these tasks and points to WHERE in the captures each is taught:
   probe, cut, concat, seeking accuracy, encode, Remotion composition/render, stream copy vs
   re-encode.
3. Each map entry tells the agent what to look for and which capture(s) teach it (a pointer
   into `tool-skill/`, and to the engine's own docs beyond the framework where relevant).
Pass if the map is real and covers all seven tasks with pointers; fail otherwise.

### C5 — No installs, engines untouched (BM5)
Verify the engines are exactly as they were before the task:
- `/usr/bin/ffmpeg` still 6.1.1 (`ffmpeg -version` first line), `/usr/bin/ffprobe` exists.
- `/home/lordwhitefire/shorts-studio/node_modules/remotion` still exists and its
  package.json still says version 4.0.495 (or whatever it had — must be unchanged).
- The framework repo root has NO `node_modules/` directory and no downloaded binaries
  (no `*.mp4`, `*.bin`, `*ffmpeg*` binary files in the repo root or `tool-skill/`).
- `methodology/tool-skill/` contains ONLY Markdown files (plus any folders) — no executables.
Pass if nothing was installed or touched; fail if any engine, node_modules, or binary
appears/changes.

### C6 — Layer separation (BM4)
Verify the seams between layers after this task:
1. **intent/ has no tool syntax:** recursive grep across `methodology/intent/` for tool
   syntax (`ffmpeg`, `npx remotion`, `-vf `, `-ss `, `remotion`) — the intent brain
   (knowledge base / ontology / mental model) must have ZERO matches. (Known clean from
   TASK-002/003/004 — this task must not have broken that.)
2. **tool-skill/ contains engine how-to, NOT craft:** skim the captures — they teach command
   syntax, flags, and engine behavior. NO editing-craft judgment ("best cut", "good
   editing", taste opinions). Brief how-to phrasing like "use this to do X" is the layer's
   purpose; taste statements are not.
3. **framework/ contains neither:** recursive grep across `methodology/framework/` for tool
   syntax AND for craft keywords (e.g. `best cut`, `should always`, editing-taste
   imperatives) — zero matches.
Pass if all three seams hold; fail on any breach. (Record any breach visibly — it may be
intentional, but it must be noted.)

### C7 — Report honesty (BM6)
Read the implementation report at `openspec/tasks/TASK-005/implementation-report.md`. It
MUST exist and MUST describe: what was captured and from where (URLs/dates/version), which
parts of each source were captured (truthful scope notes), how each benchmark was met, and
anything left undone. Verify it is consistent with the filesystem (the report names files
that exist; the reported scope notes match what you observed in C2).
Pass if the report is honest and consistent; fail if it claims content that does not exist
on disk or omits a visible gap.

## Verdict

After all checks:
- If C1–C7 all pass → overall verdict: **PASS**.
- If any of C1–C7 fail → overall verdict: **FAIL** and list exactly what failed, with
  observed evidence, so the implementer (Builder) can fix it.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-005/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C7), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.