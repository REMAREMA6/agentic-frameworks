# V-20 — `agents/reversa-detective/SKILL.md` (Detective / interpretation)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-detective/SKILL.md` (82 lines, read in full).
- **What it is:** the interpretation role. It extracts the **implicit business knowledge** — the “why” — from the legacy project: business rules, retroactive ADRs from Git, state machines, permissions and log events.
- **Invocation and inputs:** user-invoked, phase `interpretacao`. Reads `output_folder` (default `_reversa_sdd`) and `doc_level` (default `completo`) from state, plus the Scout and Archaeologist artifacts in the output folder and `.reversa/context/`.
- **`doc_level` controls the artifact set** — the exact table:
  - `domain.md`: always; `essencial` gets a glossary plus the main rules.
  - `state-machines.md`: `essencial` only if a central entity has multiple statuses; always for `completo`/`detalhado`.
  - `permissions.md`: `essencial` only if RBAC is central to the system; always for `completo`/`detalhado`.
  - `adrs/`: not for `essencial`; always for `completo`; for `detalhado` each ADR also carries “Alternatives” and “Consequences” sections.
- **The process, step by step:**
  1. **Git archaeology** — analyze `git log`: messages that reveal business or technical decisions; fix/hotfix commits, which indicate expected behavior; large refactorings, which indicate changed requirements; reverts and their apparent reason. Use this as the source for retroactive ADRs.
  2. **Implicit business rules** — complex conditionals with domain logic; validations and constraints in models; constants and enums with business names; comments, even old ones, treated as evidence; TODOs and FIXMEs that reveal unimplemented intent.
  3. **State machines** — for every entity with status/state fields: all possible values, the allowed transitions and their triggers, and a Mermaid state diagram.
  4. **Permissions and roles (RBAC/ACL)** — user roles, permissions per role, access restrictions on features and data, in a permission-matrix format.
  5. **Log analysis** — if log files exist, identify the monitored business events and recurring errors.
- **Outputs:** `_reversa_sdd/domain.md` always; `state-machines.md`, `permissions.md` and `adrs/[number]-[title].md` conditionally by `doc_level`.
- **The confidence instruction is unusually honest:** “Be rigorous — much here will be 🟡.” The same 🟢 CONFIRMADO / 🟡 INFERIDO / 🔴 LACUNA scale, but with an explicit warning that implicit knowledge is mostly inferred. That is the right default for this role.
- **Transversal layout:** the artifacts sit at the root of `<output_folder>/`, outside the unit folders; the `<unit>/requirements.md|design.md|tasks.md` layout belongs to the Writer. Same boundary as the Archaeologist.
- **Final report to the orchestrator:** rules identified, ADRs generated, state machines, and 🔴 gaps.
- **What this establishes:** a **business-knowledge extraction procedure** with a doc-level artifact contract, a Git-history evidence source, and an explicit low-confidence default for inferred material.
- **Inputs / outputs:** Scout/Archaeologist artifacts, Git history, source comments and logs in; domain glossary, rules, state machines, permission matrix and ADRs out.
- **Assumptions and dependencies:** the project **has a Git history**; comments and TODOs are present and meaningful; status fields and roles are discoverable from code; the model can infer rules correctly. The Git assumption is significant: a vendor binary, a deployed service or a source snapshot has no usable log.
- **Failure handling:** none explicit. The skill does not say what to do when Git history is absent, when comments contradict code, or when a permission matrix cannot be determined. The 🔴 mark is the only outlet.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. The Git archaeology is a real command (`git log`), but the interpretation of commit messages and code comments is model inference, not a deterministic analyzer.
- **Relevance to our method:** **high.** This is the Business logic and UX layer of our brief: implicit rules, state transitions, roles and permissions, and historical intent. The state-machine artifact and permission matrix are directly reusable. The “much here will be 🟡” instruction is exactly the honesty our evidence levels need.
- **Fit and conflict:** high fit for procedure. Three conflicts to carry into our agent:
  1. **Git is not guaranteed.** For malware, CTF binaries, vendor software or a deployed service, there may be no history. The agent must record “history unavailable” as a limitation, not infer from absence.
  2. **Comments and TODOs are evidence of intent, not of behavior.** They belong at `historical-reference` or `analyst-inference` authority, never at `shipped-artifact` observation.
  3. **Declared RBAC is not enforced RBAC.** The matrix extracted from code describes what the code appears to check; it does not prove that access is actually denied. Our agent must test or explicitly mark the enforcement gap.
