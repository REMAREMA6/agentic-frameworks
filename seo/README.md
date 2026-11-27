# The SEO kit

The materials for the **SEO agent**, held project-scoped so the agent is usable while working in
this folder.

```
.opencode/agent/seo-agent.md      the agent — audits a finished site, plans, then changes only what was approved
.opencode/skills/seo-*/           the twelve skills, one per source
engine/bin/seo.mjs                the engine's program
engine/lib/bake.mjs               bakes the payload from .opencode/
BUILD.md                          how the engine is assembled from this folder
```

## The agent, in one line

A standalone expert used **after** software is finished: it audits the site, finds the real
problems, ranks them, writes a plan, and makes only the changes the owner approved. It is read-only
on the site and writes only inside `seo-audit/`.

## The twelve skills

`seo-search-essentials` · `seo-how-search-works` · `seo-search-docs` · `seo-helpful-content` ·
`seo-quality-rater` · `seo-core-web-vitals` · `seo-ai-features` · `seo-bing-webmaster` ·
`seo-four-pillars` · `seo-audit-framework` · `seo-topical-authority` · `seo-geo`

They load on demand, never all at once. There is no mental model: the skills are the knowledge.

## What this folder is not

Not the engine, not the package, no payload, no `node_modules`, no stamps, no audit outputs, and
not a git repo of its own — it is a folder inside `agentic-frameworks`.
