# yin-selfaware-unanswerable — "Do Large Language Models Know What They Don't Know?": the SelfAware dataset and the Know-Unknow quadrant for evaluating LLM self-knowledge at the boundary of answerability (answerability criteria — Gap 27)

- **Source:** Yin, Sun, Guo, Wu, Qiu, Huang — "Do Large Language Models Know What They Don't Know?", arXiv:2305.18153 (Findings of ACL 2023). https://arxiv.org/abs/2305.18153 ; https://aclanthology.org/2023.findings-acl.551/
- **Captured from:** Direct fetch of the arXiv abs/PDF and the ACL Anthology PDF (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (Findings of ACL 2023); abstract and dataset verified from primary sources.

**Capture note:** The evaluation side of "does the model know it can't answer?" — with a dataset (SelfAware) and a vocabulary (Know-Unknow quadrant) for measuring it.

---

## 1. What it says (verbatim excerpts)

> "This study aims to evaluate LLMs' self-knowledge by assessing their ability to identify unanswerable or unknowable questions. We introduce an automated methodology to detect uncertainty in the responses of these models, providing a novel measure of their self-knowledge."

> "We further introduce a unique dataset, SelfAware, consisting of unanswerable questions from five diverse categories and their answerable counterparts."

> "Our extensive analysis, involving 20 LLMs including GPT-3, InstructGPT, and LLaMA, discovering an intrinsic capacity for self-knowledge within these models."

> "we demonstrate that in-context learning and instruction tuning can further enhance this self-knowledge. Despite this promising insight, our findings also highlight a considerable gap between the capabilities of these models and human proficiency in recognizing the limits of their knowledge."

## 2. What it teaches

- **Unanswerability is a taxonomy, not a single category:** SelfAware covers five diverse categories of unanswerable questions with answerable counterparts — the framework's "when is a lookup necessary" needs the same category awareness (e.g., "unknowable in principle," "knowledge not in memory," "information not available yet").
- **Self-knowledge is real but bounded:** models have intrinsic capacity to flag their own unknowns, but lag humans — corroborating the general caveat (M-274/M-278) that self-knowledge is a *weak* sole signal.
- **Self-knowledge can be improved** by in-context learning and instruction tuning — a lever for the framework if it wants a stronger "I don't know" signal cheaply.
- **The Know-Unknow quadrant vocabulary** (knows-knows / knows-unknows / unknows-knows / unknows-unknows) gives the design a precise way to talk about which quadrant a lookup decision targets.

## 3. Facts

- SelfAware dataset: unanswerable questions from five diverse categories + answerable counterparts.
- Evaluation: automated methodology detecting uncertainty in model responses as a self-knowledge measure; 20 LLMs tested (GPT-3, InstructGPT, LLaMA family).
- Findings: intrinsic self-knowledge capacity; in-context learning and instruction tuning improve it; still a significant gap to human capability.
- Earlier tests: Srivastava et al. (2022) 23 pairs of answerable/unanswerable MCQs — models barely above random; Yin et al. scale this up.

**Cross-check:** evaluation counterpart to Kadavath M-262 (self-prediction); the bounded-self-knowledge conclusion pairs with M-274 (critique) and M-278 (theory); SelfAware's categories inform the framework's lookup-necessity taxonomy.

**M-268** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: a dataset and quadrant vocabulary for measuring when models know they can't answer.