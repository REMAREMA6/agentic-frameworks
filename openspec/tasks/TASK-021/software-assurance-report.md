# Software Assurance Report — TASK-021 Video Editing Agent

**Run ID:** task-021-assurance-2026-09-30
**Date:** 2026-09-30
**Methodology:** requirements-based-conformance-audit v1.0.0
**Assured by:** Software Assurance Agent (independent of the builder)
**Strategy:** `.saa/strategy/task-021-assurance-test-strategy.md`
**Evidence:** `.saa/evidence/task-021-test-run-record.json` (26 actions, 26 evidence entries, 6 findings)
**Audit:** `.saa/evidence/task-021-methodology-audit.json`

---

## Corrections applied after issue

This report was amended on 2026-09-30 after the owner asked how the "stale" determination was made, then whether F1 and F2 were the only blockers, then restated the intended architecture and the mirror's contract. Re-running and re-measuring surfaced four errors in the report's own work, and one omission that was not an error at all but a missing premise. **Corrections 1–3 are bookkeeping. Correction 4 changed a severity and the verdict. Amendment A changed the shape of the report.**

| # | Error | Correction |
|---|---|---|
| 1 | F1's embedded-Python cell read "global 0 · mirror 4" | That "4" counted the whole command directory, including `video-checkpoint-50.md`, which is current in the live global. At the three tabulated files it is 1 each. The 3 fatal files are unchanged. |
| 2 | F4 was mapped to **R6**; F5 to **R7** | R6 is "the identity names no other agent" and R7 is "the judges and the other agents' skills are gone" — neither covers a file or skill count. F4 traces to no requirement at all; F5 traces to a `task.md` acceptance checkbox, outside the R1–R14 set. |
| 3 | The header cited 25 actions / 25 evidence; the run record held 21 | The four actions covering methodology steps 1, 2, 3 and 6 existed only in the audit payload and were never persisted. They were written to the run record, bringing it to 25/25, matching the audit's type tally exactly. |
| 4 | F3 was rated MEDIUM and the verdict named **two** high-severity blockers | F3 is upgraded to **HIGH**. Six of the nine files the shipped instructions cite are never delivered by `init`, so the defect is a missing dependency, not a path-portability nit — and a relpath fix does not resolve it. The verdict now names three blockers, with F3's independence from F2 qualified by distribution path. |
| **A** | **The report never asked which surface is the source of truth, and therefore described the drift backwards.** It read "the live global was never re-synced from the mirror", which assumes the mirror is the source. | The owner established that the **live global is the working source of truth**, the **live engine** bakes from it, and the **mirror** is materials a recipient uses to rebuild both — deliberately not byte-identical to the live global, because the live global additionally holds the working state. F1's root cause is restated accordingly in *Terminology and the intended architecture* below, and the new **F6** was added because the mirror cannot fulfil that contract. The run record is now 26/26 with 6 findings. |

Corrections 1–3 were bookkeeping. **Correction 4 changed a severity and a verdict.** **Amendment A changed the report's frame**: it added a finding, rewrote the root cause, and corrected the direction of the flow. Two of the three amendments that changed anything were prompted by the owner asking questions, not by the original test pass.

One honesty note on the evidence trail: the methodology audit was **not re-run** after A-23/F6 was added. Its `evidence_summary` was edited by hand to match the run record, and the tool's verbatim output is preserved unmodified alongside it under `evidence_summary_as_audited_08_32`. The only machine-generated evidence total in this run is the one in that preserved block.

The re-verification also added detail the first draft lacked: the nine drifted files are **3 fatal, 4 serious, 2 cosmetic**, and `video-error-escalation` is the only one that differs for a reason unrelated to the deleted tools.

---

## Verdict: NOT READY

The product works well on this machine and installs cleanly into any target project. It is **not ready to use as a spawned agent from the live global, and not ready to hand the mirror to anyone.** Four high-severity issues block release:

