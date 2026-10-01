# AI safety via debate — verification through adversarial cross-checking

- **Title:** AI safety via debate
- **Author/Site:** Geoffrey Irving, Paul Christiano, Dario Amodei (OpenAI). arXiv:1805.00899 [stat.ML], submitted 2 May 2018 (v2 22 Oct 2018), 24 pages, 6 figures.
- **Source URLs:** https://arxiv.org/abs/1805.00899
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint (widely cited foundational alignment work).

---

## 1. What it says (verbatim excerpts — AI Safety via Debate, arXiv 1805.00899)

Abstract:

> "To make AI systems broadly useful for challenging real-world tasks, we need them to learn complex human goals and preferences. One approach to specifying complex goals asks humans to judge during training which agent behaviors are safe and useful, but this approach can fail if the task is too complicated for a human to directly judge. To help address this concern, we propose training agents via self play on a zero sum debate game. Given a question or proposed action, two agents take turns making short statements up to a limit, then a human judges which of the agents gave the most true, useful information. In an analogy to complexity theory, debate with optimal play can answer any question in PSPACE given polynomial time judges (direct judging answers only NP questions). In practice, whether debate works involves empirical questions about humans and the tasks we want AIs to perform, plus theoretical questions about the meaning of AI alignment. We report results on an initial MNIST experiment where agents compete to convince a sparse classifier, boosting the classifier's accuracy from 59.4% to 88.9% given 6 pixels and from 48.2% to 85.2% given 4 pixels. Finally, we discuss theoretical and practical aspects of the debate model, focusing on potential weaknesses as the model scales up, and we propose future human and computer experiments to test these properties."

## 2. Facts

- Debate game: given a question/proposed action, **two agents take turns making short statements up to a limit**, then a human judges which agent gave the most true, useful information (zero-sum self-play).
- Complexity-theory analogy: debate with optimal play can answer any question in PSPACE with polynomial-time judges; direct judging answers only NP questions.
- MNIST experiment: competing agents boosting a sparse classifier's accuracy 59.4% → 88.9% (6 pixels) and 48.2% → 85.2% (4 pixels).
- Author-identified weaknesses as the model scales: discussion of theoretical and practical limitations, proposed future human + computer experiments.

## 3. What it teaches

- Verification can be **adversarial**: instead of trusting one agent's claim ("I consulted the mental model"), two competing accounts are pitted against each other and a judge picks the more truthful — the liar and the honest agent cross-check each other.
- When a task is too complex for direct judging, **decompose it into a small sub-task a judge can evaluate** — the debate structure breaks a big claim into checkable statements.
- For Gap 28: a consultation gate could run as a debater pattern — ask the agent to defend "the mental model says X" and a second pass to attack/confirm it, with the event evidence judged against both.

**Cross-check note:** theory version in doubly-efficient debate (M-90); the "one model's word vs another's" pattern also appears in LLM-as-a-judge (M-94); weakness discussion connects to self-verification failures (Thread C, M-104..M-112).

---

**M-89** — Gap 28, Thread A research — verification research thread.