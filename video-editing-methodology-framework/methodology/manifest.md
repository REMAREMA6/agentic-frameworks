# Video Editing Methodology Framework — Manifest

This is the framework's own document. If you are an agent or a pipeline that has just been dropped into
this repo, read this file first. It tells you what this framework is, when it does and
does not apply, how it is laid out, and how to operate inside it.

---

## What this framework is

This is a **container**, not an instruction manual.

Video editing is not deterministic. There is no machine-checkable definition of a
"correct" edit the way there is for a spec or a program — nobody can write a rule that
certifies whether an edit is good. So the answer to bad edits is not a thicker rulebook.
The answer is a **framework that houses the intent of video editing** and holds it inside
deterministic, mechanical validation edges.

The framework houses the *intent* — the craft knowledge, the map of that knowledge, and
how an expert reasons on it — and it binds that intent with **mechanical validation
edges** that reject only output that has objectively left the framework. It never judges
whether an edit is good; that judgment belongs to the agent, drawn from the intent it
gleaned.

## The container-houses-intent model

Think of an LLM placed inside an agent:

- **The agent is the framework.**
- **The LLM is the intent.**

The agent (the framework) provides the boundaries, the process, the validation — the
container. The intent is the judgment inside that container. And the intent is bound by
the framework **exactly as the LLM is bound by the agent's capabilities**: the LLM cannot
act outside the capabilities its agent gives it, and the intent cannot act outside the
validation edges the framework gives it.

An agent **moves around the intent inside the framework**. It cannot work outside the
framework — the validation edges prevent it — and within the framework it draws judgment
from the intent rather than from a rulebook.

## The intent is a brain of three parts

The intent is not one flat pile of knowledge. It is a **brain** with three parts, all
housed inside the framework:

- **Knowledge base** — the source materials, kept **as-is** (verbatim/faithful, never
  rewritten): the craft literature, pacing data, and technique references.
- **Ontology** — the **map** of that knowledge (concepts, relations, hierarchy), *derived*
  from the knowledge-base materials by the user's ontology/orchestrator agent.
- **Mental model** — how an *expert reasons* on the map (priorities, trade-offs), *derived*
  from the knowledge-base materials by the user's mental model agent.

An agent navigates the brain **mental model → ontology → knowledge base**: it reasons with
the mental model, locates the relevant knowledge with the ontology, and opens a specific
knowledge-base material only when it needs detail. It does not read every page.

## Scope — when the methodology applies and when it does not

**In scope** — an editing task that can be expressed using the framework's building blocks
(shot, beat, sequence) and completed through the framework's process and validation. When
a task is in scope, an agent operates inside the framework: it follows the process, draws
judgment from the intent brain, and lets the validation edges bound the result.

**Out of scope** — a task that cannot be expressed in the framework's building blocks, or
that the agent judges the methodology does not fit. When a task is out of scope, the agent
declines to force the methodology onto it, or asks for clarification, rather than silently
applying the framework where it does not belong.

## The three layers

Content is organized into three strictly separated layers, each with a distinct job:

1. **The framework layer** — `methodology/framework/` — the *container itself*: the
   skeleton (Principles, Building blocks, Rules, Process, Artifacts, Validation), the
   building-block vocabulary, the process lifecycle, the artifact templates, and the
   mechanical validation edges. It contains **no craft guidance and no tool syntax**.
2. **The intent layer** — `methodology/intent/` — the *brain*: the knowledge base (materials
   as-is), the ontology (the derived map), and the mental model (derived expert reasoning).
   It contains **no "how to edit" commands from the framework** and no tool syntax.
3. **The command layer** — the operational edge: the `video-*` commands
   (`video-probe`, `video-edit`, `video-validate`) that probe media, execute edits, and run
   the deterministic boundary, plus the `video-ffmpeg` and `video-remotion` skills holding
   the engine references. It contains **no craft and no judgment**.

The layers are kept separate on purpose. The framework layer never tells the agent *how to
edit*; craft knowledge lives in the intent layer as-is, and engine mechanics live in the
`video-ffmpeg` and `video-remotion` skills. The ontology and mental model stay inside the
intent layer and never cross into the other layers.

## How an agent operates

To operate inside the framework, an agent:

1. **Reads this manifest** — to know what the framework is, when it applies, and how the
   pieces fit.
2. **Follows the process** — the ordered lifecycle in `framework/skeleton.md` and
   `framework/editing-core.md`: **plan → assemble → validate → iterate**. Nothing is
   finished without passing validation.
3. **Navigates the brain** — `intent/`: mental model first (how to reason), then ontology
   (the map), then the knowledge base (the detail when needed).
4. **Uses the commands** — `video-*`: probes media with `video-probe`, executes edits with
   `video-edit`, and consults the `video-ffmpeg` / `video-remotion` engine references before
   operating the engines, so it does not guess at syntax or flags.
5. **Validates at the edge** — `framework/validation/`: runs the mechanical checks against
   its finished edit via `video-validate`. The only thing that can stop an edit is a
   mechanical invariant; the framework never judges whether the edit is good.

---

## Layout

```text
methodology/
  manifest.md              <- this file (the framework's own document)
  framework/               <- LAYER 1: the container (skeleton, vocabulary, process,
  |                          artifact templates, validation edges). No craft, no syntax.
  intent/                  <- LAYER 2: the brain (knowledge base as-is + ontology + mental
  |                          model). No framework "how to edit" commands, no syntax.
  (commands live in the operational edge, not under methodology/)
```

## Construction and evaluation

This framework was itself built by an explicit method and evaluated against it. The
construction record — which framework-construction materials shaped each part, and how the
result was checked against them — is recorded in `framework/skeleton.md` (Construction
record). The governing observation that shapes the whole design: OpenSpec is an example of
a framework whose content is machine-validatable; the intent here is **not**, so validation
stays mechanical only and never reaches into craft.