1. **F1 — the live global is stale.** It still tells the agent to run tools that no longer exist.
2. **F2 — the mirror cannot be cloned into a working agent.** The engine, the README, and the entire mental model are untracked, so a fresh clone has no agent in it at all.
3. **F3 — six of the nine files the shipped instructions cite are never delivered.** A recipient who runs `vedit init` into their own project gets an agent told to follow and copy files that do not exist for them. On the clone path this is downstream of (2) and resolves with it; on the standalone path it is independent and blocking.
4. **F6 — the mirror cannot build the live global, and its README teaches the inverse of the intended flow.** There is no verb that installs into the live global, no procedure describing it, and the one build instruction present points the reader at the mirror as the source.

**Not all four are the same kind of problem, and the first draft of this report did not say so.** F2 and F3 are packaging defects — the right thing is built, and it is not delivered intact. **F1 and F6 are wiring defects**, and they are the same wiring seen from two ends: the build reads the wrong tree, and the live global is therefore off the pipeline entirely. Neither is fixable by copying files. The substance of TASK-021 — the commands-over-tools conversion, the judge's removal, the model boundary, the idempotent four-part install — is genuinely done and is verified below.

**Answering the owner's two questions directly:**

- **Can the agent be spawned cleanly?** Not from the live global today (F1). From a target project the *commands* are correct, but the agent still cites six files that install does not deliver (F3) — so "cleanly" is true of the mechanism and not of the resulting agent.
- **Can it be shared?** No, on three counts: the mirror is not committed (F2), the shipped instructions point at files the recipient will not have (F3), and the mirror carries no way to rebuild the live global (F6).

---

## Terminology and the intended architecture

The owner supplied this. The first draft of this report did not have it and described the drift backwards as a result.

| Term | Path | Role |
|---|---|---|
| **live global** | `~/.config/opencode/{agent,skills,commands}/` + `.mental-model/video-editing/` | **The working source of truth.** The owner edits here. OpenCode loads the agent from here. |
| **live engine** | `~/.config/opencode/video-editing-agent/` | The `vedit` machine. Bakes `lib/master.mjs` from the live global, then prints that snapshot into target projects. |
| **mirror** | `~/agentic-frameworks/video-editing-methodology-framework/` | **Materials.** What a recipient is given so they can rebuild the live global and live engine themselves. |

```
   LIVE GLOBAL          LIVE ENGINE              TARGET PROJECT
   (edit here)   ──▶    (bakes a snapshot)  ──▶   (a recipient's working copy)
        ▲
        │  update the mirror to match, manually, when asked
        │
      MIRROR  ── not in the runtime path at all ──
```

Two consequences that shape every finding below:

**The live global and the mirror are deliberately not byte-identical.** The live global additionally holds the working state, so it contains more than the mirror. They are compared **by content, not by path**. The mirror is a superset of *material and instructions*, not a byte image of the live global.

**The mirror is expected to be self-describing.** A recipient is meant to build the whole setup from it, so it must carry everything required **including instructions an agent can read and act on** — and nothing may be hidden, because a hidden file is one the recipient cannot see, copy, or know to run. **F6** is the finding that the mirror does not currently meet this bar.

### F1's root cause, restated

The first draft said: *"the global directory was simply never re-synced."* That describes a missed manual step and implies the mirror is the source. Both are wrong.

The build generator does not name the live global. It computes `WORKSPACE = path.join(HERE, "..")` — **one level up from wherever the script sits**:

| Generator sits in | `WORKSPACE` resolves to | Result |
|---|---|---|
| `mirror/program/` | the mirror | works — all four sources exist |
| `live engine` | `~/.config/opencode/` | **fails** — no `.opencode/`, no `mental-models/` |

So the engine bakes from the **mirror**, not the live global. And because `vedit init` prints from the baked snapshot rather than reading the live global, **an edit to the live global changes nothing until the engine is rebuilt.** Nothing anywhere compares the live global against the baked master. That is the drift mechanism: not a forgotten sync, but a **missing wire**. F1 is the symptom on one surface; F6 is the same wiring seen from the other.

## Scope

**Tested:** the three surfaces the agent can load from — the **live global** and **live engine** (`~/.config/opencode/`), target projects created by `vedit init`, and a fresh clone of the **mirror** repository.

**Deliberately NOT tested (owner-directed exclusions):**

