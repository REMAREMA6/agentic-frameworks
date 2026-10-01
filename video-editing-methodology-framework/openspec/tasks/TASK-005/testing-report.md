# TASK-005 Testing Report — TOOL-SKILL LIBRARY (ffmpeg + Remotion references as-is + task→reference map)

Verifier: independent (did NOT build this task; the Builder did).
All checks run from the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Filesystem is the evidence.

---

## C1 — References exist (BM1) — PASS

Verified all seven captures at their exact paths with substantive content (`wc -l`):

| Path | Lines |
| --- | --- |
| `methodology/tool-skill/ffmpeg/official-docs.md` | 881 |
| `methodology/tool-skill/ffmpeg/ffmpeg-wiki.md` | 709 |
| `methodology/tool-skill/ffmpeg/awesome-ffmpeg.md` | 79 |
| `methodology/tool-skill/ffmpeg/man-pages.md` | 516 |
| `methodology/tool-skill/remotion/official-docs.md` | 546 |
| `methodology/tool-skill/remotion/api-reference.md` | 342 |
| `methodology/tool-skill/remotion/repo-examples.md` | 455 |

None is empty or a one-line stub. → PASS.

## C2 — Captured as-is, attributed, truthful scope notes (BM1) — PASS

Opened every capture:
1. **Attribution — all seven.** Every file opens with a source block: URL + title for web
   sources (`ffmpeg.org` manuals, `trac.ffmpeg.org` wiki pages, `github.com/transitive-
   bullshit/awesome-ffmpeg` README, `remotion.dev` docs/API pages, `github.com/remotion-dev/
   remotion` `packages/example`); the man-pages capture states the engine version
   (6.1.1-3ubuntu5, from the installed `/usr/share/man`). ✓
