# Change: footage-perception-materials

Add knowledge-base source materials that address the footage-understanding gaps
(perception of video content) identified in the 27-gap audit. This change is the
architectural record of **which materials address which gaps** — it does not fetch or
store the materials. A later implementation task instructs the Builder to fetch each
material by URL and store it in the knowledge base.

## Status

- **Moment:** gap-filling materials gathering (phase 1). Materials are reviewed and
  wired in one at a time by the architect. Ontology and mental model are **not** built
  yet (phase 2, after all materials are gathered).
- **Gap directive from the user:** do **not** bias the later ontology or mental-model
  agents. Materials are wired in neutrally — each recorded by what it addresses, with no
  strength/quality ranking.
