---
name: video-web-fetching
description: "Fetch a blocked web page by attaching to an already-running browser over CDP, in a dedicated window. Use when a page will not load with a normal fetch and the content is genuinely needed."
---

# Web fetching — attach, don't build a browser

A page that refuses a normal fetch is fetched by **attaching to the browser you already have
open** and reading the DOM through the DevTools protocol.

## The rule

**Use the mechanics as they exist. Do not create a browser profile. Do not use the
Playwright-bundled Chromium.** The captures already describe a working method; re-deriving one is
how a fetch turns into a browser-installation project.

**Dedicated-window mode, always.** You attach to a **dedicated window you opened for this
fetch.** Never touch the window the owner is reading in — that window has their state, their
scroll position, and their session, and taking it over is not a fetch.

## The mechanics

Thirteen steps, in order, in the existing capture. The sequence is: attach to the CDP endpoint
on the dedicated window → enable the required domains → navigate → wait for the content to settle
→ extract → close the window you opened → report.

**Run it detached.** The run must survive your session ending; a fetch that dies with the
session leaves no record and no answer.

## Abort conditions

Stop and report rather than pushing:

- the endpoint is not reachable — do not start installing anything
- the page requires a login you do not have
- the content is behind a paywall
- extracting would take the page somewhere destructive

**An abort is a result.** Say what blocked it. A failed fetch that is honestly reported is worth
more than a workaround that quietly did something else.

## Record the usage

Log which page, which method, and whether it worked. The next fetch of the same page should not
re-derive the same dead end.

## Never

- **Never create a browser profile.**
- **Never use the Playwright-bundled Chromium.**
- **Never drive the window the owner is using.**
- **Never install anything to make a fetch work.** If the existing mechanics do not reach it,
  abort and report.
