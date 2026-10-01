# TASK-005 — TOOL-SKILL LIBRARY: capture ffmpeg + Remotion references as-is, and the task→reference map

**Addressed to: the Builder** (this is a capture task, same family as TASK-002 — you build
nothing that installs anything). After you build, a separate tester session verifies the
landing using `testing.md`; the Architect gates the final tick.

**Why this exists:** the editing agent operates its engines (ffmpeg and Remotion) with
correct technical how-to and does not guess. This task fills the third layer of the
framework — `methodology/tool-skill/` — with the engine references as-is, plus a
task→reference map so the agent can find the right reference for the job.

## The engines are ALREADY INSTALLED — confirmed. Do NOT install anything.

Verified before this task was written:

- **ffmpeg / ffprobe 6.1.1** at `/usr/bin/ffmpeg`, `/usr/bin/ffprobe` (system package,
  Ubuntu build).
- **Remotion 4.0.495** in the consumer project `/home/lordwhitefire/shorts-studio`
  (`node_modules/remotion`, `node_modules/@remotion/*`, `"remotion": "^4.0.0"` in its
  `package.json`, `@remotion/cli 4.0.495`).

This task captures **references about these engines** — it does NOT install, download,
re-bundle, or touch the engines or any project's `node_modules`. No `npm install`, no
`apt`, no package downloads into the framework repo. The framework repo has no
`node_modules` of its own and does not need one.

## The container

Everything you produce goes in **`methodology/tool-skill/`** (exists today as a 6-line
placeholder `index.md`). This is the ONLY directory outside `openspec/` you may write in.
Files you will create:

1. **`methodology/tool-skill/ffmpeg/`** — four reference captures, as-is:
   - `official-docs.md` — the ffmpeg official documentation (e.g. from ffmpeg.org — the
     main doc page / ffmpeg(1) manual content relevant to the tasks below).
   - `ffmpeg-wiki.md` — the FFmpeg Wiki pages relevant to the tasks below (e.g.
     trac.ffmpeg.org/wiki — the encoding / H.264 / concatenation / seeking pages).
   - `awesome-ffmpeg.md` — the awesome-ffmpeg list (github.com/transitive-bullshit/
     awesome-ffmpeg) — the sections relevant to the tasks below.
   - `man-pages.md` — the man page coverage from the LOCAL system install (run
     `man ffmpeg`, `man ffprobe` and capture the relevant options/exits — this documents
     the exact engine that is installed, version 6.1.1).
2. **`methodology/tool-skill/remotion/`** — three reference captures, as-is:
   - `official-docs.md` — Remotion's official docs (remotion.dev) relevant to the tasks
     below (rendering, compositions, still images, bundle, CLI).
   - `api-reference.md` — the Remotion API reference (remotion.dev API pages) relevant to
     the tasks below.
   - `repo-examples.md` — the Remotion repo examples (github.com/remotion-dev/remotion —
     the `examples/` or `packages/example` content relevant to the tasks below).
