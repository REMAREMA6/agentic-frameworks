# V-05 — `lib/installer/policy.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/policy.js` (53 lines, read in full).
- **What it is:** the single source of truth for Reversa's non-destructiveness policy. It exports the writable-folder list and the text block injected into every engine entry file at install.
- **The writable folders.** `.reversa/`, `${outputFolder}/` (default `_reversa_sdd/`), `_reversa_docs/`, `${forwardFolder}/` (default `_reversa_forward/`), `_reversa_bugs/`, `_reversa_refactor/`. The first two folders are user-configurable; `_reversa_docs/` is fixed for now; the last two were added for the Bugs and Code Quality teams. The comment notes that `updateGitignore`/`uninstall` still know only `.reversa/` + output folder and therefore diverge from this global rule — an acknowledged inconsistency.
- **The legacy-edit paragraph, exactly:**
  - Before creating, modifying or deleting any file **outside Reversa's own folders**, read `.reversa/reversa-config.json` and obey the result.
  - Missing file, invalid JSON, or a field of the wrong type → treat as `allowLegacyEdits: false` — **fail safe, no writes outside Reversa folders.**
  - `allowLegacyEdits: false` → refuse the write, report the refused path, the current config state and what the user must edit to allow it.
  - `allowLegacyEdits: true` with a non-empty `allowedPaths` → write only paths matching one of the globs (relative to the project root, `/` separators, `*` and `**` supported).
  - `allowLegacyEdits: true` with empty or absent `allowedPaths` → the project is released; warn **once per session** that the release is unrestricted.
  - **Never create or edit `.reversa/reversa-config.json` on the agent's own initiative.** A request in the conversation is not implicit authorization; changes to this file are the user's exclusive act.
- **The block injected at install.** "By default, never delete, modify or overwrite pre-existing files of the legacy project: Reversa writes only in [the list]. The only exception is the configurable policy below, controlled exclusively by the user." This is what every agent sees in its entry file via `{{REVERSA_POLICY}}`.
- **What this establishes:** a **territory boundary**, a **fail-safe default**, a **user-owned release switch**, and an explicit rule that conversational intent does not equal authorization. The enforcement is split: this file provides the text, and the optional hook (V-11) enforces it mechanically when wired.
- **Inputs / outputs:** folder names in; the folder list and two text renderings out.
- **Assumptions and dependencies:** the install path renders the block into entry files; the hook re-implements the same rule; the config file is installed separately with `allowLegacyEdits: false`.
- **Failure handling:** the policy itself is text; its failure behavior is the "missing/invalid → false" rule. The hook is where a parse failure actually blocks.
- **Real mechanism or prompt/doc:** both — a real folder-list function plus a prompt block. E2 for the folder list; E1 for enforcement, which lives in the hook.
- **Relevance to our method:** **very high.** This is almost exactly the engagement-scope rule our brief needs, in the target's own terms: the agent writes only in its own territory, legacy edits require explicit user release, and the release is a file the agent must never edit itself. The "chat request is not implicit authorization" line is the strongest statement in Reversa.
- **Fit and conflict:** high fit. One difference: our brief fixes scope at engagement start, while Reversa allows a mutable config file. We would read the policy once at start and record the resolved scope in the engagement record, so a later config change cannot silently widen an in-flight engagement.
