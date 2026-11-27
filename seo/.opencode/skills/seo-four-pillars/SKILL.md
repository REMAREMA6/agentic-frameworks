---
name: seo-four-pillars
description: "The four-bucket audit completeness check — technical, on-page, content, off-site. Use after the crawl → index → serve pipeline has located findings, to make sure no part of the surface was missed. It is a checklist, never the order of the audit."
---

# The four pillars — have I covered the whole surface?

**One question:** has the audit looked at every part of the site's search surface, or has it only
looked at the part that was easy to see?

The four buckets:

| Bucket | What it covers |
|---|---|
| **Technical** | Crawling, indexing, HTTP status, robots, canonicalisation, redirects, sitemaps, JavaScript rendering, mobile, HTTPS, errors, site speed infrastructure |
| **On-page** | Titles, headings, body content, internal links, images and alt text, metadata, structured data, URL structure |
| **Content** | Quality, intent match, originality, freshness, E-E-A-T evidence, topical coverage, duplication |
| **Off-site** | Inbound links, brand mentions, reputation, local presence — **observation only in this version** |

## How to use it

Use it **after** skill 3 has placed the findings at a stage. For each item:

- **covered** — a finding exists, with evidence;
- **not covered** — you did not look, or there is nothing to look at;
- **needs-data** — the check requires a tool or dataset you do not have.

Do not let the buckets become the order. The order is crawl → index → serve → rank. The buckets
are a completeness check on the findings, not a second audit.

## Technical checklist

- Is the URL discoverable — sitemap, internal links, no orphan?
- Is Googlebot allowed — `robots.txt`, firewall, CDN, login?
- Does the URL return 200 — no redirect chain, no soft 404?
- Is the page indexable — no `noindex`, no empty shell, content present without JavaScript?
- Is the canonical correct — self-referencing where it should be, no conflicting signals?
- Are duplicate and parameter URLs consolidated?
- Are redirects permanent where they should be, and free of chains and loops?
- Is the sitemap accurate — canonical URLs only, current, no deleted or redirected URLs?
- Does the site work on mobile, and is it served over HTTPS?
- Is there a crawl-waste problem — faceted navigation, infinite spaces, low-value URLs?

## On-page checklist

- Does the title describe the page accurately, without exaggeration?
- Do the headings reflect the page's structure and topic?
- Does the body answer the page's purpose, in the words a reader would use?
- Are internal links crawlable, with useful anchor text?
- Do images have appropriate alt text, dimensions, and formats?
- Is structured data present where the page type supports it, and does it match the visible text?
- Is the URL structure clear and stable?

## Content checklist

- Does the content match the query's intent?
- Is it original, or a rewrite of what already exists?
- Does it show effort, originality, talent/skill, and accuracy?
- Does it carry the Who / How / Why evidence a reader would want?
- Is it current — and is the date honest?
- Is the topic covered in enough depth, or is the site thin across a wide surface?
- Is there duplication or near-duplication across pages?

## Off-site checklist — observation only

- What links point at the site, and do they look earned rather than bought or exchanged?
- Are there brand mentions, reviews, or directory listings that affect trust?
- Is there a local presence — a Business Profile, consistent name/address/phone — where the
  business is local?

**Do not recommend link acquisition.** No source in the twelve covers it, and this agent does not
do it. Record what you observe; leave the acquisition strategy to a later, wider scope.

## What this skill does not decide

- It does not order the audit. The pipeline does that.
- It does not decide priorities. Skill 10 does that.
- It does not turn an unchecked item into a finding. "Not covered" is not "broken".
- It does not cover local SEO, international SEO, paid search, or analytics setup; those are out of
  this version's scope.

## Source

- The four-part grouping — technical, on-page, content, off-site — is the frame the plan attributes
  to Search Engine Land: "Unleashing enterprise SEO superpowers: The 4 pillars for SEO success" —
  https://searchengineland.com/enterprise-seo-pillars-success-429698
- **Verification limit:** the article was behind bot protection and could not be read on
  2026-11-05. The four buckets above are used as a generic completeness checklist, **not** as a
  quotation of that article. Do not attribute a specific claim to Search Engine Land. If a citable
  source is needed, use Google's documentation for the technical, on-page, and content items, and
  treat off-site as observation only.
- Checked 2026-11-05.