| Exclusion | Consequence |
|---|---|
| No video. No media, no frame accuracy, no visual judgement, no probe/edit/validate execution against footage. | `video-probe`, `video-edit`, `video-validate`, and the checkpoint commands were **not executed**. Their existence, wiring, and reachability were checked statically; their runtime behaviour is **unverified**. |
| No audit of the builder's build steps. | Build process is out of scope — **except** where it determines whether the live global and the mirror can be reconciled (F6), which was tested. |
| No mutation of the mirror, the live global, the live engine, or any real user project. | All installs went to throwaway dirs under `/tmp/opencode/saa-task021/`. One generator was executed in an isolated `/tmp` copy specifically so the live `master.mjs` could not be overwritten; its hash was verified unchanged afterwards. |

One no-op write occurred: `node program/build-master.mjs` regenerated `master.mjs` and produced a **byte-identical** file (A-17). No product file was changed by this assurance run.

---

## Methodology Compliance

Deterministic audit result (authoritative, 08:32:34.879Z):

| Metric | Result |
|---|---|
| Applicable methodology steps | 6 |
| Steps completed | **6 / 6** |
| Steps skipped | **0** |
| Unmapped actions | **0** |
| Evidence entries | **25** (13 source-location, 10 tool-output, 2 generated-report) |
| Untested areas | none flagged by the auditor |
| Confirmed findings | **0** |

**No finding in this report is marked confirmed.** `evidence_verify_finding` was run on F1 and F2 with their supporting evidence and returned `state: suspected`, `verified_by_methodology: false` for both. The deterministic verifier accepted the evidence but declined to promote either finding. **F3 was subsequently upgraded from MEDIUM to HIGH and has not been through the verifier at all**, and F3, F4, F5 and F6 were never verifier-run. Per the rule that a suspected finding is not a confirmed finding, **all six findings below are reported as SUSPECTED.** They are strongly evidenced by direct observation, but they have not passed independent verification and should be re-confirmed by a person before being treated as final.

### Auditor and tool defects encountered (recorded, not worked around silently)

| Tool | Defect | How it was handled |
|---|---|---|
| `ask_uncertainty_detect` | Crashes with `candidates.map is not a function` on every call. | Cannot be used. Falls back to the built-in `question` tool per owner instruction. |
| `evidence_audit_run` | Sensitive to exact payload shape. Rejected several otherwise-valid payloads. | Recovered the correct schema from `.saa/evidence/task-005-test-run-record.json`. Five invocations were made; **four were discarded as malformed by my own payloads** and the one valid result is retained. Full disclosure in the `_note` field of `task-021-methodology-audit.json`. No clean result was fabricated. |
| `evidence_compliance_report` | Renders step names as `undefined: undefined` and collapses the tool-to-step map. | Output is degraded and **not relied upon**. The compliance summary in this section is taken from the deterministic audit JSON, which is intact. |
| `evidence_verify_finding` | Did not promote F1/F2 to confirmed despite strong evidence. | Honoured. Findings reported as suspected. |

---

## Requirements Traceability (R1–R14)

Requirement text is quoted verbatim from the approved strategy.

| # | Requirement (abridged) | Result | Evidence |
|---|---|---|---|
| R1 | `init` into a brand-new empty folder writes all four v9 §1 parts and nothing else | **PASS** | A-01, A-02 |
| R2 | A second `init`/`update` at the same version changes nothing | **PASS** | A-04 |
| R3 | No tool belongs to this agent; `edit`/`probe`/`validate`/`scope_check`/checkpoint exist as commands; nothing a skill instructs depends on a tool | **FAIL** | A-07, A-16, **F1** |
| R4 | No declaration check anywhere; no step between declaring and working | **PASS** (static) | A-06, A-18 |
| R5 | Every path cited by a shipped instruction file resolves | **FAIL** | A-12, **F3** |
| R6 | The identity names no other agent | **PASS** | A-08 |
| R7 | The three judges and the other agents' skills are gone from this workspace | **PASS** | A-09, A-06 |
| R8 | A README exists and is accurate enough to install from unaided | **FAIL** | A-21, **F2** |
| R9 | The global engine is good | **FAIL** | A-16, **F1** |
| R10 | The target-project engine is shareable — any target project works | **PASS** (check-limited) | A-15, see caveat |
| R11 | The repo alone is sufficient for a new user to set the agent up live | **FAIL** | A-13, A-14, **F2** |
| R12 | The mental model installs unchanged; the agent is not wired to read its own model | **PASS** | A-10, A-11 |
| R13 | The deletion sweep is clean and leftovers are accounted for | **PARTIAL** | A-06, **F1** |
| R14 | Every command is reachable from a skill (no orphan command) | **PASS** | A-05 |

