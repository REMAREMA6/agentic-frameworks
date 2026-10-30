#!/usr/bin/env node
// Generates every parity variant from the reference page. Each variant differs from the
// reference in exactly one intended way; the generator refuses to write a variant whose
// anchor text is missing, so a silent drift cannot happen.
//
//   node make-variants.mjs
//
// Output is deterministic: the class map is built from sorted tokens.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (p) => fs.readFileSync(path.join(here, p), "utf8");
const write = (p, s) => fs.writeFileSync(path.join(here, p), s);

const ref = read("reference/cards.html");
const variants = {};

function must(original, changed, name) {
  if (changed === original) throw new Error(`${name}: anchor not found in the reference`);
  return changed;
}

// --- structural: one real node removed -------------------------------------------------------
variants["variants/missing-node.html"] = must(
  ref,
  ref.replace(/[ \t]*<article class="pf-card" data-card="3">[\s\S]*?<\/article>\n/, ""),
  "missing-node",
);

// --- structural: one wrapper added around the grid -------------------------------------------
variants["variants/extra-wrapper.html"] = must(
  ref,
  ref
    .replace(
      '      <section class="pf-grid" aria-label="Cards">',
      '      <div class="pf-wrap">\n      <section class="pf-grid" aria-label="Cards">',
    )
    .replace(
      '      </section>\n\n      <section class="pf-panel"',
      '      </section>\n      </div>\n\n      <section class="pf-panel"',
    ),
  "extra-wrapper",
);

// --- text only: same tags and positions, different words ---------------------------------------
variants["variants/text-change.html"] = must(
  ref,
  ref.replace(
    "The second card, same shape as the first.",
    "The second card, with different words now.",
  ),
  "text-change",
);

// --- value: card 3's padding only -------------------------------------------------------------
variants["variants/third-card.html"] = must(
  ref,
  ref.replace(
    '<article class="pf-card" data-card="3">',
    '<article class="pf-card" data-card="3" style="padding-top: 31px">',
  ),
  "third-card",
);

// --- behavior: the control stays, the hover effect is gone ------------------------------------
// The style element that already exists in the body is extended, so the node count and the
// markup stay identical; only the effective hover values change.
variants["variants/broken-hover.html"] = must(
  ref,
  ref.replace(
    "    .pf-note { letter-spacing: 0.01em; }",
    "    .pf-note { letter-spacing: 0.01em; }\n    .pf-card:hover { transform: none; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06); }",
  ),
  "broken-hover",
);

// --- structural first, value later ------------------------------------------------------------
const twoSource = variants["variants/missing-node.html"];
if (!twoSource) throw new Error("two-diffs needs missing-node");
variants["variants/two-diffs.html"] = must(
  twoSource,
  twoSource.replace(
    '<section class="pf-panel" data-panel="details">',
    '<section class="pf-panel" data-panel="details" style="padding-top: 33px">',
  ),
  "two-diffs",
);

// --- plumbing: two build-only nodes at the end of the body ------------------------------------
variants["variants/nextish.html"] = must(
  ref,
  ref.replace(
    "</body>",
    '  <script src="/_next/static/chunks/app.js" defer></script>\n  <next-route-announcer></next-route-announcer>\n</body>',
  ),
  "nextish",
);

// --- rename only: every class token changed, every computed value identical -------------------
const tokens = new Set();
for (const m of ref.matchAll(/class="([^"]*)"/g)) {
  for (const token of m[1].trim().split(/\s+/)) if (token) tokens.add(token);
}
// Tokens the page script toggles, not present in the served markup.
for (const token of ["pf-grid--hot", "is-open"]) tokens.add(token);

const sorted = [...tokens].sort();
const classMap = new Map(sorted.map((token, i) => [token, `k${i + 1}`]));
const ordered = [...classMap.entries()].sort((a, b) => b[0].length - a[0].length);

const renamePlain = (text) => ordered.reduce((acc, [token, next]) => acc.split(token).join(next), text);
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let renamed = renamePlain(ref);
let css = read("vendor/bootstrap.min.css") + "\n" + read("vendor/fixture.css");
css = css.replace(/^@charset[^;]*;\s*/, "");
for (const [token, next] of ordered) {
  css = css.replace(new RegExp(`\\.${escape(token)}(?![-\\w])`, "g"), `.${next}`);
}
css = css.replace(/<\/style/gi, "<\\/style");
renamed = must(
  renamed,
  renamed.replace(
    '  <link rel="stylesheet" href="/vendor/bootstrap.min.css">\n  <link rel="stylesheet" href="/vendor/fixture.css">',
    `  <style>\n${css}\n  </style>`,
  ),
  "renamed (stylesheet links)",
);
variants["variants/renamed.html"] = renamed;

for (const [file, content] of Object.entries(variants)) write(file, content);
console.log(`wrote ${Object.keys(variants).length} variants from reference/cards.html`);
console.log(`renamed class map: ${sorted.map((t) => `${t}->${classMap.get(t)}`).join(", ")}`);
