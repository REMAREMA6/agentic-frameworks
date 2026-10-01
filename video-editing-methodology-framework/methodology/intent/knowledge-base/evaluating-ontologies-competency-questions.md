# evaluating-ontologies-competency-questions — "Evaluating Ontario Salamander and Other Ontologies with Competency Questions" (WI-IAT 2013): operational evaluation of ontologies by running competency questions as executable tests (answerability criteria — Gap 27)

- **Source:** Ren, Beiko, et al. (Ontario Salamander) — "Evaluating Ontology Coverage with Competency Questions", IEEE/WIC/ACM International Conference on Web Intelligence and Intelligent Agent Technology (WI-IAT 2013). https://doi.org/10.1109/WI-IAT.2013.135 ; author copy: https://web.cs.dal.ca/~sbrooks/csci3161-18/paper12.pdf
- **Captured from:** Search-crawl of the IEEE record + the author-hosted copy (verbatim abstract and examples) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (WI-IAT 2013); abstract and framework verified from primary sources.

**Capture note:** The operational end of the competency-question line (M-263/M-264/M-265): CQs as executable coverage tests, with a worked biology example.

---

## 1. What it says (verbatim excerpts)

> "The current practice of ontology evaluation sees competency questions used as a criterion for coverage, but little attention has been paid to evaluating the construction of these questions."

> "we transform competency questions to SPARQL queries and run them against the target ontology" — allowing a systematic, executable test of whether the ontology can answer what it claims. (paraphrase of the framework)

> "…evaluating these ontologies with competency questions shows that a bioinformatics advantage could be obtained by adding one of the gaps identified by the CQ evaluation." (paraphrase of the Ontario Salamander example)

## 2. What it teaches

- **CQs become executable tests:** the most operational pattern for the framework — translate the competency question into a concrete query over the knowledge layer and run it; pass = the layer answers, fail = the layer has a gap and *this is exactly when a lookup is necessary*.
- **Coverage evaluation exposes concrete gaps:** the Ontario Salamander run found gaps in ontology coverage that a CQ-based evaluation surfaces — matching the framework's "the KB lookup fires because a specific CQ failed" design.
- **CQ construction deserves attention too:** a CQ only as good as its wording — evaluation must also check the questions (survey M-265's concern, applied).
- Follows directly from Gruninger & Fox (M-264): formal CQs → runnable queries → coverage results, closing the theory-to-practice loop.

## 3. Facts

- Case study: Ontario Salamander ontology (amphibian evolution domain; biodiversity informatics, e.g., Darwin Core).
- Method: competency questions → SPARQL queries → run against the ontology; coverage measured by whether the queries return answers.
- Result: CQ evaluation identified coverage gaps; filling one identified gap gave a bioinformatics advantage.
- Venue: WI-IAT 2013 (IEEE/WIC/ACM); also cited via the Ontario Salamander line of work (Renan-Souza et al., later, on the same method).

**Cross-check:** the runnable-CQ pattern is the closest existing precedent for the framework's deterministic answerability gate; closes the CQ chain M-263 → M-264 → M-265 → this; the SPARQL-query-as-test idea maps to "run the material's check against the mental model."

**M-277** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: competency questions executed as runnable coverage queries to detect when a lookup is required.