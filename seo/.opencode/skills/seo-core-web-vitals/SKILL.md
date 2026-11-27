---
name: seo-core-web-vitals
description: "Core Web Vitals and page experience. Use when a finding is about loading speed, responsiveness, or visual stability — LCP, INP, CLS — or when deciding what can be checked statically and what needs field data from Search Console, CrUX, or PageSpeed Insights."
---

# Core Web Vitals — is the page experience good enough?

**One question:** does this page meet the Core Web Vitals thresholds in the field, and if not,
what is the evidence?

## The three metrics

| Metric | Measures | Good threshold |
|---|---|---|
| **Largest Contentful Paint (LCP)** | Loading performance — when the largest visible element is rendered | **2.5 seconds or less** |
| **Interaction to Next Paint (INP)** | Responsiveness — the latency of interactions | **200 milliseconds or less** |
| **Cumulative Layout Shift (CLS)** | Visual stability — unexpected movement of visible content | **0.1 or less** |

The thresholds are assessed at the **75th percentile of real users** — field data, not a single lab
run. A page that passes in a lab and fails in the field is failing.

**Time to First Byte (TTFB)** — around **0.8 seconds** — is a useful diagnostic, but it is **not**
one of the three Core Web Vitals.

## Field data versus lab data

- **Field data** — CrUX, the Search Console Core Web Vitals report, PageSpeed Insights' field
  section. This is what the thresholds are about: real users, real devices, real networks.
- **Lab data** — Lighthouse, PageSpeed Insights' lab section, WebPageTest. Useful for finding the
  cause, not for deciding whether the page passes. A lab score is not the ranking signal.

Do not mix them. Say which one a number came from.

## What can be checked without a measurement tool

You can observe causes on the page and in the fetched HTML/CSS:

- render-blocking stylesheets and scripts in the critical path;
- images without width and height, or oversized images served into small slots;
- the LCP image lazy-loaded, or loaded late by JavaScript;
- web fonts that load without `font-display` and shift the layout;
- ads, embeds, or third-party widgets without reserved space;
- content injected above existing content after load;
- long tasks from large JavaScript bundles (observable as bundle size and script count, not as INP).

These are **inferred** causes. They do not prove the field metric. Say so.

## What needs data

- The actual LCP, INP, and CLS values at p75 — **needs-data**: Search Console Core Web Vitals
  report, CrUX, or PageSpeed Insights field data.
- INP in particular usually needs field data; it is hard to infer from source.
- A before/after comparison — **needs-data**: the same report, after the change has been live long
  enough to accumulate field data.

## Method

1. Name the URL or template being judged.
2. Ask for the field report. If it is not available, mark the metric `needs-data` and name the
   report.
3. If field data exists, record LCP, INP, and CLS at p75, with the date range and the device
   segment.
4. Inspect the page for the observable causes above; record them as `inferred`.
5. Write the finding with the metric, the threshold, the evidence class, and the exact check that
   would confirm the fix.
6. Remember that page experience is **one input among many**. Good Core Web Vitals do not
   guarantee ranking, and poor ones do not by themselves explain a traffic drop.

## What this skill does not decide

- It does not measure anything in this version. Every score is `needs-data` unless the owner
  supplies a report you can read.
- It does not promise that a speed fix will improve rankings or traffic.
- It does not cover accessibility, general UX, or conversion optimisation.
- It does not decide whether a page should exist; a fast page with no purpose is still a page with
  no purpose.

## Source

- Understanding Core Web Vitals and Google search results —
  https://developers.google.com/search/docs/appearance/core-web-vitals
- Page experience — https://developers.google.com/search/docs/appearance/page-experience
- Web Vitals — https://web.dev/articles/vitals
- Checked 2026-11-05. The three metrics and their thresholds were read from the live Google page on
  that date.
