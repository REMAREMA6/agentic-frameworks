# V-09 — `lib/commands/update.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/update.js` (244 lines, read in full).
- **What it is:** the update path. It is the only Reversa command that deliberately replaces installed files, and its policy is hash-based preservation.
- **The flow, in order:**
  1. Checks installation; validates the installed version with `semver.valid`; invalid → tell the user to reinstall.
  2. Fetches `https://registry.npmjs.org/reversa/latest`. If the network fails, it continues offline with a gray notice. If the installed version is not older than latest, it returns "already on the latest version."
  3. Loads the manifest and state. **Update installs every agent in the package** (`listAllAgents()`), including new ones; engines are the ones recorded in state.
  4. Classifies every manifest entry with `fileStatus`: `modified`, `missing`, `intact`. Prints modified files as kept, missing as restored, and the count to update.
  5. Confirms with the user (default true).
  6. For every agent × installed engine: computes the agent's skill directory; if **any** manifest path under that directory is modified, the whole agent is skipped for that engine. Otherwise it `rmSync`s the destination and reinstalls. The same check runs for `universalSkillsDir`. So one modified file protects the entire skill directory — a coarse but safe boundary.
  7. `refreshForwardAssets(modifiedSet)` refreshes body/scripts/hooks.yml, skipping modified paths; `setup.json` is preserved.
  8. Entry files: only those with a manifest hash (i.e. installed by Reversa). If `intact` or `missing`, `installEntryFile(force: true)` overwrites/restores. A modified entry file is **not** overwritten.
  9. `ensureReversaConfig()` and `installPolicyHooks()`.
  10. For every installed engine's entry file that exists and does **not** already contain `reversa-config.json`, append the legacy-edit policy paragraph under a heading. This includes modified entry files; it preserves their content and adds the policy.
  11. State: `s.agents = allAgents`; if a valid latest version was fetched, write the `version` file and `s.version`; write state.
  12. Manifest: `writer.saveCreatedFiles()`; build the new manifest from `writer.manifestPaths`; save `{...intactEntries, ...newManifest}` — intact entries are preserved, newly written files are added.
- **The subtle manifest behavior.** Modified files are neither in `intactEntries` nor in `writer.manifestPaths` (the writer did not write them), so their manifest entries are **dropped**. On the next update they are simply absent from the manifest and therefore untouched — protection by absence rather than by classification. The file is safe, but Reversa loses the knowledge that it was user-modified.
- **Version behavior.** Offline update can rewrite skills and assets while leaving the recorded version unchanged, because the version file and `state.version` are only written when a valid latest version was fetched. The state and the installed files can therefore disagree about the version.
- **What this establishes:** update is conservative but coarse: **modified directories are skipped wholesale; modified entry files are never overwritten; all other installed files are replaced.** The policy paragraph is appended, not substituted.
- **Inputs / outputs:** inputs are the project, state, manifest and npm registry; outputs are replaced skills/assets, entry files, policy config/hooks, updated state and manifest.
- **Assumptions and dependencies:** `listAllAgents`, `ENGINES`, the writer, the manifest and the policy renderer; `fetch` and `semver`; interactive confirmation.
- **Failure handling:** no network → offline continue; invalid version → stop; a mid-update error fails the spinner and rethrows with no rollback. Files already removed are not restored.
- **Real mechanism or prompt/doc:** real mechanism (update policy), E2. This file is the evidence for "Reversa preserves modified work."
- **Relevance to our method:** high. The hash-classification and "modified means skip" rule are directly reusable for our agent's own installed assets. The coarse directory skip is a trade-off worth naming.
- **Fit and conflict:** conflict with our file-first requirement in two places: no rollback on partial update, and the manifest silently loses modified entries. Our agent should keep the classification and either preserve it explicitly or record the modification in the engagement record.
