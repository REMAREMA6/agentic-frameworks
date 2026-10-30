# Parity fixtures

A committed, offline fixture project used by the `runtime-parity` skill's evidence suite. Every
asset is vendored here; no request leaves `127.0.0.1` at run time.

## Serve

```
node serve.mjs .        # picks a free port via browser-attach, prints it, holds it
```

Pages:

- `/reference/cards.html` — Bootstrap, hand-written HTML.
- `/reference/modal.html` — the dialog inline inside `<main>`.
- `/reference/motion.html` — a running animation and a live clock.
- `/build/cards.html` — the same element tree rendered by React, styled with Tailwind.
- `/build/modal.html` — the dialog mounted through a React portal at the end of `<body>`.
- `/build/motion.html` — React + Tailwind, animation kept.

## Variants

All variants are generated from `reference/cards.html` by `node make-variants.mjs` (deterministic;
it refuses an anchor it cannot find).

| File | Intended difference | Proves |
|---|---|---|
| `variants/missing-node.html` | third card removed | first split is named, nothing after it is offered |
| `variants/extra-wrapper.html` | `<div class="pf-wrap">` around the grid | added node is a structural fail with both counts |
| `variants/renamed.html` | every class token renamed; same CSS declarations | class names are never the basis for pairing or comparison |
| `variants/third-card.html` | card 3 `padding-top: 31px` | a single value difference is cited at its path |
| `variants/broken-hover.html` | card hover effect overridden away | a style-only difference fails, control still present |
| `variants/two-diffs.html` | card 3 removed, panel padding changed | the earlier difference is reported first and only |
| `variants/nextish.html` | `script[src^="/_next/"]` + `next-route-announcer` at body end | declared plumbing is set aside, not reported |

`renamed.html` embeds a rewritten copy of Bootstrap + `vendor/fixture.css` inline, so it makes no
CSS request and carries no `class` value from the reference.

`plumbing.md` declares the two build-only entries used by `nextish.html`.
