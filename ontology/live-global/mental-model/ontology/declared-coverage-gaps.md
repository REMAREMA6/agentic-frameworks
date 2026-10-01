# Declared coverage gaps — the Ontology Manager's mental model

Gaps recorded here are **real absences in a built-and-gated artifact**, declared rather than
quietly left. Nothing in this file is model content. Nothing here was admitted by a judge,
and nothing here may be cited as expert cognition.

A gap is written here when the gathered sources do **not** carry enough to support the
demand, so the model cannot honestly contain it. Inventing the missing content would be
worse than the absence: it would put unsourced cognition behind a gate that never weighed it.

---

## DG-1 — Ontology drift / evolution / maintenance over time

**Status:** declared coverage gap. Not repaired. Not invented.
**Declared:** 2026-09-27, during TASK-007 reconciliation (R6).
**Decided by:** the owner. An owner ruling would move this to a repair.

### The gap

The model contains **zero** occurrences of `drift`, and zero synonyms: `evolve`,
`evolution`, `stale`, `staleness`, `obsolete`, `outdated`, `decay`, `version`, `versioning`,
`maintenance`, `change over time` — 0 across all seven model kinds. Ontology maintenance
over time is uncontroversially real expert territory, so a reader should assume this is a
known, declared blind spot and not an oversight.

### What the gathered sources do and do not support

Searched the judged source text in `gate-evidence/` — `p96.txt` (Uschold & Grüninger 1996,
2343 lines) and `pm.txt` (MOBMAS, Tran 2005, 23442 lines).

**What the sources do NOT contain.** Every search for maintenance *as a practice* returned
nothing:

| Search | p96 | pm |
|---|---|---|
| `ontology maintenance` / `ontology evolution` / `ontology lifecycle` | 0 | 0 |
| `ontology re-engineer*` | 0 | 0 |
| `domain change(s)` / `as the domain changes` | 0 | 0 |
| `real world changes` | 0 | 0 |
| `new concepts` | 0 | 0 |
| `requirements evolve` | 0 | 0 |
| `keep up` / `remains valid` | 0 | 0 |
| `long-lived` | 0 | 0 |

There is **no passage anywhere in the gathered material** telling an expert how to keep an
ontology aligned with a domain that moves — no re-evaluation trigger, no obsolete-concept
retirement, no versioning policy, no lifecycle. Nothing supports the demand.

**The near-misses, and why they are not support.**

1. `pm.txt:13244` — *"its architecture must allow the knowledge structures to be maintained
   over time and over unavoidable downtimes."* This is about an **agent architecture
   surviving downtime** — persistence, not ontology maintenance. Different subject. (The
   phrase appears only in `pm.txt`; `p96.txt` has no such passage.)
2. `p96.txt:2061` — *"Different types of modes have evolved to support different modeling
   activities."* "Evolved" used incidentally about the historical development of the method,
   not about ontologies going stale.
3. `pm.txt:5974` — *"New agents may appear while others are made obsolete as the system
   continuously…"* — about agents in a multi-agent system, not ontology concepts.
4. The bulk of `maintenance` in `p96.txt` is **"truth maintenance system"** (lines 2184,
   2212, 2273, 2276, 2290, 2296, 2298) — a named component of the ESD, i.e. a mechanism for
   enforcing axioms. Not ontology upkeep.

**The one genuine passage, and why the model is not wrong to lack the demand.**
`p96.txt:818-820` is the only place a model is said to go stale:

> Stability and spotting commonality are extremely important, as is illustrated in the
> following real examples. Using a bottom-up approach, a major UK aerospace company took
> over two years to produce a soon to be **out of date model**.

Its point in the source is the **cost of the bottom-up method** — slow delivery produces a
model that is already stale — and it sits inside the argument for **stability**. The model
already carries that substance: cognitive demand 5 and judgment criterion **J7 (stability)**
admit it, citing `U96 §5 (§6.3)`. So the source's staleness observation is **already
admitted, as stability**, and is not a missing demand.

**Conclusion.** The boundary is: the sources support *staleness as an argument for
stability* (admitted, as J7) and *reusability* (admitted, as the import/reuse demand). They
do **not** support a maintenance-or-drift demand. There is no admissible repair from these
sources, so none is proposed.

### What would close it

A source that treats ontology maintenance as ongoing practice — when to re-examine an
ontology, how to retire a concept the domain has dropped, how to keep competency questions
in step with requirements. `SOURCES.md` already records an unobtained 1995 quartet paper
as a declared gap; that is a candidate, but it has not been obtained, so nothing may be
claimed from it.

Until such a source is gathered and judged through the normal three-judge gate, this model
does not cover drift, and any caller who needs that judgement must be told so rather than
given an answer this artifact cannot support.
