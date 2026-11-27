---
name: seo-geo
description: "Generative Engine Optimization (GEO), from Aggarwal et al., KDD 2024. Use when the question is visibility in generative answer engines other than Google Search or Bing/Copilot: which content changes the research found effective, by how much, and where the evidence stops."
---

# GEO — visibility in generative answer engines

**One question:** which content changes improve a page's visibility in a generative engine's
answer, and what is the evidence?

This skill is about **generative engines** — systems that synthesize an answer from multiple
sources and cite them — not about Google Search or Bing/Copilot. Those have their own guidance
(skills 7 and 8).

## What GEO is

**Generative Engine Optimization (GEO)** is a black-box optimization framework for improving a
website's visibility in generative engine responses. Visibility is measured as the share of the
answer's citations and impressions a source receives, not as a rank position.

The research introduced **GEO-bench**, a benchmark of queries across domains with relevant web
sources, and two impression metrics:

- **Position-Adjusted Word Count** — how much of the source's text appears, weighted by position.
- **Subjective Impression** — a judged score covering relevance, influence, uniqueness, position,
  count, click likelihood, and diversity.

## The nine methods the paper evaluated

The paper applies nine content transformations:

1. **Authoritative** — make the prose more persuasive and authoritative.
2. **Statistics Addition** — replace qualitative discussion with quantitative statistics where
   possible.
3. **Keyword Stuffing** — add more query keywords, as classical SEO would.
4. **Cite Sources** — add citations from credible sources.
5. **Quotation Addition** — add quotations from credible sources.
6. **Easy-to-Understand** — simplify the language.
7. **Fluency Optimization** — improve the fluency of the text.
8. **Unique Words** — add unique terms where possible.
9. **Technical Terms** — add technical terms where possible.

Methods 3, 4, and 5 may require additional content; the others mostly change presentation.

## What the results showed

- The **top-performing methods** were **Cite Sources**, **Quotation Addition**, and **Statistics
  Addition**.
- They achieved a **30–40% relative improvement** on Position-Adjusted Word Count and **15–30%** on
  Subjective Impression.
- The paper says these require minimal changes and improve both credibility and richness.
- The efficacy of the methods **varies across domains**, which the authors say calls for
  domain-specific optimization.
- The evaluation used GPT-3.5 and a deployed generative engine (Perplexity); it is a 2023–2024
  result, not a guarantee for any current engine.

## What to do with it

For a page that should be cited by a generative engine:

1. **Add credible citations.** Link to the primary source for a claim, not to a summary of it.
2. **Add relevant quotations.** Attribute them; do not fabricate or paraphrase a quote as a quote.
3. **Add statistics.** Use a real, sourced number. If you do not have one, that is `needs-data`;
   do not invent it.
4. **Improve clarity and fluency.** Simplify the sentence, not the substance.
5. **Use precise terms and unique language** where they are accurate. Do not add jargon for its own
   sake.
6. **Do not keyword-stuff.** The paper includes it as a classical-SEO comparison, not as a
   recommended tactic.
7. **Test per engine and per domain.** The effects are domain-specific; a change that helps one
   topic may not help another.

## What this skill does not decide

- It does not guarantee citation or visibility in any engine.
- It does not cover Google Search or Google's AI features; that is skill 7.
- It does not cover Bing or Copilot; that is skill 8.
- It does not turn the paper's 30–40% into a promised lift. It is a research result on a benchmark,
  not a forecast for this site.
- It does not license manipulating an engine's answers — prompt injection and similar tactics are
  abuse, and Bing's guidelines explicitly prohibit them.

## Source

- Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan, Deshpande. "GEO: Generative Engine
  Optimization." KDD 2024. arXiv:2311.09735 —
  https://arxiv.org/abs/2311.09735
- Full text — https://arxiv.org/html/2311.09735v3
- Checked 2026-11-05. The nine methods, the top-three result, the improvement ranges, the
  domain-specific finding, and the evaluation setup were read from the paper's HTML on that date.
