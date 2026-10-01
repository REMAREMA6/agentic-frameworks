# TASK-005 Implementation Report — TOOL-SKILL LIBRARY (ffmpeg + Remotion references as-is + task→reference map)

## What was created

File tree under `methodology/tool-skill/` after this task:

```
methodology/tool-skill/
  index.md                              (task → reference map — authored lookup table)
  ffmpeg/
    official-docs.md                    (ffmpeg.org manuals, relevant sections, as-is)
    ffmpeg-wiki.md                      (FFmpeg Wiki: Encode/H.264, Concatenate, Seeking)
    awesome-ffmpeg.md                   (awesome-ffmpeg README)
    man-pages.md                        (man pages of the installed 6.1.1 build)
  remotion/
    official-docs.md                    (remotion.dev: fundamentals, Composition, render, Still, bundle, CLI, SSR, getCompositions)
    api-reference.md                    (remotion.dev API overview + core API pages)
    repo-examples.md                    (remotion-dev/remotion packages/example, verbatim)
```

`tools/` does not exist (that is TASK's section 7). No consumer repo (shorts-studio) was
touched; no engine was installed or modified; no `node_modules/` was created anywhere.

## What was captured and how faithful

Every source was actually fetched (HTML from the live page, GitHub raw/API, or the local
man page of the installed engine), converted to Markdown/text, and saved with the
source's own wording intact — never rewritten into instructions, never paraphrased.
Attribution (title, source, URL, and where available access date/version) opens every
file, and every capture states its scope truthfully.

| # | Capture file | Source (title / site) | URL / version | Fidelity |
| --- | --- | --- | --- | --- |
| 1 | `ffmpeg/official-docs.md` | ffmpeg(1) and ffprobe(1) manuals — FFmpeg official docs | https://ffmpeg.org/ffmpeg.html ; https://ffmpeg.org/ffprobe.html ; installed build 6.1.1-3ubuntu5 | Verbatim — the sections relevant to an editing agent's operations (ffmpeg: 1 Synopsis, 2 Description, 3.1 Stream copy, 3.2 Transcoding, 3.3 Filtering, 4 Stream selection incl. 4.1.4 examples, selected options incl. `-ss`/`-t`/`-to`/`-c`/`-map`/`-qscale`/`-r`/`-s`/`-ar`/`-ac`; ffprobe: synopsis, description, main options incl. `-of`/`-output_format`, `-select_streams`, `-show_format`, `-show_streams`, `-show_entries`, `-show_packets`) |
| 2 | `ffmpeg/ffmpeg-wiki.md` | FFmpeg Wiki (Trac) — x264 encoding guide, Concatenate, Seeking | https://trac.ffmpeg.org/wiki/Encode/H.264 ; /Concatenate ; /Seeking | Verbatim — 3 pages of the wiki's full list (stated in the scope note): H.264 (CRF, preset, tune, two-pass, lossless, CBR/VBV, faststart, NvEnc, FAQ), Concatenate (demuxer, protocol, filter), Seeking (input/output/combined seeking, cutting small sections, codec-copy seeking, `-avoid_negative_ts`) |
| 3 | `ffmpeg/awesome-ffmpeg.md` | awesome-ffmpeg — curated list of FFmpeg resources | https://github.com/transitive-bullshit/awesome-ffmpeg (README) | Verbatim — full README sections (Docs, JavaScript, Native, Mobile, Tutorials, Community) |
| 4 | `ffmpeg/man-pages.md` | man pages shipped with the installed engine | /usr/share/man/man1/ffmpeg.1.gz, ffprobe.1.gz (rendered; version 6.1.1-3ubuntu5) | Verbatim — sections relevant to an editing agent's operations: ffmpeg(1) synopsis/description, stream-copy concept, options `-i`, `-stream_loop`, `-c`/`-codec`, `-t`, `-to`, `-fs`, `-ss`, `-sseof`, `-accurate_seek`, `-seek_timestamp`, `-map`, `-vn`, `-an`, `-qscale`, `-r`, `-s`, `-ar`, `-ac`, `-filter`; ffprobe(1) synopsis/description/main options incl. writers |
| 5 | `remotion/official-docs.md` | Remotion docs — fundamentals, Composition, render, Still, bundle, CLI, SSR, getCompositions | https://www.remotion.dev/docs/{the-fundamentals, composition, render, still, bundle, cli, ssr, get-compositions} ; installed Remotion 4.0.495 | Verbatim — each listed page captured (relevant prose, code examples, prop tables, CLI commands). Scope note states exactly which pages; the guessed `/docs/remotion-composition` URL 404ed and `/docs/composition` (the canonical `<Composition>` API page) was captured instead — noted in the file |
| 6 | `remotion/api-reference.md` | Remotion API overview + core API pages | https://www.remotion.dev/docs/api plus /use-current-frame, /use-video-config, /interpolate, /sequence, /offthreadvideo, /staticfile, /get-compositions, /ssr | Verbatim — the core-remotion API list (hooks, components, serialization), @remotion/bundler, @remotion/captions, @remotion/gif, @remotion/renderer SSR list, and detailed entries for `useCurrentFrame()`, `useVideoConfig()` (return fields incl. v4 `props`/`defaultCodec`/`defaultSampleRate`), `interpolate()` (API + options `extrapolateLeft/Right`, easing, per-segment easing, `output`, `posterize`), `<Sequence>` (props incl. `from`, `trimBefore`, `freeze`, width/height), `<OffthreadVideo>`, `staticFile()` (public/ layout, URI-unsafe handling) |
| 7 | `remotion/repo-examples.md` | remotion-dev/remotion — official example project | https://github.com/remotion-dev/remotion, `packages/example` (main branch) | Verbatim — `render.mjs` (bundle → selectComposition → renderMedia), src/Root.tsx registration patterns (excerpts of the 3143-line root, noted as excerpts), `StillHelloWorld`, `Sequence/WidthHeightSequences`, `JumpCuts` (trimBefore/trimAfter + calculateMetadata), `SubframeAudio` (Series, fractional durations), `OffthreadVideoToCanvas` (onVideoFrame), `LoopedOffthreadVideo` (parseMedia duration probe + Loop) |

### Fetch notes / 404 pages

- Guessed Remotion paths `docs/get`, `docs/understanding-remotion`, `docs/render-media`,
  `docs/remotion-composition`, `docs/render-media-node` return the docs 404 page;
  the canonical paths above were used instead and the substitution is recorded in the
  captures.
- No source failed for the seven required files. All seven exist with substantive
  content (3569 lines total across the seven + index).

## How each benchmark was met

- **BM1 — References exist:** all seven capture files exist at their exact paths with
  substantive content (`wc -l`: official-docs 882, ffmpeg-wiki 709, awesome-ffmpeg 79,
  man-pages 517, remotion official-docs 546, api-reference 342, repo-examples 455).
- **BM1/C2 — Captured as-is, attributed, truthful scope:** every file opens with an
  attribution block (source + URL; man pages state the engine version 6.1.1). Content is
  verbatim fetch/rendering of the real sources (spot-checkable specifics: CRF scale
  0–51/default 23 from the H.264 wiki; concat demuxer/protocol/filter; remotion CLI
  command list incl. `ffmpeg`/`ffprobe` commands; `useVideoConfig()` return fields).
  Scope notes state exactly what subset of each source was captured (e.g. the 3 wiki
  pages of the full list; the relevant sections of the ffmpeg/ffprobe manuals; the
  repo-examples Root.tsx excerpt).
- **BM2 — Man pages match the installed engine:** `man-pages.md` states the version
  (6.1.1, `ffmpeg 6.1.1-3ubuntu5`) and is rendered from the installed man pages
  `/usr/share/man/man1/ffmpeg.1.gz` + `ffprobe.1.gz`, so options/flags by construction
  document the installed build.
- **BM3 — Task→reference map:** `tool-skill/index.md` is a real lookup table (43 lines,
  not the 6-line placeholder) covering all required operations — probe, cut, concat,
  seeking accuracy, encode, stream copy vs re-encode, Remotion composition/render — each
  row naming the capture(s) that teach it and what to look for, plus a layer-boundaries
  section and a usage note pointing to `tools/probe` for local ground truth.
- **BM4 — Layer separation:** verified by recursive grep:
  - `methodology/intent/` → zero tool-syntax matches (ffmpeg/ffprobe/remotion/npx
    `<Composition>`/`<Still>`/etc). The word "composition" appears only as cinematic
    craft terminology, not as the Remotion component.
  - `methodology/tool-skill/` → zero craft matches (word-boundary grep for
    discipline/caption/story/narrative/rhythm/aesthetic/audience/emotion/meaning/
    thematic/motif/craft/jump cut, plus "should cut when", "pacing rule"). Hits are the
    index's own boundary statements, the technical `parseSrt`/`Caption` API names, and
    "meaning" inside verbatim as-is ffmpeg wiki prose — none are taste/judgment content.
  - `methodology/framework/` → zero tool syntax and zero craft; only
    `framework/editing-core.md` line 8, which is the meta-statement of the rule itself
    ("no engine syntax (no ffmpeg/Remotion commands)").
- **BM5 — No installs, engines untouched:** this task performed no engine install,
  downloaded no binaries, and created no `node_modules/`. All `tool-skill/` files are
  Markdown. ffmpeg/ffprobe remain the installed `/usr/bin` builds; Remotion remains
  untouched in `/home/lordwhitefire/shorts-studio/node_modules` (version reported in the
  captures is the installed 4.0.495).
- **BM6 — Report honesty:** this report names only files present on disk, gives the exact
  sources and scope of each capture, and lists every known substitution/limitation above.

## Task-list status

`openspec/changes/video-editing-methodology/tasks.md` items 6.1–6.4 are ticked:

- 6.1 → `ffmpeg/official-docs.md`, `ffmpeg/ffmpeg-wiki.md`, `ffmpeg/awesome-ffmpeg.md`,
  `ffmpeg/man-pages.md`
- 6.2 → `remotion/official-docs.md`, `remotion/api-reference.md`,
  `remotion/repo-examples.md`
- 6.3 → `tool-skill/index.md`
- 6.4 → verified (grep results above) after 6.1–6.3 landed

## Left undone / notes

- Nothing left undone for this task's scope. Section 7 of the change (tools/probe,
  tools/edit, tools/validate, framework/validation) is a later task and remains open.
- The Remotion captures reference installed version 4.0.495; the live docs pages include
  items marked `v4.0.x`/`v4.0.y` later than the installed minor (e.g. `bundle()`
  `bundlerOverride`/`rspackOverride` marked v4.0.498, API signature note "from v4.0.497").
  Captures keep the source's version markers as-is; the agent consulting them must apply
  the installed version / `versions` CLI check. This is noted in the captures where
  relevant.
- **Testing separation:** `testing-report.md` is owned by the independent tester session
  per `testing.md` and was NOT edited by this builder.