# V-02 — `lib/commands/install.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/install.js` (256 lines, read in full).
- **What it is:** the installer orchestration. It checks for an existing installation, detects engines, collects the user's choices, installs skills and entry files, creates `.reversa/`, updates the state, writes `.gitignore` and builds the manifest.
- **The flow, in order:**
  1. `checkExistingInstallation(projectRoot)`; if installed, prints the version and asks whether to reinstall/update the configuration. No answer means cancel.
  2. `detectEngines(projectRoot)` and prints the detected engine names.
  3. `runInstallPrompts(detectedEngines)` collects the answers. A TTY error or a message containing "cancel" is treated as cancellation, not a crash.
  4. `selectedEngines = ENGINES.filter(e => answers.engines.includes(e.id))`.
  5. For each selected agent × selected engine, `writer.installSkill(agent, engine.skillsDir)`, and again for `engine.universalSkillsDir` when it differs from `skillsDir`. So one agent may be written to two skill roots for the same engine.
  6. For each unique `engine.entryFile`, `writer.installEntryFile(engine, {outputFolder, forwardFolder})`; the `seenEntryFiles` set prevents writing a shared entry file twice.
  7. `writer.createReversaDir(answers, version)` creates the `.reversa/` skeleton.
  8. On reinstall, the existing `.reversa/state.json` is updated in place: `engines`, `agents`, `answer_mode`, `output_folder`. Other fields are preserved because the object is read and only those keys are changed.
  9. If `answers.git_strategy === 'gitignore'`, `writer.updateGitignore(answers.output_folder)`.
  10. `writer.saveCreatedFiles()`.
  11. Manifest: load the existing manifest on reinstall, build a new one from `writer.manifestPaths` (`buildManifest` records relative paths, files only), and save `{...existingManifest, ...newManifest}` — old entries are kept, current entries overwrite.
  12. Summary counts agents by team using ID lists: migration, translator, forward, pricing, docs, ideation, new project, bugs, refactor, frontend; everything else is counted as discovery. It then prints start commands per installed team.
- **What it establishes:** installation is **per agent × per engine**, with a separate entry-file write and a manifest that records only files, not directories. Reinstall is additive and preserves state fields it does not own.
- **Inputs / outputs:** inputs are the current project directory and interactive answers; outputs are skill folders, entry files, `.reversa/` state/config/plan, `.gitignore` changes and a manifest.
- **Assumptions and dependencies:** `detector`, `prompts`, `Writer`, `manifest`, `json-safe`, `banner`, `bundled` (Impeccable notice). The actual file-writing semantics live in `writer.js`, read next.
- **Failure handling:** cancellation is a clean return; any other error fails the spinner and rethrows. There is no rollback of already-written files on a mid-install failure — an important limitation.
- **Real mechanism or prompt/doc:** real mechanism (installer orchestration), E2 for the flow. The writer's exact overwrite policy is the next file.
- **Relevance to our method:** medium. The useful part is the install-time selection model: one agent can be installed into several engines, entry files are deduped, and reinstall merges rather than replaces. Our RE agent distribution may need the same, but the agent's behavior is not here.
- **Fit and conflict:** fit is low-to-medium. Conflict: no rollback on partial install; our agent's setup should be resumable or atomic, because a half-installed agent is worse than none.
