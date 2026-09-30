## Why

The CBR (case-based reasoning) agent exists but is welded to the video-editing framework as a sub-agent, and its reasoning patterns (the 27 CBR mental-model patterns) sit inside the video-editing mental model instead of living with CBR itself. The plan makes CBR a standalone agent alongside documentation: global engine, per-workspace case-bank data, mode: all — usable as sub-agent or primary agent in any workspace.

## What Changes

- CBR becomes a **standalone agent** — one global engine file, per-workspace `case-bank/` data folder (each workspace holds its own bank), reusable in any workspace, **mode: all: spawnable as a sub-agent AND usable as a primary agent**.
- The **27 CBR patterns** (P062–P066, T054–T060, TC091–TC098, V089–V095) become **CBR's own mental model** — owned by CBR, not by the video-editing framework.
- **Copy first, remove after proof:** the 27 patterns are copied to CBR's side; only after the standalone CBR works are they removed from the video-editing mental model (from 286 patterns to 259).
- The case bank stays at `<workspace>/case-bank/` and keeps its existing discipline: created on first verified case, one file per solved error, append-only, verification + novelty gates.

## Capabilities

### New Capabilities
- `cbr-standalone-agent`: the CBR agent as a standalone one-engine reusable agent — global engine file, per-workspace `case-bank/` data, mode: all (sub-agent + primary), own mental model (the 27 patterns owned by CBR).

### Modified Capabilities
- (none declared at the overseer level — the video-editing mental model change is tracked inside the video-editing framework's own openspec; this change records the CBR-side capability)

## Impact

- Global agent file `~/.config/opencode/agent/cbr-subagent.md` becomes the standalone CBR agent definition (mode: all — primary capability added; the definition is already global).
- Per-workspace `case-bank/` data folders (created on first verified case, never pre-created).
- Copy-first-then-remove of the 27 patterns from the video-editing mental model (286 → 259 after removal, only after standalone CBR is proven).
- No interference with the CBR mechanics already defined in the working procedure and specs; the change is about CBR's independence, not its mechanics.