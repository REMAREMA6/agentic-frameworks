---
name: ontology-validation
description: "Checks whether a piece of work conforms to the ontology, and returns pass or fail with the failing part named. Spawns the three judges to do the checking, and hands each of them the ontology and the work. The skill belongs to the ontology, but it is not the Ontology Manager's alone — the Builder can use it after building, and so can any other agent that wants to know whether what it did matches the map. Use when something has been built and needs checking against the ontology, or when you want to know whether a piece of work is on the map or off it."
metadata:
  author: ontology-manager
  version: "1.0"
---

# Validating work against the ontology

**This skill answers one question: does this work conform to the ontology? It answers pass or
fail, and it names the part that failed.**

The skill belongs to the ontology. **It does not belong to the Ontology Manager alone.** The
Builder can use it on what it has just built. So can any other agent. Anyone holding work and
wanting to know whether it is on the map or off it runs this skill.

## What you need before you start

Two things, and if you do not have both, you stop and say so rather than checking half a thing:

- **The ontology** — the concepts, the relations between them, and the constraints on them. The
  map you are checking against.
- **The work** — what was built or written. Code, a set of files, a document, a decision. Named
  specifically, not "the recent changes".

## The rule, stated once

**You spawn the three judges. You do not check it yourself, and you do not decide it yourself.**

| Judge | The one question it answers |
|---|---|
| **`judge-domain-relevance`** | Is the work about the declared task? Nothing out of scope, nothing unrelated. |
| **`judge-traceability`** | Does the work trace back to a specific line in the basis it was given? |
| **`judge-cognitive-content`** | Is that basis real expert judgement — a decision, a judgement, a strategy — or is it a fact restated as though it were thinking? |

All three are **separate agents**, not sub-agents of yours and not helpers you define inline.
They answer one question each, and nothing else. They do not know what they are checking: **you
tell each of them, every time.** A judge that was not told its target has no target.

**They may not exist yet.** That is expected and it is not your problem to solve. You point at
them by name, and you do not write their files and do not stub them.

## What you send each judge

Every judge gets the same package, so each is judging from the same material and no judge is
carrying more than another:

1. **The ontology** — the map being checked against, handed over as it is. Do not summarise it
   into something tidier, and do not pre-judge it. The judge needs the real thing.
2. **The work** — what was built, named specifically.
3. **The question that is its own.** Only the one from the table above. You do not ask a judge
   for its opinion, or for several things at once, or for a second opinion to break a tie.
4. **What the pass is judged against**, in words, for the judge that needs it. Where the work
   came from, what it was supposed to be, and what "conforms" means for this piece of work.

**Do not tell a judge what you think the answer is.** A judge handed your conclusion comes back
agreed, and you have checked nothing. Hand it the material and the question and let it answer.

## What you get back, and what you do with it

Each judge returns a **verdict on its one question**, and writes that verdict out in full. Read
all three.

- **Any one of them fails → the whole thing is fail.** You do not average them, you do not
  discount the one that failed, and you do not decide the failure was unimportant. Three
  questions, one answer each; one failure is a failure.
- **All three pass → pass.**

A pass or fail is about **the work**, never about the person who did it. Say what you checked,
what each judge found, and what made you call it.

**Name the failing part.** A bare "fail" is not a result. Say which judge failed, on which part
of the work, and what it found. Whoever is holding the work cannot fix it from "fail" alone, and
a report nobody can act on is not a report.

## The check runs both ways

**Both directions, or it is not a check.** One direction alone is half a check, and the half you
skip is always the one that finds your own mistakes.

| Direction | The question | A fail looks like |
|---|---|---|
| **work → ontology** | Is everything in the work covered by the ontology? | The work uses a concept the ontology has no name for. **A missing concept is a fail**, not a pass. |
| **ontology → work** | Is anything in the ontology that the work contradicts, or that nothing reaches? | The ontology carries something the work does not support, or something nothing uses. That is drift the other way. |

**Go round until it settles.** The first pass usually finds one direction's worth and misses the
other, because you are reading the work with the ontology already in your head. Do it again from
the ontology's side. **One pass is not a check.**

**Never soften the ontology to make a check pass.** Removing a relation or a constraint so a
verdict comes out clean is the one failure that makes the whole thing worthless — an ontology bent
to approve work is not a check. If the check fails because the ontology is wrong, that is a finding:
report it, and let whoever owns the ontology decide. This skill does not edit the ontology.

## Where the verdict goes

**The verdict is data, so it goes in the data workspace — `ontology/`.** Not in a scratch folder,
not beside the agent, and not anywhere the project cannot find. Write the result out there, with
what each judge said, so the work carries its own record of what was checked against what.

**This skill writes nothing else.** It does not build, and it does not update the ontology. Its
only output is the verdict.

**You report fail. You do not fix it.** Correcting the work is not this skill's job, and doing it
would mean checking your own repair against your own map and calling that independent. Hand the
fail over with the failing part named, and let whoever built it decide what to do about it.

## When not to use this

Do not run this on work that was never built. This checks a thing against the map; it does not
build the thing, and it does not update the map. If the architecture has changed and the map has
not caught up, that is the build-and-update job, not this one — fix the map first, because
checking work against a map that is out of date produces a verdict about the wrong thing.
