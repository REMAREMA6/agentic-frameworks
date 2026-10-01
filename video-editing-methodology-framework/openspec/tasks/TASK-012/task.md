# TASK-012 — Mental model → ontology connection (one-way wiring of the reasoning chain)

**Addressed to: the user's MENTAL MODEL AGENT** (same role as TASK-004 / TASK-011 —
there is no Builder in this loop; the user hands this task to their mental model agent
directly). A separate tester session verifies the landing using `testing.md`; the
Architect gates the final tick.

## The law of this task (read this first)

**You coordinate. You do nothing yourself.** You never read the mental-model pattern
material as a worker, you never edit files, you never run commands. Your entire job is
to **dispatch, relay, and gate** using opencode's built-in agents: the **explore agent**
(read-only investigation), the **general agent** (multi-step work), and the **scout
agent** where it fits. The work is executed by those agents, not by you.

You MUST follow the working procedure **`openspec/working-procedures/tiny-chunk-delegation.md`**.
Read it before you start. Its three rules are binding here:

1. **You stay thin** — your own context never holds the raw material, only the chunk
   plan, one dispatch at a time, and short per-chunk summaries.
2. **Fresh session per chunk** — every chunk is a separate sub-agent session whose
   context is discarded after it reports. No accumulation, no forgetting.
3. **Just-in-time context** — every sub-agent receives ONLY the items for this chunk
   (inline or by exact line range) plus the pre-sliced reference sections those items
   need. Never the whole corpus, never the whole ontology, never a "go explore"
   hand-wave.

**Token budget ceiling:** every sub-agent call stays self-contained at roughly
**15–20k total context** (system prompt ~3k + instruction ~1k + ~10 patterns ~1k +
concept cheat sheet ~150 + the 1–3 concept sections actually read ~1–2k + reasoning and
report ~4k ⇒ comfortably ~10–12k in practice). If a chunk's material would exceed the
budget, cut the chunk smaller. **No session in this whole task may read the corpus at
once — not even a "prep" session.**

## What to build and why

The intent brain has two reasoning layers and a source layer:

- the **mental model** (`methodology/intent/mental-model/`) — how an expert reasons:
  259 patterns in four files (priorities.md P001–P050, tradeoffs.md T001–T042,
  technique-choice.md TC001–TC081, validation-thinking.md V001–V086);
- the **ontology** (`methodology/intent/ontology/`) — the derived map of the knowledge
  base: concepts.md, relations.md, hierarchy.md, procedures.md, index.md;
- the **knowledge base** (`methodology/intent/knowledge-base/`) — the raw materials.

Right now every pattern points **down** at the knowledge base (`**Source trace**:
<file>.md`), and every ontology concept points **down** at the knowledge base too. But
the two reasoning layers don't point at each other: a pattern never names the ontology
concept(s) it reasons over. The navigation chain the architecture promises — mental
model → ontology → knowledge base — exists only in prose, not in the files.

This task wires that chain, one direction only:

```
mental-model ──→ ontology ──→ knowledge-base
(patterns gain  (map of the    (the sources —
 a line naming   KB; points     already there)
 the concept(s)  down only)
 they reason
 over)
```

**The one-way rule is absolute:** the ontology SHALL NOT change. No concept file,
relation, hierarchy, procedure, or index entry gains anything. The map stays purely a
map of the knowledge base. Only the **mental-model pattern files** are edited.

**User authority:** the user is the final authority over mental-model content. You add
link lines only — you never remove, reword, or re-verify any pattern. If the user
dislikes a pattern they remove it themselves later. Material verification is explicitly
NOT part of this task and must not be done.

## The build — do it in this order

### Step 0 — Prep the index (run once, tiny, SAFE)

Dispatch ONE read-only **explore** session that produces an INDEX ONLY — headings and
line numbers, **no pattern bodies, no ontology content beyond headings**:

1. Run heading extraction with a **line-numbered search primitive** —
   `grep -n '^### ' <file>` (or whatever line-numbered pattern-search the harness
   exposes) on each of the four mental-model files: capture every pattern's ID, title,
   file, and start line. (All 259: ≈ 263 lines of headings ≈ 2–3k tokens.)
   **No view, cat, read, or any full-file-open tool call is permitted in Step 0** — the
   session's only extraction tool is the line-numbered search, so pulling in bodies is
   structurally impossible, not merely discouraged.
2. Run heading extraction on the ontology the same way — `grep -n '^## ' concepts.md`
   and the equivalent line-numbered heading search on relations.md / hierarchy.md /
   procedures.md / index.md: the 28 concept section headings with their line numbers
   (≈ 150 tokens) plus the named entries by heading only.
