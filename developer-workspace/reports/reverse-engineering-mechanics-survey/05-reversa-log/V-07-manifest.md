# V-07 — `lib/installer/manifest.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/manifest.js` (53 lines, read in full).
- **What it is:** the SHA-256 file manifest used by update to tell an untouched file from a user-modified one.
- **`hashFile(filePath)`:** `null` if the path is absent or a directory; otherwise SHA-256 of the file bytes as lowercase hex.
- **`buildManifest(projectRoot, relPaths)`:** for each relative path, hashes the file and records `relPath → hash`; missing files are skipped, not recorded as null. The comment insists on relative paths — the manifest keys are relative to the project root.
- **`saveManifest(projectRoot, manifest)`:** writes `.reversa/_config/files-manifest.json` as pretty JSON, creating the directory.
- **`loadManifest(projectRoot)`:** returns `{}` if the file is absent or unparseable. A corrupt manifest is therefore treated as "no known hashes," which would make update see every file as modified or missing, depending on the caller — a conservative outcome, but silent.
- **`fileStatus(projectRoot, relPath, originalHash)`:** `missing` if there is no current hash (absent or directory), `intact` if the current hash equals the original, `modified` otherwise.
- **`hasFileBeenModified(filePath, originalHash)`:** `false` if the file is absent, otherwise `current !== originalHash`. The name is misleading: an absent file is not "modified."
- **What this establishes:** integrity is **content-hash based**, not timestamp based. Update can therefore preserve a modified file, restore a deleted one, and overwrite an intact one without asking.
- **Inputs / outputs:** paths and hashes in; a manifest object or a three-state classification out.
- **Assumptions and dependencies:** Node `crypto`, `readFileSync`; relative paths are the caller's responsibility.
- **Failure handling:** unreadable manifest → empty; missing file → `missing`/`false`; no exception escapes except a filesystem read error on an existing file.
- **Real mechanism or prompt/doc:** real mechanism, E2. This is a clean, small mechanic.
- **Relevance to our method:** high. Our RE agent will write artifacts and may need to know whether a file is ours, untouched, or user-modified. Content hashing is the honest way; timestamps are not.
- **Fit and conflict:** high fit. Conflict: `loadManifest` silently treating a corrupt manifest as empty could cause update to overwrite files it should preserve. Our agent should fail loudly on a corrupt manifest, or keep a backup.