> **R10 caveat — do not read this PASS as "the target install is complete."** R10's specified check is *shape* consistency: three structurally different clean target directories all yield the same layout. That check passed, and it genuinely passed. But the check compares layouts to each other, not the layout's contents against the files the skills cite. F3 shows the layout is uniform **and** uniformly missing six cited files. A shape-consistency check cannot detect a missing dependency, so the PASS is real but narrow. The same limitation applies to R1, whose check is an inventory of the four parts: all four are present (`skills`, `commands`, hidden `.mental-model/video-editing/`, empty `edits/`), which is what R1 asks.

**Tally: 8 PASS · 5 FAIL · 1 PARTIAL**

R3, R9 and R13 share a single root cause (F1). Fixing F1 turns all three green.

**Notes on individual results:**

- **R4 is static-only.** `declaration_check` is absent from both `decision-gate.ts` copies and from all instruction text, and `scope_check` is the sole registered tool. Confirming the absence in a *live* session requires an OpenCode session reload, which was not performed. Treat as strongly-supported but not runtime-proven.
- **R10 passes on shape but not on content.** Five structurally different target directories (plain, deep-nested, spaces, dotted-name, Unicode) all produced byte-identical installs. However the installed content itself contains the non-portable paths in F3, so "installs anywhere" is true while "works for the recipient" is not.
- **R13 is partial.** The sweep for the five deleted skills/agents is clean everywhere. The sweep for the deleted *tools* is not: 8 global files still reference them. Same root cause as F1.

---

## Findings

All findings are **SUSPECTED**, not confirmed. See the verification note above.

### F1 — The live global's skills and commands are stale and still point at the deleted tools
**Severity: HIGH** · Requirement: R3, R9, R13 · Confidence: high · Action: A-16-mirror-vs-global

The **live global** that OpenCode loads is a pre-conversion snapshot. Five skills and four commands differ from the **mirror**:

- Skills: `video-edit-artifacts`, `video-editing`, `video-editing-vocabulary`, `video-error-escalation`, `video-work-flow`
- Commands: `video-checkpoint.md`, `video-edit.md`, `video-probe.md`, `video-validate.md`

| File | Global lines | Mirror lines | Embedded Python blocks |
|---|---|---|---|
| `video-probe.md` | 38 | 195 | global 0 · mirror 1 |
| `video-edit.md` | 41 | 471 | global 0 · mirror 1 |
| `video-validate.md` | 46 | 391 | global 0 · mirror 1 |

> **Count correction.** An earlier draft of this table read "global 0 · mirror 4". That "4" counted every command file in the directory, which includes `video-checkpoint-50.md` — a fourth command that carries an embedded block and **is** current in the live global. Measured at the three files tabulated here, the mirror has 1 block each and the global has none. The correction does not weaken F1: the three commands that lost their code are exactly the three that tell the agent to run the deleted `tools/probe|edit|validate`.

The three commands are not equally broken. Measured individually:

| Severity | Files | What is wrong |
|---|---|---|
| **Fatal (3)** | `video-probe.md`, `video-edit.md`, `video-validate.md` | No code at all. Each instructs the agent to execute a deleted absolute path. The workflow's first three steps cannot run. |
| **Serious (4)** | `video-edit-artifacts`, `video-editing`, `video-editing-vocabulary`, `video-work-flow` | Instruction text is current, but names the old `tools/*` entry points instead of the new `video-*` commands (2, 9, 2 and 4 references respectively). |
| **Cosmetic (2)** | `video-checkpoint.md`, `video-error-escalation` | One prose word each: `tools/validate`→`video-validate`, and "tool-skill"→"engine-reference". No functional effect. |

8 global files still instruct the agent to run `tools/probe`, `tools/edit`, or `tools/validate` by absolute path. Those paths no longer exist. `video-error-escalation` is the ninth drifted file and is the only one that differs for a reason unrelated to the deleted tools.

