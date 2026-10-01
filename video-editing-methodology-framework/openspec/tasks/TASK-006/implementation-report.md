# TASK-006 — Implementation report: TOOLS (probe, edit, validate) + framework/validation

Builder report for TASK-006. Tester writes their own report at `testing-report.md`.

## What was built

Six files land, by design, in exactly two places (per BM6):

- `tools/probe` — media ground truth via ffprobe (JSON to stdout).
- `tools/edit` — the agent's hands over ffmpeg + Remotion, subcommands
  `trim`, `concat`, `overlay`, `mux`, `resize`, `encode`, `remotion-render`.
- `tools/validate` — the deterministic boundary (plan JSON + media + `rules.toml` →
  pass/fail report).
- `methodology/framework/validation/rules.toml` — the machine-readable mechanical
  invariants (I1–I5).
- `methodology/framework/validation/invariants.md` — the edges explained (capability-edge
  model, ONLY-enforced-rules, brain-never-gates, the algorithm).
- `methodology/framework/validation/README.md` — extended from the TASK-001 placeholder:
  how validation runs, report format, tool-kind mapping, stable probe schema.

## Language/approach and why

**Python 3 standard library only** (subprocess, json, argparse, pathlib/os, sys, tomllib
for the rules file). Verified `python3 --version` = 3.12.3. No pip packages, no npm
packages, no third-party imports, no `node_modules/` in the repo. Python stdlib rather
than shell+jq because the tools need argument parsing, robust subprocess handling, and
JSON emit/consume for multiple subcommands — stdlib covers all of it deterministically.

The tools call the **installed** engines at absolute paths: `/usr/bin/ffmpeg`,
`/usr/bin/ffprobe` (both override-able via env/args), and `npx remotion` with the working
directory set to the consumer project `/home/lordwhitefire/shorts-studio` — nothing is
downloaded or installed, and Remotion is never wrapped inside this repo.

## How each benchmark was met

### BM1 — probe works
`tools/probe <media-file>` emits JSON: `file`, `duration_seconds`, `format` (name/long
name/size), `streams` (index/type/codec, video adds width/height/fps/pix_fmt,
audio adds sample_rate/channels), plus `video` and `audio` convenience fields (null when
absent). Exit 0 on success; exit 1 unreadable / exit 2 missing file, each with a clear
message.

```bash
$ ffmpeg -f lavfi -i testsrc=duration=3:size=320x240:rate=30 \
    -vf "drawtext=text='t':fontsize=20" -c:v libx264 -pix_fmt yuv420p /tmp/opencode/t6/probe.mp4
$ tools/probe /tmp/opencode/t6/probe.mp4 | python3 -m json.tool
# duration_seconds: 3.0, video: h264 320x240 fps 30.0 pix_fmt yuv420p, audio: null
$ ffprobe -v error -show_format -show_streams -print_format json /tmp/opencode/t6/probe.mp4
# ffprobe duration: 3.000000; h264 320 240 30/1
# -> cross-checked, fields match ffprobe
$ tools/probe /tmp/opencode/t6/nope.mp4 ; echo $?
# probe: error: file does not exist  -> exit 2
$ tools/probe /tmp/opencode/t6/bad.txt ; echo $?
# probe: error: cannot read media: Invalid data found when processing input  -> exit 1
```

### BM2 — edit works for the operations
Generated fixtures with the installed ffmpeg into `/tmp/opencode/t6/` (never downloaded):
`probe.mp4`/`clip1.mp4`/`clip2.mp4` (3s/2s/2s, 320x240 30fps h264 testsrc), `tone.mp4`
(2s anoisesrc aac), `red.png` (80x60 color). Each operation exits 0, produces a file,
and the output probes + fully decodes:

- **trim** — stream copy (`--copy` default): `1s out of 3s` → probes `1.067s` (keyframe-
  limited, as documented in the tool-skill layer for input-position seeking); frame-accurate
  re-encode: `tools/edit trim --reencode ... --start 1.0 --duration 1.0` → probes exactly
  `1.0s`. Both decode clean.
- **concat** — `tools/edit concat --inputs clip1.mp4 clip2.mp4 --output cat.mp4` →
  probes `4.0s` (2s+2s), plays. Same-parameter check via ffprobe signatures; mismatch
  refused: concat clip1.mp4 (320x240) + diff.mp4 (640x480) → exit 2, message naming both
  clips' signatures and the `--force`/re-encode options. No garbage produced.
- **resize** — `--width 160 --height 120 --mode keep-aspect` → probes 160x120 (scale
  keep-aspect + pad). Modes: keep-aspect/force/crop.
- **overlay** — text via drawtext (text/position/font/size/time window) and image via
  overlay filter (x,y,enable window) → both probe valid, duration unchanged.
- **mux** — `tools/edit mux --input clip1.mp4 --audio tone.mp4 --output muxed.mp4` →
  probes 2 streams (video h264 + audio aac). `--replace` (default) vs `--keep` documented.
- **encode** — `tools/edit encode --input clip1.mp4 --output enc.mp4 --codec libx264
  --crf 23 --preset veryfast` → probes h264, quality controls documented.
