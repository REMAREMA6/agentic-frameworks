# V-40 — `lib/commands/export-diagrams.js` & `lib/commands/uninstall.js`

## `export-diagrams.js`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/export-diagrams.js` (read in full).
- **What it is:** a CLI command that finds all Mermaid diagram blocks (```mermaid ... ```) in the generated `_reversa_sdd/` Markdown files, renders each with `mmdc` (the Mermaid CLI) to SVG or PNG, and writes them to an output folder (`_reversa_sdd/diagrams/` by default, or a custom `--output` path).
- **Key mechanics:**
  - Finds `mmdc` in local `node_modules`, then `npx`, then `which`/`where`; exits with a friendly message if missing.
  - Reads `state.json` for the output folder; validates the custom `--output` path stays inside the project (no directory traversal).
  - Extracts diagrams with a regex `/```mermaid\n([\s\S]*?)```/g`; each block becomes a file named after the source Markdown file (sanitized) plus an index suffix when multiple diagrams exist in one file.
  - Uses a 60-second timeout per render; reports success/failure per diagram with coloured output.
  - Writes temporary `.mmd` files to the system temp directory, cleans them up.
- **What this establishes:** a **diagram export utility** that is a real executable command, not a skill. It is the only place in Reversa that calls an external binary (`mmdc`) and has a timeout.
- **Inputs / outputs:** `state.json`, `_reversa_sdd/**/*.md` → `diagrams/*.svg|png` + console summary.
- **Assumptions and dependencies:** `mmdc` installed globally or locally; `state.json` present; Mermaid blocks use the exact fence syntax.
- **Failure handling:** missing `mmdc` → exit with install hint; invalid format/output → exit with error; render failure per diagram → log and continue; missing SDD folder → warn and return.
- **Real mechanism or prompt/doc:** **real executable code (Node.js).** E2 — this is a working CLI command.
- **Relevance to our method:** **low.** It is a rendering utility for the C4/ERD diagrams the Architect produces. Our RE agent may need to render diagrams, but the mechanics are specific to Mermaid/CLI.

## `uninstall.js`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/uninstall.js` (read in full).
- **What it is:** the safe removal command. It reads `state.json#created_files`, classifies each against the manifest (`intact`/`modified`/`missing`), and only removes **intact** files (files whose content hash still matches the manifest). **Modified files are kept** and listed in yellow. Entry files (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.windsurfrules`, `.gitignore`) and skills are shown in red as “to be removed”. The `.reversa/` folder is always removed. The output folder (`_reversa_sdd/`) is asked separately with a confirm prompt defaulting to **no**.
- **Key mechanics:**
  - Uses the manifest (`lib/installer/manifest.js`) to classify files; modified files are **preserved** — this is the counterpart to `update.js`'s behaviour of skipping modified directories.
  - Categorises the removal list for display: entry files, skill directories, other.
  - Requires the user to type exactly `remove` (case-sensitive) to confirm.
  - Removes files and directories with `rm -rf` / `unlink`.
  - Reports a success message or an error count.
- **What this establishes:** a **manifest-aware, user-confirmed uninstall** that preserves user-modified files and asks separately about the specs folder. It is the cleanest destructive operation in Reversa.
- **Inputs / outputs:** `state.json`, manifest, `.reversa/`, created files, optional output folder → removal report.
- **Assumptions and dependencies:** the manifest exists and is readable; `state.json` has `created_files`; the user can type the confirmation.
- **Failure handling:** not installed → warn and return; modified files → kept; IO errors during removal → count and continue; user types anything other than `remove` → cancel.
- **Real mechanism or prompt/doc:** **real executable code (Node.js).** E2 — this is a working CLI command with a real safety gate.
- **Relevance to our method:** **medium.** The **manifest-gated removal** (only remove what matches the recorded hash) and the **separate confirmation for the specs folder** are strong safety patterns. Our RE agent's cleanup or rollback could adopt the same discipline.
- **Fit and conflict:** partial fit. The manifest-gated removal assumes a manifest exists; our survey has no manifest. The confirmation prompt is CLI-specific; an API would need a different gate.