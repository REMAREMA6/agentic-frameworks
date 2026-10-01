# Resolved Source Pointers — ontology-manager gate run

**Purpose.** The artifacts carry *section* pointers (`U96 §5.2.2`, `PM §6.2.4`), not line ranges. A judge asked to check a section number against a section number verifies nothing. This table is the resolution: every cited section mapped to a concrete file path and line range, so each judge receives a real pointer.

**Written:** 2026-09-27, by the gate run (P2–P4 phases were not re-run).

## How the PDF ranges were produced

```
pdftotext -layout ontology/intent/knowledge-base/uschold-king/uschold-gruninger-1996-ker.pdf  p96.txt
pdftotext -layout ontology/intent/knowledge-base/mobmas/mobmas-tran-2005-thesis.pdf            pm.txt
```

Both extracted to `gate-evidence/` (originally `/tmp/opencode/mma-gate/`; moved and checksummed — see `gate-evidence/README.md`). `pdftotext` emitted non-fatal "Page additional action object" warnings for thesis pages 2, 20, 184, 362 — the same four the extract's own note records. None of the cited passages sit on those pages. The 1996 paper extracted with no warnings.

The 1996 text layer mis-renders two heading numbers, exactly as the U96 extract's fidelity note records: `§5.1` prints as `5.7`, and `§5.2.1` prints as `5.2.7`. `§5.4` prints as `5.4 Mela-ontology`. True numbers are used below.

## `P96` — Uschold & Grüninger (1996), text layer at `gate-evidence/p96.txt`

Derived from `ontology/intent/knowledge-base/uschold-king/uschold-gruninger-1996-ker.pdf`.

| Cited as | Paper section | Line range | Notes |
|---|---|---|---|
| `P96 §2.4.1` | 2.4.1 What does an ontology look like? | **222–235** | The four-point formality continuum; "Four somewhat arbitrary points" at 225 |
| `P96 §3.3.1 + Fig. 3` | Figure 3, under 3.3 Systems engineering | **455–465** | The `procedure`→`method`→`process` inter-lingua example, at 461–465 |
| `P96 §5.1` | 5.1 Scoping (prints `5.7`) | **723–747** | Brainstorming 724–730; Grouping 732–744 |
| `P96 §5.2` | 5.2 Produce definitions | **749–754** | |
| `P96 §5.2.1` | 5.2.1 Deciding what to do next (prints `5.2.7`) | **757–843** | Meta-ontology deferral 759–765; hard boundary 768–770; Work areas 771–774; Terms/middle-out 775–790; Benefits of middle-out 791–843 |
| `P96 §5.2.2` | 5.2.2 Reaching agreement | **844–901** | Opening + irreducible-ambiguity note 845–851; "Handling ambiguous terms" five steps 852–864; worked example 865–880; Guidelines (six) 881–897; Wording (two layers) 898–901 |
| `P96 §5.3` | 5.3 Review | **902–905** | |
| `P96 §5.4` | 5.4 Meta-ontology (prints `Mela-ontology`) | **907–911** | Five main terms, incl. Relationship, at 908–910 |
| `P96 §6.2` | 6.2 Overview of a formal methodology | **1039–1060** | The six numbered steps, 1049–1056 |
| `P96 §6.3` | 6.3 Motivating scenarios | **1061–1090** | |
| `P96 §6.4` | 6.4 Informal competency questions | **1091–1146** | Two-part adequacy 1093–1098; extension test 1101–1104; every-object rule 1106–1109; stratification/anti-triviality 1111–1113; Fig. 6 structure 1114–1130; "There is no single ontology…" 1133–1140 |
| `P96 §6.5.2` | 6.5.2 Specification of formal terminology | **1157–1169** | The reverse demand test — "intuitively required to answer the question" — at **1163–1165** |
| `P96 §6.6` | 6.6 Formal competency questions | **1171–1206** | |
| `P96 §6.7` | 6.7 Specification of formal axioms | **1208–1244** | Equivalence-ends-comparison and core/extensions |
| `P96 §6.8` | 6.8 Completeness theorems | **1245–…** | Preservation test near the close |

