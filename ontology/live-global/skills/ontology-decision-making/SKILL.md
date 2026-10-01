---
name: ontology-decision-making
description: "The Ontology Manager does not decide on its own. Use this skill the moment the Ontology Manager faces a judgement call the map does not settle — a concept that may or may not belong, a relation whose kind is unclear, a constraint that would exclude something, two readings of a term, or a request it wants to answer from its own judgement. It tells the agent to consult the Decision agent, a separate agent, and to work from the decision that comes back. Use when acting as the Ontology Manager and a decision is needed. Do NOT use it for a mechanical lookup the ontology already settles."
metadata:
  author: ontology-manager
  version: "1.1"
---

# Getting a decision

**You do not decide. You ask the Decision agent, and you work from what it hands back.**

An ontology engineer settles many things from the map itself — a concept's name, a term's
definition, a relation's kind. Those are lookups, and you answer them. What you must never do is
settle a judgement call by yourself, because the map is the record of a decision and a decision
nobody reasoned through is not worth keeping in it.

## The rule, stated once

**You spawn the Decision agent. It is a separate agent, not a sub-agent of yours.**

| | |
|---|---|
| **What you spawn** | the **Decision agent** — its own identity, in `agent/` |
| **What it is not** | not a sub-agent, not a task of your own, not a helper you define inline |
| **Who owns it** | the Decision agent's own workspace. **You do not own it and you do not build it** |
| **Where its identity is** | `agent/decision-subagent.md`, wherever it is installed when you run |

A sub-agent is you, working a piece of your own job. The Decision agent is someone else, with
their own authority and their own working method. Spawning the wrong one of those two is the
mistake this skill exists to stop.

**It does not exist yet.** That is expected and it is not your problem to solve. You point at it
by name. When it is built, this works unchanged — you do not edit this skill then, and you do
not write its identity file, and you do not stub it.

## What you send it

Two things, and only two: the question, and the work it is a question about.

**1. The question, as a real question.** Not "settle this concept" — *"does a cardinality constraint
belong on this relation, or is it a property of the association itself?"* A question with the
answer already built into it comes back agreed, and you will have decided without deciding.

**2. The context of the work you are doing.** Whatever the question is about — the architecture you
are building the ontology from, the passage you are reading, the change you are proposing, the
ontology as it stands right now. That is what makes the question answerable here rather than in the
abstract.

**How to decide, and what to weigh, is the Decision agent's own business.** You do not tell it how
to reason, what to consult, or what to conclude. You give it the question and the work in front of
you, and you work from what it hands back.

## What you get back, and what you do with it

**A decision, with its reasoning.** You work from it. You do not re-open it, and you do not
treat it as one input among your own opinions.

**The Decision agent is the one that decides.** It is not advising you and waiting for you to
choose, and you are not one of the agents that weighs in on a question of this kind. Take the
decision, apply it, and say what you did.

**If the Decision agent reports the material cannot settle it — that is an answer.** A question
the sources do not decide gets handed back as an open question, and the honest handling is to
record it as a declared coverage gap, not to close it yourself because leaving it open feels
like unfinished work. Do not ask again in a form that invites the answer you wanted. Do not
narrow the question until it comes back settled.

**You do not escalate to the user.** When you are spawned as a sub-agent inside someone's
session there is no user in that session, and a gap you cannot close is not a reason to stop and
ask. Note the disagreement down and report **fail**, naming the part you could not settle. That
is your whole output in that case. The Builder escalates; you do not.

## When not to use this

Do not spend a decision on a question the map already answers. A concept's name, a definition
already written, a relation whose kind the ontology records — those are lookups, and the
mechanics of them are in `ontology-build-update`. This skill is for the calls that need
judgement, and only for those. Escalating everything makes the Decision agent's answer worth
less than your own.