The **live engine** itself, the identity, and all 8 mental-model files are **identical** to the mirror. The defect is confined to the instruction copies. Two fresh `init` runs from the global CLI produce correct, byte-identical output — which is how this was isolated: the engine ships the right thing, and the global *directory* was simply never re-synced.

This directly contradicts the implementation report's claim that all four groups are byte-identical to the mirror after the final re-sync.

**Impact:** a video agent spawned from the live global is handed instructions pointing at deleted files. This is the owner's primary question, and it currently fails on the surface OpenCode actually uses.

**Reproduce:**
```
diff -r <mirror>/.opencode/skills/video-editing <global>/skills/video-editing
wc -l <global>/commands/video-{probe,edit,validate}.md
grep -rlE 'tools/(probe|edit|validate)' <global>/skills/video-* <global>/commands/video-*
```

### F2 — A clone of the repo cannot set the agent up live
**Severity: HIGH** · Requirement: R8, R11 · Confidence: high · Action: A-13-clone-test

The mirror carries **101 uncommitted changes**: 47 untracked, 39 deleted, 15 modified. The engine (`vedit.mjs`, `master.mjs`, `build-master.mjs`), `README.md`, and the entire `mental-models/` tree are **untracked**.

A fresh `git clone` yields the pre-task state:

- no `program/` directory
- no `README.md`
- no `mental-models/`
- the three judges still sitting in `.opencode/agent/`
- 6 `opsx-*` commands, **zero** `video-*` commands
- 8 unprefixed skills

**Impact:** nothing is shareable. A new user cloning the repo cannot bring the agent live. The work exists only on this machine's disk. The README compounds this by describing the repo as clonable while giving no clone or install command.

**Reproduce:**
```
git clone <mirror> /tmp/clean && ls /tmp/clean/program /tmp/clean/README.md /tmp/clean/mental-models
ls /tmp/clean/.opencode/commands
```

### F3 — Six of the nine files cited by shipped instructions are never delivered by `init`
**Severity: HIGH** (upgraded from MEDIUM) · Requirement: R5 · Confidence: high · Action: A-12-path-resolution, extended

> **Severity upgrade.** An earlier draft rated this MEDIUM and described the impact as "instructions are not portable," implying a path fix would resolve it. That understated the defect. Measuring the cited targets against what `vedit init` actually delivers shows the problem is **not** only the absolute prefix: **six of the nine cited files are not installed into a target project at all.** For the standalone-install path a relpath fix is insufficient.

The installed instructions make **11 absolute-path citations**, resolving to **9 distinct files**, every one rooted at `/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/`. Where do those 9 land for a recipient?

| Cited target | In the target install? | In the mirror? | Fix |
|---|---|---|---|
| `.opencode/skills/video-remotion/references/` | **yes** | yes | relpath |
| `.opencode/skills/video-ffmpeg/references/` | **yes** | yes | relpath |
| `openspec/working-procedures/templates/route-file.md` | **no** | yes (git-tracked) | must be installed, or the citation removed |
| `openspec/working-procedures/route-file.md` | **no** | yes (git-tracked) | as above |
| `openspec/working-procedures/templates/checkpoint-50.md` | **no** | yes (git-tracked) | as above |
| `methodology/framework/editing-core.md` | **no** | yes (git-tracked) | as above |
| `methodology/framework/artifacts.md` | **no** | yes (git-tracked) | as above |
| `methodology/framework/validation/rules.toml` | **no** | yes (git-tracked) | as above |
| `openspec/working-procedures/cbr-error-learning.md` | **no** | **nowhere** | already disclosed inline; degraded, not broken |

Five skills carry these citations: `video-editing`, `video-route-file`, `video-framework-principles`, `video-chunk-delegation`, `video-work-flow`. They are **not** "see also" prose — they are load-bearing instructions:

> `video-editing`: "Follow the framework's lifecycle from `<abs>/methodology/framework/editing-core.md`, **in order**."

> `video-route-file`: "The fill-in template is at `<abs>/…/templates/route-file.md` — **copy it and fill it in; do not write a route file from memory.**"

