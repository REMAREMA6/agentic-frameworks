# TASK-006 — TOOLS: probe, edit, validate + framework/validation (rules.toml, invariants.md, README)

**Addressed to: the Builder.** After you build, a separate tester session verifies the
landing using `testing.md`; the Architect gates the final tick.

**Why this exists:** the framework's validation needs deterministic, machine-runnable tools —
the agent's "hands and eyes" over the engines. Three tools: `probe` (media ground truth),
`edit` (the agent's hands over ffmpeg + Remotion), `validate` (the deterministic boundary
that checks mechanical invariants and rejects only objectively-broken output). Plus the
framework's validation documents that define WHAT is enforced and WHY nothing else is.

## Critical constraints — engines already installed, no installs, no dependencies

Verified before this task was written:

- **ffmpeg/ffprobe 6.1.1** at `/usr/bin/ffmpeg`, `/usr/bin/ffprobe`.
- **Remotion 4.0.495** in the consumer project `/home/lordwhitefire/shorts-studio`
  (`node_modules/remotion`, `@remotion/cli`).

The framework repo has **no `node_modules/` and must not gain one**. The tools you build
MUST be dependency-free:

- **Language:** Python 3 **standard library only** (subprocess, json, argparse, pathlib,
  sys) or POSIX shell + coreutils + `jq`. No pip packages, no npm packages, no third-party
  imports. If in doubt, Python 3 stdlib — it's on the system (check `python3 --version`
  first and record it).
- The tools call the **installed** engines by absolute path (`/usr/bin/ffmpeg`,
  `/usr/bin/ffprobe`) or by `ffmpeg`/`ffprobe`/`npx remotion` on PATH when already
  installed. They never download or install anything.
- The Remotion operations shell into the consumer project's installed CLI
  (`npx remotion …` with working directory set to the consumer project) — they do NOT wrap
  a copy of Remotion inside this repo.

## What to build

Everything lands in two places:

1. **`tools/`** (repo root, currently empty): `probe`, `edit`, `validate` — executable
   scripts (chmod +x), named exactly that (no `.py` extension required; a shebang + the
   executable name is fine).
2. **`framework/validation/`** (exists with a placeholder `README.md`): add `rules.toml`
   and `invariants.md`, and extend `README.md` with the algorithm + tool-kind mapping.

### tools/probe (tasks 7.1)

Media ground truth via ffprobe. When run on a media file:

