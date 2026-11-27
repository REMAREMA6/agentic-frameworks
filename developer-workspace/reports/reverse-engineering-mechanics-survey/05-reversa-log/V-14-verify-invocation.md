# V-14 — `scripts/verify-invocation.py`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/scripts/verify-invocation.py` (101 lines, read in full).
- **What it is:** a CI gate for the skill invocation axis. It is a consistency checker, not a reverse-engineering mechanic.
- **The rule it enforces.** Every skill is **user-invoked or model-invoked, with no third state.** The two harness marks must agree inside each skill:
  - Claude Code: `disable-model-invocation: true` in `SKILL.md` frontmatter.
  - Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
  A skill is user-invoked in both harnesses or in neither. A mismatch is a violation.
- **Why tree parity is not checked.** The `agents/` tree is the single source; the installer replicates each skill by recursive copy, so parity between `.claude/skills` and `.agents/skills` on the user's machine is structural. The guard is for the invocation axis, not tree equality.
- **Other checks.** Missing `SKILL.md` frontmatter; missing `agents/openai.yaml`; missing `display_name`; missing `short_description`. For a user-invoked skill, the description must **not** contain model-trigger signatures: `digitar "`, `Use com "`, `Ative com `, `pedir "`. The rationale in the comment: those are enumerations of typed commands/phrases, not usage hints in prose.
- **Output.** Per-directory counts of total/user-invoked/model-invoked, up to 60 violations, and a pass/fail result; exit 1 on any violation so CI can gate on it.
- **Inputs / outputs:** a skills directory (default `agents`) in; a report and exit code out.
- **Assumptions and dependencies:** the regexes match the exact YAML/frontmatter spellings; `agents/openai.yaml` exists for every skill; the description is a human summary for user-invoked skills.
- **Failure handling:** no skills found is an error; any violation exits 1; the report is truncated, not silent.
- **Real mechanism or prompt/doc:** real mechanism (consistency gate), E2. It enforces a distribution rule, not target analysis.
- **Relevance to our method:** medium. If our RE agent is packaged as a skill, the invocation mode must be deliberate and consistent across engines, and the description must match the mode. This is a useful packaging guard.
- **Fit and conflict:** neutral. It says nothing about the RE method; it only keeps the skill's invocation behavior honest.