The second is the sharpest: the agent is explicitly forbidden from improvising a route file and simultaneously denied the template it must copy. A `vedit init` recipient hits this on the Plan step of every edit.

Note that the three `methodology/framework/` files are **not** the mental model. The mental model is a different, 8-file set the engine installs to a hidden `.mental-model/video-editing/` (`index.md`, `priorities.md`, `tradeoffs.md`, `technique-choice.md`, `validation-thinking.md`, `README.md`, `implementation-report.md`, `build-artifacts/source-map.md`), which installs byte-identical and contains none of the three cited names. So this is a missing dependency, not a mis-cited mental model — R12 is unaffected.

**Impact by distribution path:**

- **Standalone `vedit init` into a recipient's own project — broken now.** Six cited files do not exist for them at any path. The agent is told to follow and to copy files it does not have.
- **Clone-then-init — fixable once F2 lands.** A clone contains the 6 git-tracked files, so relpathing the citations resolves it. F3 is therefore *downstream of F2* on this path, not independent of it.

### F4 — `vedit init` mislabels its own file count
**Severity: LOW** · Requirement: **none** — not a task.md criterion and not an R1–R14 requirement. This is a CLI self-consistency observation. Confidence: high · Action: A-02-installed-inventory

> **Mapping correction.** An earlier draft of this report mapped F4 to R6. R6 is "the identity names no other agent" and has no bearing on a file count. `task.md` states no expected file count anywhere, so F4 traces to no requirement in the approved set. It remains a real defect — the CLI's first output contradicts itself — but it is a quality issue, not a requirement failure.

The init output reads:

```
instructions: 42 files - 1 identity, 16 skills (+7 reference files), 10 commands
```

That enumeration sums to **34**. The true grand total is 42, which includes the 8 unstamped mental-model files. The README states 42 correctly, so the CLI output contradicts both itself and the README. Cosmetic, but it is a self-contradicting number in the first output a new user sees.

### F5 — 16 skills where the acceptance criterion said fifteen
**Severity: LOW** · Requirement: **`task.md` acceptance criterion (line 402: "Fifteen skills remain, and every one of them is this agent's own")** — outside the R1–R14 requirement set. Confidence: high · Action: A-02-installed-inventory

> **Mapping correction.** An earlier draft mapped F5 to R7. R7 is "the three judges and the other agents' skills are gone from this workspace" and is unaffected by whether the video agent retains 15 or 16 skills. The fifteen-skill count is a `task.md` acceptance checkbox, not one of the fourteen R requirements.

`task.md` required fifteen remaining own skills. There are **16**: `mental-model-refinement` left with its owner (14 retained), and `video-ffmpeg` plus `video-remotion` were created to replace the deleted methodology/tool-skill documentation.

Every skill is genuinely the video agent's own, and every directory name matches its frontmatter name. The reason is defensible — this is an **owner judgement, not a defect** — but it is a deviation from a stated acceptance count, and only the owner can confirm it is intended.

### F6 — The mirror cannot be used to build the live global, and its build instructions teach the inverse of the intended flow
**Severity: HIGH** · Requirement: owner brief (mirror is the delivery mechanism) — outside the R1–R14 set. Confidence: high · Action: new — A-23-mirror-buildability

> **Added after the owner stated the mirror's contract.** The owner's design is: the **live global** is the working source of truth; the **live engine** bakes from it; the **mirror** is the *materials* a recipient uses to rebuild both. Under that contract the mirror must contain everything needed **including instructions an agent can read and act on**, and the live global is deliberately *not* byte-identical to the mirror, because the global additionally holds the working state. F1 and F2 both predate this statement and were written without it.

Measured against that contract, the mirror fails in four ways.

**(a) No command exists to install into the live global.** The live engine's only write is `build-master.mjs` → `lib/master.mjs`. `bin/vedit.mjs` writes exclusively inside a target workspace — it carries an `assertPathWithin` guard that refuses to write outside it — and contains **zero** references to `.config/opencode` or `homedir()`. `vedit --help` lists `init`, `update`, `declare`, `amend`, `close`, `status`, `scope-check`: none of them targets the global. A recipient has no verb that builds the live global.

**(b) The README teaches mirror-as-source.** It documents exactly two build actions:

