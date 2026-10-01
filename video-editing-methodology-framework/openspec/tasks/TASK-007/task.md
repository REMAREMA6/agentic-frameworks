# TASK-007 — Implementation: THE VIDEO EDITING AGENT (opencode custom agent + video-editing skill)

You are the Builder for TASK-007. Build the last build-task of the framework: the opencode
custom **video editing agent** — his identity/definition file and his operative skill. You
write **two markdown files** and tick two task boxes. No code.

## Context — who this agent is

The framework is built. The agent is the product. Per the change's agent spec
(`openspec/changes/video-editing-methodology/specs/agent/video-editing/spec.md`), the
video editing agent:

- is an **opencode custom agent**, invocable by name like any opencode agent, with no
  special tooling or wiring;
- **knows who he is** (the video editing agent) and **which framework he is in** (this
  repo's video editing methodology framework), pointing to the framework manifest first;
- **works through his own in-repo tools** — `tools/probe`, `tools/edit`, `tools/validate`
  — never tools from any consumer project; the tools help him work inside the framework and
  bound him to it; they **never judge his craft**;
- **follows the framework process** — plan → assemble → validate → iterate — and does NOT
  consider an edit finished without passing validation;
- **navigates the intent brain** — mental model first, then ontology, then knowledge base —
  rather than reading every material page; records in the edit plan which brain element
  informed each craft decision;
- **gleans intent, consults tool-skill** — consults the tool-skill layer before technical
  operations so he does not guess at ffmpeg/Remotion syntax;
- **leaves runtime artifacts** — an edit plan and a validation report persisted alongside
  the output, per `framework/artifacts.md`;
- **treats all consumers as external** — his definition contains NO consumer names (none),
  depends on nothing from any consumer project.

Everything this agent needs already exists in this repo and is described in
`methodology/manifest.md` (the front door), `methodology/framework/editing-core.md` (the
process lifecycle), `methodology/framework/validation/` (the mechanical-only edge),
`methodology/intent/` (the brain), `methodology/tool-skill/` (engine how-to), and `tools/`
(probe, edit, validate). Read the manifest and editing-core yourself before writing.

## Deliverables (exactly two files)

### 1. `.opencode/agent/video-editing-agent.md`

An opencode agent definition **file** (this directory does not exist yet — create it).
Required shape:

- YAML frontmatter using ONLY real opencode agent fields: `name, model, variant,
  description, mode, hidden, color, steps, options, permission, disable, temperature,
  top_p` (any unknown field is silently routed into `options` and can break behavior).
  Minimum required fields:
  - `description` — who he is AND when to use him, third person, front-loaded with the
    trigger words a user would say ("video editing", "edit video", "cut/trim/concat",
    "render", "ffmpeg", "remotion").
  - `mode` — `primary` or `all`, so the user can invoke him by name directly (the spec's
    scenario is a user invoking the agent). `subagent` alone is NOT enough.
  - Do NOT hardcode a `model` unless you are certain it exists in the user's provider
    setup — preferring to omit it lets opencode inherit the default (when in doubt, omit).
- The **body is the agent's prompt**. It must state, in plain language:
  1. **Who he is** — the video editing agent, operating inside this repo's video editing
     methodology framework.
  2. **Manifest first** — he reads `methodology/manifest.md` before working.
  3. **The process** — plan → assemble → validate → iterate (per editing-core.md); an edit
     is not finished without a passing `tools/validate`.
  4. **Brain navigation** — mental model first (how an expert reasons), then ontology (the
     map), then knowledge-base material for detail; he does NOT read every page; he
     records in the edit plan which brain element informed each craft decision.
  5. **In-repo tools only** — he uses `tools/probe`, `tools/edit`, `tools/validate` (via
     bash); never consumer tooling; tools never judge craft.
  6. **Tool-skill discipline** — he consults `methodology/tool-skill/` before any technical
     operation, so he does not guess at engine syntax.
  7. **Runtime artifacts** — he persists an edit plan and a validation report alongside the
     output, per `methodology/framework/artifacts.md`.
  8. **Consumers are external** — he serves consumers but depends on nothing from them.
- MUST contain no consumer names (e.g. short-studio, shorts-studio) anywhere.

### 2. `.opencode/skills/video-editing/SKILL.md`

An opencode **skill** (the folder `video-editing/` is new; `SKILL.md` exactly). Required
shape:

- YAML frontmatter:
  - `name: video-editing` (lowercase hyphen-separated, MUST match the folder name,
    ≤64 chars).
  - `description` — what the skill does AND when to trigger it, third person,
    front-loaded with trigger keywords ("video editing", "edit video", "ffmpeg",
    "remotion", "render", "trim", "concat", "overlay", "mux", "resize").
- The **body is the operative knowledge**. It must cover, plainly:
  1. **The process** — plan → assemble → validate → iterate, matching
     `framework/editing-core.md` exactly (nothing is finished without passing validation).
  2. **Brain navigation** — mental model first for reasoning, ontology for locating
     knowledge, knowledge base for detail. It tells the agent WHERE to look, NOT what the
     craft answers are (craft answers live in the intent brain — the skill must not add its
     own craft rules, pacing numbers, or "do X / do Y" editing guidance to the framework).
  3. **Tool-skill lookup discipline** — before technical operations, consult
     `methodology/tool-skill/index.md` then the specific capture (ffmpeg or Remotion), so
     he never guesses at syntax/flags.
  4. **Tool usage workflow** — probe → plan → edit → validate → report: probe the media
     first, write the plan, assemble via `tools/edit`, validate via `tools/validate`, and
     only a PASS marks the edit finished; when validation FAILs, iterate and re-validate.
  5. **Runtime artifact requirements** — an edit plan (what was built; which intent-brain
     elements informed decisions) and a validation report (checks, observed values,
     pass/fail, verdict), persisted alongside the output per `framework/artifacts.md`.
  6. **The boundary framing** — validation is mechanical only; the ontology and mental
     model are never gates; tools never judge craft.
- MUST contain no consumer names (e.g. shorts-studio) anywhere.

## Benchmarks — how you know it worked

Write these as the concrete achievable outcomes:

- **BM1** — After this change, the file `.opencode/agent/video-editing-agent.md` exists,
  has valid frontmatter (`description` + `mode: primary|all`), and its body states his
  identity, his framework, and that he reads the manifest first.
- **BM2** — After this change, the file `.opencode/skills/video-editing/SKILL.md` exists
  with `name: video-editing` matching its folder, and its body covers the process, brain
  navigation, tool-skill discipline, the probe → plan → edit → validate → report workflow,
  and runtime artifact requirements.
- **BM3** — After this change, opencode surfaces the agent and the skill by name: the
  agent file parses as a valid opencode agent (only real frontmatter fields, mode is
  primary or all) and the skill parses (name matches folder) — a user can invoke the agent
  by name with no extra wiring.
- **BM4** — After this change, `grep -ri "shorts"` on both files finds nothing: no
  consumer names anywhere in the agent's definition (he treats consumers as external).
- **BM5** — After this change, every `methodology/...` and `tools/...` path referenced in
  both files resolves to a real file in this repo (a broken path would send the agent to
  nowhere).
- **BM6** — After this change, the content is faithful to the framework: the process in
  the skill matches editing-core.md (plan → assemble → validate → iterate); the brain
  navigation order is mental model → ontology → knowledge base; the validation is
  described as mechanical-only with the brain never a gate and tools never judging craft;
  the agent uses only in-repo tools; consumers are external.
- **BM7** — After this change, an implementation report exists at
  `openspec/tasks/TASK-007/implementation-report.md` naming the files, showing how each
  benchmark was met, and stating anything left undone. (This report file is REQUIRED on
  disk.)

## Constraints (unbreakable)

- **Only two files** are written: the agent file and the SKILL.md. Nothing in
  `methodology/` changes (the framework, brain, and tool-skill layers stay exactly as they
  are). Nothing in `tools/` changes. Nothing in `openspec/` changes except ticking
  task boxes 8.1 and 8.2 in `openspec/changes/video-editing-methodology/tasks.md`.
- **No installs.** No npm/pip installs, no downloads. Both files are static markdown.
  Opening the skill folder adds no dependencies.
- **No consumer names** in either file (see BM4).
- **No new craft rules.** The skill teaches the agent HOW to navigate and operate — it
  never adds craft knowledge to the framework (no pacing numbers, no "always do X").
- **Do not edit the methodology layers** even to "improve" them — that is out of scope.
- Remember the framework repo is not a git repo; you finish when the files and the report
  exist on disk.

## How to verify locally (cheap checks)

- `python3 -c "import yaml,sys; d=yaml.safe_load(open('.opencode/agent/video-editing-agent.md')); print(d)"`
  (frontmatter parses) — same for the skill file.
- `rg -n "shorts" .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md`
  → zero matches.
- `for p in $(rg -o "methodology/[a-z/._-]+" .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md | tr -d ':') ; do test -e "$p" || echo "BROKEN: $p"; done` — quiet means all paths resolve.
- Read `methodology/manifest.md`, `framework/editing-core.md`,
  `framework/validation/invariants.md` so the agent's definition says what the framework
  actually says.

## Done

You finish when both files exist and pass the benchmarks, task boxes 8.1 + 8.2 are ticked
in the change's tasks.md, and the implementation report is written on disk at
`openspec/tasks/TASK-007/implementation-report.md` — do not just print it in chat.

Note for the user: opencode loads agent/skill definitions at startup — after this task is
approved, the user must restart opencode to invoke the agent by name.