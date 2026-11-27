# V-25 — `agents/reversa-data-master/SKILL.md` (Data Master / database)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-data-master/SKILL.md` (67 lines, read in full).
- **What it is:** the complete database documentation role. It covers tables, relationships, constraints, triggers, procedures, views and a full ERD.
- **Invocation and inputs:** user-invoked, any phase. Reads `output_folder` (default `_reversa_sdd`) from state, then uses **whatever database evidence is available**, in this order:
  1. DDL files (`.sql` with `CREATE TABLE`, `ALTER TABLE`).
  2. Migrations (Laravel, Rails, Flyway, Liquibase, Alembic, Prisma).
  3. ORM models (Eloquent, ActiveRecord, SQLAlchemy, Hibernate, TypeORM).
  4. Screenshots of database tools (DBeaver, pgAdmin, MySQL Workbench).
  5. A direct connection — **read-only only; never execute `INSERT`, `UPDATE`, `DELETE` or `DROP`.**
- **The process, step by step:**
  1. **Table inventory** — every table/collection with its name and an inferred purpose, grouped by business domain.
  2. **Detailed structure** — per table: columns (name, type, size, nullable, default), primary keys, foreign keys, indexes, constraints.
  3. **Relationships** — all relationships with cardinalities (1:1, 1:N, N:M), junction tables, and polymorphic relationships if present.
  4. **Business rules in the database** — triggers (condition, event, action); stored procedures and functions (parameters, logic, return); views and materialized views (purpose); check constraints that encode business logic.
  5. **Complete ERD** — Mermaid `erDiagram`; for large databases, partial ERDs by domain plus a simplified general ERD.
- **Outputs in `<output>/database/`:** `erd.md`, `data-dictionary.md`, `relationships.md`, `business-rules.md`, and `procedures.md` when procedures exist.
- **A source-based confidence scale, not a generic color scale:** 🟢 **direct DDL/migration**; 🟡 **inferred from ORM/screenshots**; 🔴 **inaccessible**. This is a better data scale than “confirmed/inferred/gap”: it names the evidence source and makes the difference between a declaration and a live schema explicit.
- **Transversal layout:** `<output_folder>/database/` at the root, outside the unit folders; the unit spec layout belongs to the Writer.
- **Final report to the orchestrator:** tables documented, relationships mapped, database business rules.
- **What this establishes:** a **fallback ladder of data evidence** (DDL → migrations → ORM → screenshots → direct connection), an explicit read-only rule for a live database, and a source-based confidence scale.
- **Inputs / outputs:** DDL, migrations, ORM models, screenshots or a read-only connection in; ERD, data dictionary, relationships, database rules and procedures out.
- **Assumptions and dependencies:** at least one source exists; the database is accessible read-only if a connection is used; the model can read the schema and infer purpose. The direct-connection path requires credentials and authorization that the skill does **not** define.
- **Failure handling:** inaccessible database → 🔴; no procedures → omit `procedures.md`; large schema → partial ERDs. There is no rule for a live schema that differs from the migrations, or for a connection that is read-only in intent but still locks or audits.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. The schema reading is real; the purpose inference and business-rule interpretation are model judgement.
- **Relevance to our method:** **very high.** This is the Data layer of our brief. Two mechanics are directly reusable: (1) the **source-based confidence scale**, which our evidence system should adopt for data claims; (2) the **read-only rule for a live database**, which our scope and isolation gate must enforce, not merely recommend. The trigger/procedure/view coverage is also a reminder that business logic often lives below the application code.
- **Fit and conflict:** high fit. Four conflicts:
  1. **“Read-only” is not “safe.”** A direct connection can lock rows, consume pool capacity, appear in audit logs or trigger monitoring. Our agent must treat it as a live-system action requiring explicit authorization and a stated host effect, even when no write is issued.
  2. **ORM models and migrations are declarations, not the live schema.** Drift is common; the 🟡 label is right, but the report must say which source was used and whether the live schema was verified.
  3. **Database screenshots are UI evidence.** Names may be truncated, sorted or stale; they are weaker than DDL.
  4. **Never execute a procedure to see what it does.** Reading a procedure is safe; calling it can mutate data or have external effects. Our agent must state this explicitly.