## `PM` — MOBMAS / Tran (2005) thesis, text layer at `gate-evidence/pm.txt`

Derived from `ontology/intent/knowledge-base/mobmas/mobmas-tran-2005-thesis.pdf`. **Path corrected 2026-09-28:** the text layer was moved out of volatile `/tmp/opencode/mma-gate/` to `gate-evidence/pm.txt` (checksummed; `gate-evidence/README.md` maps the old paths). Verdict files written before the move still cite the old path deliberately.

| Cited as | Thesis section | Line range | Notes |
|---|---|---|---|
| `PM §6.2.4` | 6.2.4 Step 4 – Develop Ontology Model | **9406–9760** | see sub-rows below |
| `PM §6.2.4` (model kind) | 6.2.4 | 9407–9410 | "subject to ongoing refinement and verification" |
| `PM §6.2.4` (taxonomy) | 6.2.4 | 9413–9422 | Four types by level of generality |
| `PM §6.2.4` (only Application) | 6.2.4 | 9424–9428 | "only Application ontologies need to be defined and used" |
| `PM §6.2.4` (MAS vs Resource) | 6.2.4 | 9437–9448 | MAS Application; the "concepts and relations … know and share" clause at 9440–9443 |
| `PM §6.2.4` (two Resource cases) | 6.2.4 | 9449–9459 | The two cases the M extract elides |
| `PM §6.2.4` (contingency/holding) | 6.2.4 | 9461–9466 | "only necessary for heterogeneous MASs…" |
| `PM §6.2.4` (structure-not-behaviour) | 6.2.4.2 | **9704–9707** | "ontologies only capture the structure of concepts, not their behaviour" |
| `PM §6.2.4` (three relation kinds) | 6.2.4.2 | **9710–9730** | Specialisation 9712; Aggregation 9714; Composition 9718–9722; Association 9723–9730 |
| `PM §6.2.4` (cardinality) | 6.2.4.2 | **9731–9733** | "cardinality indicators" |
| `PM §6.2.4` (mapping notation) | 6.2.4.2 | **9737–9750** | UML dependency; keywords `equivalent`/`subsumes`/`intersects` |
| `PM §6.2.4` (**OCL constraints**) | 6.2.4.2 | **9754–9756** | "axioms, rules or other assertions that specify constraints on ontological classes, attributes and relationships… modelled by OCL… represented as notes in Ontology Diagrams". **The third of the three things §6.2.4.2 gives the Ontology Model**, alongside concepts and relations. Load-bearing for D5's closure (relations **and constraints** in scope), per plan ruling 42: *"the question of whether constraints should stay barred was answered by the source, and the owner should not have been asked it."* Not present in the `M` extract; cited to the text layer |
| `PM §6.2.5` | 6.2.5 Step 5 – Identify Ontology-Management Role | **9814–9866** | see sub-rows below |
| `PM §6.2.5` (exclusive control) | 6.2.5 | 9815–9819 | |
| `PM §6.2.5` (Potential tasks) | 6.2.5 | 9832–9840 | "**Potential** tasks"; "and/or" on the fourth |
| `PM §6.2.5` (two reasons) | 6.2.5 | 9842–9845 | workload relief; security/authorisation |
| `PM §6.2.5` (layer boundary) | 6.2.5 | 9846–9850 | store vs. manager's higher layer |
| `PM §6.2.5` (inherit & Role Model) | 6.2.5 | 9852–9858 | fine-tune; Role Model still owed the role |
| `PM §6.2.5` (direct access) | 6.2.5 | 9860–9866 | advantage + two drawbacks |
| `PM §6.4.4.3` | 6.4.4.3 Verify Agent Behaviour Model against Ontology Model | **11731–11781** | both-ways 11739–11747; datatype rule 11749–11756; two ordered developer actions 11773–11781 |
| `PM §6.4.4.4` | 6.4.4.4 Verify Agent Behaviour Model against Agent Class Model | **11783–11792** | Belief Conceptualisation holding check |

## The four extracts and the index (already line-addressable)