```
vedit init /path/to/project          # line 27 — a TARGET PROJECT, never the live global
cd program && node build-master.mjs  # line 116 — run from the mirror, reads program/.. = the MIRROR
```

Line 113 says to run the generator *"after editing the identity, any skill, any command, or the model"* — without saying where those files live. Following the README literally means editing the **mirror**, which is precisely the inverse of the owner's intent. The README is a competent description of a **different architecture** than the one intended.

**(c) The deliberate non-identity is undocumented.** The owner states the live global and mirror *cannot* be byte-identical, because the global additionally carries the working state. README line 50 gestures at this — *"Comparison with the mirror is by content, not by path"* — but never says which side is the edit point, and never enumerates the differences a builder must reproduce. The concrete divergences a builder will hit:

| | live global | mirror |
|---|---|---|
| instruction root | `agent/`, `skills/`, `commands/` (no wrapper) | `.opencode/{agent,skills,commands}/` (dotfile wrapper) |
| mental model | `.mental-model/video-editing/` (hidden, **singular**) | `mental-models/video-editing/` (plain, **plural**) |
| generator | copy present but **cannot run** — `WORKSPACE` resolves to `~/.config/opencode/`, where none of its four sources exist | runs correctly |

**(d) The mirror's generator is broken in the one place it is documented to be copied from.** `program/build-master.mjs` is byte-identical to the copy in the live engine. It works from `program/` and fails from anywhere else. Reproduced in isolation:

```
Error: ENOENT: no such file or directory, scandir '<HERE>/../.opencode/skills'
```

Its own header already says *"This script is NOT the master and is NOT part of the program… Delete it once the master is agreed."* It is dead scaffolding, and it is the only documented way to rebuild the master.

**Impact:** a recipient given the mirror cannot reconstruct the live global or the live engine. There is no verb, no procedure, and the one instruction that exists points them at the wrong tree. Combined with F2 (101 uncommitted changes, so a clone has no `program/`, no README, no model), **the mirror cannot currently be handed to anyone as a build kit** — which is its entire purpose.

**Reproduce:**
```
grep -cE 'homedir|\.config/opencode' ~/.config/opencode/video-editing-agent/bin/vedit.mjs   # → 0
grep -nE 'cd program|vedit init' <mirror>/README.md
diff -q <mirror>/program/build-master.mjs ~/.config/opencode/video-editing-agent/build-master.mjs
```

---

## What Passed

These are verified, not claimed.

**Installation is solid.**
- Two fresh `init` runs in clean directories are byte-identical (`diff -r` exit 0).
- Fresh install = 42 files: 1 identity, 16 `SKILL.md` + 7 reference docs, 10 commands, 8 mental-model files, and an empty `edits/`. No `tools/` tree, no plugin tree.
- Re-running `init` and `update` changed **zero** files; `update` reports up to date.
- `init` succeeds into five structurally different targets — plain, deep-nested, spaces, dotted-name, and Unicode paths — all byte-identical to the baseline.

**The conversion to commands is real.**
- Zero `tools/` tree in the install.
- The only 4 `tools/` mentions in the mirror and install are provenance prose that explicitly *disclaims* dependency.
- All 10 commands are referenced by at least one skill. No orphan commands.
- `video-checkpoint` and `video-checkpoint-50` are correctly distinct commands.
- Every skill directory name equals its frontmatter name on all three surfaces.

**Boundaries are clean.**
- Identity contains **0** occurrences of all 11 forbidden other-agent terms.
- The three judges are absent from the video workspace and present and unchanged in their own workspaces.
- The mental model is byte-identical across mirror → **live global** → installed target (8/8 files).
- The only self-read mention is the prohibition itself. The agent is not wired to its own model.
- `declaration_check` / `declaration-check` / `decision-consultation` / `brain-precedence` / `mental-model-refinement`: **0** occurrences across all three surfaces.
- Both `decision-gate.ts` copies are identical, 149 lines, register exactly one tool, and contain zero `declaration_check` references.

**CLI lifecycle is correct.**
`declare` → lock; a second `declare` is refused for the lock; `amend` with a wrong id is refused; `close` with a FAIL is refused; `close` with all PASS releases the lock; a declaration missing citations is refused; `--standard` exits 0; malformed JSON is refused. `vedit --version` returns `1.0.0`; `--help` lists `init`, `update`, `declare`, `amend`, `close`, `status`, `scope-check`.

