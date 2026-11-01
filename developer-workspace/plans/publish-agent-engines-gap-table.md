# Gap table — the sixteen agents (task 1 of the publish-agent-engines plan)

Recorded 2026-11-01. Every cell comes from a filesystem listing taken while writing this file — not from
memory, not from a previous survey. Plan: `plans/publish-agent-engines-plan.md`, task 1.

**Reading the table.** *identity source* is where the agent's identity file actually lives today.
*skills* counts directories containing a `SKILL.md`. *mental model* counts files under the model folder.
*git-tracked files* is `git ls-files <kit>` — how much of the kit the repo currently holds.

| # | agent | kit dir | identity source | engine source | skills | mental model | README | data-workspace | git-tracked files |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ontology-manager | ontology | `live-global/agent/ontology-manager.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 3 — `live-global/skills/ontology-build-update`, `live-global/skills/ontology-decision-making`, `live-global/skills/ontology-validation` | `live-global/mental-model` (568 files) | `README.md` | `data-workspace` (1 entries) | 590 |
| 2 | video-editing-agent | video-editing-methodology-framework | `live-global/agent/video-editing-agent.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 16 — `live-global/skills/video-chunk-delegation`, `live-global/skills/video-edit-artifacts`, `live-global/skills/video-edit-validation`, `live-global/skills/video-editing` … | `live-global/mental-model` (8 files) | `README.md` | `data-workspace` (1 entries) | 585 |
| 3 | documentation-agent | documentation | **absent in kit** — live only: `~/.config/opencode/agent/documentation-agent.md` | kit `engine/`: no; live: no | 0 —  | **none** | `README.md` | **none** | 0 |
| 4 | cbr-agent | cbr | `cbr-agent.md` | kit `engine/`: no; live: no | 0 —  | **none** | **none** | **none** | 0 |
| 5 | software-assurance-agent | software-assurance | **absent in kit** — live only: `~/.config/opencode/agent/software-assurance-agent.md` | kit `engine/`: no; live: no | 7 — `.opencode/skills/openspec-apply-change`, `.opencode/skills/openspec-archive-change`, `.opencode/skills/openspec-explore`, `.opencode/skills/openspec-propose` … | **none** | **none** | **none** | 0 |
| 6 | product-management-agent | product-management | `live-global/agent/product-management-agent.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 7 — `live-global/skills/product-management-comprehend`, `live-global/skills/product-management-cut`, `live-global/skills/product-management-evaluate`, `live-global/skills/product-management-identify` … | `live-global/mental-model` (11 files) | `README.md` | `data-workspace` (1 entries) | 0 |
| 7 | openspec-architect | openspec-architect | **absent in kit** — live only: `~/.config/opencode/agent/openspec-architect.md` | kit `engine/`: no; live: no | 1 — `.opencode/skills/architect-boundaries` | **none** | **none** | **none** | 0 |
| 8 | mental-model-agent | mental-model-agent | `.opencode/agent/mental-model-agent.md` | kit `engine/`: no; live: no | 2 — `.opencode/skills/mental-model-gates`, `.opencode/skills/mental-model-refinement` | **none** | **none** | **none** | 0 |
| 9 | decision-agent | decision | `live-global/agent/decision-agent.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 2 — `live-global/skills/decision-brain-precedence`, `live-global/skills/decision-consultation` | **none** | `README.md` | `data-workspace` (1 entries) | 0 |
| 10 | judge-traceability | judge-traceability | `live-global/agent/judge-traceability.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 1 — `live-global/skills/judge-traceability-brain-precedence` | **none** | `README.md` | `data-workspace` (1 entries) | 0 |
| 11 | judge-cognitive-content | judge-cognitive-content | `live-global/agent/judge-cognitive-content.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 1 — `live-global/skills/judge-cognitive-content-brain-precedence` | **none** | `README.md` | `data-workspace` (1 entries) | 0 |
| 12 | judge-domain-relevance | judge-domain-relevance | `live-global/agent/judge-domain-relevance.md` | kit `engine/`: yes — **no `master.mjs`**; live: yes | 1 — `live-global/skills/judge-domain-relevance-brain-precedence` | **none** | `README.md` | `data-workspace` (1 entries) | 0 |
| 13 | content-creator-agent | **no kit dir** | live only: `~/.config/opencode/agent/content-creator-agent.md` | none | none | none | **none** | — | 0 |
| 14 | designer | `designer-kit` (EMPTY) | live only: `~/.config/opencode/agent/designer.md` | none | none | none | **none** | — | 0 |
| 15 | developer-agent | **no kit dir** | live only: `~/.config/opencode/agent/developer-agent.md` | none | none | none | **none** | — | 0 |
| 16 | scraper | **no kit dir** | live only: `~/.config/opencode/agent/scraper-agent.md` | none | none | none | **none** | — | 0 |

**AlphaX Mini — EXCLUDED by owner ruling (2026-10-31): no kit, no engine, no repo; `~/alpha-mini/` not read.**


## What the table says, in one paragraph each

**Seven have a live engine** (ontology-manager, video-editing-agent, product-management-agent,
decision-agent, judge-traceability, judge-cognitive-content, judge-domain-relevance). Each of those kits
has an `engine/` folder that **lacks `lib/master.mjs`** — the file `bin` imports — so the kit copy cannot
run; the live engine at `~/.config/opencode/<f>/` is the one that works. Only two kits are git-tracked at
all (`ontology` 590 files, `video-editing-methodology-framework` 585); the other five are untracked, which
is why `.gitignore`'s claim that four kits were committed is stale.

**Five architecture agents have no build tooling** — documentation-agent, cbr-agent, software-assurance-agent,
openspec-architect, mental-model-agent. Three of them do not even have their identity inside the kit: it
lives only in the live global (`~/.config/opencode/agent/`). cbr has its identity at the kit root and no
README; software-assurance holds 7 skills; mental-model-agent holds 2.

**The four extras have nothing** — Content Creator, Designer, Developer and Scraper exist as identity files
in the live global only. Designer has an empty placeholder (`designer-kit`); the other three have no kit
directory at all. These are the four kits to author in reverse from the live identities.

**Two shapes the granted repair fixes, visible right here:** the mental models sit at `live-global/mental-model/`
while the build looks for `.mental-model/` (agents 1, 6) — and product-management's kit identity is the
stale Oct-2 copy of a live identity rewritten Oct-7 (recorded in the decisions brief, not re-checked here
to avoid touching it twice).

## What this table does NOT claim

- Nothing here says any engine works — that was the separate read-only engine check on 2026-11-01, recorded
  in `briefs/publish-agent-engines-decisions.md`.
- No kit was modified to produce this table.
- `~/alpha-mini/` was not read, per the owner's ruling; AlphaX Mini appears only as the deferred row.
