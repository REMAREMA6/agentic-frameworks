# framework/validation/

This folder holds the mechanical validation edges of the framework: the deterministic
boundary that checks an edit against the mechanical invariants and rejects only output
that is objectively broken or has left the framework.

Contents:

- `invariants.md` — the deterministic edges: the capability-edge model, the invariant
  definitions, and the note that these are the **ONLY enforced rules** (craft is never a
  rule, the ontology and mental model are never gates).
- `rules.toml` — the machine-readable, mechanical-only hard invariants, in a form
  `video-validate` loads directly.
- `README.md` (this file) — how validation runs and the report format.

## How validation runs

Validation is a stage of the framework's process lifecycle (`plan → assemble → validate →
iterate`, see `../editing-core.md`). It is **always run last, before an edit is finished**:
per `../artifacts.md`, an edit is not finished without a passing validation, and its
validation report must exist alongside the edited output.

The mechanism is **gather → probe → check structure → check invariants → verdict**
(`../skeleton.md` — Validation):

1. **Gather** — read the machine-readable edit plan (JSON) and `rules.toml`.
2. **Probe** — for every referenced asset, run the probe logic (inlined in `video-validate`,
   over the installed ffprobe) to get the observed stream metadata. Validation never guesses
   media facts.
3. **Check structure** — the plan must be parseable and in the framework's vocabulary
   (sequences → beats → elements, with frame windows and source references). A plan that
   cannot be read or is not valid JSON fails before any invariant check.
4. **Check invariants** — run the mechanical invariants (I1–I5, in `rules.toml`).
5. **Verdict** — any violation, or an unreadable plan, yields **FAIL**; otherwise **PASS**.

`video-validate` implements this deterministically. It is a boundary command: it **never
judges** whether an edit is good, and it **never reads the ontology or the mental model as
gates**. Judgment belongs to the agent, based on the intent it gleaned; validation only
rejects objectively broken output, with specific feedback naming the invariant, the
element, and the offending window.

## The commands that run it

The operational edge is the `video-*` commands. They are dependency-free (Python 3 stdlib
only) blocks that call engines at their installed paths:

| Command | What it is | Role in validation |
| ---- | ---------- | ------------------ |
| `video-probe` | media ground truth | reads a file with ffprobe and prints a stable JSON schema: `duration_seconds`, streams (video: width/height/fps/pix_fmt; audio: sample_rate/channels), codecs. Exit 0 = readable, 2 = missing, 1 = unreadable. |
| `video-edit` | the agent's hands | executes edits over ffmpeg + Remotion (trim/concat/overlay/mux/resize/encode/remotion-render). Validation itself does not execute edits. |
| `video-validate` | the deterministic boundary | reads the plan + `rules.toml`, probes the media, checks structure and invariants, emits the pass/fail report. |

No engine is downloaded, installed, or modified by the framework repo; the commands only
schedule already-installed engines (`/usr/bin/ffmpeg`, `/usr/bin/ffprobe`, and the
consumer project's `npx remotion`).

## Edit planar input to `video-validate`

`video-validate <plan.json>` reads an edit plan in the framework's vocabulary
(sequences → beats → elements):

```json
{
  "fps": 30,
  "sequences": [
    {
      "id": "seq1",
      "start_frame": 0,
      "duration_frames": 600,
      "beats": [
        {
          "id": "beat1",
          "start_frame": 0,
          "duration_frames": 300,
          "elements": [
            {
              "id": "v1",
              "type": "visual",
              "kind": "video",
              "src": "/abs/path/to/clip.mp4",
              "start_frame": 0,
              "duration_frames": 150,
              "opacity_start": 1.0,
              "opacity_end": 1.0
            },
            {
              "id": "a1",
              "type": "audio",
              "kind": "voiceover",
              "src": "/abs/path/to/vo.wav",
              "start_frame": 30,
              "duration_frames": 90
            }
          ]
        }
      ]
    }
  ]
}
```

Semantics used by the checks:

- Element **`start_frame` is relative to its parent beat**; beat and sequence
  `start_frame` are absolute (beats are relative to their sequence; sequences to the
  timeline origin). `video-validate` resolves absolute windows accordingly.
- An element is **audio/voiceover** when its `kind` is `voiceover` or `narration`, or its
  `type` is `audio`. An element is **visual** when its `type` is `visual`.
- `fps` is read from the plan first, falling back to `[defaults].fps` in `rules.toml`
  (30). `frame_tolerance` (default 1) is the allowed rounding for I3.
- `opacity_start` / `opacity_end` default to 1.0 when absent.

## Report format

`video-validate` emits a JSON report (and a human-readable summary) matching the
validation-report template in `../artifacts.md` — one row per invariant, with the
invariant checked, the observed value, pass/fail, and a verdict:

```text
# Validation report

| Check | Observed value | Pass/Fail | Verdict |
| ----- | -------------- | --------- | ------- |
| I1 audio-fits-visual-window | voiceover a1 at frames [130,170) not inside any visual | FAIL | voiceover a1 at frames [130,170) not inside any visual of its beat |
| I2 element-inside-window | no violation observed | PASS | ok |
| ... | ... | ... | ... |

## Overall verdict
- PASS — the edit is within the framework / FAIL — the edit is outside the framework and
  was not accepted.
```

Exit code: **0** on PASS, **1** on FAIL, **2** on a command/usage error (unreadable plan or
rules file).

## Command-kind mapping

The framework operates on layers (see `../manifest.md`). Validation is the only place the
framework *enforces* anything, and the only command kinds are:

- **HELPER** — `video-probe` (reads facts), `video-edit` (reads nothing; executes edits).
- **CAPABILITY** — `video-edit`'s remotion-render subcommand shells into the consumer
  project's installed Remotion CLI (npx remotion) — an engine capability the agent uses,
  never installs.
- **BOUNDARY** — `video-validate` (checks the invariants, emits the report).

Intent-brain material (mental model, ontology, knowledge base) informs the agent's
reasoning but is **mapped to no validation check** — it is consulted, never enforced.

## Design constraint

Validation checks only mechanical invariants. It never judges whether an edit is good, and
it never reads the ontology or the mental model as gates. See `../skeleton.md` —
Validation.