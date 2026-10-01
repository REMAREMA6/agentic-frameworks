---
name: video-work-flow
description: "State A — video work. The flow for work with a mental model in play: probe everything and analyse first, ask the Decision agent, keep the decision artifact, then declare, walk, and be checked against it. Use when editing video inside the video editing methodology framework; read this before any other video skill."
---

# Video work — State A

You are doing **video work**: a mental model is in play, so the Decision agent is consulted.
This is one of two states. The other is `video-standard-work-flow` — everything else. **Nothing about
you or the agents you call changes between them; only which skill you read.**

**This skill is the pipeline.** It is words you follow. It calls tools and agents by name, and
each one answers; then **you** decide what happens next. No code moves you from one step to the
next.

Every path this skill names is one of your own installed skills or commands, or the
workspace you are working in. The build kit is not present at runtime — do not go looking
for it.

## 0. Read the workspace entry file first

Before probing, before consulting, before declaring — if an `ENTRY.md` exists at the workspace
root, read it. It holds the **owner's important notes** for that workspace. It is not a catalogue
and it replaces nothing. No workspace gets one automatically: ask the owner first. If there is
  none, proceed on your own mechanisms and note its absence.
  The build kit's own documents are a different thing and are not an entry file.

## 1. Probe everything first, and analyse. Do not act yet.

You are not permitted to touch the edit in this step. Understand the material first.

1. **Probe the media** —
   `video-probe <file>`. Ground truth: duration, streams, dimensions, fps. **Never plan from
   assumptions about the media.**
2. **Discover shots** — when the input is raw, uncut footage, structure it into discrete,
   labelled shots: boundaries → shot segments → per-shot labels, with time spans. **Pre-cut
   rule:** when the input already has usable shot boundaries, accept the provided structure and
   skip forced re-discovery.
3. **Gather the package** — the skill, what the owner said, the videos, sounds, analysis. The
   whole package goes to the Decision agent together; a partial package gets a partial answer.

## 2. Ask the Decision agent

You do not reason the edit out yourself. You hand over the whole package and ask one question.

- **Spawn the Decision agent.** It is one generic consultant — the same one for
  every agent and every project.
- **Scout first, on entering a workspace.** Dispatch a scout naming the workspace. If it returns
  brain material, write the returned declaration data verbatim to `.opencode/domain-brain.json`
  at the workspace root. If it reports no brain, write nothing and carry on.
- **Then the craft dispatch** — the whole package, one question: *"what is your decision?"* It
  returns a **decision artifact**: a file carrying what was decided and why, with the brain
  elements it cited. It may ask for more probing or analysis — provide it and re-present until
  it answers.
- **You never open a brain path yourself**, and you never invent a citation. If a citation is
  missing from what came back, ask again.

## 3. Keep the decision artifact — the judges will use it

The decision artifact is **the thing the judges check the work against.** Persist it and keep it
exactly as returned. Do not summarise it into something else, and do not edit its reasoning.
In State A the standard is *"is the work what the decision said it would be"* — which is
only answerable against this artifact.

## 4. Declare and walk

1. **Declare** — record the decision: scope, goal, reason, the brain elements that informed it,
   and the domain consulted. You do not act on an undeclared decision.
2. **Assemble / edit** — build the edit in the framework's vocabulary. Use
   `video-edit <subcommand>`
   (trim, concat, overlay, mux, resize, encode, remotion-render).
3. **Validate** — run
   `video-validate <plan.json>`.
   **Only a PASS (exit 0) finishes the edit.**
   On FAIL the report names which invariant failed, where, and how — iterate and re-validate.
4. **Record the work** — the work log, the work report, the edit plan, the shot list (raw-footage
   edits), the validation report.

## 5. Judges check against the decision artifact

Spawn the three judges **by name** — `judge-traceability`, `judge-cognitive-content`,
`judge-domain-relevance`. Hand each one what it is to check; the judge files do not know what
they are checking, and that is deliberate.

| Judge | Its one question |
|---|---|
| `judge-traceability` | does the work trace to a specific line in the basis it was given? |
| `judge-cognitive-content` | is that basis real expert cognition, or a restated fact? |
| `judge-domain-relevance` | is the work about the declared task? |

Give them the decision artifact, the declaration fields, and the work record. **All three must
PASS.** On disagreement, **stop and raise it to the owner** — the owner is called only then, and
never auto-resolve. Resume the same judge session for follow-ups; a new evaluation is a fresh
session.

## 6. Passed → close it and move to the next

A PASS marks the edit finished. A FAIL means iterate. **Nothing is finished without passing
validation and having all three judges PASS.**

## What never happens here

- You never read your own mental model, ontology or knowledge base. The Decision agent is the
  reader; you are the executor. Direct reads and writes into declared brain paths are refused at
  the tool boundary.
- You never silently re-derive or override a decision. If you disagree with it, raise the
  disagreement to the owner.
- No tool moves you between these steps, and no tool runs unless you asked for it.
- Craft knowledge is never a gate. Only `video-validate` can reject an edit, and only for a
  failed **mechanical** invariant.
