---
description: The deterministic boundary. Check an edit plan against the five invariants (I1-I5) and say PASS or FAIL.
---

# video-validate

The deterministic boundary of the edit: it does not judge, it does not open files to edit, it
only checks. One call, one verdict.

Converted from the standalone `tools/validate` script. The probe logic that the old script
called out to (`tools/probe`) is inlined here — nothing depends on a `tools/` directory. The
five mechanical invariants are likewise **built in** (`BUILTIN_INVARIANTS` below): the build
kit's `methodology/` is kit-only and is never installed, so this command must not depend on
a path into it. A `--rules` file, if you pass one, is an optional override of the labels and
the default fps.

## Run

Run the block below with the edit plan path in place of `<plan.json>`:

```bash
python3 - <plan.json> <<'PY'
#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
import tomllib

# The five mechanical invariants are built in. The build kit's methodology/ is kit-only
# and is never installed, so nothing here may depend on a path to it. A --rules file, if
# given, is an optional override of the labels and default fps below.
BUILTIN_FPS = 30
BUILTIN_INVARIANTS = {
    "I1": "audio-fits-visual-window",
    "I2": "element-inside-window",
    "I3": "no-gap-without-visual",
    "I4": "no-dead-elements",
    "I5": "assets-load",
}
FFPROBE = os.environ.get("FFPROBE", "/usr/bin/ffprobe")


def run_ffprobe(path, binary):
    args = [
        binary,
        "-v", "error",
        "-print_format", "json",
        "-show_format",
        "-show_streams",
        path,
    ]
    proc = subprocess.run(args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or f"ffprobe failed on {path}")
    return json.loads(proc.stdout)


def probe_media(path, binary=FFPROBE):
    try:
        data = run_ffprobe(path, binary)
    except (RuntimeError, json.JSONDecodeError):
        return None
    return data


def probe(path):
    return probe_media(path)


def load_rules(path):
    if not os.path.isfile(path):
        print(f"validate: error: rules file not found: {path}", file=sys.stderr)
        sys.exit(2)
    with open(path, "rb") as fp:
        return tomllib.load(fp)


def secs(frames, fps):
    try:
        return round(frames / fps, 3)
    except (TypeError, ZeroDivisionError):
        return None


def each_beat(plan):
    for si, seq in enumerate(plan.get("sequences", [])):
        seq_start = seq.get("start_frame", 0)
        seq_dur = seq.get("duration_frames")
        for bi, beat in enumerate(seq.get("beats", [])):
            beat_start = seq_start + beat.get("start_frame", 0)
            beat_dur = beat.get("duration_frames")
            beat_end = beat_start + beat_dur if beat_dur is not None else None
            yield si, seq, seq_start, seq_dur, bi, beat, beat_start, beat_dur, beat_end


def check_audio_fits(plan, fps):
    findings = []
    for si, seq, ss, sd, bi, beat, bs, bd, be in each_beat(plan):
        elems = beat.get("elements", [])
        visuals = [e for e in elems if e.get("type") == "visual" and e.get("duration_frames") is not None]
        for el in elems:
            if el.get("kind") not in ("voiceover", "narration") and el.get("type") != "audio":
                continue
            st = bs + el.get("start_frame", 0)
            dur = el.get("duration_frames", 0)
            end = st + dur
            inside = any(
                st >= (bs + v.get("start_frame", 0)) and end <= (bs + v.get("start_frame", 0) + v.get("duration_frames", 0))
                for v in visuals
            )
            if not inside:
                findings.append({
                    "invariant": "I1",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "range_frames": [st, end],
                    "range_seconds": [secs(st, fps), secs(end, fps)],
                    "observed": f"audio/voiceover {el.get('id','?')} at frames [{st},{end}) is not fully inside any visual of its beat",
                })
    return findings


def check_element_windows(plan, fps):
    findings = []
    for si, seq, ss, sd, bi, beat, bs, bd, be in each_beat(plan):
        if bd is None:
            findings.append({
                "invariant": "I2",
                "sequence": seq.get("id", f"seq{si}"),
                "beat": beat.get("id", f"beat{bi}"),
                "element": beat.get("id", f"beat{bi}"),
                "observed": f"beat {beat.get('id',f'beat{bi}')} has no duration_frames",
            })
            continue
        if sd is not None and (bs < ss or be > ss + sd):
            findings.append({
                "invariant": "I2",
                "sequence": seq.get("id", f"seq{si}"),
                "beat": beat.get("id", f"beat{bi}"),
                "element": beat.get("id", f"beat{bi}"),
                "range_frames": [bs, be],
                "range_seconds": [secs(bs, fps), secs(be, fps)],
                "observed": f"beat [{bs},{be}) not inside its sequence [{ss},{ss + sd})",
            })
        for el in beat.get("elements", []):
            st = bs + el.get("start_frame", 0)
            dur = el.get("duration_frames")
            if dur is None:
                findings.append({
                    "invariant": "I2",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "observed": f"element {el.get('id','?')} has no duration_frames",
                })
                continue
            end = st + dur
            if st < bs or (be is not None and end > be):
                findings.append({
                    "invariant": "I2",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "range_frames": [st, end],
                    "range_seconds": [secs(st, fps), secs(end, fps)],
                    "observed": f"element {el.get('id','?')} [{st},{end}) not inside its beat [{bs},{be})",
                })
    return findings


def check_no_gap(plan, fps):
    findings = []
    for si, seq, ss, sd, bi, beat, bs, bd, be in each_beat(plan):
        if bd is None or be is None:
            continue
        visuals = []
        for el in beat.get("elements", []):
            if el.get("type") != "visual":
                continue
            dur = el.get("duration_frames")
            if dur is None or dur <= 0:
                continue
            st = bs + el.get("start_frame", 0)
            visuals.append((st, st + dur, el.get("id", "?")))
        visuals.sort(key=lambda v: v[0])
        if not visuals:
            findings.append({
                "invariant": "I3",
                "sequence": seq.get("id", f"seq{si}"),
                "beat": beat.get("id", f"beat{bi}"),
                "element": beat.get("id", f"beat{bi}"),
                "range_frames": [bs, be],
                "range_seconds": [secs(bs, fps), secs(be, fps)],
                "observed": f"beat {beat.get('id',f'beat{bi}')} has no visual elements at all",
            })
            continue
        if visuals[0][0] > bs:
            findings.append({
                "invariant": "I3",
                "sequence": seq.get("id", f"seq{si}"),
                "beat": beat.get("id", f"beat{bi}"),
                "element": visuals[0][2],
                "range_frames": [bs, visuals[0][0]],
                "range_seconds": [secs(bs, fps), secs(visuals[0][0], fps)],
                "observed": f"gap before first visual: no visual in frames [{bs},{visuals[0][0]})",
            })
        prev_end = visuals[0][1]
        for st, en, eid in visuals[1:]:
            if st - prev_end >= 1:
                findings.append({
                    "invariant": "I3",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": eid,
                    "range_frames": [prev_end, st],
                    "range_seconds": [secs(prev_end, fps), secs(st, fps)],
                    "observed": f"gap of {st - prev_end} frame(s) with no visual between visual ending {prev_end} and {eid} starting {st}",
                })
            prev_end = max(prev_end, en)
        if prev_end < be:
            findings.append({
                "invariant": "I3",
                "sequence": seq.get("id", f"seq{si}"),
                "beat": beat.get("id", f"beat{bi}"),
                "element": visuals[-1][2],
                "range_frames": [prev_end, be],
                "range_seconds": [secs(prev_end, fps), secs(be, fps)],
                "observed": f"gap after last visual: no visual in frames [{prev_end},{be})",
            })
    return findings


def check_dead_elements(plan, fps):
    findings = []
    for si, seq, ss, sd, bi, beat, bs, bd, be in each_beat(plan):
        for el in beat.get("elements", []):
            dur = el.get("duration_frames")
            st = bs + el.get("start_frame", 0)
            if dur is None or dur <= 0:
                findings.append({
                    "invariant": "I4",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "range_frames": [st, st + (dur or 0)],
                    "range_seconds": [secs(st, fps), secs(st + (dur or 0), fps)],
                    "observed": f"element {el.get('id','?')} has zero/negative duration ({dur})",
                })
            o_start = el.get("opacity_start", 1.0)
            o_end = el.get("opacity_end", 1.0)
            if o_start == 0 and o_end == 0:
                findings.append({
                    "invariant": "I4",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "range_frames": [st, st + (dur or 0)],
                    "range_seconds": [secs(st, fps), secs(st + (dur or 0), fps)],
                    "observed": f"element {el.get('id','?')} is dead: opacity_start==opacity_end==0",
                })
    return findings


def check_assets(plan, fps):
    findings = []
    for si, seq, ss, sd, bi, beat, bs, bd, be in each_beat(plan):
        for el in beat.get("elements", []):
            src = el.get("src")
            if not src:
                continue
            st = bs + el.get("start_frame", 0)
            if not os.path.isfile(src):
                findings.append({
                    "invariant": "I5",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "range_frames": [st, st + el.get("duration_frames", 0)],
                    "range_seconds": [secs(st, fps), secs(st + el.get("duration_frames", 0), fps)],
                    "observed": f"referenced asset does not exist: {src}",
                })
                continue
            if probe(src) is None:
                findings.append({
                    "invariant": "I5",
                    "sequence": seq.get("id", f"seq{si}"),
                    "beat": beat.get("id", f"beat{bi}"),
                    "element": el.get("id", "?"),
                    "range_frames": [st, st + el.get("duration_frames", 0)],
                    "range_seconds": [secs(st, fps), secs(st + el.get("duration_frames", 0), fps)],
                    "observed": f"referenced asset does not probe: {src}",
                })
    return findings


CHECKERS = [check_audio_fits, check_element_windows, check_no_gap,
            check_dead_elements, check_assets]


def main():
    parser = argparse.ArgumentParser(
        prog="validate",
        description="The deterministic boundary. Reads a machine-readable edit plan (JSON) "
                    "in the framework's vocabulary (sequences/beats/elements, scheduled "
                    "elements with absolute frame windows, source asset references), probes "
                    "the media inlined with ffprobe, checks the mechanical invariants from "
                    "framework/validation/rules.toml, and emits a pass/fail report. "
                    "Exit 0 on PASS, non-zero on FAIL.",
    )
    parser.add_argument("plan", help="path to the edit plan JSON (schema documented in framework/validation/README.md)")
    parser.add_argument("--rules", default=None,
                        help="optional rules.toml override of the built-in labels and default fps")
    parser.add_argument("--ffprobe", default=None,
                        help="override the ffprobe binary (default " + FFPROBE + ")")
    args = parser.parse_args()

    ffprobe = args.ffprobe or FFPROBE

    if not os.path.isfile(args.plan):
        print(f"validate: error: plan file not found: {args.plan}", file=sys.stderr)
        sys.exit(2)
    try:
        with open(args.plan, encoding="utf-8") as fp:
            plan = json.load(fp)
    except json.JSONDecodeError as exc:
        print(f"validate: error: plan is not valid JSON: {exc}", file=sys.stderr)
        sys.exit(2)

    # Built-in by default; --rules is an optional override. No dependency on the build kit.
    defaults = {"fps": BUILTIN_FPS}
    inv_names = dict(BUILTIN_INVARIANTS)
    if args.rules:
        rules = load_rules(args.rules)
        defaults = rules.get("defaults", defaults)
        inv_names = {r["id"]: r["name"] for r in rules.get("invariant", [])} or inv_names
    fps = plan.get("fps") if plan.get("fps") else defaults.get("fps", 30)

    findings = []
    for checker in CHECKERS:
        findings.extend(checker(plan, fps))

    by_inv = {}
    for f in findings:
        by_inv.setdefault(f["invariant"], []).append(f)
    failed = bool(findings)

    checks = []
    for inv_id in ("I1", "I2", "I3", "I4", "I5"):
        inv_findings = by_inv.get(inv_id, [])
        checks.append({
            "check": inv_id,
            "invariant": inv_names.get(inv_id, inv_id),
            "observed": ("; ".join(f["observed"] for f in inv_findings))
                        if inv_findings else "no violation observed",
            "pass": not inv_findings,
            "verdict": "ok" if not inv_findings else "; ".join(f["observed"] for f in inv_findings),
        })

    report = {
        "plan": os.path.abspath(args.plan),
        "fps": fps,
        "rules": os.path.abspath(args.rules) if args.rules else "built-in invariants (I1-I5)",
        "overall": "PASS" if not failed else "FAIL",
        "checks": checks,
    }

    print(json.dumps(report, indent=2))
    print("---")
    print(f"Overall verdict: {report['overall']} ({'the edit is within the framework' if not failed else 'the edit is outside the framework and was not accepted'})")
    if failed:
        for inv_id in ("I1", "I2", "I3", "I4", "I5"):
            for f in by_inv.get(inv_id, []):
                rng = f.get("range_seconds")
                rng_txt = f"[{rng[0]}s, {rng[1]}s)" if rng and rng[0] is not None else ""
                print(f"  {f['invariant']} ({inv_names.get(f['invariant'])}) — {f['element']} "
                      f"in {f['sequence']}/{f['beat']} {rng_txt}: {f['observed']}")
        sys.exit(1)
    sys.exit(0)


if __name__ == "__main__":
    main()
PY
```

Optional: `--rules <path>` points at a different `rules.toml`; `--ffprobe <path>` overrides the
probe binary.

## Read the verdict

The report lists each invariant I1-I5:

| Check | What it guards |
|---|---|
| `I1` | audio/voiceover fits inside a visual of its beat |
| `I2` | every beat and element sits inside its parent's frame window |
| `I3` | no gaps between visuals inside a beat |
| `I4` | no zero/negative or fully-transparent (dead) elements |
| `I5` | every referenced asset exists and probes |

Exit 0 on PASS, non-zero on FAIL. The verdict is mechanical — the commands called it, the
framework decided. No judge is involved, and none has to be.