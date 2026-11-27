# Reverse-Engineering Repo Mechanics Survey — Plan

Date: 2026-11-08
Status: in progress; official sources confirmed; code inspection underway

Progress log (2026-11-08):
- Reversa Step 1 complete: repo, license, branch, latest commit, version, full 819-entry tree recorded.
- Reversa operating level partially read: CLI/installer/detector/writer/policy/manifest/status/update/state schema/plan template/hooks README/verifier.
- `templates/hooks/check-legacy-policy.mjs` read in full (via GitHub contents API + base64; raw and blob page failed).
- Reversa role skills read in full: reversa, reversa-scout, reversa-archaeologist, reversa-detective, reversa-architect, reversa-writer, reversa-reviewer, reversa-visor, reversa-data-master, reversa-autonomous, reversa-resume, reversa-extract-soul, reversa-reconstructor, reversa-forward, reversa-refactor, reversa-restructure, reversa-inspector, reversa-screen-translator.
- Reversa state/resume references read in full: state-schema.md, checkpoint-guide.md, step-01-first-run.md, step-02-resume.md.
- Reversa scripts inspected: templates/documentation/scripts/* (extract_modules, extract_deps, list_specs, convert_chronicle, convert_soul), templates/forward/scripts/sh/*, lib/commands/export-diagrams.js, lib/commands/uninstall.js, templates/engines/AGENTS.md, migration parity templates.
- REA: metadata + full 8,171-entry tree recorded; package.json read in full; model-facing skill `reverse-engineer-anything/SKILL.md` read in full; evidence/runtime reference docs read in full; investigation-lifecycle, limits-and-recovery, api-contracts read in full.
- REA code read so far: EvidenceLedger.ts, registerInvestigationTools.ts, InvestigationRecords.ts, evidence.ts, residualUnknown.ts, registerEvidenceTools.ts, registerEvidenceTools(session), registerResetInvestigationTool.ts, InvestigationRetention.ts, registerSessionStatusTool.ts.

Findings are being written per file into the report as they are read, per owner instruction (2026-11-08):
no end-of-survey compression pass.
Owner: Victor
Author: Architect

## 1. Why this plan exists

We have the method for the reverse-engineering agent. We do not have the mechanics: the scripts, tools, agent loops, state handling, analysis pipelines, and other machinery that make the agent operate.

The repos are not method sources. We already have the method. They are candidate sources of mechanics. This plan describes a read-only survey: what we will read, what we will record, and what we will not do.

The goal is to avoid inventing mechanics from scratch when a working one already exists or can be referenced.

## 2. Scope

**In scope — the reverse-engineering repos:**

- **Reversa** — the official open-source repo.
- **REA (Reverse Engineer Anything)** — the official MIT repo.

**Out of scope:**

- **The business-software list** — those are targets to study later, not mechanics.
- **Thoughtworks CodeConcise and Swimm** — these are enterprise products, not repos. There is no code to inspect. If the owner wants a product-level look later, that is a separate piece of work.
- **The Blueprint gap questions** — future-project side work, not part of this survey.
- **Running, installing, or testing repo code** — not now.
- **Cloning repo code into our project or vendoring it** — not now.
- **Building the reverse-engineering agent** — not in this survey.

Correction to an earlier assumption: I said four repos. The brief is clear that only Reversa and REA are repos. CodeConcise and Swimm are products. The real repo set is two.

## 2a. Confirmed sources (2026-11-08)

- **Reversa site:** https://sandeco.github.io/reversa/
- **Reversa repo:** https://github.com/sandeco/reversa
- **REA site:** https://rea.tools/
- **REA repo:** https://github.com/morluto/rea
- **REA raw README:** https://raw.githubusercontent.com/morluto/rea/main/README.md

The REA GitHub repo page returned a 504 Gateway Time-out on 2026-11-08. The raw README loaded. Use the raw README until the page recovers.

## 3. The distinction we are enforcing

- **Method** — the durable instructions and framework we already have. This is the fixed point.
- **Mechanic** — the machinery that makes the agent operate: an agent loop, a tool wrapper, a parser, a state store, a sandbox, a report writer, a retry path, a reusable script.
- **Prompt or doc** — text that describes or instructs, but does not itself operate.

We are looking for mechanics. A prompt or a doc is recorded only when it is the actual operating instruction for a mechanic, not when it merely describes one.

## 4. What “checking” means here

We are not testing. We are reading.

For each mechanic we ask:

- What does the repo say the mechanic does?
- What does the code actually do?
- Does the code match the claim?
- What does it assume?
- What does it depend on?
- Which step of our method would it serve?
- Is it a real mechanism, or only a description of one?

We do not claim it works. We record confidence and unknowns. The real test belongs to the reverse-engineering agent when it uses the mechanic on actual work.

## 5. Evidence levels

- **E0 — Claim only:** the README or docs say it exists; we have not traced the code.
- **E1 — Code-read:** we traced the code and it appears to do what is claimed.
- **E2 — Coherent:** code-read plus clear inputs, outputs, and assumptions; no obvious break in the logic.
- **E3 — Proven in our work:** the reverse-engineering agent used it on a real target and recorded the result.

This survey stops at E2. E3 only comes later, from actual work.

## 6. Baseline: what we think the repos do

Before reading, write down our assumptions. Then check whether the mechanics match.

**What we think Reversa does:**

- An agent team installed inside a project.
- Specialized agents, including a Detective (business rules, state machines, permissions) and an Architect (C4 diagrams, ERD, integration map, technical debt).
- Reads the code and writes traceable specs.
- Does not modify the existing project files.
- Candidate mechanics: agent roles and handoffs, spec generation, traceability, code reading, report structure.

**What we think REA does:**

- An agent process for installed software without source.
- Works one feature at a time.
- Uses a coding agent to explore and rebuild features.
- Candidate mechanics: black-box exploration, feature-by-feature workflow, evidence capture, rebuild loop.

The survey marks each assumption as **matches**, **partly matches**, or **does not match**.

## 7. Process

### Step 1 — Confirm the official source

- Find the official repo URL, license, default branch, latest commit, and whether it is maintained.
- For REA: use only the official repo. A fake trojan copy has been reported. Do not download or run anything.
- Record the exact source we read: URL plus commit hash or date.

### Step 2 — Read the repo at three levels

1. **Top level:** README, docs, license, folder layout, entry points.
2. **Operating level:** prompts, agent definitions, scripts, tool wrappers, orchestration, state files, templates.
3. **Code level:** the functions and scripts that do work, not only the prompt that asks for it.

### Step 3 — List candidate mechanics

Use a fixed checklist so nothing obvious is missed:

- Agent loop and orchestration
- Role separation and handoffs
- Tool interfaces and wrappers
- State and memory
- File and artifact handling
- Analysis pipeline (parsing, static analysis, graph building, and similar)
- Sandboxing and isolation
- Error handling and retries
- Reporting and spec format
- Evaluation and evidence capture
- Reusable scripts
- Anything else that appears

### Step 4 — Trace each mechanic

For each mechanic, record:

- name;
- where it lives (file and function);
- what the repo says it does;
- what the code actually does;
- inputs and outputs;
- assumptions and dependencies;
- failure handling;
- whether it is a real mechanism or a prompt/doc.

Use the template in section 10.

### Step 5 — Map to our method

For each mechanic, name the step of our method it serves.

- If it does not serve a step, mark it **not relevant**. Do not force it.
- If it conflicts with our method, record the conflict.
- If it serves a step but needs adaptation, say what would have to change.

### Step 6 — Rate confidence

Use E0, E1, or E2 from section 5. Mark unknowns explicitly. Do not raise confidence because the README is confident.

### Step 7 — Write the survey

One entry per mechanic, plus a repo-level summary.

The survey goes to the index and its record files:

`developer-workspace/reports/reverse-engineering-mechanics-survey/README.md`

One record per file read goes in `02-rea-log/` or `05-reversa-log/`; mechanic entries go in `03-rea-mechanics/` or `06-reversa-mechanics/`; the repo summaries, cross-repo view and owner decision list are their own files.

### Step 8 — Owner review

Present the survey in plain words. The owner picks which candidates to try first. No code is adopted at this stage.

### Step 9 — Hand-off to the reverse-engineering agent

For each chosen candidate, write a one-page “try this” note:

- what to use;
- what to expect;
- what to watch;
- how to record the result.

The reverse-engineering agent tries it during actual work. That is the only E3 evidence.

### Step 10 — Update the survey with the result

Record **worked**, **failed**, or **adapted**. The survey then becomes the mechanic register.

## 8. Decision rules

For each mechanic:

- **Use** — real, fits our method, low adaptation. Requires E2 and owner approval.
- **Reference** — real, fits, but needs adaptation. Use it as a pattern, not a dependency.
- **Try** — plausible but unverified. Hand it to the reverse-engineering agent for a real test.
- **Reject** — not a mechanic, not relevant, too coupled, or unsafe.
- **Park** — unclear; needs a second read.

No “use” without E2 and owner approval.

## 9. What we will not do

- No running, installing, or executing repo code.
- No cloning into the project. Read from the official source only.
- No copying code into our agent.
- No adopting a methodology from a repo.
- No answering the Blueprint gap questions.
- No building the reverse-engineering agent in this survey.
- No changing any Home or Blueprint file.

## 10. Mechanic entry template

### M-<nn> — <name>

- **Repo:**
- **Source read:** URL plus commit or date
- **Where it lives:** file and function
- **What the repo says it does:**
- **What the code actually does:**
- **Inputs:**
- **Outputs:**
- **Assumptions:**
- **Dependencies:**
- **Failure handling:**
- **Real mechanism or prompt/doc:**
- **Our method step:**
- **Fit:**
- **Conflict:**
- **Confidence:** E0 / E1 / E2
- **How the reverse-engineering agent would try it:**
- **Evidence from actual use:** empty until tried
- **Decision:** Use / Reference / Try / Reject / Park

## 11. Repo-level summary template

- **Repo:**
- **Official URL:**
- **License:**
- **Latest commit or date read:**
- **What it is for:**
- **Maturity and maintenance:**
- **Mechanics found:**
- **Mechanics that match our assumptions:**
- **Mechanics that surprised us:**
- **Risks:**
- **Recommendation:**

## 12. Acceptance criteria

- Both repos are covered, or there is a clear reason one cannot be read.
- Every candidate mechanic has an entry with source, assumptions, method mapping, confidence, and next test.
- No code was executed, installed, or copied into the project.
- The survey says plainly what is E0, E1, or E2, and what is unknown.
- The owner can pick the first candidates without reading the code.
- The reverse-engineering agent has a clear “try this” note for each chosen candidate.

## 13. Order of work

1. Reversa first. It is closer to our open-source, code-to-spec case.
2. REA second. Its black-box and installed-software mechanics may help the other engagement modes.
3. Write the survey.
4. Owner review.
5. Hand-off notes for the reverse-engineering agent.

## 14. Open questions

- The official Reversa and REA URLs are confirmed in section 2a. No action needed.
- Do we want CodeConcise and Swimm as product-level references only? Default: no, out of scope.
- One survey file with two repo sections, or one file per repo? Default: one file with two sections.
- The REA GitHub repo page returned 504; confirm whether the raw README is acceptable as the source until the page recovers. Default: yes.
