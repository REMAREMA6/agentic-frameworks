---
name: seo-search-docs
description: "Google Search documentation as a reference manual. Use when a finding needs the exact Google rule for a mechanism — crawling, indexing, canonicalisation, redirects, JavaScript, titles, snippets, structured data, ecommerce, international, or monitoring. Use it to quote the rule, not to decide strategy."
---

# Search documentation — the exact rule

**One question:** what does Google's own manual say about this exact mechanism?

This is a **reference skill**. It does not decide what to do; it finds the page that does decide
what Google requires, reads it, and quotes it. A finding that cites this skill must carry the exact
URL and, where the page shows one, its last-updated date.

## The manual, by area

| Area | Where to look |
|---|---|
| Eligibility, spam, technical minimums | `/search/docs/essentials` |
| Crawling and indexing — discovery, robots, canonicalisation, redirects, JavaScript, sitemaps, removals, site moves | `/search/docs/crawling-indexing` |
| Ranking and search appearance — titles, snippets, images, video, structured data, page experience, AI features | `/search/docs/appearance` |
| Site-specific guides — ecommerce, international and multilingual, explicit content | `/search/docs/specialty/ecommerce`, `/search/docs/specialty/international` |
| Monitoring and debugging — Search Console, traffic drops, search operators, abuse | `/search/docs/monitor-debug/...` |
| Fundamentals — how Search works, helpful content, SEO starter guide, generative AI guidance | `/search/docs/fundamentals/...` |

Base URL for every path above: `https://developers.google.com`.

## Method

1. State the mechanism in one sentence — "a canonical tag pointing at a different URL", not
   "canonical issues".
2. Find the narrowest page that owns it. Use the table; do not start at the root and read
   everything.
3. Read the page. Quote the rule in the finding, with the URL.
4. If the page gives a condition, keep the condition. "Use a 301 for permanent moves" is not the
   same as "always use a 301".
5. Note the page's last-updated date if it shows one. Google changes its documentation.
6. If the docs do not answer the question, say so. Do not fill the gap from memory, a blog post, or
   a conference talk.

## What this skill does not decide

- It does not decide whether a change is worth making, what content should say, or which finding
  matters most. Those belong to skills 4, 5, 10, and 11.
- It does not treat a community article as Google's rule. Google's documentation wins on Google
  surfaces; if a community source disagrees, cite both and say so.
- It does not cover Bing. That is skill 8.

## Source

- Google Search documentation — https://developers.google.com/search/docs
- Crawling and indexing — https://developers.google.com/search/docs/crawling-indexing
- Ranking and search appearance — https://developers.google.com/search/docs/appearance
- Monitoring and debugging (example entry) —
  https://developers.google.com/search/docs/monitor-debug/search-console-start
- Checked 2026-11-05. The documentation index and the section URLs above were opened on that date.
