---
name: seo-bing-webmaster
description: "Bing Webmaster Guidelines, including Copilot and grounding surfaces. Use when the search surface is Bing or Copilot: discovery with IndexNow and sitemaps, canonicalisation, redirects, robots versus noindex, content clarity, entity definition, crawl efficiency, and Bing's abuse list."
---

# Bing Webmaster Guidelines — Bing and Copilot

**One question:** what changes when the search surface is Bing or Copilot?

Bing's guidelines describe how Bing **discovers, crawls, indexes, evaluates, and surfaces** content
across Bing search, Copilot, and grounding API results. The same core crawling, indexing, and
ranking foundation applies; practices that support discovery and clarity also support eligibility
for AI-generated experiences, grounding results, and citations.

## Discovery

Make URLs easy to find:

- **IndexNow** URL submission;
- **XML sitemaps**;
- crawlable **internal links**;
- external links from relevant sites.

Sitemaps should list only canonical URLs, reflect the current structure, remove deleted or
redirected URLs promptly, and include freshness signals such as `lastmod` where applicable. A
sitemap does not guarantee visibility; it improves accuracy and freshness. Accurate `lastmod` values
and HTTP validation headers such as `ETag` help Bing detect changes.

When URLs are added, updated, or removed, notify Bing quickly with IndexNow. Streaming submissions
are preferred to batch: they update faster, reduce server load, and improve indexing accuracy.

## Links and structure

- Every important URL should be reachable through crawlable internal links.
- Use standard `<a href>` links, with relevant anchor text or image `alt` attributes.
- Internal and external links support discovery, authority evaluation, and grounding eligibility.

## Duplicates and moves

- Avoid serving the same content on multiple URLs. Duplicate URLs dilute signals and reduce
  confidence in which URL to select for grounding or citation.
- Consolidate with canonical URLs, parameter controls, and consistent URL structures.
- Use **301** redirects for permanent moves, and **302** only for very short-term changes (less than
  two days). Prefer redirects over canonical tags when a URL has moved.
- When content is permanently removed, return **404**, use Bing's Content Removal tools where
  appropriate, and update deleted or changed URLs via IndexNow.

## Robots and meta directives

- `robots.txt` controls **crawl access**, not indexing.
- Use **NOINDEX** when a URL should not appear in Bing search, Copilot, or grounding API results.
- **DATA-NOSNIPPET** and **NOSNIPPET** prevent Bing from displaying captions and may limit Copilot
  citation quality. Use the `data-snippet` attribute to specify allowed content.
- **NOARCHIVE** prevents content from being used in Copilot responses and grounding results.
- **NOCACHE** limits Copilot to the URL, title, and snippet, reducing citation depth and answer
  quality.

## Content

- Content should fully satisfy user intent, be original and authoritative, and be easy to
  understand without external context.
- Thin, ad-heavy, or affiliate-only URLs may lose ranking eligibility and grounding visibility.
- Images and video should reinforce the primary text, not be the only source of information needed
  to understand the topic.
- Missing, duplicate, or overly short title tags and meta descriptions may reduce indexing
  reliability, ranking, and eligibility for grounding and citations.
- Structured data must accurately reflect the visible content. It may support clearer grounding, but
  does not guarantee visibility or traffic.

## Making content easy to verify

Bing says URLs are more likely to be selected for grounding and citations when the content stands on
its own:

- facts and definitions are explicit;
- key statements do not rely on implied content;
- important information is visible on the URL itself;
- people, organisations, products, and locations are named clearly and consistently;
- each URL focuses on a single primary topic, with title, headings, and content aligned;
- essential information appears near the top, without a long introduction;
- content is accurate and up to date, with freshness signals and IndexNow notifications;
- URLs remain stable over time.

## Crawl efficiency

Bing allocates crawl capacity based on site health, efficiency, signal quality, and crawl value.
Excessive crawl waste, duplication, or low-value URLs can delay indexing and reduce grounding
visibility for important content. Remove duplicates and low-value URLs, canonicalise consistently,
block unnecessary crawl paths with `robots.txt`, and keep the site structure logical.

Measure beyond clicks: impressions, indexing status, and grounding and citation eligibility. A
decline in clicks does not always mean a loss of visibility.

## Abuse — what to avoid

Bing lists practices that reduce ranking eligibility and grounding visibility:

cloaking · link schemes and artificial promotion · duplicate content across multiple URLs ·
scraped or republished content without added value · keyword stuffing and artificially engineered
language · automatically generated content at scale without oversight · affiliate programmes
without sufficient value · malicious behaviour · misleading structured data · prompt injection or
attempts to manipulate language models used by Bing or Copilot.

These may result in reduced ranking, suppressed grounding visibility, or delisting.

## Method

1. Confirm the surface is Bing or Copilot. If it is Google, use skills 1–7.
2. Check discovery: IndexNow, sitemap, internal links, external links.
3. Check duplicates, canonicalisation, redirects, and removals.
4. Check robots and meta directives — especially NOINDEX, NOSNIPPET, NOARCHIVE, NOCACHE where
   Copilot visibility matters.
5. Check content clarity, entity definition, one-topic-per-URL, early information, freshness, and
   structured-data accuracy.
6. Check crawl efficiency and low-value URLs.
7. Measure with impressions, indexing status, and grounding/citation eligibility — not clicks
   alone.

## What this skill does not decide

- It does not guarantee ranking, grounding, or citation.
- It does not cover Google's rules; Google's documentation wins on Google surfaces.
- It does not cover non-Microsoft generative engines; that is skill 12.
- It does not replace Bing Webmaster Tools. The guidelines page is a JavaScript application; verify
  site-specific facts in the tool.

## Source

- Bing Webmaster Guidelines —
  https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- IndexNow — https://www.indexnow.org/
- Checked 2026-11-05. The guidelines page is JavaScript-rendered; its text was read through a
  text-rendering proxy on that date, and the underlying URL is the official one. Re-check the live
  page in Bing Webmaster Tools before relying on a detail that may have changed.