3. **`methodology/tool-skill/index.md`** — replace the placeholder with the real
   task→reference map: for each technical task the agent needs, WHERE to look in the
   tool-skill layer (and beyond it, the engine's own docs). The map must cover at least:
   probe, cut/trim, concat, seeking accuracy, encode, Remotion composition/render, stream
   copy vs re-encode. This file is the agent's lookup table — a pointer, not a rewrite.
4. **`methodology/tool-skill/implementation-report.md`** — the implementation report (this
   is a Builder task, so the report goes to `openspec/tasks/TASK-005/implementation-report.md`
   — that standard location is the primary report; if you also want a short note inside the
   container for navigability, keep it minimal and layer-clean).

## What "as-is" means here (the same rule TASK-002 followed)

- **You MUST download / capture the ACTUAL references — do NOT reconstruct them from
  memory.** Web sources: fetch the real pages with a tool at your disposal (curl/webfetch/
  browse) and capture the content relevant to the tasks below, with attribution (source
  URL + title + access date at the top of each capture).
- **Local source (man pages):** run `man ffmpeg` / `man ffprobe` on the installed 6.1.1 and
  capture the sections that document the tasks below — this is the ground truth for the
  installed engine.
- **Scope notes must be TRUTHFUL.** If a capture covers only part of a source (e.g. the
  wiki has 20 pages, you capture 6 relevant to the tasks), the capture MUST say exactly
  which part was captured. A capture that claims to be the full page/article but covers
  less is a defect (this exact defect was caught and fixed in TASK-002 — do not repeat it).
- **Keep the technical accuracy:** capture the real syntax/flags/examples. This layer is
  where the agent learns the engines; incomplete or paraphrased-with-error captures break
  the whole point.

## Method

The change's `tasks.md` 6.x define the deliverables; this task makes them concrete:

1. **6.1 — ffmpeg captures** as listed above (official docs, wiki, awesome-ffmpeg, man
   pages).
2. **6.2 — Remotion captures** as listed above (official docs, API reference, repo
   examples).
3. **6.3 — `tool-skill/index.md` task→reference map** covering at least: probe, cut,
   concat, seeking accuracy, encode, Remotion composition/render, stream copy vs re-encode.
   For each task: what the agent needs to know and which capture(s) teach it (a pointer
   into `tool-skill/` and to the engine's own docs beyond it).
4. **6.4 — verify layer separation:** `methodology/intent/` contains no tool syntax (it
   must not — the intent brain is craft-only); the tool-skill captures contain no craft
   judgment (they teach engines, not editing taste); `methodology/framework/` contains
   neither. Record what you checked and the result in the implementation report.

## Benchmarks — after this change, when the editing agent needs a technical fact:

**BM1 — References captured as-is.** `methodology/tool-skill/ffmpeg/` has the four captures
(official-docs, ffmpeg-wiki, awesome-ffmpeg, man-pages) and `methodology/tool-skill/
remotion/` has the three (official-docs, api-reference, repo-examples). Each capture was
fetched from the real source (web) or the local install (man pages) — NOT reconstructed
from memory — and carries attribution (URL/title/date or engine version) plus a truthful
scope note.

**BM2 — The man pages document the INSTALLED engine.** `man-pages.md` captures the local
6.1.1 `ffmpeg`/`ffprobe` content relevant to the tasks, and states the version.

**BM3 — The task→reference map exists and covers the tasks.** `index.md` is a real lookup
table (not the placeholder) that tells the agent where to find each of: probe, cut, concat,
seeking accuracy, encode, Remotion composition/render, stream copy vs re-encode — pointing
into the captures and to the engines' own docs beyond the framework.

**BM4 — Layer separation holds.** After the change: no tool syntax was added to
`methodology/intent/` (grep for engine flags/commands across intent/ returns zero new
matches); the tool-skill captures contain engine how-to, NOT editing-craft judgment
(no "best edit" guidance); `methodology/framework/` contains neither.

**BM5 — Nothing was installed or touched.** The system engines are untouched
(`/usr/bin/ffmpeg` still 6.1.1), the consumer project's `node_modules` is untouched, and
the framework repo gained no `node_modules` or downloaded binaries. The only new files are
the Markdown captures + index + report.

**BM6 — Report written to the standard Builder path.**
`openspec/tasks/TASK-005/implementation-report.md` exists and describes: what was captured
and from where (with URLs/dates/version), which parts of each source were captured (truthful
scope notes), how each benchmark was met, and anything left undone.

## Report-location rule (this task)

- **Implementation report:** Builder task — write it at the standard path
  **`openspec/tasks/TASK-005/implementation-report.md`**.
- The TESTER's report goes to `openspec/tasks/TASK-005/testing-report.md` — not yours to
  write.

## When you are done — WRITE THE REPORT FILE

Write the implementation report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-005/implementation-report.md`**

Do NOT just print it in chat — write the file at that path. The task is not finished
without the report file on disk. Then hand the work back.