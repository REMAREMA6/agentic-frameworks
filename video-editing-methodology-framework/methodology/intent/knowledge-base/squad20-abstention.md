# squad20-abstention — SQuAD 2.0: 53,775 adversarially written unanswerable questions making "determine when no answer is supported and abstain" a first-class task (answerability criteria — Gap 27)

- **Source:** Rajpurkar, Jia, Liang — "Know What You Don't Know: Unanswerable Questions for SQuAD", ACL 2018 (Short Papers), aclanthology.org/P18-2124, arXiv:1806.03822. https://arxiv.org/abs/1806.03822 ; https://aclanthology.org/P18-2124/
- **Captured from:** Direct fetch of the arXiv abs/PDF and the ACL Anthology PDF (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed (ACL 2018); one of the most-cited QA datasets/benchmarks; primary sources verified.

**Capture note:** The benchmark that operationalizes "answerability without further lookup" as a learnable, measurable task — unanswerable ≠ impossible question.

---

## 1. What it says (verbatim excerpts)

> "To do well on SQuAD 2.0, systems must not only answer questions when possible, but also determine when no answer is supported by the paragraph and abstain from answering."

> "SQuAD 2.0 combines existing SQuAD data with over 50,000 unanswerable questions written adversarially by crowdworkers to look similar to answerable ones." (53,775 unanswerable questions per the full text)

> "Extractive reading comprehension systems can often locate the correct answer to a question in a context document, but they also tend to make unreliable guesses on questions for which the correct answer is not stated in the context."

> "a strong neural system that gets 86% F1 on SQuAD 1.1 achieves only 66% F1 on SQuAD 2.0."

## 2. What it teaches

- **Abstention is a measurable capability:** SQuAD 2.0 proves "know when to say 'not answerable from this material'" is trainable and testable — the framework can benchmark its own lookup gate the same way (given a question + current knowledge, may the agent abstain correctly?).
- **Adversarial unanswerability is the hard case:** the unanswerable questions deliberately look answerable (same entity types, plausible surface overlap). This is exactly the failure mode for "when necessary" judgments — the trigger criteria must survive *plausible-looking* cases, not just obviously-missing knowledge.
- **The answerability boundary is context-relative:** SQuAD 2.0's questions are unanswerable *from the paragraph*, not globally — mirroring the framework: "necessary" is relative to the current knowledge layer, and a question may become answerable after the KB is consulted.
- **Big gap between 1.1 and 2.0 scores:** answerability detection is hard even for strong systems — set expectations for the lookup-gate's accuracy accordingly.

## 3. Facts

- SQuAD 2.0 = SQuAD 1.1 answerable questions + 53,775 unanswerable questions about the same paragraphs (roughly 1:1 in dev/test splits).
- Unanswerable questions written adversarially by crowdworkers; plausible-answer constraint (same answer type as the paragraph suggests).
- Task: answer when possible, abstain (return "no answer") when the paragraph does not support an answer.
- 86% F1 (SQuAD 1.1) → 66% F1 (SQuAD 2.0) for a then-strong neural system at time of publication.

**Cross-check:** the QA-benchmark instantiation of "answerability without further lookup" (ask 2); complements the ontology-side CQs (M-263..M-265) and the LLM unanswerability work (M-268); aspect of "abstain vs consult" reused by MIGRES M-267's main module.

**M-266** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the benchmark proving abstention/answerability is a measurable, hard, context-relative decision.