# toolformer-tool-calls — Toolformer: an LM taught to emit its own API-call tokens — which tool, when, with what arguments — filtered by whether the call reduces perplexity (retrieval-trigger decisions — Gap 27)

- **Source:** Schick, Dwivedi-Yu, Dessì, Raileanu, Lomeli, Zettlemoyer, Cancedda, Scialom — "Toolformer: Language Models Can Teach Themselves to Use Tools", arXiv:2302.04761 (NeurIPS 2023). https://arxiv.org/abs/2302.04761
- **Captured from:** Direct fetch of the arXiv abs + HTML/PDF and the NeurIPS poster page (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed (NeurIPS 2023, Oral); abstract and mechanism verified from primary sources.

**Capture note:** The foundational "learned tool call" paper — the decision to use an external capability becomes part of the model's own output, and the training filter is a concrete, checkable criterion (perplexity reduction).

---

## 1. What it says (verbatim excerpts)

> "We introduce Toolformer, a model trained to decide which APIs to call, when to call them, what arguments to pass, and how to best incorporate the results into future token prediction."

> "This is done in a self-supervised way, requiring nothing more than a handful of demonstrations for each API. We incorporate a range of tools, including a calculator, a Q&A system, two different search engines, a translation system, and a calendar."

> "Toolformer achieves substantially improved zero-shot performance across a variety of downstream tasks, often competitive with much larger models, without sacrificing its core language modeling abilities."

> "this is done by finetuning on a large number of sampled API calls that are filtered based on whether they reduce perplexity on future tokens." (from the full-text)

> "we found models trained with Toolformer to often be sensitive to the exact wording of their input when deciding whether or not to call an API" (from the full-text — the caution)

## 2. What it teaches

- **"When to call a tool" can be trained end-to-end:** the model learns the trigger condition from data instead of a hand-written rule. For the framework's KB-lookup trigger, this is the learned alternative to hand-coded thresholds.
- **The training filter is the missing explicit criterion:** Toolformer keeps only API-call placements that reduce perplexity on future tokens — i.e., "the lookup was necessary iff the resulting text was more predictable." An operationalizable, checkable definition of necessity.
- **Which tool + when + what arguments are separate learned decisions:** matching the framework's layered lookup (mental model → ontology to locate → open specific KB material).
- **Caveat for determinism:** call placement is sensitive to prompt wording — a learned trigger can be brittle; the framework should pair learned decisions with an auditable event record (Gap 28's event-gate).

## 3. Facts

- Toolformer (based on GPT-J, 6.7B): inserts API-call tokens (e.g., `[QA(...)]`) into text; executes the API and incorporates the result.
- Tools: calculator, QA system, two search engines, translation system, calendar.
- Self-supervised: an LM annotates candidate call sites from a handful of demonstrations; calls are kept iff they reduce perplexity on future tokens; the model is fine-tuned on the kept calls.
- Results: near-GPT-3(175B)-level zero-shot on several benchmarks; per-tool usage varies by task (e.g., wiki-search/QA used most, calendar rarely except on date-centric tasks).
- Caution: input-wording sensitivity in deciding whether to call an API (reported in the paper's analysis).

**Cross-check:** learned API-call token family = Self-RAG M-255's retrieval token; the perplexity-reduction filter is a concrete instance of ask 4's "explicit, checkable trigger condition"; brittleness caveat supports the design principle of recording the decision event itself.

**M-260** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: learned tool-call timing with an explicit perplexity-reduction criterion for what counts as a necessary call.