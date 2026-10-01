# TASK-007 Testing Report — THE VIDEO EDITING AGENT (opencode custom agent + video-editing skill)

Verifier: independent (did NOT build this task; the Builder did).
All checks run from the repo root `/home/lordwhitefire/video-editing-methodology-framework`.
The files on disk are the evidence.

---

## C1 — The two deliverables exist in the exact expected places (BM1/BM2 prerequisite) — PASS

- `.opencode/agent/video-editing-agent.md` exists (95 lines). ✓
- `.opencode/skills/video-editing/SKILL.md` exists (101 lines), folder named exactly
  `video-editing`. ✓
- Both are non-trivial (real content, not stubs) — read in full. ✓

→ PASS.

## C2 — Both files are valid opencode definitions (BM3) — PASS

1. **Agent file frontmatter parses** (`yaml.safe_load` on the `---` delimited block):
   `{'description': 'The video editing agent. …', 'mode': 'primary'}`. Keys used are
   **only** real opencode agent fields (`description`, `mode`); no unknown fields.
   `description` present, third-person, who + when. `mode` is `primary` (not subagent-only —
   the user can invoke the agent by name). ✓
2. **Skill file frontmatter parses:** `{'name': 'video-editing', 'description': 'Operate
   inside the video editing methodology framework — …'}`. `name` is lowercase
   hyphen-separated and **matches the folder name** `video-editing`. `description` present,
   what + when. ✓
3. Bodies below both frontmatters are substantive (identity/prompt in the agent; six
   operative sections in the skill). ✓

→ PASS.

## C3 — The agent knows who he is and reads the manifest first (Requirement: identity) — PASS

From the agent body:
- **Identity:** "You are the **video editing agent**, operating inside this repo's **video
  editing methodology framework**." ✓
- **Manifest-first:** dedicated "## Read the manifest first" section — "Before you work on
  any edit, read `methodology/manifest.md`. It is the framework's front door." ✓
- **Consumers external:** "## Consumers are external" — "You serve consumers but depend on
  nothing from them. You never reference a consumer by name … operate identically for any
  consumer." ✓

→ PASS.

## C4 — The agent works through in-repo tools only (Requirement: own tools) — PASS

From the agent body:
- "## Your tools — the in-repo tools, and only those": uses `tools/probe`, `tools/edit`,
  `tools/validate` only for probing, editing, validating. "You **never** use tooling,
  scripts, or configuration from any consumer project." ✓
- "They **never judge your craft**: no tool of yours scores or rejects an edit on craft
  grounds. The only thing that can stop an edit is a mechanical invariant, and only
  `tools/validate` can raise it." ✓

→ PASS.

## C5 — Process and brain navigation are faithful to the framework (BM6) — PASS

Verified against the framework's own docs (`editing-core.md`, `manifest.md`):
1. **Process:** the skill states **plan → assemble → validate → iterate** matching
   `framework/editing-core.md` exactly, and "**Nothing is finished without passing
   validation**" matching editing-core's "Nothing is finished without passing the validate
   stage". The agent file states the same ordered lifecycle. ✓
2. **Brain navigation:** both the skill and the agent state **mental model first
   (reasoning), then ontology (map/locate), then knowledge base (detail when needed)**,
   matching `manifest.md`'s "mental model → ontology → knowledge base … It does not read
   every page." Both explicitly say "do **not** read every page" / "open the specific
   material only when you need detail." ✓
3. **No craft added:** the skill explicitly declares it "does **not** contain craft
   knowledge … Do not add craft rules, pacing numbers, or 'do X / do Y' editing guidance
   here or to the framework." I scanned both files for craft-rule language (`should cut`,
   `always cut`, CRF numbers, default fps, rhythm rules, pacing rules, cut-on-action
   directives): **zero matches** (rg exit 1). The only "do X / do Y" string is the skill's
   own prohibition. The skill teaches where to look, not the answers. ✓

→ PASS.

## C6 — Tool-skill discipline + tool workflow + artifacts (BM6, requirements) — PASS

From the skill body (read in full):
1. **Tool-skill lookup discipline:** "## 3. Tool-skill lookup discipline" — before any
   technical operation consult `methodology/tool-skill/index.md` to find which capture
   answers the task, then read that capture (`methodology/tool-skill/ffmpeg/` or
   `methodology/tool-skill/remotion/`) for exact syntax/flags. "Never guess at ffmpeg/Remotion
   syntax." ✓ (Agent file has the same section.)