3. Save both to `openspec/tasks/TASK-012/pattern-index.md` (ID + title + file + line)
   and use the ontology heading list as the **concept cheat sheet** included in every
   chunk packet below (save it as `openspec/tasks/TASK-012/concept-cheat-sheet.md`).

The session's total context is ~5–7k. With the mechanism above, wandering into bodies
is impossible — this is an index, not the corpus. This step CANNOT compact.

The index is a **pointing tool, not an authority** — it tells the coordinator where
each pattern lives. The actual matching judgment happens in the per-chunk sessions.

### Step 1 — Dispatch chunks, one at a time, fully sequential

**Estimate before you dispatch — never dispatch to find out.** There is no flat
~8–10-per-chunk rule: pattern length varies by file (technique-choice and
validation-thinking run longer per pattern than priorities and tradeoffs), so each
chunk's size is decided by arithmetic against the Step 0 index, not by a pattern
count. Before any chunk boundary is final:

1. Take the candidate slice of patterns (e.g. the next 10 in the index for this file).
2. Using each pattern's start/end line numbers from `pattern-index.md`, estimate its
   size (rough rule: ~7–8 tokens per line is a safe-enough estimate — you need a
   margin, not precision).
3. Add the fixed overhead every chunk always carries, regardless of content: system
   prompt (~3k) + task instruction (~1k) + concept cheat sheet (~150) + the
   sub-agent's report back (~4k) ≈ **8.15k tokens fixed cost, before any pattern
   content is even counted.**
4. Total estimate = overhead (~8.15k) + estimated size of all patterns in the
   candidate slice.
5. If that total is comfortably under ~15–18k (leaving margin for the 1–3
   concept-section reads), the chunk is valid — dispatch it.
6. If it's over, cut the candidate slice in half (same patterns, fewer per chunk) and
   re-run the sum. Repeat until it fits.

Chunk count is a consequence of the arithmetic, not a target: by file that is roughly
priorities ~5–6 chunks, tradeoffs ~4–5, technique-choice ~8–10, validation-thinking
~8–10 → about 25–30 chunks total — but only where the math keeps each chunk under the
ceiling; wherever a file's patterns run long, its chunk size shrinks automatically.
Do this arithmetic once per chunk, **before** dispatch, not as a live trial run — if a
chunk turns out too big after it was already sent, that is a sign this pre-check was
skipped, not something to fix by adjusting mid-session.

Chunks that edit the same file run strictly one after another — never in parallel, so
no two agents touch the same file at once, and so each chunk's re-location search
reflects every prior chunk's edits to that file.

For each chunk, dispatch a fresh **general agent** (or scout, if it fits) session with
a packet containing:

