# Design — software-assurance agent mental model

## The decision this design is built on

A mental model is **how an expert judges**. It is not **how our machine runs**. Those are different things, and building one from the other is the mistake this design exists to prevent.

Ruling 15 in the framework review states it: the source material is the expert's own published thinking, never the subject's own procedures, specs, or machinery. The `mental-model-agent` spec now refuses material that is the system's own documentation.

The video framework already holds to this. Its 288 materials are field papers — shot-boundary detection, audio critique loops, retrieval-uncertainty taxonomies — and its model records *how an expert decides what to do and when*, explicitly not what tools exist.

## Why the machinery is excluded as source

The software-assurance workspace is full of our own artifacts: the controller, the methodology registry, three profiles, the tool registry, the schemas, the audit tooling, and 11 verified tasks. It would be easy, and wrong, to build a "mental model" from these.

That build would produce a description of our own machinery — accurate, traceable, and worthless as decision support, because the machinery is already deterministic and already documented. Asking the Decision agent to consult it would be asking it to re-read the controller. The value of a mental model is that it brings something the agent does not already have: the judgement of a person who has done this for thirty years.

So the knowledge base is **expert assurance and test-engineering material**: how experienced practitioners judge whether evidence is enough, what risk to accept, when a result is trustworthy, where a test is strong and where it only looks strong.

## Who reads it

Ruling 7 and the `roles-boundaries` spec already own this: an agent owns its mental model by location, not access, and **only two kinds of agent ever read one** — the Decision agent, which reads it to decide, and the three judges, which read it to check.

The software-assurance agent is not one of them. It asks the Decision agent; the Decision agent consults the model, does the thinking, and hands the decision back; the agent then executes with its own procedures, unchanged.

This is why the previous draft of this change had to be rewritten. It said the agent "consults its own mental model instead of guessing" — which contradicts an existing requirement. A mental model that its own owner may read is not a mental model in this system; it is a second instruction file competing with the agent's own procedure.

## What the model is for

The deterministic machinery already decides everything it can. What remains is the residue: is this evidence enough, which profile really fits, is this approval warranted, do I trust this output. Those are exactly the judgements an experienced assurance engineer makes, and exactly the ones a registry cannot encode.

The model supplies the standards for that residue. It does not touch the gates.

## Shape of the build

1. **Knowledge base first** (iron rule). Expert material, gathered and saved, in the software-assurance workspace. Not the machinery.
2. **Mental Model Agent runs CTA** — Understand, Extract, Analyze, Represent — with three judge gates per phase, producing the four reasoning categories the video framework uses: Priorities, Tradeoffs, Technique Choice, Validation Thinking.
3. **Wire the Decision agent** as the reader. The software-assurance agent is barred from its own model.
4. **Operational check**: a sample judgement resolved through the Decision agent and the model, touching no module and no `.saa/` data.

## What stays untouched

The deterministic controller, the test-strategy, evidence-audit, visual-inspection, ask-when-uncertain, and mvp-e2e modules. The existing `.saa/` data. The 11 verified tasks. The rule that an owning agent does not read its own model — this change obeys it rather than relaxing it.
