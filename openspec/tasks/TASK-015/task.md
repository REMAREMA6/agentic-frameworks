# TASK-015 — the Decision agent's gate machinery: diagnosis, fix, and live verification

**Status: DONE — all three fixes applied to the live engine and verified by a real
chore cycle.**
**Live engine:** `~/.config/opencode/plugins/decision-gate.ts` — 57,890 bytes,
md5 `7062317b92fb0f8e1cfa664c27a9fccc`. This is the **fixed** file, byte-identical to
`decision-gate-fixed.ts` in this folder and to
`agentic-frameworks/decision/plugins/decision-gate.ts` (one source, three copies, all
identical).
**Pristine original, kept here:** `decision-gate-original.ts` — 55,219 bytes,
md5 `92ff29b4933e8ed3bb7d6696e68db4c6`, sha256 `2743b79c28f943a1…`. It was the live
engine until this task was executed.

## Why this folder exists

Until now the fix existed **only as a whole file**. If that file were reverted or
lost, the diff would be gone and the diagnosis with it. This folder makes the work
recoverable from the original alone.

`decision-gate-fixes.patch` (185 lines) is the complete diff, labelled `a/` → `b/` so
it applies with `patch -p1`. Both directions are verified:

```
original  + patch  =  57,890 bytes  md5 7062317b92fb0f8e1cfa664c27a9fccc   ✓
fixed     - patch  =  55,219 bytes  md5 92ff29b4933e8ed3bb7d6696e68db4c6   ✓
```

So the fixed source is fully reconstructible from the original plus this diff, and
the original is fully reconstructible from the fixed source minus this diff. Nothing
here depends on `/tmp`.

```bash
# rebuild the fix from the pristine original
cp <pristine decision-gate.ts> decision-gate.ts
patch -p1 < decision-gate-fixes.patch
```

## The three bugs

All three are in the **chore track** (the non-editing cycle). None touches the
editing/decision state machine, and the video scoping of that track is deliberate and
left exactly as it was.

### Bug 1 — the chore track sits below the video-session guard, so it never advances

**Where:** `tool.execute.before`, original line 890 (and `tool.execute.after`,
original line 961).

```ts
// original
if (!isVideoEditingSession(input.sessionID)) return
```

`isVideoEditingSession` is `sessionAgents.get(sessionID) === VIDEO_EDITING_AGENT`
(original line 489). This early return sits **above** the whole chore-track
handling, so in any session that is not the video-editing agent's, the chore track
does not run at all.

**Consequence:** a chore declared by any other agent can never reach
`chore_working` — the only transition into it is an edit-capable call through this
hook (original line 943) — so it can never be settled, and because
`choreDeclareAllowed` = `!editingOpen(phase) && !choreCycleOpen(chore)` with
`choreCycleOpen` = `status !== "idle" && status !== "closed"` (original lines
125–140), **one such chore blocks every future chore permanently.**

**Fix:** compute `videoSession` once; keep the declared-brain and T0 carve-out
blocks inside `if (videoSession)`; let the chore branch run in any session; and
return early for the editing/decision track when `!videoSession` (original line
958 → the new `if (!videoSession) return` before the phase check). `chore_close`,
`chore_declare` and `chore_cycle` were always callable from any session; only the
state machine was not. The editing track's behaviour in a non-video session is
unchanged — it returns before any editing enforcement, exactly as before.

### Bug 2 — `chore_close` accepts `chore_declared`, `chore_cycle` demands `chore_working`

**Where:** `chore_close` original line 805 vs `chore_cycle` original line 846.

```ts
// chore_close — accepts either state
if (s.chore.status !== "chore_working" && s.chore.status !== "chore_declared") { … }

// chore_cycle — demands chore_working
if (s.chore.status !== "chore_working" || !s.chore.submitted) { … }
```

A chore whose declared work involved **no edit-capable call on this track** — CBR
dispatched, refusing and recording nothing, so the work log is empty — sits in
`chore_declared`. It can be submitted but never settled, so it can never be closed,
voided, or replaced.

**Observed live, not theorised.** With the unfixed live engine, `chore-002` is
submitted and refuses to settle:

```
chore_close  → {"ok":true,"submitted":true}
chore_cycle  → {"ok":false,"reason":"chore cycle settlement allowed only from a
                submitted chore (current: chore_declared, submitted: true)"}
```

**Fix:** treat `submitted` as the real precondition and accept either
`chore_declared` or `chore_working`:

```ts
const settleable = s.chore.status === "chore_working" || s.chore.status === "chore_declared"
if (!settleable || !s.chore.submitted) { … }
```

### Bug 3 — a zod `array` tool argument arrives wrapped as `{ item: [...] }`

**Where:** `decide_cycle` original lines 706/709/725 and `chore_cycle` original
lines 852/855/871.

