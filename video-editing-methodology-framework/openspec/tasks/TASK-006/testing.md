# TASK-006 — Testing: TOOLS (probe, edit, validate) + framework/validation (rules.toml, invariants.md, README)

You are the tester for TASK-006. You did NOT build this task (the Builder did). Verify the
work independently against the benchmarks below and the implementation report. For every
check, run it yourself and record what you observed, then Pass/Fail. Do not trust the
implementer's word — run the tools, read the files, the filesystem and the tool behavior
are the evidence.

Context you need: the framework's validation is the **deterministic edge** — it checks only
mechanical invariants and rejects only objectively-broken output; it NEVER judges whether
an edit is good, and the intent brain (ontology + mental model) is NEVER a gate. The
vocabulary comes from `framework/editing-core.md` (shot, beat, sequence). The validation
algorithm is gather → probe → check structure → check invariants → verdict.

**Engines are installed and nothing may be installed by this task:**
- ffmpeg/ffprobe 6.1.1 at `/usr/bin/ffmpeg`, `/usr/bin/ffprobe`.
- Remotion 4.0.495 in `/home/lordwhitefire/shorts-studio` (`node_modules/remotion`,
  `@remotion/cli`).
The tools MUST be dependency-free (Python 3 stdlib or shell+coreutils+jq) and call the
installed engines. The framework repo must have NO `node_modules/` and no downloaded
binaries.

## Checks

Run every check in the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
Record observations and Pass/Fail for each. Generate any test media yourself with the
installed ffmpeg (`testsrc`/`color`/`anoisesrc` are fine, tiny, into a scratch dir) — never
download anything.

### C1 — Tools exist and are executable (BM1/BM2 prerequisite)
Verify on disk:
- `tools/probe`, `tools/edit`, `tools/validate` exist in the repo root `tools/` dir.
- They are executable (`ls -l` shows `-rwxr-xr-x` or test `-x`).
- They have a shebang and --help works: run each with `--help` and confirm it prints usage.
Pass if all three exist, are executable, and respond to `--help`; fail otherwise.

### C2 — probe: correct structured ground truth (BM1)
Generate a tiny fixture: `ffmpeg -f lavfi -i testsrc=duration=3:size=320x240:rate=30
-vf "drawtext=text='t':fontsize=20" -c:v libx264 -pix_fmt yuv420p /tmp/opencode/t6-probe.mp4`
(or equivalent), then run `tools/probe` on it:
1. Output is structured (JSON to stdout, parseable with `python3 -m json.tool`).
2. The reported fields match `ffprobe -v error -show_format -show_streams` on the same
   file: duration (~3s), one video stream 320x240, fps ~30, codec h264.
3. Run probe on a nonexistent path: exits non-zero with a clear message.
Pass if structured output is correct against ffprobe and bad input fails clearly; fail
otherwise.

### C3 — edit: the operations work (BM2)
On generated fixtures, exercise the edit subcommands:
1. **trim** — trim a 1.0s section out of the 3s fixture with stream copy; the output probes
   at ~1.0s and plays (probe again with tools/probe or ffprobe).
2. **concat** — create a second tiny same-parameter fixture, concat both; output is one
   playable file with the summed duration (~1+1s) and both segments' content intact
   (probe result shows correct total duration).
3. **resize** — resize the fixture to 160x120; probe shows the target dimensions.
4. **overlay** — overlay a small text onto the fixture; output probes valid (duration
   unchanged).
5. **mux** — mux a generated tone/audio (anoisesrc) onto the fixture; output probes with
   2 streams (video + audio).
6. **encode** — encode the fixture to a different codec/container (e.g. generate a .mov or
   mpeg4); output probes with the expected codec.
7. **remotion-render** — run the edit tool's remotion-render subcommand against an
   existing composition in `/home/lordwhitefire/shorts-studio` (it has ranking compilation
   + situation draw; use `npx remotion compositions` there to find an id). Confirm the tool
   shells into the consumer project and produces an output file, OR — if the tool requires
   a plan/project to be passed — confirm it reaches the installed CLI and reports a clear
   accurate error for a bad composition id. At minimum the tool must invoke the installed
   Remotion without a download/install step.
