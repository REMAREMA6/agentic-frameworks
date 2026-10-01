# TASK-020 — Testing task: DOMAIN-SPECIFIC PRECEDENCE

You are a **separate tester session**. You did NOT build this work. Your job is
to verify, from the files and evidence, that the change was actually made and
matches the task (read `openspec/tasks/TASK-020/task.md` first, and its
benchmarks B1–B6). Mark each check PASS/FAIL with the evidence you used — the
file, the line, the observed text. Do not rely on the implementation report's
word alone; verify each item yourself.

## The central rule you are testing

The framework must **never hardcode a concrete workspace** — its name, its
path, its brain. The workspace's intent layer is discovered (the workspace
declares it; the framework reads the declaration from the current working
directory), for any workspace. shorts-studio or any other concrete workspace
must not appear in the framework's own artifacts.

## C1 — No hardcoded workspace anywhere in the framework

- Grep the framework's own artifacts for the concrete workspace name and for
  concrete workspace paths:
  - `.opencode/agent/decision-subagent.md`
  - `.opencode/agent/video-editing-agent.md`
  - `.opencode/skills/video-editing/SKILL.md`
  - `openspec/working-procedures/domain-precedence.md`
  - `plugins/decision-gate.ts` (the repo mirror) and
    `~/.config/opencode/plugins/decision-gate.ts` (the loaded copy)
  - `openspec/tasks/TASK-020/task.md` (allowed to name the mechanism and the
    fixture workspace under `/tmp`; the fixture path is not a hardcoded
    consumer workspace)
- The agent files, the skill, the working procedure, and the plugin must have
  **zero** matches. Reading shorts-studio as proof source in the report is
  fine; naming it inside the framework's own artifacts is not.
- **How you'll know it passed if it's true**: the greps come back empty for
  the framework artifacts (except TASK-020's own task/report files and the
  `/tmp/opencode/task020/` proof path).

## C2 — The discovery mechanism exists and is generic

- The working procedure `openspec/working-procedures/domain-precedence.md`
  explains: a workspace declares its own intent layer in a file at its own
  root (`.opencode/domain-brain.json` with workspace-relative paths); the
  agent and the gate find it **from the directory the agent is working in**
  (`process.cwd()` for the gate, the named workspace in the dispatch for the
  sub-agent); absent a declaration the framework brain is the only brain.
- The procedure's "never hardcode" rule is present in plain words.
- `.opencode/agent/decision-subagent.md` says: when a workspace is named in the
  dispatch and that workspace has a declaration, navigate the declared domain
  brain FIRST, then the framework brain as the generic layer.
- **How you'll know it passed if it's true**: you read the files and find
  these statements; the discovery is by declaration + current directory, not by
  a fixed path.

## C3 — Precedence: domain wins on conflict, both cited when they agree

- The working procedure states the precedence rule in plain words: domain
  rules/skills/mental model win over the generic framework mental model on
  conflict; when both say the same, consult both and execute.
- The decision sub-agent's rules say the returned decision document must carry
  domain citations (named + cited) and, when the domain won, state so
  explicitly ("Domain rule X wins over framework pattern Y because …").
- `.opencode/agent/video-editing-agent.md` (the "consulted, not done" block)
  mentions checking whether the current workspace declares its own intent
  layer and that `informed_by` may carry domain citations.
- `.opencode/skills/video-editing/SKILL.md` gets one process-only line about
  domain-first navigation, with no craft content added (compare against the
  committed version with `git diff HEAD -- …`).
- **How you'll know it passed if it's true**: you read the files and find the
  rule, the record-says-so requirement, and the skill diff is wiring only.

## C4 — The PDP resolves domain citations; absent declaration = unchanged

- Inspect `brainResolves` in the **loaded** plugin
  (`~/.config/opencode/plugins/decision-gate.ts`, around lines 126–165): it
  must check, in addition to `FRAMEWORK_ROOT/methodology/intent/`, the current
  working directory's declared domain brain when
  `.opencode/domain-brain.json` exists — same resolution style (file exists or
  the id appears in a `.md` under the declared dir). It must work from
  `process.cwd()`, never a fixed workspace path.
- The repo mirror (`plugins/decision-gate.ts`) must be byte-identical to the
  loaded copy apart from its MIRROR header comment (the header itself is
  allowed to differ; the code must not). Use `diff` to check.
- The executed proof must include a **deterministic gate check**: a node
  script that loads the actual changed logic and asserts (a) with no
  declaration, framework ids resolve and domain ids do not; (b) with the
  fixture declaration present, domain ids resolve too. Run it — it must pass.
  It lives under `/tmp/opencode/task020/`.
- **How you'll know it passed if it's true**: you read the function, the diff
  between the copies shows no code divergence, and the gate-check script runs
  and prints PASS on both assertions.

## C5 — The executed proof is real, not fictional

- Under `/tmp/opencode/task020/` there is a **fixture workspace** containing
  its own `.opencode/domain-brain.json` (paths relative to the fixture root)
  and its own small domain brain (a real mental-model document with real,
  domain-style ids distinct from framework pattern ids).
- The report shows a **real sub-agent dispatch** on the dec-013 observation
  and question with the fixture workspace named; the returned decision
  document (saved under `/tmp/opencode/task020/`) cites the fixture's domain
  elements AND framework elements that agree, and records the precedence
  (domain first; domain wins where it has a rule; both cited where they
  agree). The citations must resolve to real content (spot-check them).
- The proof may read shorts-studio for the observation facts (as in
  TASK-018/019), but the mechanism itself is proven on the fixture, not on a
  hardcoded workspace.
- **How you'll know it passed if it's true**: the files exist, the decision
  document's citations resolve to real fixture content, and the report's
  description matches the files.

## C6 — Scope stayed where the task said

- `git status` shows changes only to the scoped paths: the new working
  procedure, the decision-sub-agent file, `video-editing-agent.md`,
  `SKILL.md`, the repo plugin mirror (`plugins/decision-gate.ts`), the TASK-020
  task/testing/report files, and this task's evidence. The loaded plugin at
  `~/.config/opencode/plugins/decision-gate.ts` changed only in the
  `brainResolves` area described by the task — nothing else in it changed.
- The shorts-studio workspace was not modified by this task (check `git -C
  /home/lordwhitefire/shorts-studio status --short` is empty of this task's
  files, or that no new files appeared there from it — read-only proof work is
  fine, writes are not).
- No spec, ontology, framework mental model, tool, other working procedure,
  judge step, or earlier artifact changed.
- The registry entry `DOMAIN-SPECIFIC PRECEDENCE` in
  `openspec/tasks-registry.md` is still **UNCHECKED** (moment three ticks it —
  this task does not).
- **How you'll know it passed if it's true**: status/diff show only the scoped
  paths, the plugin change is confined to the resolution logic, shorts-studio
  has no new files from this task, and the registry entry has no tick.

## C7 — Plain language

- All new/changed files read like an explanation to a smart newcomer: the
  precedence rule, the discovery mechanism, and the never-hardcode rule are
  stated simply. Framework terms are used correctly (declare / PDP / act /
  evaluate / close; mental model; informed_by; precedence).
- **How you'll know it passed if it's true**: you can read any section aloud
  and paraphrase it without decoding.

## Verdict

- All C1–C7 PASS → the change matches the task; record the verdict and the
  evidence in `openspec/tasks/TASK-020/testing-report.md` and
  `.saa/evidence/TASK-020-testing-evidence.md`.
- Any FAIL → write exactly what failed and where (file + what you observed),
  and mark the task NOT done.
- You do not build or fix anything. You only verify and report.