- Outputs **structured output** (JSON to stdout by default) with at least: duration,
  streams (each stream's type/codec/dimensions where applicable), fps (video frame rate),
  format. Exit 0 on success, non-zero with a clear message if the file cannot be read.
- The structured output is what `validate` and the agent consume — keep the schema stable
  and documented in the tool's own `--help` and in `framework/validation/README.md`.

### tools/edit (tasks 7.2)

The agent's hands over ffmpeg + Remotion. Subcommands (each documented in `--help`):

- **trim** — cut a section out of a file (support stream copy for speed, and re-encode
  when accuracy demands it per the tool-skill layer's guidance: `-ss` output vs input
  position, `-accurate_seek`, `-t`/`-to`).
- **concat** — concatenate clips **stream-copy safe** (concat demuxer with a file list for
  same-codec clips; refuse/handle safely when clip parameters mismatch — fail with a clear
  message rather than producing garbage).
- **overlay** — overlay text or images on video (drawtext / overlay filter; image overlay
  with position and duration).
- **mux** — mux an audio track onto a video (map both, existing audio handling: replace or
  keep, documented).
- **resize** — resize/crop to target dimensions (scale + optional crop, keep aspect or
  force, documented choice).
- **encode** — encode to a target codec/container with quality control (open a sensible
  default like x264 CRF and allow override).
- **remotion-render** — render a Remotion composition via the consumer project's installed
  CLI: `npx remotion render <composition> <out>` with cwd set to the consumer project
  (discoverable via an argument or option; do NOT create a package.json here to install
  Remotion in this repo).

Each subcommand validates its inputs and exits non-zero with a specific message on misuse.
Output files land at explicit user-supplied paths.

### tools/validate (tasks 7.3)

The deterministic boundary. Reads:

- a **machine-readable edit plan** (JSON) describing the assembled edit in the framework's
  vocabulary from `framework/editing-core.md` (shots/beats/sequences, scheduled elements,
  source asset references),
- the **media files** the plan references (probed via the installed ffprobe — reuse
  `tools/probe`),

and checks the **mechanical invariants from `framework/validation/rules.toml`**:
1. voiceover/narration fits its visual window (an audio element's window is fully inside
   the visual it accompanies),
2. every scheduled element is inside its window (no element starts before its parent
   sequence/beat or ends after it),
3. no gap ≥1 frame with no visual (at 30fps default or the plan's fps; a 1-frame =
   1/30s tolerance rule: consecutive visuals must not leave a hole ≥ one frame),
4. no zero-duration or static-zero-opacity elements (a scheduled element must have
   positive duration; an opacity-0 element that never changes is dead),
5. assets load (every referenced source file exists and probes successfully).

Emits a **pass/fail report** (JSON, and a human-readable form) with **specific feedback**:
which invariant failed, where (which element/beat/sequence/time range), and how. Exit 0 on
PASS, non-zero on FAIL. FAIL means the edit iterates — the report names what to fix.

Output shape follows the framework's validation-report template in
`framework/artifacts.md` (per-check row: invariant, observed value, pass/fail, verdict).

### framework/validation/rules.toml (tasks 7.4)

The machine-readable mechanical invariants — **mechanical ONLY**. Explicitly:
- no craft judgment (nothing about whether an edit is good),
- **nothing from the ontology or mental model** — those inform reasoning, never gates
  (state this in the TOML as a comment and keep the invariants purely mechanical).

Define the 5 invariants above in machine-readable form (name, description, parameters like
fps, tolerance). Must be parseable by `tools/validate`.

### framework/validation/invariants.md and README.md (tasks 7.5)

- **invariants.md** — the deterministic edges explained: the capability-edge model (tools
  bind like agent capabilities — the agent CANNOT exceed what probe/edit/validate can see
  or do), that these are the **ONLY** enforced rules, that the ontology and mental model
  are **NEVER promoted into gates**, and the validation algorithm (gather → probe → check
  structure → check invariants → verdict). And that tools never judge craft.
- **README.md** — extend the placeholder into: how validation runs (the algorithm above),
  the report format, tool-kind mapping (probe = eyes/ground truth, edit = hands, validate =
  the boundary), and the stable `probe` JSON schema.

## Method

The change's `tasks.md` 7.1–7.5 define the deliverables; this task makes them concrete.
Build in this order: `rules.toml` (the contract) → `probe` (ground truth) → `edit` (the
hands) → `validate` (the boundary that consumes both) → `invariants.md` + `README.md`
(explain the edges). Test as you go with **fixtures generated locally by the installed
ffmpeg** (e.g. `testsrc`/`color`/`anoisesrc` into a scratch dir under `/tmp` or `tools/
fixtures/` if you want them visible) — NEVER download media, NEVER commit large binaries.
Keep fixtures tiny (seconds) and clearly marked if kept.

## Benchmarks — after this change, the following must be true:

**BM1 — probe works.** `tools/probe <media-file>` outputs structured (JSON) ground truth —
duration, streams, fps, dimensions, format — matching what `ffprobe` itself reports (cross-
check on a generated fixture), exit 0. On a bad path, non-zero with a clear message.

**BM2 — edit works for the operations.** `tools/edit` has working subcommands: trim, concat
(stream-copy safe), overlay, mux, resize, encode, remotion-render. At minimum, on generated
fixtures: trim produces a correctly-duration output; concat of two same-parameter clips
produces one playable output; resize produces the target dimensions; each operation exits 0
and produces a file that probes correctly. Misuse exits non-zero with a specific message.

**BM3 — validate works as the boundary.** `tools/validate` reads the plan JSON + media,
checks the invariants from `rules.toml`, and emits a pass/fail report with specific
feedback. On a deliberately-broken plan (e.g. an element outside its window, a gap, an
audio overlay longer than its visual) it FAILs naming the invariant, the element, and the
time range; on a clean plan it PASSes. Exit codes follow (0 PASS, non-zero FAIL).

**BM4 — rules.toml is mechanical-only.** The 5 invariants are machine-readable; the file
explicitly states craft and the ontology/mental model are not gates. Nothing about
"goodness" anywhere.

**BM5 — invariants.md + README.md exist and state the edges.** Capability-edge model,
ONLY-enforced-rules claim, ontology/mental-model-never-gates, the algorithm (gather →
probe → check structure → check invariants → verdict), and tools-never-judge-craft.

**BM6 — scope and discipline.** Only `tools/` and `framework/validation/` were written
(plus the report). `framework/` other files, `methodology/intent/`, `methodology/tool-skill/`
untouched. No installs: no `node_modules/` anywhere in the repo, no pip installs, no
downloaded binaries; tools are dependency-free and call the installed engines.

**BM7 — report written.** `openspec/tasks/TASK-006/implementation-report.md` exists and
describes: what was built (each tool + each validation doc), the language/approach chosen
and why (and that it is dependency-free), how each benchmark was met (with the actual
commands run and their results), fixtures used, and anything left undone.

## Report-location rule (this task)

- **Implementation report:** Builder task — write it at the standard path
  **`openspec/tasks/TASK-006/implementation-report.md`**.
- The TESTER's report goes to `openspec/tasks/TASK-006/testing-report.md` — not yours to
  write.

## When you are done — WRITE THE REPORT FILE

Write the implementation report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-006/implementation-report.md`**

Do NOT just print it in chat — write the file at that path. The task is not finished
without the report file on disk. Then hand the work back.