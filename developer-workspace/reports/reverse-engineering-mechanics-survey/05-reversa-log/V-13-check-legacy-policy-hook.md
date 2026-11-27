# V-13 — `templates/hooks/check-legacy-policy.mjs`

- **URL read:** `https://api.github.com/repos/sandeco/reversa/contents/templates/hooks/check-legacy-policy.mjs` (5,449 bytes, 128 lines, read in full via base64; the raw endpoint returned a binary response for this file).
- **What it is:** the real PreToolUse hook — the mechanical enforcement behind the policy text. It reads a JSON payload on stdin and answers with a JSON permission decision.
- **The decision path, in order:**
  1. Parse stdin as JSON. If unreadable, `exit 0` — the hook does not judge a payload it cannot parse. (This is not the same as failing closed; it declines jurisdiction.)
  2. Only `Write`, `Edit`, `MultiEdit`, `NotebookEdit` are judged; any other tool exits 0.
  3. Target is `tool_input.file_path` or `tool_input.notebook_path`; absent or non-string exits 0.
  4. `projectRoot = resolve(payload.cwd ?? process.cwd())`; the target is resolved (absolute or relative to root); if the relative path starts with `..` or is absolute, it is **outside the project root — outside this policy's jurisdiction — exit 0.**
  5. A write to `.reversa/reversa-config.json` is **always denied**, with a message that changes to it are the user's exclusive act.
  6. Reversa's own folders are always allowed: `.reversa`, the `output_folder` from `state.json` (default `_reversa_sdd`), `_reversa_docs`, the `forward_folder` (default `_reversa_forward`), `_reversa_bugs`, `_reversa_refactor`. A path equal to the folder or starting with `folder/` exits 0.
  7. If the config is **absent**, deny with "equivale a allowLegacyEdits=false" and the exact JSON needed to free it.
  8. If the config is **unreadable/invalid JSON**, deny with the parse error — fail safe.
  9. If `allowLegacyEdits !== true`, deny; a non-boolean value is shown as "tipo inválido, tratado como false."
  10. `allowedPaths` is taken only if it is an array; every entry is filtered by `isValidPattern`: non-empty string, not absolute, not Windows-drive-absolute, no `..` segment. **Patterns that escape the root are ignored.**
  11. If the raw list is empty, **exit 0 — unrestricted release.** Note: an `allowedPaths` of the wrong type becomes an empty list and therefore also releases the project, which contradicts the policy paragraph's "wrong type → false." This is a real inconsistency between the text and the hook.
  12. If the list is non-empty but every pattern is invalid, deny — fail safe.
  13. Otherwise, a match against any valid glob allows; no match denies with the current patterns and the glob to add.
- **The glob semantics.** `globToRegex` escapes regex metacharacters, turns `**` into a placeholder then `.*`, `*` into `[^/]*`, `?` into `[^/]`. It is a simple, relative-to-root glob. A literal space in a pattern would interact with the placeholder; that is a minor implementation caveat, not a security hole.
- **How it denies.** It writes `{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason}}` and exits 0. The decision is in the JSON, not the exit code.
- **What this establishes:** a genuine pre-execution gate with a fail-safe default, a user-only config, a clear jurisdiction boundary (the project root), and an explicit list of always-writable folders. It is the strongest enforcement Reversa has.
- **Inputs / outputs:** hook payload (tool name, input path, cwd) in; allow (silent exit 0) or deny JSON out.
- **Assumptions and dependencies:** Claude Code's hook protocol; Node 18+; `.reversa/state.json` for folder names; the config file.
- **Failure handling:** missing/invalid config → deny; all patterns invalid → deny; unparseable payload → decline; outside project → decline. The `allowedPaths` wrong-type release is the one unsafe fallback.
- **Real mechanism or prompt/doc:** **real mechanism**, E2. This is executable policy, not a prompt.
- **Relevance to our method:** **very high.** This is the closest thing in either repo to the mechanical scope gate our RE agent needs: always-writable territory, explicit release, fail-closed config, user-only scope file. The jurisdiction rule (outside the project, no judgment) is also important: our agent's scope is the engagement target, and the gate should not pretend to govern the host.
- **Fit and conflict:** high fit. Two fixes for our use: (1) wrong-typed `allowedPaths` must deny, not release; (2) the config should be read once at engagement start and the resolved scope recorded, so a mid-engagement edit cannot silently widen the gate.
