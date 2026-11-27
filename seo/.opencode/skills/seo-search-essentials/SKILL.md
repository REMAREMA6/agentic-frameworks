---
name: seo-search-essentials
description: "Google Search Essentials — the eligibility gate. Use at the start of every audit to decide whether a page can appear at all: technical requirements, spam policies, and the key best practices. Load it before any content, title, or link advice."
---

# Search Essentials — is the page eligible at all?

**One question:** can this page or site appear in Google Search, or is it excluded before ranking
even begins?

Eligibility is a **gate, not a score**. Google states plainly that meeting every requirement and
best practice still does not guarantee a page will be crawled, indexed, or served. So this skill
can prove **ineligibility**; it cannot prove ranking.

## The three gates

### 1. Technical requirements

Google's own summary of the technical minimum is short:

- **Googlebot must not be blocked** from accessing the page — by `robots.txt`, by the server or
  firewall, or by a login.
- **The page must return HTTP 200** — not a 4xx, a 5xx, or a redirect loop.
- **The page must contain indexable content** — not an empty shell, not content that only appears
  after JavaScript that Google cannot render, and not a page carrying `noindex`.

Check, on the actual URL:

- `robots.txt` — does it disallow the path for Googlebot?
- the `robots` meta tag and the `X-Robots-Tag` header — is `noindex` or `none` present?
- the HTTP status — 200, or a redirect, or an error?
- the canonical — does it point at this URL, or at another one?
- the raw HTML and the rendered page — is the main content present without executing JavaScript?
- the sitemap and internal links — is the URL discoverable at all?

If a page fails this gate, **stop**. A better title, a better paragraph, or more links will not fix
a page Google cannot fetch or index.

### 2. Spam policies

A page or site that violates Google's spam policies is not "unoptimised"; it is a policy problem.
Google may rank it lower or omit it entirely. The policy families on the page are:

cloaking · doorway abuse · expired domain abuse · hacked content · hidden text and link abuse ·
keyword stuffing · link spam · machine-generated traffic · malicious practices · misleading
functionality · scaled content abuse · scraping · site reputation policy · sneaky redirects ·
thin affiliation · user-generated spam · other practices that can lead to demotion or removal,
including legal removals, personal-information removals, policy circumvention, and scam or fraud.

Compare the page against the families you can actually see. Do **not** accuse a site of a policy
violation on a suspicion; record what you observed and mark the rest `needs-data` (for example,
"link profile needs a backlink tool"). Structured data has its own policies as well; a mismatch
between markup and visible content is a separate finding.

### 3. Key best practices

The Essentials page also lists the practices that help a page perform: helpful, reliable,
people-first content; words people actually use; crawlable links; images, video, and structured
data where they fit; and a page experience that works. These are the subject of skills 4, 6, and 2.
They are **not** eligibility gates — do not let a best-practice finding hide a gate failure.

## Method

1. Name the exact URL or URL set being judged.
2. Run gate 1 on each URL: robots, meta robots, status, canonical, renderability, discoverability.
3. If gate 1 passes, scan for gate 2 using only what is visible on the page and in the fetched
   files. Mark anything requiring a tool as `needs-data`.
4. State the verdict: **eligible**, **not eligible**, or **cannot tell** — with the failing gate and
   the evidence for it.
5. Only then move to the rest of the audit.

## What this skill does not decide

- It does not decide ranking, relevance, quality, or what content should exist.
- It does not replace Search Console's URL Inspection or Crawl Stats; if the question is "is this
  URL indexed?", that is `needs-data` until Search Console is available.
- It does not guarantee that an eligible page will be crawled, indexed, or served.

## Source

- Google Search Essentials — https://developers.google.com/search/docs/essentials
- Technical requirements — https://developers.google.com/search/docs/essentials/technical
- Spam policies — https://developers.google.com/search/docs/essentials/spam-policies
- Checked 2026-11-05. The technical page's own summary was read; the spam-policy headings and
  body were read from the live pages on that date.
