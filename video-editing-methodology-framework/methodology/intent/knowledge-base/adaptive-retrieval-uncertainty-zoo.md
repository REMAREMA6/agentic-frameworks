# adaptive-retrieval-uncertainty-zoo — Adaptive Retrieval in RAG: the method zoo of retrieval-nothing / retrieval-once / retrieval-multiple policies (adaptive/selective retrieval — Gap 27)

- **Source:** Labruna, Campos, Casanova — "Adaptive Retrieval-Augmented Generation: A Survey of Methods, Applications and Design Patterns" (survey), arXiv:2412.03335. https://arxiv.org/abs/2412.03335
- **Captured from:** Direct fetch of the arXiv abs/HTML/PDF in the Gap 27 research session (verbatim abstract and framing).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — pre-print survey (no peer venue verified); taxonomy and method list consistent with the primary papers M-255..M-272; use as an organizing map, not as a primary evidentiary source.

**Capture note:** The single place that names the whole adaptive-retrieval research space in one sentence — use it to organize the framework's trigger-family table.

---

## 1. What it says (verbatim excerpts)

> "Adaptive retrieval-augmented generation (RAG) involves designing policies to decide when to retrieve, deciding what to do with the retrieved information, and how to integrate it into the generation process."

> "The survey identifies key methods organized as one-shot (retrieve once), iterative (retrieve multiple times), and adaptive (retrieve only some of the time) retrieval strategies."

> "adaptive strategies are motivated by the observation that not every query requires the same amount of retrieval: some are simple and can be answered from parametric knowledge, others require external knowledge or multi-step reasoning."

## 2. What it teaches

- **The zoo has a canonical three-way split:** one-shot (always retrieve once), iterative (always retrieve repeatedly), adaptive (retrieve only when needed). The framework's Gap 27 = the adaptive family; the survey's taxonomy is the map for organizing M-255..M-272 into the knowledge-base index.
- **The motivation is universal:** "not every query requires the same amount of retrieval" — the same statement the framework makes about video-editing lookups.
- **Decision ≠ retrieval only:** adaptive policy covers *when* to retrieve, *what* to do with results, and *how* to integrate them — three separable gates; Gap 27 is the first one.
- Pre-print caution: it is a survey (secondary source); treat each method's details via the primary material files.

## 3. Facts

- Survey scope: adaptive retrieval policies in RAG — methods, applications, design patterns.
- Organizing split: one-shot / iterative / adaptive retrieval.
- Adaptive family members it maps: Self-RAG (M-255), FLARE (M-256), DRAGIN (M-257), CRAG (M-259), Adaptive-RAG (M-269), Mallen et al. (M-270), SKR (M-271), etc.
- Preprint status: arXiv 2412.03335; published timeline end-2024; peer venue not verified.

**Cross-check:** the organizing map over the primary papers it surveys; the one-shot/iterative/adaptive split is the exact structure the framework's trigger-family table should follow.

**M-273** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the survey-level taxonomy of adaptive-retrieval trigger policies.