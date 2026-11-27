---
name: seo-audit-framework
description: "How to run the audit itself — find the major blockers first, review the site against Google's quality and technical guidance, and deliver a prioritised to-do list rather than an essay. Use when planning the audit's order, scope, and deliverable, or when deciding what to prioritise."
---

# The audit framework — how the audit is run

**One question:** in what order should this audit be done, and what should be prioritised?

The method comes from a long-practised manual audit: find anything **major that would stunt
growth** before content marketing or link-building; crawl the site; analyse Search Console and
analytics data; review the site manually against Google's quality and technical guidance; and
deliver a **prioritised to-do list**, not a report to admire.

## The order

1. **Scope and access.** What site, what market, what language, what device, what access exists —
   Search Console, analytics, a staging URL, a CMS? Record what you do not have.
2. **The major blockers.** Look first for anything that would stop the site growing at all: a
   crawl block, a `noindex`, a broken canonical, a site-wide server error, a migration that lost
   URLs, a hacked site, a manual action. Do not start with titles.
3. **Crawl and index.** Use skill 3. Find what Google can and cannot reach, and what it has chosen
   as canonical.
4. **On-page and technical.** Titles, headings, internal links, structured data, redirects,
   sitemaps, JavaScript, mobile, HTTPS, status codes.
5. **Content and quality.** Use skills 4 and 5. Judge the main content, the E-E-A-T evidence, and
   the match between page and query intent.
6. **Page experience.** Use skill 6. Record what can be inferred; mark field metrics `needs-data`.
7. **Surfaces and completeness.** Use skills 7, 8, 9, 11, and 12 where they apply. Check the four
   buckets for anything missed.
8. **Prioritise.** Turn the findings into a list ordered by impact and effort. Keep must-fix,
   should-fix, and worth-doing separate.
9. **Write the plan.** Findings, change list, verification steps, and the data still missing.

## What gets prioritised

- **Must-fix** — blocks eligibility or causes active harm. A crawl block, a `noindex` on pages that
  should rank, a compromised site, a broken canonical on the main template.
- **Should-fix** — a clear loss, but the site still functions. Missing titles across a section,
  duplicate content, a slow template, thin pages in a money area.
- **Worth-doing** — an improvement with no active harm. Better internal linking, richer structured
  data, a clearer author page.

The source is blunt about ROI: if a task has no real ROI for the business, it is not prioritised.
That does not mean invent a number. It means say **why** the task matters and what it is expected to
unlock, and leave the size of the prize as `needs-data` unless it was measured.

## The deliverable

- A **prioritised to-do list**, with each item small enough for a developer or editor to act on.
- Each item says what to change, why, and how to verify it.
- The evidence is attached — the URL, the response, the file, the source rule.
- The list is not an essay. Long prose about "SEO best practice" is not a finding.

## In this version

There is no crawler, no Search Console, and no analytics connection. So:

- read the pages and site files you can fetch;
- use the evidence classes — `observed`, `inferred`, `needs-data`;
- mark every check that needs a crawl, a field metric, a rank position, or a traffic number as
  `needs-data`, and name the tool;
- do not fill the gap with a guess or a benchmark from a blog post.

## What this skill does not decide

- It does not guarantee rankings, traffic, or recovery.
- It does not cover link-building, local SEO, paid search, or analytics setup; those are out of
  this version's scope.
- It does not replace the specific skill for a finding. It orders the work; skills 1–8 and 11–12
  decide the substance.
- It does not turn a qualitative priority into a fabricated ROI number.

## Source

- Hobo — Manual SEO Audit — https://www.hobo-web.co.uk/seo-audit/
- Checked 2026-11-05. The "major issues first" rule, the crawl → Search Console/analytics →
  manual review against the Quality Rater and Webmaster Guidelines sequence, the ROI rule, and the
  prioritised-spreadsheet deliverable were read from the live page on that date. The page's
  category list (entity health, technical SEO, on-page SEO, content quality, user experience) is
  also from that page.
