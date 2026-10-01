## Context

This repo is the video editing methodology framework and the agent that operates inside it.
The governing idea (from the user): **video editing is not deterministic, unlike OpenSpec.**
So the framework cannot certify a "correct" edit. Instead, the framework *houses the intent*
and the agent *moves around the intent inside the framework* — modeled on putting an LLM
inside an agent: the agent is the framework, the LLM is the intent, and the intent-LLM is
bound by the framework exactly as the LLM is bound by the agent's capabilities. See
proposal.md — Why.

The intent is itself structured, not a flat pile: the user's second governing idea is that
the intent is a **brain** with three parts — the knowledge base (materials as-is), the
**ontology** (a map built from those materials by the user's ontology/orchestrator agent),
and the **mental model** (how an expert reasons on the map, built by the user's mental
model agent). The agent navigates *mental model → ontology → knowledge base*. See
proposal.md — Why.

Three content layers with strictly distinct jobs (user-directed):
- **Group 1 / framework-construction materials:** Gregor & Jones "The Anatomy of a Design
  Theory"; Uschold & King "Towards a Methodology for Building Ontologies"; Beeler
  "Designing Frameworks with Clarity"; Think Insights "Framework vs Methodology";
  HowToFramework "How to Build a Framework: 7 Steps"; OpenSpec repo (working specimen).
  These build THE FRAMEWORK LAYER — how the container is constructed and evaluated.
- **Group 2 / intent materials:** Murch "In the Blink of an Eye" (editing decision
  priorities); Wikipedia "External/Internal rhythm"; Palomar College editing primer
  (continuity, shot-length-to-genre pacing); StudioBinder shot-length/rhythm data;
  EditMentor "Rhythm and Pacing"; DIRECT paper (rule + rejecting validator); plus editing
  technique references (FilmDaft, Miracamp, FilmLifestyle, Wacom) — techniques and when to
  use them. These are THE INTENT LAYER'S KNOWLEDGE BASE — craft knowledge kept as-is. The
  ontology and mental model are DERIVED from these same materials (hand-off to the user's
  two agents).
- **Group 3 / tool-skill materials:** FFmpeg official docs, FFmpeg Wiki, awesome-ffmpeg,
  man ffmpeg / ffmpeg-filters / ffprobe; Remotion official docs, Remotion API reference,
  remotion-dev/remotion repo examples. These are THE TOOL-SKILL LAYER — how to use the
  engines correctly so the agent does not guess.

The agent's tools (probe, edit, validate) are built IN THIS REPO. Their only restriction
is to prevent the agent from working outside the framework — like an LLM cannot act outside
its agent. Tools never judge craft.

## Goals / Non-Goals

**Goals:**
- Build the framework layer (container) from Group 1: purpose & scope, six-part skeleton,
  building-block vocabulary, process, validation, with explicit construction/evaluation.
- House the intent layer as a **brain** from Group 2: the knowledge base as-is (verbatim/
  faithful captures, never rewritten) with an index, the **ontology** map (hand-off to the
  user's ontology/orchestrator agent; traceable to sources; a map, not a rewrite), the
  **mental model** of expert reasoning (hand-off to the user's mental model agent;
  describes reasoning, never commands), and the technique references (FilmDaft, Miracamp,
  FilmLifestyle, Wacom) under their own subfolder.
- House the tool-skill layer from Group 3 as-is plus an index that maps technical tasks to
  the right reference.
- Keep the three layers strictly separated: framework layer has no craft and no syntax;
  intent layer has no "how to edit" and no tool syntax; tool-skill layer has no craft. The
  ontology and mental model live inside the intent layer and never cross layers.
- Build the agent's own tools in this repo: `tools/probe` (media ground truth),
  `tools/edit` (the agent's hands over ffmpeg + Remotion), `tools/validate` (the
  deterministic capability edge). Tools help and bound; they never judge.
- Define the video editing agent as an opencode custom agent (`.opencode/agent/` +
  `.opencode/skills/video-editing/`) that navigates the brain (mental model → ontology →
  knowledge base) and uses the tool-skill lookup discipline.
- Distinguish framework documents (stable, kind 1) from per-edit runtime artifacts (edit
  plan + validation report, kind 2).

**Non-Goals:**
- No consumer integration. shorts-studio and any other consumer are external and never
  referenced.
- No framework-authored craft rules: the framework does not say "edits should be X
  seconds" or "always do Y"; technique/priority knowledge lives in the intent as-is.
- No format specs (no "ranking clip must be 4s" rules).
- Validation does not judge whether an edit is good — only whether it is objectively broken
  and outside the framework.
- The ontology and mental model are NOT enforced — they guide the agent's reasoning; only
  mechanical invariants gate.
- We do NOT author the ontology or mental model ourselves — the user's ontology agent and
  mental model agent produce them; this repo defines the contract, containers, and
  hand-off, and verifies the landing artifacts meet the contract.
- No Remotion/ffmpeg *skills content* authored by us beyond the tool-skill index: the
  technical reference is the housed material itself.

## Decisions

### D1: Repo layout — three layers + brain + agent + tools

```text
methodology/
  manifest.md                 # the framework's own document: purpose & scope, the
                              # container-houses-intent model, the three layers, the
                              # brain (KB + ontology + mental model), how an agent
                              # operates, how the framework was constructed/validated
  framework/                  # LAYER 1: THE CONTAINER (Group 1)
    skeleton.md               # six parts + construction method (Gregor & Jones, Uschold &
                              # King, HowToFramework) + evaluation evidence
    editing-core.md           # vocabulary only: building blocks (shot, beat, sequence)
                              # and the process lifecycle (plan -> assemble -> validate ->
                              # iterate). NO craft rules, NO tool syntax.
    artifacts.md              # templates for runtime artifacts (edit plan, validation
                              # report) — kind 2, filled per edit
    validation/
      invariants.md           # the deterministic edges: mechanical invariants, the
                              # capability-edge model (tools bind like agent capabilities)
      rules.toml              # machine-readable hard invariants (mechanical only)
      README.md               # how validation runs, report format, tool-kind mapping
  intent/                     # LAYER 2: THE BRAIN (Group 2-derived), as-is + derived maps
    index.md                  # brain index: the three parts and how an agent moves through
                              # them (mental model -> ontology -> knowledge base)
    knowledge-base/           # the source materials, AS-IS (verbatim/faithful)
      index.md                # what each material teaches, where to look
      murch-rule-of-six.md
      wikipedia-rhythm.md
      palomar-editing-primer.md
      studiobinder-rhythm.md
      editmentor-rhythm-pacing.md
      direct-paper.md
      techniques/             # editing technique references — what exists + when to use
        index.md              # technique map: technique -> when to use it -> source file
        filmdaft-techniques.md
        miracamp-techniques.md
        filmlifestyle-techniques.md
        wacom-techniques.md
    ontology/                 # THE MAP — derived from knowledge-base, produced by the
                              # user's ontology/orchestrator agent on hand-off
      index.md                # ontology index + source traceability + "derived" label
      concepts.md             # concepts, relations, hierarchy
      relations.md            # relation definitions
      # (files as the ontology agent renders them; contract per D3)
    mental-model/             # EXPERT REASONING — derived from knowledge-base, produced
                              # by the user's mental model agent on hand-off
      index.md                # mental model index + source traceability + "derived" label
      reasoning-patterns.md   # how an expert reasons on the map (priorities, trade-offs)
      # (files as the mental model agent renders them; contract per D4)
  tool-skill/                 # LAYER 3: HOW TO USE THE ENGINES (Group 3), as-is
    index.md                  # task -> reference map: what to consult for which operation
    ffmpeg/
      official-docs.md
      ffmpeg-wiki.md
      awesome-ffmpeg.md
      man-pages.md            # man ffmpeg / man ffmpeg-filters / man ffprobe
    remotion/
      official-docs.md
      api-reference.md
      repo-examples.md        # remotion-dev/remotion example projects
tools/                        # THE AGENT'S OWN TOOLS — built here
  probe/                      # media ground truth (durations, streams, dims, fps) via ffprobe
  edit/                       # the agent's hands: execute edits over ffmpeg + Remotion
  validate/                   # the boundary: read edit plan + media, check rules.toml
                              # invariants, emit pass/fail report. Never judges craft.
.opencode/
  agent/video-editing-agent.md    # the agent's identity + the framework he is in
  skills/video-editing/SKILL.md   # how to operate: process, brain navigation, tool usage,
                                  # tool-skill lookup discipline
openspec/                     # this architecture
```

Rationale: the `framework/` vs `intent/` vs `tool-skill/` split literally encodes the
three layers and prevents blending (the "I distilled the craft myself" failure). Inside
`intent/`, the `knowledge-base/` + `ontology/` + `mental-model/` split encodes the brain
(the "scattered PDFs" failure — knowledge is navigable via the map, yet the raw materials
are untouched). The `tools/` are the agent's capabilities — the seams of the container.

### D2: Framework construction method comes from Group 1
`methodology/framework/skeleton.md` SHALL be built and explicitly evaluated against the
Group 1 materials:
- Gregor & Jones anatomy (purpose & scope; constructs; principles of form and function;
  artifact mutability; testable propositions; justificatory knowledge; expository scope)
  provides the skeleton's anatomy — each part traces to a design-theory component.
- Uschold & King ontology method (clarify purpose; capture concepts; code; integrate;
  evaluate; document) provides the procedure for the building-block vocabulary — and is the
  same method the ontology agent follows to build the intent ontology.
- HowToFramework 7 steps + Beeler's clarity principles govern how documents are shaped.
- OpenSpec is the working specimen of "a framework that houses content and validates it" —
  with the critical adaption: OpenSpec content is machine-validatable (specs), while the
  intent here is NOT, so validation is limited to mechanical edges, never craft.

### D3: The intent layer is a brain — knowledge base as-is, ontology map, mental model
The intent layer SHALL be organized as three parts under `methodology/intent/`:

1. **Knowledge base** (`knowledge-base/`): each Group 2 material and technique reference
   captured as-is (verbatim or faithful, attributed) in its own file, with an index that
   says what each teaches and how to navigate. NEVER rewritten, never summarized into
   rules. This is the raw ground truth of the intent.
2. **Ontology** (`ontology/`): the map of the knowledge base — concepts, relations,
   hierarchy — derived from the knowledge-base materials, following the Uschold & King
   method (clarify purpose; capture concepts; code; integrate; evaluate; document).
   Produced by the user's **ontology/orchestrator agent** on hand-off (task 3.10), NOT
   authored by us. Contract: labeled "derived"; every concept/relation traceable to its
   source material(s); a map that points to the materials, never replaces or commands
   them; no tool syntax; never enforced (validation sees only mechanical invariants).
   Landing shape: `ontology/index.md` + concept/relation files as the agent renders them.
3. **Mental model** (`mental-model/`): how an expert reasons on the map — priorities
   (Murch's Rule of Six: emotion → story → rhythm → eye-trace → 2D plane → 3D space),
   trade-offs, when technique X beats Y — derived from the knowledge-base materials.
   Produced by the user's **mental model agent** on hand-off (task 3.11), NOT authored by
   us. Contract: labeled "derived"; each reasoning pattern traceable to its source
   material(s); describes reasoning and never becomes "do X, do Y" commands; no tool
   syntax; never enforced. Landing shape: `mental-model/index.md` + reasoning-pattern
   files as the agent renders them.

The brain index (`intent/index.md`) explains the whole: mental model (how to reason) →
ontology (the map) → knowledge base (the detail). An agent navigates that order instead of
reading every page. The framework SHALL NOT restate Murch's priorities or StudioBinder's
numbers as its own rules, and SHALL NOT restate them as enforced invariants.

Alternatives considered: (a) a flat `intent/index.md` as the only map — rejected: that IS
the scattered-knowledge failure the user is solving; (b) us writing the ontology/mental
model ourselves — rejected: the user's ontology and mental model agents already exist and
own this; (c) merging ontology into knowledge-base — rejected: the map must be a distinct,
derived artifact so the raw materials stay untouched and the structure is explicit.

### D4: Tool-skill housed as-is, with an index — the "don't guess" layer
Each Group 3 reference gets a file in `tool-skill/` (ffmpeg: official docs, wiki,
awesome-ffmpeg, man pages; remotion: docs, API reference, repo examples) containing the
authoritative technical material. `tool-skill/index.md` maps technical operations (probe,
cut, concat, seeking, encode, Remotion composition/render) to the reference to consult, so
the agent never guesses at syntax or flags. This layer is strictly technical — separate
from craft/methodology entirely.

### D5: Tools are built here: help + bound, never judge
`tools/` SHALL contain three commands, the agent's only way to touch media:
- `tools/probe` — HELPER: reads media via ffprobe and reports durations, streams,
  dimensions, fps. The agent cannot plan accurately without ground truth.
- `tools/edit` — HELPER/CAPABILITY: executes edits over ffmpeg and Remotion (trim, concat,
  overlay, mux, resize, encode, composition/render) per the agent's intent-driven plan.
  Bounded only by what the engines can do — like an LLM bounded by its agent's tools.
- `tools/validate` — BOUNDARY: reads the machine-readable edit plan + the media, checks the
  mechanical invariants from `rules.toml` (duration fits its window; elements inside their
  windows; no gaps; no zero-duration/zero-opacity; assets exist), emits a pass/fail report.
  Rejects only output that has LEFT the framework. Never scores or approves craft.
Rationale: this is the user's core instruction — "tools make sure the agent does not work
outside the framework; inside, the agent works on intent gleaned; the only restriction is
preventing work outside the framework." The brain (ontology/mental model) informs the
agent's planning; the tools never enforce it.

### D6: Validation mechanism — deterministic, pluggable tool kinds
`tools/validate` implements the framework's validation contract: algorithm (gather → probe
→ check structure → check invariants → verdict) — deterministic, machine-runnable. The
invariants it checks are the mechanical set from D5. Tool *kinds* (media prober, structural
checker, static checker) are named in the framework docs; consuming pipelines map them to
their own concrete tooling if they adopt the methodology separately, but the agent here
uses this repo's tools. DIRECT's rejecting validator (31% rejection rate) is the working
precedent: reject-and-fix is normal. The ontology and mental model SHALL NOT be part of the
enforced checks — this is stated in the validation docs so nobody later "promotes" the map
into a gate.

**Schedule vs pixels (Gap 20, decided 2026-09-10):** the invariant `I3 no-gap-without-visual`
is a **schedule-level** check — it proves the edit plan's timing has no hole (no gap ≥ 1
frame with no visual in a beat). It does NOT inspect pixels, so a correctly scheduled frame
that renders black, frozen, or corrupted passes I3 today. Per the gap inventory in the
`raw-footage-shot-discovery` change (items 14-15), Gap 20 is closed by design refinement,
not a new capability: once the output-review capability from Gap 19 (materials
M-167..M-180 — freeze/black-frame/glitch detection) is implemented, it runs as a
**separate, paired pixel-level check against the actual rendered output file**, alongside
I3 which stays unchanged. The pixel check is a sibling of I3 — never folded into it — so
the framework keeps one deterministic check for the plan's schedule and one for the
rendered result. Implementation is an extension of the existing validation logic, gated on
the Gap 19 output-review capability being in place (see `openspec/tasks-registry.md`,
Gap 20 entry).

### D7: Runtime artifact templates record the movement through intent
`methodology/framework/artifacts.md` defines the minimal templates an agent must produce
per edit: an **edit plan** (what was built; which intent-brain elements informed each
decision — mental-model pattern, ontology concept, or knowledge-base material; which
technique was used and why; any sacrifices) and a **validation report** (each check,
observed value, pass/fail, verdict). Per-edit instances live beside the edited output.
This is how "the agent moves around the intent" becomes observable and persistent.

### D8: The agent is an opencode custom agent
`.opencode/agent/video-editing-agent.md` defines the agent per the customize-opencode
conventions: frontmatter (description, mode, model, permissions) + a body (the prompt)
that states who he is, that he operates inside the video editing methodology framework,
that he reads the manifest first, follows the process, navigates the brain (mental model →
ontology → knowledge base — NOT page-by-page), uses only the in-repo `tools/`, and treats
consumers as external. `.opencode/skills/video-editing/SKILL.md` gives the operative
knowledge: the process, how to navigate the brain, the tool-skill lookup discipline, and
the tool usage (probe → plan → edit → validate → report). The skill is loaded when the
agent is invoked for an edit.
Rationale: opencode's built-in agent + skill mechanics make the agent invocable by name
with no special tooling — exactly the user's requirement.

### D9: Engines are the only external dependencies
The only external binaries/dependencies the repo's tools call: ffmpeg (with ffprobe) and
Remotion (npm dependency). Everything else — probe wrapper, edit wrapper, validate,
framework docs, intent brain, tool-skill — lives in this repo. No consumer project is
referenced. The user's ontology and mental model agents are external collaborators: they
produce artifacts INTO this repo on hand-off, they are not dependencies the agent calls.

## Risks / Trade-offs

- [A reader could mistake intent guidance for enforced rules] → Three layers are
  physically separated; rules.toml contains ONLY mechanical invariants; the manifest
  states the enforcement boundary in plain language; the validation docs explicitly forbid
  promoting the ontology/mental model into gates.
- [The ontology could drift into "do X, do Y" rules or become a rewrite] → Contract per
  D3: labeled derived, every concept traceable to a source, map-not-rewrite; task 3.10's
  acceptance checklist verifies this on landing.
- [The mental model could become a rulebook instead of a reasoning guide] → Contract per
  D3: describes how an expert reasons; traceable patterns; never enforced; task 3.11's
  acceptance checklist verifies this on landing.
- [Derived artifacts could silently detach from the knowledge base] → Traceability is part
  of the hand-off contract; coherence check (7.x) re-verifies each concept/pattern still
  has a source link.
- [The construction-method check could become pro-forma] → skeleton.md must attach each
  part to its design-theory component and record concrete evaluation evidence.
- [Tool-skill files could be huge (docs sites / man pages)] → Capture faithfully but
  scoped: the authoritative pages/sections that answer the operations in `tool-skill/
  index.md`; index keeps navigation cheap.
- [The agent might skip the intent and edit by rote] → The process requires planning and
  the edit plan records which brain elements informed decisions; that is checked at the
  end (artifacts review), not by validate (which never judges).
- [Validate only checks mechanical edges, so genuinely bad-but-technically-valid edits pass]
  → Accepted by design: judgment is the agent's job via intent; the framework does not
  certify quality — the DIRECT precedent shows reject-and-fix handles the mechanical class.
- [ffmpeg/Remotion versions drift from captured docs] → Index notes the captured version;
  agent consults live docs/man pages when the local capture is stale.

## Migration Plan

- Create `methodology/` (manifest, `framework/`, `intent/` incl. knowledge-base +
  `ontology/` + `mental-model/` containers, `tool-skill/` incl. ffmpeg + remotion),
  `tools/` (probe, edit, validate), `.opencode/` (agent + skill).
- Capture intent knowledge-base + tool-skill materials as-is from their public sources with
  attribution. Prepare the ontology and mental-model hand-offs (brief + contract +
  acceptance checklists) and land the produced artifacts into `intent/ontology/` and
  `intent/mental-model/` when the user's agents deliver them.
- No existing code/behavior anywhere else changes; nothing to migrate or roll back.

## Open Questions

- None blocking. (Which Remotion composition patterns the `edit` tool will support in the
  first version is an implementation detail for the tasks/Builder, not an architecture
  decision; the engaged engines are ffmpeg + Remotion per the user. The exact file layout
  the ontology/mental-model agents produce is theirs to render within the contract; the
  containers and acceptance checks are defined here.)