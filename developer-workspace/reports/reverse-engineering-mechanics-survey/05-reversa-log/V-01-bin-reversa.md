# V-01 — `bin/reversa.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/bin/reversa.js` (65 lines, read in full).
- **What it is:** the CLI entry point. It parses `argv`, prints help or version, and lazily imports exactly one command module.
- **What it actually does:**
  - Reads `package.json` at startup and uses its version in help/`--version`.
  - Command table: `install`, `update`, `status`, `uninstall`, `add-engine`, `export-diagrams`, each a dynamic `import()` — so a command's dependencies are not loaded until it is chosen.
  - No command, `--help`, `-h` → clears the terminal, prints the logo, version, usage, the six commands and the five main chat flows (`/reversa`, `/reversa-new`, `/reversa-forward`, `/reversa-migrate`, `/reversa-docs`), then exits 0.
  - `--version`, `-v` → prints the package version, exits 0.
  - Unknown command → two-line error in Portuguese and exit 1.
  - Otherwise calls `mod.default(args)` with the remaining arguments; the command module owns all further parsing.
- **Inputs / outputs:** argv in; help text, version or dispatch out.
- **Assumptions and dependencies:** the command modules exist at the listed paths and export a default function; `chalk` and the banner utility exist.
- **Failure handling:** unknown command is the only handled error; a command module's own failures propagate.
- **Real mechanism or prompt/doc:** real mechanism (dispatcher), E2. It is deliberately thin: none of Reversa's behavior is in the CLI.
- **Relevance to our method:** low as a mechanic, but it confirms the boundary: Reversa's "agent" behavior is not in the CLI. The CLI installs skills and reports status; the skills are the agents.
- **Fit and conflict:** neutral. Our RE agent may not need a CLI at all.