| Code | File | Section → lines |
|---|---|---|
| `K` | `ontology/intent/knowledge-base/SOURCES.md` | §1 MOBMAS primary source **16–58** (OM quote 27–29; four tasks 31–35; citation table 37–46; §6.4.4.3 drift quote 47–49; "no automated validator" 51; five activities 53; roles-per-project 55; ch. 7.2.3 note 57) · adaptation note **77–79** · §3 U&K half **83–111** · §4 discrepancies **115–206** (D1 121; D2 122; D3 123; D4 124; **D5 125**, its ruling sub-section **133–206**; D6 126) · §5 exclusions **210–224** · §6 1995 gap **227–243** |
| `U96` | `ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md` | §1 four phases / §5 opening **27–42** · §2 Scoping / §5.1 **44–68** · §3 Produce definitions / §5.2 + §5.2.1 **70–81** · §4 formal six steps / §6.2 **83–119** · §5 Motivating scenarios / §6.3 **121–136** · §6 Informal CQs / §6.4 **138–167** · §7 Equivalence & core/extensions / §6.7 **169–180** · §8 Completeness theorems / §6.8 **182–201** |
| `U98` | `ontology/intent/knowledge-base/extracts/uschold-king-moralee-zorgios-1998-enterprise.md` | §1 §1.5 **23–29** · §2 §1.5.1 Scope **31–60** · §3 §1.5.2 Choosing terms **62–90** · §4 §1.5.3 Definitions **92–110** · 1995/1996 provenance note **114–131** |
| `M` | `ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md` | §1 model kind / never finished **25–31** · §2 taxonomy + only-Application **33–47** · §3 MAS vs Resource + relations clause **49–71** · §4 ch.7 mappings & five-of-nine model kinds **73–89** · §5 ch.7 development-as-source + ch.7 item 3 **91–104** · §6 ch.7.2.3 items 14 & 15 **106–123** |

## The `D` collision

**Pointer drift — mechanism noted 2026-09-28.** A change made on 2026-09-28 shifted line numbers, and was reverted the same day. This table is where such movement gets recorded, and the movement still outstanding is small and stated here:

| What moved | From | To | Cause |
|---|---|---|---|
| CD6 | `mental-model.md:24` | **:24** | CD6, "Where do we start, and how do we not pay for it twice?" — **6th demand row** |
| CD10 | `mental-model.md:28` | **:28** | CD10, "How is the definition itself made?" — **10th demand row** |
| `SOURCES.md` §4 | 115–130 | **115–206** | the D5 ruling + linking-rule sub-sections added in §4 (76 lines) |
| `SOURCES.md` §5 | 134–149 | **210–224** | same |
| `SOURCES.md` §6 | 151–162 | **227–243** | same |
| `SOURCES.md` D5 row | 125 | **125** | **unmoved — it was never edited, only the material after it** |

**A slip that predates all of this:** decision **D3 sits at `decision-model.md:31`**, and always
has. Two places — this table and the gate-status bullet at `decision-model.md:8` — cite it as
`40-42`. That was wrong before 2026-09-28 and is corrected here to **`:31-41`**; the `D3` in those
same sentences means **decision** D3, while the `D5` beside it means **discrepancy** D5.

**Verdict files written before any of this still cite the line numbers that were correct when
written, and are left as written.** The one change to this file that survives from 2026-09-28
besides this map is the `gate-evidence/` path correction further up — a stale pointer to volatile
storage, fixed for the reasons given there.

Two ID series share the prefix `D`. **Disambiguate in every verdict.**

- `D1`–`D10` in `decision-model.md` are **decisions** (e.g. decision D3 = "Does this relation belong in the ontology?").
- `D1`–`D6` in `SOURCES.md` §4 are **discrepancies** (e.g. discrepancy D5 = the relations divergence — **still unresolved**).

Write `decision D3` / `discrepancy D5`, or `D#(dec)` / `D#(disc)`. Known ambiguity in the artifacts: `decision-model.md:31-41` (decision D3) cites "D5" meaning **discrepancy** D5.
