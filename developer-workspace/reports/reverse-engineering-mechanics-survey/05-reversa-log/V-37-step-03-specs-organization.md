# V-37 — `agents/reversa/references/step-03-specs-organization.md` (specs organization)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa/references/step-03-specs-organization.md` (read in full).
- **What it is:** the procedure that decides and persists **how the specs will be organised** — which granularity the unit folders will follow — immediately after the user chooses the `doc_level` and before the Archaeologist runs.
- **Step 1 — decide whether to show the menu:** read and merge `[specs]` from `config.toml` and `config.user.toml` with **key-by-key precedence** (user override wins per key). The section is **decided** when the merged result has `granularity` filled with one of `module`, `use-case`, `endpoint`, `hybrid`, `feature`, `custom`. If already decided, skip this step entirely and go straight to the Archaeologist. If not decided, present the menu.
- **RF-18 special case:** if `config.toml` has no granularity but `config.user.toml` has a `[specs]` override with any key filled, warn the user before the menu, list the override keys and values, and ask for explicit affirmative consent. Empty or negative response aborts without persisting.
- **Step 2 — present the menu:** read `surface.json → organization_suggestion` (`granularity` and `rationale`). Show the six options with the Scout's suggestion pre-marked with `* (sugerido)` and its rationale; Enter accepts the suggestion. Options map 1→`module`, 2→`use-case`, 3→`endpoint`, 4→`hybrid`, 5→`feature`, 6→`custom`. If `surface.json` has no suggestion, show the menu without a default. Invalid input is rejected and re-asked; Ctrl+C/ESC aborts without persisting.
- **Option 6 — custom folders:** ask for first-level folder names, comma-separated or one per line; sanitize each (remove OS-forbidden characters, drop empties); if the resulting list is empty, repeat the prompt.
- **Step 3 — detect conflict with existing specs on disk (RF-11):** before persisting, check if `<output_folder>/` already has subfolders matching a different granularity (e.g., choosing `endpoint` but disk has folders that look like `module`). If so, warn, compare the two structures, and ask for explicit confirmation: the new structure will be created in parallel, the old specs are preserved. If the heuristic cannot decide clearly, **do not warn** (avoids false positives).
- **Step 4 — persist the decision with atomic write:** update `.reversa/config.toml [specs]` with `layout = "feature-folder"`, the chosen `granularity`, `custom_folders` (only for `custom`), `scout_suggestion` (copied from `surface.json`, **immutable** on re-runs), and `decided_at` (ISO 8601 UTC). Rules:
  - **Atomic write:** write to `config.toml.tmp` in the same directory, then rename.
  - `scout_suggestion` is immutable — if it was already present, preserve it.
  - Non-destructive: preserve all other sections (`[project]`, `[user]`, `[output]`, `[agents]`, `[engines]`, `[analysis]`).
  - Never touch `config.user.toml`.
  - IO failure → clear error, no spec folders created, choice not confirmed.
- **Step 5 — continue:** proceed to the Archaeologist per the plan.
- **Step 6 — manual re-presentation (RF-17):** no CLI flag; the user removes or empties `[specs]` in `config.toml`, and the next run detects “not decided” and shows the menu again.
- **Folder language (RF-10):** folder names follow `doc_language` from `state.json`; the step never asks for the language.
- **What this establishes:** a **decision gate with a clear schema, a key-by-key merge, an atomic write, an immutability rule, a conflict heuristic, and a manual reset path.** The menu format and the pre-marked suggestion are a user-facing contract.
- **Inputs / outputs:** reads `config.toml`, `config.user.toml`, `surface.json`, `state.json`; presents a menu; writes `config.toml` atomically.
- **Assumptions and dependencies:** the Scout has run and produced `organization_suggestion`; the output folder path is known from state; the user is present to choose; the rename is atomic on the host filesystem.
- **Failure handling:** RF-18 abort → nothing persisted; invalid menu input → re-ask; empty custom list → re-ask; disk conflict → confirm or abort; IO failure → error and no confirmation; manual reset → user edits the file. There is no rule for a `surface.json` whose suggestion contradicts the actual code.
- **Real mechanism or prompt/doc:** **procedure/doc.** E2. The atomic write is an instruction; the conflict heuristic is model judgement.
- **Relevance to our method:** **medium.** Three mechanics transfer: (1) the **key-by-key config merge** with user override precedence; (2) the **atomic write with immutable field**; (3) the **disk-conflict heuristic** that warns before creating a parallel structure. The granularity menu itself is Reversa-specific.
- **Fit and conflict:** partial fit. Three cautions:
  1. **The menu assumes the user is present.** An autonomous engagement needs a pre-approved organization policy or a default with a recorded rationale.
  2. **The conflict heuristic is best-effort.** “Do not warn when unclear” means a silent mismatch can persist. Our agent should log the comparison regardless of the warning threshold.
  3. **The immutable `scout_suggestion` is a good provenance field.** Our engagement record should keep the original scan recommendation even if the user overrides it.