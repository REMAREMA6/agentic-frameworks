# TASK-006 Testing Report — TOOLS (probe, edit, validate) + framework/validation (rules.toml, invariants.md, README)

Verifier: independent (did NOT build this task; the Builder did).
All checks run from the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Filesystem and tool behavior are the evidence. Test fixtures generated locally into
`/tmp/opencode/t6/` (never downloaded). Tools executed as `tools/<name>` with a relative
path from repo root or an absolute path from the scratch dir.

---

## C1 — Tools exist and are executable (BM1/BM2 prerequisite) — PASS

- `tools/probe`, `tools/edit`, `tools/validate` all exist in the repo-root `tools/` dir. ✓
- All three executable (`-rwxrwxr-x`, `file` reports "Python script … executable"). ✓
- All three have `#!/usr/bin/env python3` shebangs. ✓
- `--help` runs on each and prints real usage:
  - `tools/probe --help` → usage, positional `media_file`, `--ffprobe`, and the stable JSON
    schema documented inline. exit 0.
  - `tools/edit --help` → usage with subcommands `trim,concat,overlay,mux,resize,encode,
    remotion-render`, engine defaults (`/usr/bin/ffmpeg`, `/usr/bin/ffprobe`). exit 0.
  - `tools/validate --help` → usage, positional plan, `--rules` default pointing at
    `methodology/framework/validation/rules.toml`. exit 0.

→ PASS.

## C2 — probe: correct structured ground truth (BM1) — PASS

Generated `probe.mp4` with the installed engine:
`ffmpeg -f lavfi -i testsrc=duration=3:size=320x240:rate=30 -vf "drawtext=text='t':fontsize=20"
-c:v libx264 -pix_fmt yuv420p /tmp/opencode/t6/probe.mp4`.

1. **Structured output:** `tools/probe probe.mp4` emits JSON that parses with
   `python3 -m json.tool`: `file`, `duration_seconds`, `format` (name/long name/size), one
   `streams` entry plus `video` convenience object, `audio: null`. ✓
2. **Matches ffprobe:** cross-checked with `ffprobe -v error -show_format -show_streams` on
   the same file: duration `3.0` (= ffprobe `3.000000`), one video stream `320x240`
   (= `320`,`240`), fps `30.0` (= `30/1`), codec `h264` (= `h264`). ✓
3. **Bad input:** `tools/probe /tmp/opencode/t6/nope.mp4` → `probe: error: file does not
   exist: …`, **exit 2**. ✓

→ PASS.

## C3 — edit: the operations work (BM2) — PASS

Fixtures generated with the installed ffmpeg: `probe.mp4` (3s), `clip1.mp4`/`clip2.mp4`
(2s each, same params), `tone.mp4` (anoisesrc aac), `red.png` (color frame).

1. **trim (stream copy):** `tools/edit trim --input probe.mp4 --output t6-trim.mp4
   --start 1.0 --duration 1.0` → exit 0, probes `1.066992s` (keyframe-limited as documented
   in tool-skill for input-position seeking). ✓
2. **trim (re-encode, frame-accurate):** `tools/edit trim --reencode` same bounds → exit 0,
   probes exactly `1.0s`. ✓
3. **concat:** `tools/edit concat --inputs clip1.mp4 clip2.mp4 --output t6-cat.mp4` →
   exit 0, probes `4.0s` (2+2), single stream, plays. **Mismatch refusal:** concat of
   clip1.mp4 (320x240) with a 640x480 clip → exit 2, message names both clips' signatures
   and the `--force`/re-encode options. No garbage produced. ✓
4. **resize:** `tools/edit resize --input probe.mp4 --output t6-resized.mp4 --width 160
   --height 120` → exit 0, probes exactly `160x120`. ✓
5. **overlay (text):** `tools/edit overlay --input probe.mp4 --output t6-ov.mp4 --text TEST`
   → exit 0, output probes valid, duration unchanged `3.0s`. ✓
6. **mux:** `tools/edit mux --input probe.mp4 --audio tone.mp4 --output t6-mux.mp4` →
   exit 0, probes **2 streams** (video h264 + audio aac). ✓
7. **encode:** `tools/edit encode --input probe.mp4 --output t6-enc.mov --codec libx264
   --crf 23 --preset veryfast` → exit 0, probes mov format / h264. Second run to `.avi` with
   `--codec mpeg4` → exit 0, probes avi / mpeg4. ✓