**Engine is current.** `program/lib/master.mjs` regenerates byte-identically.

**One correction to an earlier reading:** an initial post-close `declare` appeared to fail, but that was a defect in the *test*, not the product — a video-work-flow declaration correctly requires `informed_by` and `domain_consulted`, and my nonstandard test declaration omitted them. The CLI was right to refuse.

---

## Not Verified

| Area | Why |
|---|---|
| `video-probe`, `video-edit`, `video-validate`, `video-checkpoint*` runtime behaviour | Owner excluded all video testing. No media was used. Existence and wiring were checked statically; behaviour was not. |
| Live-session confirmation of F1 | Requires spawning the video agent from the live global in a fresh OpenCode session. Static evidence is strong; runtime confirmation was not performed. |
| Live-session confirmation of `declaration_check` absence | Requires a session reload to re-read the plugin. Verified statically only. |
| Judge dispatch on real edit output | Owner excluded. |
| Whether 16 skills is the intended count (F5) | Owner decision, not a testable assertion. |
| TypeScript compilation | Not independently re-run. The builder's claim of zero errors was not re-verified. |

---

## Recommended Order of Work

The order is not arbitrary, and **step 2 must not be done before step 1.** Repointing the build while the live global is still stale would bake the stale content into `master.mjs` and ship it into every target project — turning a local problem into a distributed one.

1. **F1 — fix the 9 stale files in the live global.** The live global is the source of truth, so the correct content has to land *there*. Three commands have no code and point at `tools/probe|edit|validate`, which exist nowhere; four skills name the old entry points; two differ by one prose word. Verify with `diff -r` against the mirror, accepting the known deliberate path differences.
2. **F6 — repoint the build at the live global, and add a verb that installs into it.** `build-master.mjs` must read the live global explicitly instead of `HERE/..`, which requires fixing two path bugs at the same time: the `.opencode/` wrapper the live global does not have, and `mental-models/` → `.mental-model/`. Separately, there is currently **no command that installs into the live global at all** — `vedit init` only writes into a target. Add one, or document the manual procedure.
3. **Rebuild the master and prove it is unchanged.** After the repoint, `master.mjs` should still come out byte-identical, because the live global and the mirror agree on content. **That equality is the regression check that nothing currently exists** — and its absence is why this drift went unnoticed. Consider adding it as a standing check.
4. **F2 — commit the mirror.** The engine, README, mental model, and command set are untracked; a clone gets no agent. Nothing is shareable until this lands.
5. **F6 — write the mirror's setup instructions.** The mirror must let a recipient rebuild the live global and live engine, including the deliberate non-identity between them. The current README documents the inverse flow and must be corrected, not merely supplemented.
6. **F3 — make the six undelivered cited files reachable**, or stop citing them. Two are a path fix; six need the files installed or the citations removed.
7. **F4, F5** — cosmetic. Fix the count wording, and confirm the skill count with the owner.

**Steps 1–3 are what turn this from *not ready* to *ready* for the owner.** Step 4–5 are what turn it into something that can be handed to someone else. Step 3 is the one that stops it happening again.

---

## Artifacts

| Artifact | Path |
|---|---|
| Test strategy (R1–R14, scope, non-goals) | `.saa/strategy/task-021-assurance-test-strategy.md` |
| Test run record (26 actions, 26 evidence, 6 findings) | `.saa/evidence/task-021-test-run-record.json` |
| Deterministic methodology audit | `.saa/evidence/task-021-methodology-audit.json` |
| Reference schema used after tool errors | `.saa/evidence/task-005-test-run-record.json` |
| Throwaway installs and clone | `/tmp/opencode/saa-task021/` |
| Fresh clone proving F2 | `/tmp/opencode/saa-task021/clone/repo` |
| Path-resolution evidence | `/tmp/opencode/saa-task021/paths.txt` |
| Under test (mirror) | `video-editing-methodology-framework/` |
| Global surface (stale, per F1) | `~/.config/opencode/skills/video-*`, `~/.config/opencode/commands/video-*` |
