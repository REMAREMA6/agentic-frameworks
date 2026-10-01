# Route file — clip_1 (dec-013)

Built from the actual decision record
`/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json` (scope/goal/
reason), 2026-09-17. Every field below is derivable from that record's scope,
goal, and reason; nothing is invented.

## 1. Observation

- moment: the scream moment, and the three faces reacting to it (including the
  "Who's screaming?" look at the scream).
- source window: source 247.0–249.0 = the scream segment. Replayed at 0.75x it
  spans timeline 15.0–17.6667; the remainder (source 249.0–254.0) shifts to
  17.6667–22.6667; workarea ≈ 22.667. The slowed scream lands ≈ 15.67.
- objects/faces: 3 faces — their expressions at the scream moment (the screamer
  face, the "Who's screaming?" face, and the third reacting face). No lingering
  zoom anywhere in the current state.
- what happens / why re-edit: the previous v6 build was rejected —
  (a) color + replay were blended instead of direct-switched, (b) the clip sat
  in a lingering zoom state (not allowed), (c) the continuous ramp zoom was
  unnoticeable. The user commanded: freeze zoom on the faces with a boom each
  and a purpose; gray filter on the replay ONLY plus slowdown at 0.75x; zoom
  only inside the freeze.

## 2. Plan

- Replay the scream segment (source 247.0–249.0) at **0.75x slow-mo**; replay
  node spans timeline 15.0–17.6667; remainder shifts to 17.6667–22.6667.
- Apply **gray → saturate 0.35 hard step** on the replay node ONLY; full color
  everywhere else; no blend, **direct switch**.
- **No zoom on the replay.** Zoom appears ONLY inside freeze frames and returns
  to 1.0 immediately. The continuous zoom ramp is dropped entirely.
- **Freeze zooms on the 3 faces** (their expressions at the scream moment), each
  freeze with its own BOOM sound (pairing audio rule), each with purpose
  (purpose-over-timer).
- **Text/graphics** appear only within their freeze and vanish after; no
  collision with compilation rank rows: `OHH! F***!` pop (Kalam, white + dark
  stroke) on the scream freeze; `WHO?` + dashed arrow/circle on the "Who's
  screaming?" freeze; `REPLAY` badge at replay start; highlight ring on each
  frozen face.
- forbidden moves (stated, not silently omitted): **no lingering zoom**, no
  blend (color + replay must direct-switch), no continuous zoom ramp.

## 3. Catalog — visual transformations (the full vocabulary, every row marked)

| Transformation | Used |
| --- | --- |
| zoom in / push | [ ] |
| zoom out / pull | [ ] |
| freeze + zoom (punch) | [x] (3 faces, purpose-over-timer) |
| replay | [x] (scream segment, source 247.0–249.0) |
| speed change / slow-mo / speed ramp | [x] (0.75x on the replay) |
| color grade / LUT shift | [ ] |
| gray / desaturation (hard step) | [x] (saturate → 0.35, replay node only, direct switch) |
| hard switch / direct cut | [x] (no blend between states) |
| text / graphic pop | [x] (`OHH! F***!`, `WHO?` + arrows, `REPLAY` badge) |
| highlight ring / arrow / circle | [x] (ring per frozen face; dashed arrow/circle on `WHO?`) |
| cut to rank reveal | [ ] |
| pan / move | [ ] |
| overlay / blend | [ ] (explicitly avoided — no blend, direct switch) |

## 4. Audios

- Boom on the slowdown (slowed scream lands ≈ 15.67).
- Boom per freeze zoom (one per frozen face — pairing audio rule).
- Pop/tick on the `OHH! F***!` text pop.