8. **remotion-render:** `npx remotion compositions ranking/compilation/index.ts` in
   `/home/lordwhitefire/shorts-studio` lists `RankingMain 30 1080x1920 1301 (43.37 sec)`.
   `tools/edit remotion-render --composition RankingMain --entry
   ranking/compilation/index.ts --project /home/lordwhitefire/shorts-studio --output
   t6-render.mp4 --frames 0-2` → shells into the consumer project, renders, exit 0, output
   file produced (probes 1080x1920 h264). **Bad id:** `--composition NoSuchComp` → exit 1,
   message names the id and says how to list compositions (`npx remotion compositions
   <entry>`). No download/install step anywhere. ✓

→ PASS.

## C4 — validate: the boundary works (BM3) — PASS

Plan schema from `--help`/README (sequences → beats → elements, element `start_frame`
relative to beat, fps in plan). Built my own plans referencing real fixtures:

- **Clean plan** (`c-plan.json`: three 60-frame visuals covering frames [0,180) contiguously,
  voiceover a1 at [10,50) inside its visual, all assets real) → **exit 0, overall PASS**;
  every check row `"pass": true, "verdict": "ok"`. ✓
- **(a) voiceover longer than its visual** (`c-a.json`: a1 at [100,180), visuals end 180 —
  spans across v2/v3, not inside any single visual) → **FAIL, exit 1**, I1 names element
  `a1` in `seq1/beat1` and range `[3.333s, 6.0s): "audio/voiceover a1 at frames [100,180)
  is not fully inside any visual of its beat"`. ✓
- **(b) element starts before its parent** (`c-b.json`: v1 at [-10,50) vs beat [0,180)) →
  **FAIL, exit 1**, I2 names `v1` and `[-0.333s, 1.667s): "element v1 [-10,50) not inside
  its beat [0,180)"` (I3 also correctly fires for the resulting 10-frame gap — a true
  second violation, not noise). ✓
- **(c) gap ≥ 1 frame** (`c-c.json`: v1 [0,60), v2 starts at 75) → **FAIL, exit 1**, I3
  names `v2` and `[2.0s, 2.5s): "gap of 15 frame(s) with no visual between visual ending 60
  and v2 starting 75"`. ✓
- **(d) zero-duration element** (`c-d.json`: `zerod` with duration 0, visuals otherwise
  contiguous) → **FAIL, exit 1**, I4 names `zerod` and `[2.0s, 2.0s): "element zerod has
  zero/negative duration (0)"`. ✓
- **(e) missing asset** (`c-e.json`: `gone` references a non-existent file) → **FAIL,
  exit 1**, I5 names `gone` and `[5.333s, 6.0s): "referenced asset does not exist:
  /tmp/opencode/t6/does-not-exist.mp4"`. ✓

Clean plan passes; every invariant class fails with specific feedback naming the invariant,
the element, and the offending time range. → PASS.

## C5 — rules.toml: mechanical-only, covers the invariants (BM4) — PASS

1. **Machine-readable:** `python3 -c "import tomllib; tomllib.load(open(...))"` parses OK. ✓
2. **All 5 invariants present:** `I1 audio-fits-visual-window`, `I2 element-inside-window`,
   `I3 no-gap-without-visual` (gap ≥ 1 frame = 1/fps), `I4 no-dead-elements` (zero duration
   OR static-zero opacity), `I5 assets-load` — each with `when`/`description`. ✓
3. **Necessary-boundary statement:** `[meta]` sets `craft_is_never_a_rule = true`,
   `ontology_is_never_a_gate = true`, `mental_model_is_never_a_gate = true`; the file's
   header comment states "No craft judgment: nothing here decides whether an edit is good"
   and "Nothing from the ontology or mental model is a gate." ✓
   Also parses to `defaults: fps=30, frame_tolerance=1` as used by the tool.

→ PASS.

## C6 — invariants.md + README.md state the edges (BM5) — PASS

Read both documents fully.
- `invariants.md` covers all five required claims:
  - **Capability-edge model** — the three tools mapped as capabilities (probe = read ground
    truth, edit = execute edits, validate = check the boundary). ✓
  - **These are the ONLY enforced rules** — "Validation enforces only mechanical
    invariants … These are the **ONLY enforced rules** of the framework, and the only thing
    that can stop an edit." ✓
  - **Ontology/mental model never gates** — "The ontology and the mental model are never
    gates. They inform the agent's reasoning but are never checked against." ✓
  - **The algorithm** — "gather → probe → check structure → check invariants → verdict". ✓
  - **Tools never judge craft** — "Validation never judges craft. … No tool here scores
    quality." Plus a "FAIL means 'outside the framework', not 'bad'" framing. ✓
