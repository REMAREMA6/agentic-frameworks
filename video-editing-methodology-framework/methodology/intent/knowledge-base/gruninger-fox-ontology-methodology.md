# gruninger-fox-ontology-methodology — "Methodology for the Design and Evaluation of Ontologies": every ontology proposal must be accompanied by formal competency questions (answerability criteria — Gap 27)

- **Source:** Gruninger, M., Fox, M.S. — "Methodology for the Design and Evaluation of Ontologies", Workshop on Basic Ontological Issues in Knowledge Sharing, IJCAI-95, Montreal, 1995. http://www.eil.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf
- **Captured from:** Direct fetch of the author-hosted PDF (eil.utoronto.ca) in the Gap 27 research session (verbatim quote present in the fetched excerpt).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — canonical methodology paper (Gruninger & Fox, IJCAI-95 workshop); primary text verified from the author-hosted copy.

**Capture note:** The formalization of the competency-question methodology: how to derive CQs and what "adequate" means. Companion to M-263 (the role/value paper) — keep both; DO NOT duplicate M-263's content.

---

## 1. What it says (verbatim excerpts)

> "Every proposal for a new or extended ontology must be accompanied by a set of formal competency questions. It is only in this way that we can evaluate the ontology and claim that it is adequate."

> (from the companion 1994 design/evaluation paper, same line of work) "These requirements, which we call competency questions, are the basis for a rigorous characterization of the problems that the enterprise model is able to solve … Competency questions are the benchmarks in the sense that the enterprise model is necessary and sufficient to represent the tasks specified by the competency questions and their solution."

## 2. What it teaches

- **The evaluation rule is mandatory and formal:** adequacy claims require formal CQs — a discipline the framework can adopt whenever it claims "the ontology covers X" (only true if the CQs for X are solved).
- **Informal → formal pipeline:** motivating scenarios → informal CQs (natural language) → formal CQs (first-order logic over the vocabulary) → axioms proving the CQs → completeness theorems. The formal CQ is the *checkable* artifact; the informal one is the requirement statement.
- **Completeness as the acceptance criterion:** an ontology is adequate when it can *prove* the answers to its formal CQs — a deterministic gate, not a judgment call.
- For Gap 27: "is the KB lookup necessary?" can inherit this discipline — define the domain's formal CQs; the lookup fires when the ontology cannot entail the required answer.

## 3. Facts

- Methodology steps (per the paper): motivating scenario, informal competency questions, formal terminology, formal competency questions, axioms and definitions, completeness theorems.
- Adequacy = the ontology is necessary and sufficient to represent and solve the (formal) CQs.
- Companion paper ("The Design and Evaluation of Ontologies for Enterprise Engineering", 1994) applies the same method to the TOVE ontology.
- Later codified in ontology-engineering surveys (M-265) and operational evaluation tools (M-277).

**Cross-check:** complements M-263 (role/benchmark framing) — this is the step-by-step method; the formal-CQ-as-gate idea is the architecture-level precedent for a deterministic answerability check in the framework.

**M-264** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the formal competency-question procedure and completeness-based adequacy test for the ontology layer.