The tool schema's own documented shape for an array argument is an object with an
`item` array, and the gate already stores records in that shape
(`scope_spec: { item: [...] }`). Read straight, `args.verdicts` is an **object**, so:

- `args.verdicts.length !== 3` → `undefined !== 3` → **always true**, so
  `judged-pass` was unsatisfiable and both cycle tools were unreachable;
- `args.verdicts.filter(...)` → **not a function** → throws.

**Consequence:** this is what actually deadlocked `chore-001`. It is also why
"settle from `chore_declared`" alone would not have been enough.

**Fix:** one helper, applied at both call sites, and the unwrapped array is what
gets stored in `rec.state.judged`:

```ts
function asArray<T>(v: unknown): T[] {
  if (Array.isArray(v)) return v as T[]
  if (v && typeof v === "object" && Array.isArray((v as { item?: unknown }).item)) {
    return (v as { item: T[] }).item
  }
  return []
}
```

## Proof that all three work

### `chore-001` — settled to `closed`, which proved bug 3

`chore-001` was settled through the **real** `chore_cycle` with the fixed engine:
three `PASS` verdicts, `outcome: judged-pass`, `closed_at:
2026-09-26T11:37:10.424Z`, in `openspec/tasks/TASK-006/chore-001.json`, with the
three judge artifacts in `openspec/tasks/TASK-006/artifacts/chore-001/`. That run is
what proved bug 3 was the blocker on `judged-pass`.

### `chore-002` — voided, which proved bug 2

`chore-002` was declared for the CBR recording work but its acts all happened in a
separate CBR process, so it sat at `chore_declared` with an empty work log. On the
**unfixed** engine it was unsettleable and blocked every future chore (bug 4 below).
On the fixed engine the owner voided it through the real tool:

```
chore_cycle(chore-002, outcome: "user-ruled-discard")
  → {"ok":true,"status":"closed"}
```

Recorded in `openspec/tasks/TASK-006/chore-002.json`: `outcome:
user-ruled-discard`, three **FAIL** verdicts, `closed_at:
2026-09-26T12:28:17.086Z`. Void, explicitly not passed.

### `chore-003` — full cycle in a non-video session, which proved bug 1

To confirm the track was genuinely free and not merely unblocked, a whole cycle was
run end to end **from a non-video-editing session** — the case bug 1 made impossible:

```
step 1  chore_declare  → {"ok":true,"status":"chore_declared"}
step 2  bash           → chore-track-proof
step 3  chore_close    → {"ok":true,"submitted":true}
step 4  chore_cycle    → {"ok":true,"status":"closed"}     (discard, 3× FAIL)
```

The bash act was logged by the gate itself, which is the behaviour bug 1 removed:
`openspec/tasks/TASK-015/chore-003.json.worklog.json` holds one entry,
`tool=bash choreID=chore-003 args={"command":"echo chore-track-proof"}`. Before the
fix that log would have been empty, because the whole chore branch sat below the
video-session early return. Final state: `phase=idle`, `chore.status=closed`, and
`choreDeclareAllowed` true — **a new `chore_declare` is accepted.**

### One error in my own evidence text, on record

The `chore-003` record's first FAIL verdict states the act is in
`state.acted`. **That is wrong.** `state.acted` is `[]`; the gate writes the work log
to the sidecar `<record_path>.worklog.json` (see `tool.execute.after`,
`p = ${s.chore.recordPath}.worklog.json`) and never populates `state.acted`. The act
was recorded — in the sidecar — so the conclusion holds, but the citation in that
verdict does not. I left the record unedited rather than hand-edit a gate-written
file, and I am recording the correction here instead.

## Not in scope here

- **Bug 4 — resolved by this task, recorded for history.** A chore stuck at
  `chore_declared` could not be voided at all and blocked every future chore. It was
  the conjunction of bugs 1 and 2, and the binding constraint was bug 2's settlement
  precondition. Applying this patch resolved it: `chore-002` is closed and
  `chore-003` ran a full cycle, above.
- **The declared-brain block and the T0 carve-out** were re-indented into
  `if (videoSession)`, not changed in behaviour.
- **A long-running session keeps the old engine in memory.** Plugins bind at startup,
  so an `opencode` process started before this change keeps serving the pre-fix gate
  until it restarts — the same staleness that made the `architecture_*` tools look
  broken in-sessession (see `case-bank/case-001`). Every verification above was
  therefore run in a **fresh** `opencode run` process, deliberately.
- **The two deleted video-framework copies** (55,711 and 42,113 bytes) are
  unrecoverable — no git exists in `agentic-frameworks` — so they cannot be diffed
  against anything. Accepted, disclosed loss. This task therefore cannot check
  whether the 55,711 copy carried behaviour the loaded engine lacks.
