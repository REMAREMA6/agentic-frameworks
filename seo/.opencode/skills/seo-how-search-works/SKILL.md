---
name: seo-how-search-works
description: "The crawl → index → serve pipeline. Use to decide where in the pipeline a fault sits, to order an audit, and to stop a later-stage fix being proposed for an earlier-stage failure. Load it with seo-search-essentials at the start of every audit."
---

# How Search works — which stage owns the fault?

**One question:** at which stage of Google Search does this fault live?

Google describes three stages, and not every page makes it through each one:

1. **Crawling** — Google finds URLs, downloads the page, and renders it.
2. **Indexing** — Google analyses the content, decides the canonical, and stores it.
3. **Serving search results** — Google matches the query and returns results.

## Stage 1 — crawling

| Step | What happens | Typical faults |
|---|---|---|
| **URL discovery** | Google finds URLs from known pages, links, or a sitemap. | orphan pages; no internal links; a sitemap that is missing, stale, or unreachable |
| **Crawl** | Googlebot fetches the page. | `robots.txt` disallow; firewall or CDN block; login wall; server errors; network failures; crawl budget wasted on low-value URLs |
| **Render** | Google renders the page with a recent Chrome and runs its JavaScript. | content that only exists after client-side JavaScript; lazy-loaded content that never loads; blocked resources |

A page that fails here never reaches indexing. A content rewrite cannot fix it.

## Stage 2 — indexing

| Step | What happens | Typical faults |
|---|---|---|
| **Analysis** | Google processes the text, title, alt attributes, images, and video. | no indexable content; content hidden behind interaction; malformed or missing metadata |
| **Canonicalisation** | Google groups similar pages, selects the most representative, and treats the others as alternates. | conflicting canonicals; duplicate URLs; parameter variants; pagination handled badly |
| **Storage** | The canonical page and its signals enter the index. | `noindex`; low-quality content; a site design that makes indexing difficult |

Indexing is not guaranteed. A page can be crawled and still not indexed.

## Stage 3 — serving search results

| Step | What happens | Typical faults |
|---|---|---|
| **Query and relevance** | Google matches the query against the index; hundreds of factors, including location, language, and device. | the page is indexed but not relevant to the query; the query is served by a different intent |
| **Features** | The result page changes with the query — local results, images, video, AI features, and so on. | the site is not eligible for the feature it wants |
| **Serving controls** | Robots meta directives can prevent serving even when a page is indexed. | `nosnippet`, `noindex`, or another directive is blocking the display |

Google lists three reasons an indexed page may not appear: the content is irrelevant to the query,
the quality is low, or robots meta rules prevent serving. Those are three different findings, not
one.

## Method

1. Write the fault as a sentence about behaviour: "the product page is not indexed", "the category
   page is indexed but never shown", "the article is not discovered".
2. Place it at **exactly one** stage. If it seems to fit two, split it into two findings.
3. Test the earliest stage first. Crawl → index → serve. Do not propose a title rewrite for a page
   that is blocked, or a content rewrite for a page that is not indexed.
4. Cite the stage in the finding. The stage determines the fix and the verification check.
5. If the stage cannot be determined without Search Console (URL Inspection, Page Indexing, Crawl
   Stats), mark it `needs-data` and name the report.

## What this skill does not decide

- It does not judge content quality, page experience, or what content should exist. It locates the
  fault; skills 4, 5, 6, and 11 judge the thing that failed.
- It does not guarantee that a page will be crawled, indexed, or served, even after a fix.
- It does not replace the exact Google rule for a mechanism; that is skill 2.

## Source

- In-depth guide to how Google Search works —
  https://developers.google.com/search/docs/fundamentals/how-search-works
- Checked 2026-11-05. The three stages, their sub-steps, and the three indexed-but-not-served
  reasons were read from the live page on that date.
