# V-21 — `agents/reversa-architect/SKILL.md` (Architect / synthesis)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-architect/SKILL.md` (93 lines, read in full).
- **What it is:** the architecture synthesis role. It turns the Scout, Archaeologist and Detective material into C4 diagrams, a complete ERD, an integrations map, a technical-debt list and a Spec Impact Matrix.
- **Invocation and inputs:** user-invoked, phase `interpretacao`, after the Detective. Reads `output_folder` (default `_reversa_sdd`) and `doc_level` (default `completo`) from state, plus **all** artifacts in the output folder and `.reversa/context/`.
- **`doc_level` controls the artifact set** — the exact table:
  - `architecture.md`: always; `essencial` embeds C4 context and an ERD when there are fewer than five entities.
  - `c4-context.md`: always.
  - `c4-containers.md`: `completo`/`detalhado`.
  - `c4-components.md`: `completo`/`detalhado`.
  - `erd-complete.md`: `completo`/`detalhado`; `essencial` embeds the ERD in `architecture.md`.
  - `traceability/spec-impact-matrix.md`: `completo`/`detalhado`.
  - `deployment.md`: `detalhado` only, and only if a Dockerfile, docker-compose or cloud config was identified.
- **The synthesis, level by level:**
  1. **C4 Level 1 — Context:** the system at the centre, user personas around it, external systems it integrates with, relationships and protocols.
  2. **C4 Level 2 — Containers:** applications, services, databases, queues, caches; the technology of each container; communication between containers.
  3. **C4 Level 3 — Components:** for the most relevant containers, the internal components and their responsibilities.
  4. **Complete ERD:** all entities with main attributes, relationships with cardinalities (1:1, 1:N, N:M), primary and foreign keys.
  5. **External integrations:** REST/GraphQL APIs consumed and produced, webhooks, events, messages, protocols and data formats.
  6. **Technical debt:** duplicated code, inconsistent patterns, outdated critical dependencies, missing tests in critical modules.
  7. **Spec Impact Matrix:** `_reversa_sdd/traceability/spec-impact-matrix.md` — which component impacts which.
- **Outputs:** `architecture.md` and `c4-context.md` always; containers, components, complete ERD and impact matrix for `completo`/`detalhado`; deployment for `detalhado` when infrastructure files exist. All diagrams are Mermaid.
- **Confidence scale:** the same 🟢 CONFIRMADO / 🟡 INFERIDO / 🔴 LACUNA.
- **Transversal layout:** root of `<output_folder>/`, outside unit folders; the unit artifact layout belongs to the Writer. Same boundary as the Archaeologist and Detective.
- **Final report to the orchestrator:** components, containers, integrations and technical debt identified.
- **What this establishes:** a **synthesis procedure with a clear artifact ladder** — context always, containers/components/ERD/impact for deeper documentation, deployment only when the evidence exists. The deployment condition is a good example of not generating a diagram the project does not support.
- **Inputs / outputs:** prior analysis artifacts and context in; architecture document, C4 diagrams, ERD, integrations, debt list and impact matrix out.
- **Assumptions and dependencies:** the prior artifacts are complete enough to synthesize; the system has a discernible architecture; the model can draw correct Mermaid and infer component boundaries. The role does **not** independently verify the prior artifacts.
- **Failure handling:** none explicit. A missing module, an unknown external system or an incomplete ERD has no dedicated output; it can only be marked 🔴 somewhere in the document.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. The diagrams are model-generated from prior text, not derived by a parser.
- **Relevance to our method:** **high.** This is the System layer of our brief and the 10-part `system-layer.md`: C4 context/containers/components, data model, integrations, deployment. The Spec Impact Matrix is a useful traceability artifact for reconstruction planning. The artifact ladder is a good way to scale documentation without changing the procedure.
- **Fit and conflict:** high fit. Four conflicts to carry into our agent:
  1. **Synthesis is not verification.** The Architect trusts the prior artifacts; if a module was missed, the diagram still looks complete. Our agent must carry forward `source_coverage` and limitations into every diagram, not just draw the happy path.
  2. **C4 is a notation, not evidence.** Each diagram must cite the artifacts or files it derives from; otherwise it is an inference with no trace.
  3. **Technical debt is judgment unless measured.** “Duplicated code”, “inconsistent patterns” and “missing tests” need a cited fact (a file, a dependency version, a test gap), or they belong at 🟡.
  4. **`architecture.md` and `c4-context.md` overlap** in `essencial` mode; the duplication is harmless but should be a deliberate choice, not an accident.
