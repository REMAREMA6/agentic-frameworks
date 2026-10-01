# TASK-009 Implementation Report

## Files Changed

1. **`tools/edit`** — Three surgical edits:
   - Line 404: `default=None` → `required=True` on `--project` argument
   - Lines 405–406: Help text rewritten to `"consumer project dir with Remotion installed"` (no consumer path)
   - Lines 421–426: Deleted the auto-detect fallback block that set `args.project = "/home/lordwhitefire/shorts-studio"`

2. **`methodology/tool-skill/remotion/official-docs.md`** — Line 16:
   - Before: `("remotion" and "@remotion/cli" in /home/lordwhitefire/shorts-studio)`
   - After: `("remotion" and "@remotion/cli" in the consumer project the agent is pointed at)`

## Benchmark Results

| BM | Description | Result |
|----|-------------|--------|
| BM1 | `--project` required in help, no consumer paths | ✅ |
| BM2 | `remotion-render` without `--project` → usage error | ✅ |
| BM3 | `--project /tmp/nonexistent` → clear error message | ✅ |
| BM4 | `rg -in "shorts\|/home/lordwhitefire"` in governed files → zero matches | ✅ |
| BM5 | `official-docs.md` still documents Remotion version, names no directory | ✅ |
| BM6 | Only the two files above were modified | ✅ |