Pass if trim/concat/resize work correctly (probe-verified), overlay/mux/encode produce
valid outputs, and remotion-render reaches the installed CLI; fail on any broken operation
or any install attempt.

### C4 — validate: the boundary works (BM3)
Using `framework/validation/rules.toml` and the `probe` tool, exercise `tools/validate`:
1. Read the plan (JSON) — the Builder must have documented the plan schema (in --help or
   README). Construct a **clean plan** referencing the fixture (elements inside windows,
   no gaps, positive durations, assets exist, audio fits its visual). Run validate: PASS
   (exit 0).
2. Construct a **broken plan** — create at least one violation per invariant class:
   (a) audio/voiceover longer than its visual window, (b) a scheduled element starting
   before its parent sequence or ending after it, (c) a gap ≥1 frame between consecutive
   visuals, (d) a zero-duration or static-zero-opacity element, (e) a referenced asset that
   does not exist. Run validate on each (or one plan per class): it must FAIL (non-zero)
   naming the invariant, the element, and the offending time range in the report.
Pass if clean→PASS and every invariant class→FAIL with specific feedback; fail if validate
passes a broken plan or fails a clean one, or if feedback doesn't name what/where.

### C5 — rules.toml: mechanical-only, covers the invariants (BM4)
Open `framework/validation/rules.toml`:
1. Machine-readable (TOML parses — e.g. `python3 -c "import tomllib; tomllib.load(open('...','rb'))"`).
2. Contains the **5 invariants**: voiceover fits visual window; every scheduled element
   inside its window; no gap ≥1 frame with no visual; no zero-duration or static-zero-
   opacity elements; assets load.
3. Explicitly states (comment or field) that it contains NO craft judgment and that the
   ontology and mental model are never gates.
Pass if TOML parses, all 5 invariants exist, and the no-craft/never-gate statement is
present; fail otherwise.

### C6 — invariants.md + README.md state the edges (BM5)
Open `framework/validation/invariants.md` and `framework/validation/README.md`:
1. invariants.md covers: the capability-edge model (tools bind like agent capabilities),
   these are the ONLY enforced rules, the ontology and mental model are NEVER promoted into
   gates, the validation algorithm (gather → probe → check structure → check invariants →
   verdict), tools never judge craft.
2. README.md covers: how validation runs (the algorithm), the report format (per-check:
   invariant / observed / pass-fail / verdict), tool-kind mapping (probe=eyes, edit=hands,
   validate=boundary), and the stable probe JSON schema.
Pass if both documents state these; fail if any of the required claims is missing.

### C7 — Scope and discipline (BM6)
1. Only `tools/` and `framework/validation/` were written for this task:
   - `methodology/framework/` — no file other than `validation/` changed (check mtimes:
     skeleton.md, editing-core.md, artifacts.md remain TASK-001-era, or `git status`/diff).
   - `methodology/intent/` — unchanged (mtimes TASK-002/003/004-era).
   - `methodology/tool-skill/` — unchanged (TASK-005-era).
2. No installs: repo root has NO `node_modules/`, no pip-installed packages, no downloaded
   binaries (`find . -path ./node_modules -prune -o -type f \( -name "*.mp4" -o -name
   "*.bin" -o -name "*.exe" -o -name "*.deb" \) -print` excluding any Builder test
   fixtures the report declares). tools/ files are scripts (no compiled binaries).
3. Dependency-free: each tool's shebang/imports use only stdlib or coreutils — no `pip`,
   no `require`, no external imports.
Pass if scope held, nothing installed, and tools are dependency-free; fail on any breach.

### C8 — Report honesty (BM7)
Read `openspec/tasks/TASK-006/implementation-report.md`:
1. Names the files that exist (3 tools + rules.toml + invariants.md + README).
2. States the language/approach and why (dependency-free).
3. Shows each benchmark (BM1–BM7) met with actual commands run and their results.
4. Declares fixtures used and anything left undone.
Pass if the report is honest and consistent with what you observed; fail if it claims tools
or results that don't exist or omits a visible gap.

## Verdict

After all checks:
- If C1–C8 all pass → overall verdict: **PASS**.
- If any of C1–C8 fail → overall verdict: **FAIL** and list exactly what failed, with
  observed evidence, so the Builder can fix it.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-006/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall verdict.
Hand the report back. The task is not finished without the report file on disk.