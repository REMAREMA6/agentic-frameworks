# TASK-005 — Testing Task

You are testing a build you did **not** do. The builder implemented change `documentation-framework-memp` (the MemP documentation framework + the Documentation Agent) per `openspec/tasks/TASK-005/task.md`. Your job: verify the framework and agent exist, the mental model was built in the right order, nothing was written outside declared scope, and **no documentation content was produced** — content is explicitly out of scope for this change.

You work from this testing task, the implementation report for TASK-005, and the change artifacts (`openspec/changes/documentation-framework-memp/` — proposal, design, tasks, two specs) for the requirements.

## Context — what this change was supposed to produce

1. **Framework design** in `agentic-frameworks/documentation/`: layers (skeleton / intent / tool), MemP (Build / Retrieve / Update), rules (procedural only, human sign-off, small index, standalone/portable, one engine + per-workspace data), intent-layer readme, tool-layer map.
2. **The framework's own openspec** under `agentic-frameworks/documentation/openspec/` (same layout as the other two framework folders).
3. **MemP knowledge base, then MemP mental model** (KB BEFORE model — iron rule), built by the Mental Model Agent, judge gates passed, Build Report with source lines.
4. **Global Documentation Agent** at `~/.config/opencode/agent/documentation-agent.md`: runs the framework, **mode: all** (one definition usable as a sub-agent and as a primary agent), consults its mental model, never writes without declared scope, proposes updates for sign-off, small index, permission block, mirror copy byte-identical in `agentic-frameworks/.opencode/agent/`.
5. **No documentation content** — the change must complete with zero tool-guides/how-tos written.

## Checks — run each and record pass/fail with evidence

**Check 1 — Framework design exists in `agentic-frameworks/documentation/`.** List the folder; read the design files. They must cover: layers (skeleton / intent / tool), MemP (Build / Retrieve / Update), and the rules (procedural only, human sign-off, small index, standalone/portable, one engine + per-workspace data). Also confirm an intent-layer readme (five intent artifacts; documentation as the procedural door after the 1st failure) and a tool-layer map exist.

**Check 2 — The framework has its own openspec register.** Confirm `agentic-frameworks/documentation/openspec/` exists with the same layout as `agentic-frameworks/software-assurance/openspec/` and `agentic-frameworks/video-editing-methodology-framework/openspec/` (specs/design structure, not an empty dir).

**Check 3 — Procedural only, standalone.** Read the framework files. There must be **no judgment content** (no "how to decide", no quality rules) and **no field-specific wording** — specifically no video-editing terminology appearing in the documentation framework itself. `grep` the documentation folder for terms like "ffmpeg", "remotion", "clip", "render", "video" and confirm zero or only explanatory mentions (e.g., naming what must NOT be inside).

**Check 4 — KB exists, then mental model, in that order.** Find the MemP knowledge base under the documentation intent (`documentation/intent/knowledge-base/`). Find the MemP mental model under `mental-models/memp/` (subject slug `memp` — Decision 9 of the change design). Verify the build order: KB artifacts predate the mental-model build (timestamps, or the Build Report's stated order). Verify the mental model includes the seven artifacts: Source Map, Extraction Log (items carry source lines), Cue/Strategy Model, Decision Model, Judgment Criteria Model, Mental Model, Build Report. Confirm the Build Report records the three judge gates (traceability, cognitive-content, domain-relevance) and any disagreements flagged, not majority-voted.

**Check 5 — Global agent file exists and matches the requirements.** Read `~/.config/opencode/agent/documentation-agent.md`. Its frontmatter must carry **`mode: all`** (one definition usable as a sub-agent and as a primary agent — not `mode: subagent`/`mode: primary`). The body must: run the documentation framework (MemP Build/Retrieve/Update); reference its MemP mental model under `mental-models/memp/` for decisions; declare that it never writes without a declared scope and never touches the mental-model/ontology/case-bank intents; propose updates for sign-off (no auto-edit); carry a small index; carry a permission block that allows writes only within declared scope (`**/…/**` pattern proven in TASK-004) and denies the rest. Confirm the project mirror copy under `agentic-frameworks/.opencode/agent/` is byte-identical (`cmp` or md5, not just `diff` of one line).

**Check 6 — No documentation content was written.** Grep the `documentation/` folder for actual content artifacts (instructions, how-tos, step-by-step guides beyond the framework's own design documents). The only content allowed is the framework design itself (layers, methodology, rules, readmes, tool map) — not tool documentation. Confirm the implementation report explicitly states no content was written, and spot-check the folder to confirm.

**Check 7 — Validation.** Run `openspec validate documentation-framework-memp --strict` from the agentic-frameworks root and `openspec validate --all`. Both must pass. Confirm the builder did not modify the change artifacts' specs in the process (the workspace is NOT a git repo — compare the change artifact mtimes against the implementation report's stated build times, or diff against the change folder listing in the report).

**Check 8 — Nothing else was touched.** The agentic-frameworks workspace is **not a git repo**, so verify by mtimes, not git. Confirm no file under `video-editing-methodology-framework/`, `software-assurance/`, or the gates/validators has an mtime at or after the build's start (the implementation report states the build window). The only allowed new/modified paths: `agentic-frameworks/documentation/`, `agentic-frameworks/mental-models/memp/`, `openspec/tasks/TASK-005/`, the new global agent file, the agentic-frameworks `.opencode/agent/` mirror copy, and the judge-gate artifact files under `.opencode/artifacts/` (the Mental Model Agent's gate machinery writes those — expected, not a violation).

**Check 9 — The agent loads and reports its scope without writing (runtime check).** This is the one thing the builder could **not** verify — both routes were blocked in the builder's session (the `task` tool rejects the unknown agent type, and a nested `opencode run --agent documentation-agent` was refused by the provider; the implementation report records the exact errors). You must attempt it from your session: snapshot the `documentation/` and `mental-models/memp/` folders before, open/spawn the Documentation Agent, ask it the read-only scope questions (who it is, its scope, what it does when asked to write, where its sources are), then snapshot after — the two snapshots must be identical (zero files created or modified). If your environment blocks the attempt the same way, record the **exact error verbatim** and mark the check `UNVERIFIED — runtime blocked` — do not mark it pass on the basis of static inspection alone.

## How you know it passed

- All nine checks pass with concrete evidence.
- Decisive checks: **Check 4** (KB before mental model, mental model complete and gate-passed), **Check 6** (no content written — the scope boundary this change exists to enforce), and **Check 9's runtime behavior** (the agent must have been attempted; if the environment blocked the spawn, the check stays `UNVERIFIED — runtime blocked`, not a pass).
- Any failure to find the mental model, any content written outside declared scope, or any modification of the video-editing framework/gates/validators/software assurance = fail.

## What to write in your report

- For each check: pass/fail and the evidence you actually saw (paths, grep output, diff output, file contents).
- A final verdict: does the completed change match `openspec/changes/documentation-framework-memp/` and the TASK-005 benchmarks B1–B7?
- Anything the builder claimed that you could not verify, stated plainly.