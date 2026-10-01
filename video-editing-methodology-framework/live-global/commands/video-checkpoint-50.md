---
description: Check your live context usage and, at or past 50% of the model's context limit, take the checkpoint before continuing. Run it when you are mid-edit and want to know whether the halfway mark has passed.
---

# video-checkpoint-50

The 50% checkpoint trigger, converted from a plugin into something *you* run. Nothing watches
your context. No hook fires. You decide when to check, and you run this when you want a number.

The trigger was originally a plugin (`plugins/checkpoint-50.ts`) that injected a checkpoint
instruction at 50% of the model's context limit. The plugin is gone — code deciding when the
agent stops violates the rule that no tool runs unless the agent asked. The measurement survives
as this command, which keeps the same threshold and the same token formula as a value you ask for
rather than a trigger that fires on its own.

## When to run it

- before each new chunk of a long edit, at the natural boundaries
- before a hand-off, compaction, or context reset
- whenever you suspect the session is half full

## Run the measurement

Run the block below (`python3 - <<'PY' … PY`). It reads **your** session's real assistant-message
token figures from opencode's own store (`~/.local/share/opencode/opencode.db`) — the same
per-message numbers the old plugin summed off the `event` hook — resolves the model's context
limit from `~/.cache/opencode/models.json`, and applies the 50% threshold.

```bash
python3 - <<'PY'
import sqlite3, json, os
home = os.path.expanduser("~")
c = sqlite3.connect(os.path.join(home, ".local/share/opencode/opencode.db"))

def model_limit(mid):
    try:
        data = json.load(open(os.path.join(home, ".cache/opencode/models.json")))
        for info in data.values():
            for m in (info.get("models") or {}).values():
                if m.get("id") == mid:
                    return (m.get("limit") or {}).get("context")
    except Exception:
        return None
    return None

sid = c.execute("select session_id from message order by rowid desc limit 1").fetchone()[0]
rows = c.execute("select data from message where session_id=?", (sid,)).fetchall()
mid, used = None, 0
for (blob,) in rows:
    if not blob:
        continue
    d = json.loads(blob)
    if d.get("role") != "assistant":
        continue
    t = d.get("tokens") or {}
    ca = t.get("cache") or {}
    used += t.get("input", 0) + t.get("output", 0) + t.get("reasoning", 0) \
        + ca.get("read", 0) + ca.get("write", 0)
    if d.get("modelID"):
        mid = d.get("modelID")

limit = model_limit(mid)
if not limit:
    print(f"usage: {used:,} tokens; model limit unknown for {mid} — assume the check passed and")
    print("proceed, but run the checkpoint before any hand-off anyway.")
else:
    pct = used / limit * 100
    verdict = "CHECKPOINT" if pct >= 50 else "continue"
    print(f"session {sid[:16]}…  {used:,} / {limit:,} = {pct:,.1f}%  ->  {verdict}")
PY
```

## Read the verdict

| Output | What you do |
|---|---|
| **`CHECKPOINT`** at ≥ 50% | stop what you are doing and run `video-checkpoint` — Step 2.5 of `video-chunk-delegation`, template
  the form in `video-chunk-delegation`, artifact to `<workspace>/.opencode/checkpoint-state.md`. Then **stop for the user**; resume on their word. |
| **`continue`** below 50% | keep working; re-check at the next natural boundary. |
| **limit unknown** | the number could not be resolved — treat it as near the mark and checkpoint before a hand-off. |

## Semantics carried over from the plugin

- **Assistant messages only.** User and tool messages do not count, exactly as before.
- **The token formula is unchanged:** `input + output + reasoning + cache.read + cache.write`.
- **The threshold is unchanged:** 50% of the model's `limit.context`.
- Counting includes cache reads re-read across compaction, so **after a compaction the number is
  conservative** — it errs toward checkpointing *earlier*, the safe direction. The plugin reset its
  own counter on `session.compacted`; from disk those boundaries are not persisted, so this
  command does not attempt a reset.

## Limitations

- It is a **point-in-time reading**, not a watcher. It only knows what is on disk when you run it.
- It reads the store directly and is read-only. It never writes a checkpoint — `video-checkpoint` does.
- If the store is locked or empty, say so plainly and fall back to judging the moment yourself.