2. **Not reconstructed from memory — verified in three+ captures.** The wiki capture has
   genuine source-only specifics: the CRF scale "0–51 … 23 is the default", the 
   "+6 = roughly half the bitrate" exponential claim, and the concat demuxer/protocol/filter
   methods. awesome-ffmpeg contains the real README section list (Docs, JavaScript, Native,
   Mobile, Tutorials, Community). The Remotion API capture names real functions
   (`useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `interpolateColors()`,
   `getCompositions()`, `renderMedia()`, `parseSrt()`, `createTikTokStyleCaptions()`).
   None reads as generic paraphrase. ✓
3. **Truthful scope notes — all seven.** Each capture states exactly what subset it holds:
   the wiki says "Of the wiki's full page list, the 3 pages below were captured"; the
   official-docs capture says "sections below are the ones relevant"; repo-examples says the
   Root.tsx entries are "common entries excerpted below" from the 3143-line file; the Remotion
   docs capture records that the guessed `/docs/remotion-composition` URL 404s and the
   canonical `/docs/composition` was substituted. **No capture claims to be a full article it
   does not contain** — the TASK-002 Wacom defect does not recur. ✓

→ PASS.

## C3 — Man pages match the INSTALLED engine (BM2) — PASS

Confirmed `ffmpeg -version` → **ffmpeg version 6.1.1-3ubuntu5**. Opened
`methodology/tool-skill/ffmpeg/man-pages.md`:
1. It states the version — "Man pages — ffmpeg(1) and ffprobe(1), local build 6.1.1",
   rendered from `/usr/share/man/man1/ffmpeg.1.gz` + `ffprobe.1.gz`. ✓
2. Spot-checked four options against the live installed engine (`ffmpeg -h full`):
   - `-ss position (input/output)` in capture ↔ `-ss time_off` set the start time offset in engine ✓
   - `-t duration (input/output)` in capture ↔ `-t duration` record/transcode in engine ✓
   - `-accurate_seek (input)` in capture ↔ `-accurate_seek enable/disable accurate seeking with -ss` in engine ✓
   - `-seek_timestamp (input)` in capture ↔ `-seek_timestamp enable/disable seeking by timestamp with -ss` in engine ✓
   - ffprobe options `-output_format`/`-of`, `-select_streams`, `-show_streams`,
     `-show_format` documented in capture match installed ffprobe. ✓
No invented flags; the capture documents exactly the installed build. → PASS.

## C4 — Task→reference map (BM3) — PASS

Verified `methodology/tool-skill/index.md`:
1. Real lookup table — 43 lines, an operation→reference matrix; NOT the 6-line placeholder. ✓
2. Covers all seven required tasks, each with a row that names what to look for and the
   capture(s) teaching it:
   - **probe** → man-pages.md (ffprobe: `-show_streams`, `-show_format`, `-show_entries`,
     `-output_format`/`-of`, `-select_streams`) + official-docs.md ✓
   - **cut** → ffmpeg-wiki.md (Seeking, cutting small sections, `-avoid_negative_ts`) +
     man-pages.md (`-ss`/`-t`/`-to`/`-c`) + official-docs.md ✓
   - **concat** → ffmpeg-wiki.md (demuxer vs protocol vs filter, when each applies) +
     the `-f concat -safe 0` recipe pointer ✓
   - **seeking accuracy** → ffmpeg-wiki.md (output vs input seeking, frame-accurate notes) +
     man-pages.md (`-ss` output vs input position, `-accurate_seek`) ✓
   - **encode** → ffmpeg-wiki.md (CRF, preset, tune, profile, two-pass, lossless, CBR/VBV,
     faststart, NvEnc) + man-pages.md (`-qscale`, `-r`, `-s`, `-ar`, `-ac`, `-c:v`) ✓
   - **Remotion composition/render** → remotion/official-docs.md (Composition props, CLI
     `npx remotion render <id>`, SSR API) + api-reference.md + repo-examples.md ✓
   - **stream copy vs re-encode** → official-docs.md (3.1/3.2) + man-pages.md, with the
     decision rule stated ("copy when changing container only; re-encode when changing
     codec/resolution/fps…") ✓
3. Each entry is a pointer into `tool-skill/` and (where relevant) the engine's own docs;
   the map also adds a usage note pointing to `tools/probe` as local ground truth (a later
   task's deliverable, referenced correctly). ✓

→ PASS.

## C5 — No installs, engines untouched (BM5) — PASS

- `/usr/bin/ffmpeg` still 6.1.1 (`ffmpeg -version` first line: "ffmpeg version
  6.1.1-3ubuntu5") with install-era mtime (Apr 5 2024); `/usr/bin/ffprobe` exists, same era. ✓
- `/home/lordwhitefire/shorts-studio/node_modules/remotion` exists and its package.json says
  **4.0.495**; consumer package.json still has `"remotion": "^4.0.0"`. ✓
- Repo root has **no** `node_modules/`. No `*.mp4`, `*.bin`, `*.exe`, `*.tar.gz`, `*.zip`,
  `*.deb`, or other downloaded binaries anywhere in the repo or in `tool-skill/`. ✓
- `methodology/tool-skill/` contains ONLY Markdown files (7 captures + index), no executables. ✓

→ PASS.

## C6 — Layer separation (BM4) — PASS

1. **intent/ has no tool syntax:** recursive grep across `methodology/intent/` for
   `ffmpeg|npx remotion|-vf |-ss |remotion` → **zero matches** (exit 1). ✓
2. **tool-skill/ is engine how-to, not craft:** skimmed the captures — they document command
   syntax, flags, and engine behavior (the layer's purpose). Craft grep for
   `best cut|good editing|should always|pacing rule|when to cut|craft rule|taste` returned
   exactly one hit: `remotion/api-reference.md:286` — the verbatim Remotion docs line "The
   `public/` folder should always be in the same folder as your package.json", a technical
   asset-layout requirement (how `staticFile()` resolves), NOT a taste/judgment statement. ✓
3. **framework/ contains neither:** grep for tool syntax AND craft keywords had one hit:
   `framework/editing-core.md:8` — "…no engine syntax (no ffmpeg/Remotion commands)." This is
   the framework's own **meta-statement of the layering rule itself** (pre-existing TASK-001
   content declaring what the layer must not contain), not tool syntax used as content. The
   implementation report also flags this exact line. Not a breach. ✓

All three seams hold. The two grep hits are a verbatim technical docs requirement and a
self-referential rule statement, both recorded visibly. → PASS.

## C7 — Report honesty (BM6) — PASS

Read `openspec/tasks/TASK-005/implementation-report.md` (115 lines). It:
- Names the 8 files created (index + 7 captures) — all present on disk. ✓
- Gives the exact source and fidelity of each capture (URLs, installed version, verbatim vs
  excerpted, e.g. "packages/example/src/Root.tsx … common entries excerpted below"). ✓
- Matches what I measured: reported line counts match my `wc -l` within one line on two
  files (882 vs 881 official-docs, 517 vs 516 man-pages — trailing-newline counting). ✓
- Honestly records substitutions and gaps: guessed Remotion URLs returning the docs 404 page,
  the version-marker caveat (live docs contain v4.0.497/4.0.498 items beyond installed
  4.0.495), and the note that `tools/` section 7 is a later task. ✓
- Claims BM2 by construction (man pages rendered from the installed gz files) — consistent
  with C3. Claims BM4 grep results — consistent with my C6 (it even names the same two
  benign hits). ✓
- Does not claim content that does not exist on disk; leaves the testing report to the
  independent tester as required. ✓

→ PASS.

---

## Overall Verdict: **PASS**

All of C1–C7 hold. The tool-skill layer has seven substantive captures at their exact paths,
each attributed, truthful about scope, and verifiably source-specific (not reconstructed
from memory); the man-pages capture documents the installed ffmpeg 6.1.1 accurately (four
options spot-verified against the live engine); the task→reference map is real and covers
all seven required operations with pointers; neither engine was touched (install-era mtimes
and 4.0.495 intact), no binaries or node_modules appeared anywhere; and the intent/framework
seams remain clean (the two grep hits are a verbatim docs requirement and the framework's
self-referential rule statement, both benign and recorded).

**Notes (no impact on verdict):**
- `framework/editing-core.md:8` contains the words "ffmpeg/Remotion" only as the meta-
  statement of the no-engine-syntax rule; it is TASK-001-era content and not a layer breach.
- Remotion captures keep the live docs' version markers (some `v4.0.497/4.0.498` features
  beyond the installed 4.0.495), as the report discloses; agents must apply the installed
  version — the report and index note this.