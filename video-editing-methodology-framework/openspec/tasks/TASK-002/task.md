# TASK-002 — INTENT: Knowledge base (Group 2 materials, housed as-is)

## What to build and why

The framework container exists (TASK-001). Now the **intent brain** starts to form. Its
first and most important part is the **knowledge base** — the raw craft materials of video
editing, captured **as-is** so an editing agent can glean judgment from them.

The governing rule: **the materials must not be touched** — no rewriting, no summarizing
into "do X, do Y" commands, no converting into framework rules. They are the ground truth
of the intent. What this task adds around them are **indexes** (pointers that say what each
material teaches and where to look) — pointers, never rewrites.

The other two brain parts (ontology map, mental model) come in later tasks (TASK-003,
TASK-004) and are DERIVED from these very materials — so the quality of the captures here
is what they build on. The user's ontology and mental model agents will read these files.

## Scope of this task

Fill ONLY the knowledge base under `methodology/intent/knowledge-base/` and the brain
index `methodology/intent/index.md`. Do NOT write any content into
`methodology/intent/ontology/` or `methodology/intent/mental-model/` (TASK-003/004 — theirs
to fill, from these materials). Do NOT touch `methodology/tool-skill/`, `tools/`,
`.opencode/`, or `methodology/framework/`. Do NOT write any editing commands, pacing rules,
or framework-authored craft rules.

## YOU MUST DOWNLOAD THE ACTUAL SOURCES — DO NOT RECONSTRUCT FROM MEMORY

For every one of the 10 sources below, you SHALL actually fetch the real source from the
web using your web/search tools:

1. Go online, find the actual source (the URL is given where known; where not, search for
   the title/author).
2. Read the real content.
3. Save the real content into the target file as-is — verbatim where possible, otherwise a
   faithful capture that preserves the substance (prefer verbatim content over summaries;
   where a source is very long, capture the authoritative content fully and note in the
   file the scope of what was captured).

You MUST NOT write the file from memory, from an LLM's training knowledge, or from a made-up
version. If a source cannot be fetched (paywalled, offline, not found), DO NOT improvise
content to fill the file — record in the implementation report which source failed and why,
and leave that capture faithful to whatever authoritative portion you could obtain (or, if
truly nothing is obtainable, leave the file with just the attribution block and the note).

Every file MUST open with an attribution block: **title, author/site, source URL, date
accessed**. No file in this layer may contain ffmpeg/Remotion command syntax, and no file
may name a consumer project.

## Deliverables

1. `methodology/intent/knowledge-base/murch-rule-of-six.md`
   — Walter Murch, "In the Blink of an Eye": the Rule of Six editing decision priorities
   (emotion, story, rhythm, eye-trace, two-dimensional plane of screen, three-dimensional
   space of action — with the sacrifice-from-the-bottom understanding).

2. `methodology/intent/knowledge-base/wikipedia-rhythm.md`
   — Wikipedia's "External rhythm / Internal rhythm" material on editing rhythm.

3. `methodology/intent/knowledge-base/palomar-editing-primer.md`
   — Palomar College editing primer: continuity, shot-length-to-genre pacing.

4. `methodology/intent/knowledge-base/studiobinder-rhythm.md`
   — StudioBinder shot-length/rhythm data (shot length research by genre/era).

5. `methodology/intent/knowledge-base/editmentor-rhythm-pacing.md`
   — EditMentor "Rhythm and Pacing".

6. `methodology/intent/knowledge-base/direct-paper.md`
   — the DIRECT paper (rule + rejecting validator implementation; reject-and-fix is normal).
   URL: https://arxiv.org/pdf/2604.04875

7. `methodology/intent/knowledge-base/techniques/filmdaft-techniques.md`
   — FilmDaft "Film Editing: Techniques, Cuts & Transitions Explained" (filmdaft.com).

8. `methodology/intent/knowledge-base/techniques/miracamp-techniques.md`
   — Miracamp "Creative & Effective Video Editing Techniques".

9. `methodology/intent/knowledge-base/techniques/filmlifestyle-techniques.md`
   — FilmLifestyle editing-techniques category.

10. `methodology/intent/knowledge-base/techniques/wacom-techniques.md`
    — Wacom "The Best Video Editing Techniques".

11. `methodology/intent/knowledge-base/index.md`
    — the knowledge-base index: for each material, what it teaches, where it lives, and
    what to consult it for. A pointer map, not a rewrite — must not restate the materials'
    substance as rules.

12. `methodology/intent/knowledge-base/techniques/index.md`
    — the technique map: technique → when to use it → source file. A pointer map, not a
    rewrite.

13. `methodology/intent/index.md`
    — the brain index: names the three parts (knowledge base, ontology, mental model),
    says the ontology and mental model are derived from the knowledge base and will live in
    `ontology/` and `mental-model/` (now empty stubs awaiting TASK-003/004), and states how
    an agent navigates the brain: **mental model → ontology → knowledge base**.

## Benchmarks

These are concrete; the task is done only when they hold:

- **BM1 — All files exist:** From the repo root, the 10 capture files (deliverables 1–10),
  the two indexes (11–12), and the brain index (13) all exist at their exact paths.

- **BM2 — Materials are downloaded, real, as-is:** When a person opens any of the 10
  capture files, they find the ACTUAL source material (fetched from the web, verbatim or
  faithful, substantive), NOT a version reconstructed from memory, NOT a rewritten
  instruction list, NOT framework-authored "do X, do Y" editing commands. The framework
  adds no rules anywhere in these files.

- **BM3 — Attribution present:** Every capture file opens with title, author/site, source
  URL, and date accessed. When a person greps the knowledge-base for a URL, each capture
  file has one.

- **BM4 — Indexes are pointers, not rewrites:** When a person opens `knowledge-base/index.md`
  and `techniques/index.md`, they find navigation (what each teaches / when to use what),
  not a restatement of craft substance as new rules. The index files must be shorter than
  and secondary to the captured materials.

- **BM5 — Brain index correct:** When a person opens `intent/index.md`, they can tell that
  the intent is a brain of three parts, that ontology and mental model are derived from the
  knowledge base (and are still stubs awaiting TASK-003/004), and that an agent navigates
  mental model → ontology → knowledge base.

- **BM6 — Layer discipline:** When a person greps everything under
  `methodology/intent/knowledge-base/` and `methodology/intent/index.md` for tool syntax
  (`ffmpeg`, `npx remotion`, `-vf `, `-ss `) and for consumer names (e.g. `shorts-studio`),
  they find zero matches. No craft file became a tool manual; no consumer is referenced.

- **BM7 — Scope held:** `methodology/intent/ontology/index.md` and
  `methodology/intent/mental-model/index.md` remain placeholder stubs — no ontology or
  mental-model content was written by this task. `tools/` still does not exist; no agent
  file was created.

## When you are done — WRITE THE REPORT FILE

Write the implementation report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-002/implementation-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: what
was captured (each source, its URL, how faithful the capture is, and whether any source
could not be fetched), how each benchmark (BM1–BM7) was met (with evidence — file listings,
grep results, line counts), and anything left undone. Hand the report back. The task is
not finished without the report file on disk.

The testing report (written by a separate tester session from `testing.md`) goes to:
**`openspec/tasks/TASK-002/testing-report.md`**