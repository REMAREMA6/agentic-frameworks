# gruninger-fox-competency-questions — Competency questions (TOVE): the ontology must contain a necessary and sufficient set of axioms to represent and solve its competency questions (answerability criteria — Gap 27)

- **Source:** Gruninger, M., Fox, M.S. — "The Role of Competency Questions in Enterprise Engineering", IFIP WG5.7 Workshop on Benchmarking — Theory and Practice (Trondheim, 1994; Springer chapter, 1995), DOI 10.1007/978-0-387-34847-6_3. http://eil.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/benchIFIP94.pdf
- **Captured from:** Direct fetch of the author-hosted PDF (eil.utoronto.ca) + Springer chapter page + Semantic Scholar record in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — canonical ontology-engineering methodology (TOVE), the origin of competency questions; primary text verified from the author-hosted copy.

**Capture note:** The ontology-side answer to "is this answerable without further lookup?" — answerability is defined against an explicit, pre-declared set of questions.

---

## 1. What it says (verbatim excerpts)

> "We characterize the ontology with the use of competency questions. The ontology must contain a necessary and sufficient set of axioms to represent and solve these questions. As such, they serve as benchmarks for the development of ontologies for the various tasks in enterprise engineering."

> "These questions not only characterize existing ontologies but also drive the development of new ontologies that are required to solve the competency questions."

> "The microtheories must contain a necessary and sufficient set of axioms to represent and solve these questions, thus providing a declarative semantics for the system."

> "These requirements, which we call competency questions, are the basis for a rigorous characterization of the problems that the enterprise model is able to solve."

## 2. What it teaches

- **Answerability is a contract, not a judgment:** an ontology's competence = the set of questions it can answer; "we can answer without further lookup" means "the current knowledge layer satisfies the competency question for this request." This gives Gap 27 a formal definition of *necessary*: a lookup is necessary iff the current layer cannot satisfy the relevant CQ.
- **Necessary-and-sufficient axioms:** the criterion is not "has some relevant fact" but "the axiom set is necessary and sufficient to solve the question" — a strong, checkable standard (entailment).
- **CQs drive both evaluation and development:** they serve as benchmarks (evaluation) and requirements (development) — the framework's ontology can grow by collecting the CQs the video-editing domain actually poses, and the KB gap is detected when a CQ can't be solved.
- **Declarative semantics:** the questions give meaning to the model — connecting the ontology layer and the KB lookup decision by what each layer can *prove/solve*.

## 3. Facts

- Origin: TOVE (Toronto Virtual Enterprise) ontology project; enterprise engineering context.
- Definition: competency questions are the requirements an ontology must be able to represent and solve.
- Criterion: necessary and sufficient axioms per ontology/microtheory to solve the CQs.
- Role: benchmarking of ontologies + requirements-driven development.
- Companion: the formal methodology paper (M-264) and the survey M-265; operational evaluation in M-277.

**Cross-check:** the "can the current layer answer the declared question" test = the ontology-side trigger for Gap 27; pairs with M-264 (formal methodology), M-265 (survey), M-277 (operational evaluation); SQuAD 2.0 M-266 is the same idea in the QA-benchmark world.

**M-263** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: competency questions as the formal answerability contract for the ontology layer.