# V-06 — `lib/installer/validator.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/validator.js` (22 lines, read in full).
- **What it is:** the pre-install existence check, not a schema validator despite the filename.
- **`checkExistingInstallation(projectRoot)`:** reads `.reversa/state.json`. Absent → `{installed: false}`. Present and readable → `{installed: true, version: state.version ?? '?', state}`. Present but unreadable → `{installed: false}`.
- **`checkFileConflict(filePath)`:** `existsSync(filePath)`.
- **What this establishes:** installation is considered present if and only if the state file parses. A corrupt state file is treated as "not installed," which lets the installer proceed — but `Writer._writeNew` will not overwrite the corrupt file either, so the result is an install over an unparseable state. This is a real inconsistency worth naming.
- **Inputs / outputs:** project root or path in; a boolean/status object out.
- **Assumptions and dependencies:** `readJsonSafe` throws on invalid JSON (it is caught here).
- **Failure handling:** a read/parse failure is swallowed as "not installed"; no diagnostic is printed about the corrupt file.
- **Real mechanism or prompt/doc:** real mechanism, E2 by size and behavior. It is trivial and should not be overread.
- **Relevance to our method:** low. One useful lesson: "installed" should mean "state parses," and a corrupt state should be reported, not silently treated as absent.
- **Fit and conflict:** conflict with our brief's file-first record: silently ignoring a corrupt state is exactly what we must not do. Our agent should stop and name the corrupt file.
