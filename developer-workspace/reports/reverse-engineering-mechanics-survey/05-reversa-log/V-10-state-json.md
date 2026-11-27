# V-10 — `templates/state.json`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/state.json` (18 lines, read in full).
- **The exact fields:**
  - `version` — template placeholder `{{VERSION}}`, filled at install.
  - `project`, `user_name` — empty until the prompts fill them.
  - `chat_language` default `pt-br`; `doc_language` default `Português`; `answer_mode` default `chat`; `doc_level` default `completo`.
  - `output_folder` default `_reversa_sdd`; `forward_folder` default `_reversa_forward`.
  - `phase` — null; current phase.
  - `completed` — empty array; `pending` — the five phase names `reconhecimento`, `escavacao`, `interpretacao`, `geracao`, `revisao` (reconnaissance, excavation, interpretation, generation, review).
  - `checkpoints` — empty object; the template does not define its shape.
  - `engines`, `agents`, `created_files` — empty arrays.
- **What it establishes:** a **progress tracker**, not an evidence store. It records which phase is current and which are done/pending, plus installation choices and the files Reversa created. It does not record the target, the engagement mode, the ownership case, the scope, a confidence level, or any finding.
- **Notable absences for our purposes:** no engagement identity, no target digest, no scope boundary, no evidence ledger, no unknown list, no isolation decision. The `checkpoints` object is untyped in the template; the `state-schema.md` reference (V-14) defines its expected use.
- **Inputs / outputs:** template in; a state file out after placeholder substitution and prompt answers.
- **Assumptions and dependencies:** the writer fills project/user/languages/answer mode/folders/engines/agents; the skill owns updates to phase/completed/pending/checkpoints.
- **Failure handling:** none at the template level; `readJsonSafe` and the status/update commands handle reads.
- **Real mechanism or prompt/doc:** real mechanism (state shape), E2. It is also a prompt contract: the skills are told to update these fields.
- **Relevance to our method:** medium as a shape, low as a model. It confirms Reversa is phase-oriented; our RE agent needs an engagement record and an evidence ledger, not a phase checklist alone.
- **Fit and conflict:** conflict with our brief: a single mutable `state.json` is the only progress record, and it has no integrity check. Our agent should keep phase state too, but alongside the evidence record, and the phase must not be able to claim completion without the artifacts.
