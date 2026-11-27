---
name: seo-ai-features
description: "Google's guidance for AI Overviews and AI Mode. Use when the question is whether a site needs special optimisation for Google's AI search features. The answer is normal SEO plus snippet eligibility, with no special files or markup. Use it before inventing any AI-specific tactic."
---

# Google AI features — AI Overviews and AI Mode

**One question:** what, if anything, changes for a site that wants to appear in Google's AI
features?

**The short answer: nothing special.** Google states that there are **no additional requirements**
to appear in AI Overviews or AI Mode, and **no special optimisations** are necessary. The best
practices for SEO remain relevant.

## How the features work

- **AI Overviews** give a quick summary of a complicated topic and a jumping-off point to links.
  They are shown only when Google's systems decide they add value beyond classic Search, so they
  often do not trigger.
- **AI Mode** is for queries needing more exploration, reasoning, or comparison. It can take a
  nuanced question that once took several searches and return a comprehensive answer with links.
- Both may use **query fan-out** — issuing multiple related searches across subtopics and sources —
  and may use different models and techniques. The responses and the links therefore vary.

## Eligibility

To be a supporting link in AI Overviews or AI Mode, a page must be:

1. **indexed**, and
2. **eligible to be shown in Google Search with a snippet**,

and it must meet the normal Search technical requirements. There are **no additional technical
requirements**.

Meeting the requirements still does not guarantee crawling, indexing, serving, or inclusion.

## The fundamentals that still apply

- crawling allowed in `robots.txt`, and by any CDN or hosting infrastructure;
- content findable through internal links;
- a good page experience;
- important content available in textual form;
- high-quality images and video supporting the text where applicable;
- structured data that matches the visible text on the page;
- Merchant Center and Business Profile information up to date, where relevant.

**Do not create** new machine-readable files, "AI text files", or special markup for these
features. There is **no special schema.org structured data** to add.

## Measuring

AI features are included in the overall search traffic in Search Console. They are reported in the
**Performance report**, within the **"Web" search type**. Use that, plus conversions and time on
site in analytics, to see what is happening. Google says clicks from AI Overviews are higher
quality — do not turn that into a promised traffic increase.

## Controlling what appears

- **`robots.txt` for Googlebot** is the control for how a site is crawled for Search. AI is built
  into Search; there is no separate Search crawler to block.
- To limit the information shown from pages in Search, use **`nosnippet`**, **`data-nosnippet`**,
  **`max-snippet`**, or **`noindex`**.
- **Google-Extended** is for limiting AI training and grounding in some of Google's **other**
  systems. It is not the control for Google Search or its AI features.
- If preview controls seem not to work: verify the control is visible to Googlebot with URL
  Inspection, allow time for recrawl, and request a recrawl if needed.

## Method

1. Check the page is indexed and snippet-eligible (skill 1).
2. Check the fundamentals above. Most "AI visibility" findings turn out to be ordinary crawl,
   index, content, or structured-data findings.
3. If the owner wants AI-specific tactics, say plainly that Google requires none, and that the
   ordinary work is the work.
4. Measure in Search Console's Web search type; do not invent an "AI traffic" number.
5. If the question is about Bing or Copilot, use skill 8. If it is about non-Google generative
   engines, use skill 12.

## What this skill does not decide

- It does not guarantee inclusion in AI Overviews or AI Mode.
- It does not cover Bing, Copilot, or Microsoft's grounding surfaces — that is skill 8.
- It does not cover non-Google generative engines — that is skill 12.
- It does not justify inventing "AI optimisation" files, markup, or keyword tricks. Google
  explicitly says none are needed.

## Source

- AI features and your website — https://developers.google.com/search/docs/appearance/ai-features
- Optimising for generative AI search (companion) —
  https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Checked 2026-11-05. The eligibility rule, the fundamentals list, the measurement note, and the
  controls were read from the live page on that date.
