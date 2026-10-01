# Working procedure — mental-model refinement

## When this applies

The refinement path is triggered when observations show the mental model is wrong,
by either of two signals:

1. **Repeated user rulings overturning the judges** — the same class of decision keeps
   getting ruled against, meaning the judges (and the pattern behind them) are
   consistently off.
2. **An observed pattern failure** — a real-world result showing an actual
   mental-model pattern to be wrong, not merely debated.

## Analysis

Record the observation before touching anything:

- Which decision was made, and what the judges / the user said.
- What the real-world result was (for pattern failures).
- What the observation implies about the mental-model pattern — which pattern
  was wrong, and in what way. The observation is the evidence; the implication is
  the reasoning. Both go into the analysis, written down, before any proposal.

## Refinement

The framework does **not** edit the mental model itself. Instead it proposes the
model change to the **mental-model agent** — the agent that owns the housed intent —
with the analysis above as the justification. The refinement is a proposal to the
owner, not a self-authorized edit: the agent accepts or rejects it based on the
recorded evidence.

## Guard

The response to failure is **refinement, never a new guardrail or hardcoded rule**.
A wrong pattern is corrected by refining the model, not by bolting on a fresh
restriction. The mental model remains the refinable source of judgment — and over
time it is always a source of judgment, never a gate.