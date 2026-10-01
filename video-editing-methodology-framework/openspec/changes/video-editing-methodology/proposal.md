## Why

Video editing is not deterministic. There is no machine-checkable definition of a "correct"
edit the way there is for a spec or a program. So the answer to bad edits is not a rulebook
— it is a framework that houses the *intent* of video editing, the way an LLM is placed
inside an agent: **the agent is the framework, the LLM is the intent.** The intent is bound
by the framework just as the LLM is bound by the agent's capabilities.

This repo IS that framework — and the opencode custom **video editing agent** that operates
inside it, with its own tools built here. No special tooling, no external wiring: when the
user wants to edit, they use the video editing agent. Everything else (shorts-studio, any
consumer project) is external — irrelevant to the agent's identity and to the framework's
content.

The intent itself is not one flat pile of knowledge. The source materials are scattered and
heterogeneous, and the user does not want them touched — but does not want them scattered
either. So the intent is organized as a **brain**: a knowledge base (the materials, as-is),
an **ontology** (a map of that knowledge, built from the same materials by the user's
ontology/orchestrator agent), and a **mental model** (how an expert reasons on the map,
built from the same materials by the user's mental model agent). The agent moves
*mental model → ontology → knowledge base* instead of reading every page.

## What Changes

- Establish this repo as the **video editing methodology framework** with **three strictly
  separated content layers**:

  1. **The framework layer** (container) — built with an explicit design-theory/ontology
     method from the framework-construction materials (Gregor & Jones "The Anatomy of a
     Design Theory"; Uschold & King "Towards a Methodology for Building Ontologies"; Beeler
     "Designing Frameworks with Clarity"; Think Insights "Framework vs Methodology"; "How to
     Build a Framework: 7 Steps"; the OpenSpec repo as working specimen). Contains the
     skeleton (Principles, Building blocks, Rules, Process, Artifacts, Validation), the
     building-block vocabulary, the process lifecycle, and the mechanical validation
     edges. No craft. No tool syntax.

  2. **The intent layer** (the housed intent — the *brain* of the agent) — three parts:
     - **Knowledge base**: source materials kept **as-is**, never rewritten into
       "do X, do Y" commands: Murch "In the Blink of an Eye" (editing decision
       priorities), Wikipedia external/internal rhythm, Palomar editing primer
       (continuity, shot-length-to-genre pacing), StudioBinder shot-length/rhythm data,
       EditMentor "Rhythm and Pacing", the DIRECT paper (rule + rejecting validator), and
       the **editing-technique references** (FilmDaft "Film Editing: Techniques, Cuts &
       Transitions Explained"; Miracamp "Creative & Effective Video Editing Techniques";
       FilmLifestyle editing-techniques category; Wacom "The Best Video Editing
       Techniques") — techniques and *when to use them*, which do not answer "how to
       edit" but teach the available techniques and their use cases.
     - **Ontology**: the map of the knowledge base — concepts, relations, hierarchy —
       derived from the same materials (per Uschold & King ontology method) and produced
       by the user's **ontology/orchestrator agent**. Every concept is traceable to its
       source material. It is a map, not a rewrite.
     - **Mental model**: how an expert reasons on the map — priorities (e.g. Murch's Rule
       of Six), trade-offs, when technique X beats Y — derived from the same materials and
       produced by the user's **mental model agent**. It describes reasoning; it never
       commands edits.
     Together these three form **the intent of video editing** — the brain the agent
     navigates.

  3. **The tool-skill layer** (technical how-to for the engines) — reference material on
     **how to use ffmpeg and Remotion correctly, so the agent does not guess**:
     FFmpeg official docs, FFmpeg Wiki, awesome-ffmpeg, the local man pages
     (man ffmpeg / ffmpeg-filters / ffprobe); Remotion official docs, Remotion API
     reference, and the remotion-dev/remotion repo examples. Pure technical usage —
     separate from the craft/methodology material entirely.

- The framework is **a container, not an instruction manual**. The intent layer's knowledge
  base houses its materials **as-is** (verbatim or faithful captures, never rewritten into
  commands). The ontology and mental model are **derived artifacts**: clearly labeled as
  derived, every concept and reasoning pattern linked back to a source material, never
  converted into enforced rules. The tool-skill layer houses its references **as-is** plus
  an index. An agent **moves around the brain within the framework** — consulting the
  mental model to reason, the ontology to navigate, the knowledge base for detail — and
  uses the tool-skill layer to operate its engines correctly, bound only by the mechanical
  validation edges.

- The agent's own **tools are built in this repo** and serve exactly two jobs: they *help*
  the agent work inside the framework (probe gives ground truth; edit gives the agent hands
  over ffmpeg + Remotion) and they *bound* it to the framework (validate enforces the
  mechanical invariants as the capability edge). **The tools never judge** — judgment of
  the edit belongs to the agent, based on the intent it gleaned.

- Define the **video editing agent** as an opencode custom agent in this repo (agent file +
  a `video-editing` skill): the agent knows who it is, knows the framework it operates
  inside, follows the framework's process, navigates the intent brain (mental model →
  ontology → knowledge base), uses the tool-skill layer to run its engines without
  guessing, and is bound by the validation edge through its tools. It is invocable by name
  like any opencode agent.

- Layout: `methodology/manifest.md`, `methodology/framework/` (the container),
  `methodology/intent/` (knowledge base materials + `ontology/` + `mental-model/`),
  `methodology/tool-skill/` (ffmpeg + Remotion how-to), `tools/` (probe, edit, validate),
  `.opencode/` (agent + skill).

## Capabilities

### New Capabilities
- `methodology/video-editing`: The video editing methodology framework itself — a
  container (built per the design-theory/ontology/framework-building materials) with three
  separated layers: the framework skeleton + mechanical validation edges, the housed
  intent (the brain: knowledge base materials as-is, plus the ontology map and the mental
  model of expert reasoning, derived from the same materials), and the tool-skill layer
  (how to use ffmpeg + Remotion correctly). Any editing agent navigates the brain and moves
  around inside the framework.
- `agent/video-editing`: The opencode custom video editing agent defined in this repo —
  knows who it is and the framework it operates in, works through its own in-repo tools
  (probe, edit, validate), follows the framework's process, navigates the intent brain, and
  is bound by the validation edges. Invocable by name; treats all consumers as external.

### Modified Capabilities
<!-- No existing capability's requirements change in this change (first change in this repo). -->

## Impact

- **Code**: The in-repo tools (`tools/probe`, `tools/edit`, `tools/validate`) are built
  here, wrapping ffmpeg + Remotion (both external engines — the only external binaries the
  tools call). The framework documents and intent/tool-skill libraries are created.
- **Repo layout**: `methodology/` (manifest, `framework/`, `intent/` incl. knowledge base
  materials and `ontology/` + `mental-model/`, `tool-skill/`), `tools/`, `.opencode/`, plus
  this change's OpenSpec artifacts.
- **External systems**: ffmpeg (system binary) and Remotion (npm dependency) as engines;
  public reference sources captured with attribution; the user's ontology/orchestrator and
  mental model agents produce the derived brain artifacts on hand-off (they are external
  collaborators, not consumer dependencies).
- **Behavior**: The video editing agent becomes available as an opencode agent in this
  repo. Consumers such as shorts-studio are external and are not referenced anywhere.