# V-08 — `lib/commands/status.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/status.js` (34 lines, read in full).
- **What it is:** a thin CLI status readout. It is not the agent's phase status and does not inspect the analysis artifacts.
- **What it actually does:** reads `.reversa/state.json` from the current directory. If absent, prints "Reversa is not installed" and the install command. Otherwise prints project, user, version, current phase, chat language (default `pt-br`), docs language (default `pt-br`), and, if non-empty, the `completed` and `pending` arrays with check/circle marks.
- **What it does not do:** it does not verify the manifest, does not compare installed files, does not report confidence, checkpoints, engines, selected agents, or whether the phase's artifacts exist. It reports what the state file says, nothing more.
- **Inputs / outputs:** current directory in; a human-readable status out.
- **Assumptions and dependencies:** `readJsonSafe` throws on corrupt state; there is no try/catch here, so a corrupt state file crashes the status command rather than reporting the corruption. This differs from `checkExistingInstallation`, which swallows it.
- **Failure handling:** only the "not installed" case is handled.
- **Real mechanism or prompt/doc:** real mechanism, E2, but minimal.
- **Relevance to our method:** low as a model. The useful observation is the gap: Reversa's status is only as good as the state file, and the state file is not checkpoint-verified. Our RE agent should report what is **on disk**, not only what the last state write claimed.
- **Fit and conflict:** conflict with our brief's "state in the files" requirement: a status that trusts a single mutable state file can claim a phase is complete when its artifacts are missing. Our status should verify the referenced files.