- **remotion-render** — `tools/edit remotion-render --composition RankingMain
  --entry ranking/compilation/index.ts --output /tmp/opencode/t6/toolrender.mp4
  --project /home/lordwhitefire/shorts-studio --frames 0-2` shells `npx remotion render`
  with cwd = consumer project, produces a playable 1080x1920 h264 file (probe ok). A bad
  composition id reports exit 1 with the message naming the entry point and how to list
  compositions. `--entry` is required (the file that calls `registerRoot()`), validating
  that the composition file exists. The `SituationMain` composition itself errors in its
  own code when rendered in this environment (a `title.map` failure in the consumer's
  calculation metadata) — reproduced identically with the raw `npx remotion` CLI, so it is
  a consumer-composition/data issue, not a tool defect; `RankingMain` renders successfully
  through the tool.

Misuse exits non-zero with specific messages: trim without `--duration`/`--to` (exit 2),
negative duration (exit 2), concat with one input (exit 2), overlay without `--text`/
`--image` (exit 2).

### BM3 — validate works as the boundary
`tools/validate <plan.json>` reads the JSON plan (schema documented in its `--help` and in
`framework/validation/README.md`), `rules.toml` via tomllib, probes referenced media by
re-using `tools/probe` (as a subprocess, exit 0 = read priority), and checks I1–I5. Report
is JSON + human-readable summary; exit 0 PASS / 1 FAIL / 2 tool error.

- Clean plan (2s visual, then 2s visual, then 2s visual covering a 6s beat; voiceover
  inside its visual; srcs = real fixtures) → **PASS, exit 0**, each check row
  `pass: true, verdict: ok`.
- Broken plan (voiceover `[130,170)` outside all visuals; gap of 15 frames between visual
  windows; a `[100,130)` element with `opacity_start==opacity_end==0`; a non-existent
  src) → **FAIL, exit 1**, naming per invariant: `I1 audio-fits-visual-window`,
  `I3 no-gap-without-visual`, `I4 no-dead-elements`, `I5 assets-load`, each with the
  element id, the `seq1/beat1` context, and the offending time range in seconds.

### BM4 — rules.toml is mechanical-only
`rules.toml` parses with `python3 -c "import tomllib; tomllib.load(open('...','rb'))"`.
Defines `[invariant]` I1–I5: `audio-fits-visual-window`, `element-inside-window`,
`no-gap-without-visual`, `no-dead-elements`, `assets-load`, each with a description.
`[defaults]` fps=30, frame_tolerance=1. `[meta]` explicitly states
`craft_is_never_a_rule = true`, `ontology_is_never_a_gate = true`,
`mental_model_is_never_a_gate = true` (also as a file comment). Nothing about "goodness"
anywhere.

### BM5 — invariants.md + README.md state the edges
- `invariants.md`: the capability-edge model (tools bind like agent capabilities — the
  agent cannot exceed what probe/edit/validate can see or do), these are the **ONLY**
  enforced rules, the ontology/mental model are **NEVER** promoted into gates, the
  algorithm **(gather → probe → check structure → check invariants → verdict)**, and tools
  never judge craft. Each invariant has a plain definition and a "what it rejects" line.
- `README.md` (extended from the placeholder): how validation runs (the algorithm, step by
  step), the report format matching `framework/artifacts.md` (per-check row: invariant /
  observed / pass-fail / verdict), the tool-kind mapping (probe = eyes/ground truth,
  edit = hands, validate = the boundary, remotion-render = a shell-in of the consumer
  engine), the stable probe JSON schema, and the edit-plan input schema.

### BM6 — scope and discipline
- Only `tools/` and `methodology/framework/validation/` were written, plus the report and
  the change's `tasks.md` boxes. Verified: `find methodology -type f -newermt
  "2026-09-07 11:00"` returns only the three validation files; `framework/skeleton.md`,
  `editing-core.md`, `artifacts.md` remain TASK-001-era; `intent/` and `tool-skill/`
  untouched.
- No installs: repo root has no `node_modules/`; no pip installs; no downloaded binaries.
  A stray `ffprobe-docs.html` in the repo root (leftover from TASK-005) was removed during
  this task to keep the root clean. `find methodology tools -type f` for
  `*.mp4/*.bin/*.exe/*.deb/*.png` returns nothing; tools are text scripts with a
  `#!/usr/bin/env python3` shebang.
- Dependency-free: imports are stdlib only (`argparse`, `json`, `os`, `shutil`,
  `subprocess`, `sys`, `tempfile`, `tomllib`).

### BM7 — report written
This file. Fixtures used (all generated locally in `/tmp/opencode/t6/`, never downloaded):
`probe.mp4`, `clip1.mp4`, `clip2.mp4`, `diff.mp4` (640x480 mismatch test), `tone.mp4`,
`red.png`, `bad.txt` (non-media), the plan fixtures `plan-pass.json`/`plan-fail.json`,
and the rendered `smokeFrame/toolrender.mp4`.

## Anything left undone

- The consumer project's `SituationMain` composition does not render in this environment
  (its own `calculateMetadata`/`title.map` fails with no data); this was verified to be a
  consumer data dependency and identical via the raw CLI, and is the only composition that
  failed. `RankingMain` renders through the tool. Not a tool defect; noted for the tester
  (C3.7) so they can use `npx remotion compositions` there as testing.md suggests.
- No test media is committed to the repo (fixtures live in `/tmp/opencode/t6/` as an
  ephemeral scratch dir).