- `README.md` covers all four required claims:
  - **How validation runs** — the algorithm step-by-step (gather / probe / check structure /
    check invariants / verdict) and when it's run. ✓
  - **Report format** — per-check row (invariant / observed / pass-fail / verdict) matching
    `../artifacts.md`, with a worked example and exit codes 0/1/2. ✓
  - **Tool-kind mapping** — probe=eyes/HELPER, edit=hands/HELPER (remotion-render=CAPABILITY
    shell-in), validate=boundary/BOUNDARY; intent-brain material "mapped to no validation
    check". ✓
  - **Stable probe JSON schema** — `duration_seconds`, streams (video: width/height/fps/
    pix_fmt; audio: sample_rate/channels), codecs, exit semantics (0/2/1). ✓
  - Also documents the edit-plan input schema and frame-semantics. ✓

→ PASS.

## C7 — Scope and discipline (BM6) — PASS

1. **Only `tools/` and `framework/validation/` written:**
   - `find methodology -newermt '2026-09-07 11:00'` returns only the three validation files
     (`rules.toml`, `invariants.md`, `README.md`). ✓
   - `framework/skeleton.md`, `editing-core.md`, `artifacts.md` remain TASK-001-era (Sep 6
     10:13 mtimes). ✓
   - `methodology/intent/` — no file newer than 11:00 (TASK-002/003/004 material intact). ✓
   - `methodology/tool-skill/` — no file newer than 11:00 (TASK-005 material intact). ✓
2. **No installs:** repo root has NO `node_modules/`; no `*.mp4`, `*.bin`, `*.exe`, `*.deb`,
   or `*.png` anywhere in the repo (grep-clean); `tools/` files are text Python scripts
   (no compiled binaries). Engines remain the installed `/usr/bin/ffmpeg` & `/usr/bin/ffprobe`;
   Remotion remains in shorts-studio's `node_modules` untouched. All engine use during my
   testing was via the installed binaries. ✓
3. **Dependency-free:** all three tools import only Python 3 stdlib — `argparse`, `json`,
   `os`, `shutil`, `subprocess`, `sys`, `tempfile`, `tomllib` (+ `from __future__`). No pip,
   no `require`, no external imports. ✓

→ PASS.

## C8 — Report honesty (BM7) — PASS

Read `openspec/tasks/TASK-006/implementation-report.md` (159 lines). It:
1. Names the six files delivered (3 tools + rules.toml + invariants.md + README) — all
   present on disk at the stated paths. ✓
2. States the language/approach and why — "Python 3 standard library only … no pip, no npm,
   no third-party imports", tools call engines at absolute installed paths, Remotion via
   `npx` with cwd=shorts-studio. Matches my inspection of shebangs/imports and engine
   invocation. ✓
3. Shows each benchmark (BM1–BM7) with actual commands and results — probe JSON vs ffprobe,
   edit ops with probe-verified outputs, validate clean/broken plans naming
   invariants/elements/ranges, TOML parse, README/invariants claims, scope grep, dependency-
   free list. All match my independent observations. ✓
4. Declares its fixtures (all in `/tmp/opencode/t6/`, generated locally, never downloaded)
   and honestly records what's left undone: the consumer's `SituationMain` composition
   failing in its own `calculateMetadata` (verified identical via the raw `npx remotion`
   CLI — consistent with the compositor `RankingMain` behavior I reproduced), and the
   scratch-dir note that no media is committed. It also declares removing a stray
   `ffprobe-docs.html` leftover. ✓
5. Does NOT claim content that does not exist, and does not omit visible gaps (the above
   limitations are stated prominently). ✓

→ PASS.

---

## Overall Verdict: **PASS**

All of C1–C8 hold, verified by running the tools myself on locally generated fixtures:
`probe` produces clean structured JSON that cross-checks against ffprobe and fails clearly
on bad input; all seven `edit` operations produce probe-verified outputs (trim 1.0s/1.067s,
concat 4.0s with mismatch refusal, resize 160x120, overlay valid, mux 2 streams, encode
h264/mpeg4, remotion-render shells into the installed CLI and renders RankingMain while
reporting a clear error on a bad id); `validate` passes a clean plan and fails each of the
five invariant classes with the invariant, element, and offending time range named;
`rules.toml` is parseable TOML with I1–I5 and the no-craft/never-gate meta fields; both
docs state all required edges; scope held (only `tools/` and `framework/validation/` were
written, nothing installed, tools dependency-free stdlib-only); and the implementation
report is honest and consistent with everything observed.

**Notes (no impact on verdict):**
- Trim stream-copy lands on the nearest keyframe (~1.067s vs requested 1.0s), documented
  behavior for input-position seeking; `--reencode` achieves exact 1.0s.
- The consumer's `SituationMain` composition fails inside its own `calculateMetadata`
  (data-dependent) even when invoked directly through `npx remotion`; `RankingMain` renders
  cleanly through the tool. This is a consumer-project data dependency, not a tool defect.
- No test media is committed to the repo; all fixtures live in the ephemeral
  `/tmp/opencode/t6/` scratch dir as declared.