1. **The exact pointers** — the pattern IDs and their file:line ranges for this chunk
   (from Step 0's index), as a starting point to search near.
2. **Locate, don't trust.** The file:line numbers from pattern-index.md are NOT a
   coordinate to edit at. Before editing, the sub-agent must confirm each pattern's
   actual current location by searching for its heading text in the current file
   (e.g. `grep -n '### P031'`), because earlier chunks in this same file may have
   already inserted lines above this pattern and shifted everything below. Never edit
   at a raw line number without first re-locating the heading by text search in the
   current file state.
3. **The concept cheat sheet inline** — the 28 ontology section headings with line
   numbers (~150 tokens), plus headings of relations/hierarchy/procedures/index.
4. **The one instruction** — for each pattern: read its entry, pick the ontology
   concept it genuinely reasons over, and add one line directly after its
   `**Source trace**` line:
   `**Ontology concept(s)**`: <concept name — exactly as the ontology names it>.
   The sub-agent may read ONLY the 1–3 concept sections it selects (by line range)
   to confirm the match fits — never more, never the whole concepts.md.
5. **The veto rule (strict)** — the sub-agent may read ONLY the 1–3 concept sections
   it was pointed to by the cheat sheet — no others, under any circumstance. If the
   match isn't clear from those sections alone, the pattern is an orphan: do NOT force
   a link, do NOT invent a concept, add nothing, list the pattern ID in the report.
   Requesting or opening any additional concept section beyond the ones named in the
   packet is itself a task violation, even if the sub-agent believes it would find a
   better match — a slightly wrong "no match, orphan" is acceptable; a session that
   goes looking for more context is not.
6. **The budget hint** — "your budget is ~15–20k context; finish and report in one
   paragraph. Do not roam."
7. **Write target** — the pattern file edit for this chunk (after re-locating per 2,
   verified against current file state) and the one-line progress append (below).

The sub-agent works, writes its edit, appends its one-line summary, and reports back a
short paragraph. **Session ends, context discarded.**

### Step 2 — Track progress and build the map in FILES, never in context

Keep `openspec/tasks/TASK-012/progress.md` AND grow `pattern-to-concept-map.md` as an
**output record**. After each chunk, append one line to progress:
`Chunk 7 (2026-09-12): priorities P031–P040 — linked to Rule of Six / Time
Architecture / …; 1 orphan (P037); next: …` and append the chunk's links to the map
file (pattern ID → concept name → file:line). The map is BUILT UP chunk by chunk —
nobody ever reads the whole thing at once. Your context window never grows with the
work.

### Step 3 — Enforce the rules while dispatching

- **Hard gate, not a request.** Before dispatch, check whether the harness supports a
  real per-session limit (max tokens, max turns, or max tool-calls) on sub-agent
  invocations. If it does, set it — do not rely on the packet's prose instruction
  alone. If it does not, the strict veto rule above is the cap: behavior is bounded
  even though the token count isn't enforced mechanically. Any chunk that would exceed
  ~20k total context gets cut smaller (fewer patterns per chunk, or split a long
  pattern file section).
- Any sub-agent report longer than one paragraph is a violation — the report must be a
  summary, never a dump.
- If a sub-agent asks to "explore" or requests more material than the packet gives it,
  that is a failure of this mechanism, not a normal step — reassemble a smaller packet
  and re-dispatch (fresh session).
- **Step 0 forbid:** any prep step that opens files wholesale is a violation — the
  index is headings-only via line-numbered search, nothing else.
- Record in the progress file which agents you used per chunk (explore / general /
  scout) and any re-dispatches.

## Benchmarks — after this change, when the user does X, Y should happen

- **BM1:** When the user opens any of the four mental-model files and looks at any
  pattern entry, every entry that has a matching concept shows an
  `**Ontology concept(s)**` line directly after its `**Source trace**` line.
- **BM2:** When the user follows any named concept from a pattern, it resolves to a
  real section/entry in the ontology — no fabricated or misspelled concept names.
- **BM3:** When the user counts patterns against concept lines, every pattern with a
  matching concept is linked (currently 259 patterns across the four files); no
  pattern with a matching concept is left unconnected.
- **BM4:** When the user diffs `methodology/intent/ontology/` against the pre-task
  snapshot (`architecture-design-pack.txt`, generated 2026-09-12), the ontology is
  byte-identical — zero files changed, zero files added. (One-way rule exercised.)
- **BM5:** When the user picks any linked pattern and walks the chain
  pattern → concept → source, the chain terminates at a real knowledge-base material
  (the pattern's existing Source trace), and the named concept section genuinely
  covers that material's content — the link is a real reasoning connection, not a
  generic "fits somewhere" tag.
- **BM6:** When a pattern has no matching concept, the pattern appears under
  "Orphaned patterns (no matching concept)" in the implementation report and in the
  progress file — and no concept was invented and no ontology file was touched to hide
  the gap.
- **BM7 (mechanism discipline):** When the user opens the task folder, the
  `pattern-index.md` (headings only), `concept-cheat-sheet.md`, `progress.md` with
  per-chunk one-line summaries, the accumulated `pattern-to-concept-map.md`, and the
  `implementation-report.md` all exist — showing the work was indexed once (headings
  only), executed in small sequential chunks via sub-agents, and tracked in files.
  No chunk (and no prep session) attempted a corpus-wide read.

## Non-goals

- No changes to `methodology/intent/ontology/` (absolutely none).
- No changes to `methodology/intent/knowledge-base/`.
- No changes to the tools, the agent definition, or the skill.
- No verification of knowledge-base materials.
- No removal or reworking of any pattern — that is the user's authority only.

## Deliverables

1. `openspec/tasks/TASK-012/pattern-index.md` — Step 0 index (headings only).
2. `openspec/tasks/TASK-012/concept-cheat-sheet.md` — Step 0 ontology headings.
3. `openspec/tasks/TASK-012/progress.md` — per-chunk one-line summaries.
4. `openspec/tasks/TASK-012/pattern-to-concept-map.md` — accumulated output record:
   pattern ID → concept name → file:line, built chunk by chunk.
5. The four edited mental-model pattern files with the new lines.
6. `openspec/tasks/TASK-012/implementation-report.md` — what was linked, how many
   patterns got concept lines, which agents did which chunks, and the orphan list
   explicitly (or "no orphans").

## How to verify your work before finishing

Follow the mechanism to the end, then do ONE final read-only verification dispatch
(fresh explore session): sample a few patterns from each file, follow
pattern → concept → source, and confirm each hop exists. Confirm counts: patterns
linked + orphans = patterns present per file. Then append the verification result to
the progress file and write the implementation report. You yourself still never read
the raw material as a worker — even this final check goes through a sub-agent session.