# V-12 — `templates/hooks/README.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/hooks/README.md` (41 lines, read in full).
- **What it is:** the install/removal instructions for the optional hard-enforcement hook. It also states the exact difference between the instruction-level policy and the mechanical one.
- **The key distinction, stated plainly:** without the hook, the legacy-edit policy is a **guardrail by instruction** — the common denominator across engines (Cursor, Codex, Gemini CLI, etc.). With the hook, **Claude Code blocks `Write`/`Edit` outside the permitted paths before the tool executes, including in permissive execution modes.** This is the clearest statement in Reversa that a prompt-level policy is not enforcement.
- **What the hook blocks:**
  - Any write outside Reversa's own folders when `allowLegacyEdits` is `false`, or when the config is absent or invalid (fail safe).
  - A path that matches no `allowedPaths` glob when `allowLegacyEdits` is `true`.
  - **Any agent write to `.reversa/reversa-config.json`** — the config changes only by the user's hand.
- **Always writable:** Reversa's own folders, regardless of policy.
- **Installation is a manual step:** add a `PreToolUse` block to `.claude/settings.json` with matcher `Write|Edit|MultiEdit|NotebookEdit` and command `node .reversa/hooks/check-legacy-policy.mjs`. If the file does not exist, create it; otherwise merge. Node 18+ must be on PATH.
- **Removal:** delete the block from settings; the hook file may remain because it only acts when referenced.
- **What this establishes:** the enforcement is **opt-in, engine-specific and manual**, but when present it is a true pre-execution gate. The policy config remains user-owned in every case.
- **Inputs / outputs:** settings JSON in; hook execution before write tools out.
- **Assumptions and dependencies:** Claude Code's hook mechanism; Node on PATH; the hook file at `.reversa/hooks/check-legacy-policy.mjs`.
- **Failure handling:** the README describes the fail-safe behavior; the actual parsing is in the hook (V-13).
- **Real mechanism or prompt/doc:** doc + real hook. E2 for the instructions; E2 for the hook itself next.
- **Relevance to our method:** **very high.** This is the two-tier model our RE agent should use: a declared scope that every engine can honor, plus a mechanical gate where the host supports one. It also names the honest limitation: instruction-only enforcement is advisory.
- **Fit and conflict:** high fit. Conflict: the gate is Claude Code-specific and manual; our agent cannot assume it exists. The engagement record must therefore state which enforcement tier is actually active, not which one is recommended.