2. **Tool usage workflow:** "## 4. Tool usage workflow" — **probe → plan → edit → validate
   → report**, with probe-first ("Never plan from assumptions about the media"), plan in the
   framework vocabulary, assemble via `tools/edit`, validate via `tools/validate` (only
   PASS/exit 0 finishes; FAIL → the report names what/where → iterate and re-validate), and
   persist both artifacts. ✓ (Agent file mirrors it.)
3. **Runtime artifact requirements:** "## 5. Runtime artifact requirements" — edit plan
   (what was built; which intent-brain elements informed each decision, with links;
   technique and why; sacrifices) and validation report (per-check invariant / observed /
   pass-fail / verdict + overall verdict), persisted alongside the output — matching
   `framework/artifacts.md`. "It is not finished without both artifacts and a passing
   validation." ✓
4. **Boundary framing:** "## 6. The boundary framing" — validation is **mechanical only**;
   it never judges whether an edit is good; the ontology and mental model are **never
   gates**; tools **never judge craft**; only a broken mechanical invariant can stop an
   edit, and only `tools/validate` can raise it. Matches `framework/validation/`. ✓

→ PASS.

## C7 — References resolve; no consumer names (BM4/BM5) — PASS

1. **Paths resolve:** extracted every `methodology/…` and `tools/…` path from both files
   (15 unique methodology refs + 3 tool refs) and tested each with `test -e`: **all OK** —
   `manifest.md`, `framework/editing-core.md`, `framework/artifacts.md`,
   `framework/validation/` (+ `rules.toml`), `intent/` and its three containers,
   `tool-skill/` (+ `index.md`, `ffmpeg/`, `remotion/`), and `tools/probe|edit|validate`. ✓
2. **No consumer names:** `rg -ni "shorts"` on both files → **zero matches** (exit 1). ✓

→ PASS.

## C8 — Scope, discipline, report honesty (BM7) — PASS

1. **Scope held:**
   - `methodology/` — `find -newermt '2026-09-07 12:15'` returns **nothing** (all prior
     mtimes preserved). ✓
   - `tools/` — nothing newer than 12:15 (TASK-006-era mtimes intact). ✓
   - `openspec/changes/video-editing-methodology/tasks.md` — boxes **8.1 and 8.2 are
     ticked** `[x]`; no other change visible in the change file (checked the section). ✓
   - `.opencode/` — only the two expected deliverables are newer than 12:15 (the agent file
     and the new `skills/video-editing/SKILL.md`); pre-existing skills untouched;
     `.opencode/node_modules` mtime remains **Sep 6 10:07** (nothing added). ✓
2. **No installs:** this task added two static markdown files; no new node_modules entries,
   no pip, no downloads, no scripts/binaries (nothing else placed in `.opencode/`). ✓
3. **Report honesty:** `openspec/tasks/TASK-007/implementation-report.md` (109 lines)
   names the two files and the two ticked boxes — all confirmed on disk; shows each
   benchmark (BM1–BM7) with actual commands and outputs (yaml parse, `rg` scans, path
   resolution) matching my independent runs in C1–C7; and declares honestly what's left
   undone (opencode restart needed to invoke by name; `model` deliberately omitted; consumer
   projects never referenced/touched). No claim of content the files lack. ✓

→ PASS.

---

## Overall Verdict: **PASS**

All of C1–C8 hold. Both deliverables exist at their exact paths with real, substantive
content; both parse as valid opencode definitions (agent `mode: primary` invocable by name,
skill `name: video-editing` matching its folder); the agent knows who he is, reads the
manifest first, treats consumers as external, and works through the in-repo tools only,
with the mechanical boundary as the sole thing that can stop an edit; the process
(plan → assemble → validate → iterate), brain navigation (mental model → ontology →
knowledge base, not page-by-page), tool-skill lookup discipline, probe → plan → edit →
validate → report workflow, and runtime artifact requirements all match the framework's own
documents (`manifest.md`, `editing-core.md`, `artifacts.md`, `framework/validation/`)
without adding any craft rules; every referenced path resolves and no consumer name appears
anywhere; scope held (only the two deliverables + two ticked boxes changed, nothing
installed); and the implementation report is honest and consistent with everything observed.

**Notes (no impact on verdict):**
- OpenCode loads agent/skill definitions at startup; the user must restart opencode to
  invoke the agent by name (disclosed in the report and in line with the task's own note).
- `model` is deliberately omitted from the agent frontmatter so the agent inherits the
  user's default provider/model — consistent with the task guidance.