---
name: sales-pitch-select
description: Diagnose a pitch and choose one conversation method, one qualification check, and one pitch structure before any writing starts. Loaded first for every pitch, before any framework skill.
---

# Select the method

## What this skill does

Turns five facts about the sale into a visible choice of methods. No pitch is written until this has run and the owner has seen the choice.

## The five facts

1. **Deal size** — small and transactional, or larger and major.
2. **Cycle length** — one call, or several calls over weeks.
3. **Buyer sophistication** — a user, a professional buyer, or an executive.
4. **Call stage** — first contact, discovery, demonstration, negotiation, or close.
5. **What the buyer already believes** — they know the problem, they do not see it, or they think they already know the answer.

If a fact is missing, ask for it. If the owner does not know, say which fact is unknown and what changes if it turns out either way. Never fill a missing fact with a guess.

## Choose one per layer

### Conversation — how the talk is run

| Method | Choose it when |
|---|---|
| **SPIN** | Larger consultative sale; the buyer sees a problem but not its size; several calls; the need must be developed before capability is shown. |
| **Challenger** | The buyer thinks they already know the answer; a competitive deal; an insight can reframe how they see the problem; a sophisticated buyer. |
| **Sandler** | Mid-market; the buyer agrees too easily or hides budget or authority; the seller needs an upfront contract and mutual qualification. |
| **Gap** | The buyer knows the problem but underestimates what it costs; urgency must be built from the distance between current and future state. |

### Qualification — whether the deal is real

| Method | Choose it when |
|---|---|
| **MEDDIC** | Enterprise; several approvers; a formal buying process; the forecast has to be defensible. |
| **BANT** | Transactional; short cycle; one decision maker; a quick check is enough. |

### Pitch structure — how the pitch is built and delivered

| Method | Choose it when |
|---|---|
| **Dunford** | A full B2B pitch meeting; positioning and differentiation matter; the buyer needs market context before hearing about the product. |
| **HubSpot** | A shorter general pitch; a broad audience; no positioning work to lean on. |
| **GTM** | Enterprise or strategic deal; an executive audience; quantified impact and a clear next step. |

## Rules

- **One per layer.** Never two conversation methods in one pitch.
- **If two fit**, pick the one matching the dominant fact — deal size first, then what the buyer believes, then cycle length — and say why the other was not chosen.
- **State the choice before writing.** The owner sees the diagnosis and the three methods before any pitch text exists.

## Output

```
Diagnosis: <one or two lines covering the five facts>
Conversation: <method> — <why>
Qualification: <method> — <why>
Pitch structure: <method> — <why>
```

Then wait for the owner's agreement.

## Loading

Load only the three selected framework skills. Never load the full set for one pitch.
