---
name: judge-domain-relevance-brain-precedence
description: "Which brain wins when two disagree — a judge is handed material rather than owning it, both are consulted, and the workspace being checked wins on a clash. Use on entering a workspace, when the declaration handed to you is unexpected, or when deciding which material governs the check."
metadata:
  generatedBy: "0.0.12"
---

# Brain precedence — which brain wins

There is more than one brain in play, and they do not have equal weight. This is the rule for
choosing.

## The one rule

> **Both models are consulted. The workspace you are working in wins on a clash.**

**You own neither of them.** This judge is handed material to check; it has no mental model of its
own, so there is no third opinion to fall back on. The two below are the only two in play, and
neither is a fallback for the other:

| | Governs | Rank |
|---|---|---|
| **the model handed to you** — the acting agent's | how **that agent** thinks and decides | outranked on a clash |
| **the model of the workspace being checked** | how things work in **that workspace** | **wins on a clash** |

On any point where they disagree, the working workspace's model **supersedes** the other. Not
gap-filling — both are consulted in full, and the other simply loses where the two conflict.

**Neither one is optional.** Whichever is handed to you is read in full, not skimmed for the point
you expect to find. A check run against a model you did not read proves nothing.

## The universal three-part format

Every brain is the same three parts, wherever it lives:

1. **mental model** — judgment: how an expert decides
2. **ontology** — structure: named concepts and their relations
3. **knowledge base** — the material the mental model was built from

A brain folder may hold one, two, or all three. Only what is actually there governs; what is absent
is not invented.

## Where each layer sits

| Brain | Location |
|---|---|
| **the model handed to you** | arrives as content, cited alongside the declaration fields you were given |
| **the working workspace's model** | declared per workspace in `.opencode/domain-brain.json`; paths are **relative to that workspace** |

Neither row names *which* model. The one handed to you is wherever the caller brought it from; the
other is whatever the workspace declares. A skill that hardcoded either one would only work in one
place.

## The hard block

**Direct reads and writes into declared brain paths are refused at the tool boundary** — in the
framework workspace and in any consumer workspace alike. Only an agent whose job is to read a brain
reads one, and only the material handed to you or declared by the workspace you stand in. That is
the rule that an agent owns its mental model and may not read it: ownership is not access.

## Never

- **Never hardcode a workspace's brain.** It is declared, not assumed, so the same rule works in any
  consumer workspace.
- **Never drop one model because the other is there.** Both are consulted; the workspace wins the
  clash, it does not silence the other.
- **Never let the handed model override the model of the workspace being checked.**
- **Never read a declared brain path directly**, not even to check a citation.
- **Never check against a model you supplied yourself.** If you were handed none, say the declaration
  was missing and stop — never go and find a substitute.