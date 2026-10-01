# PROV-O — the W3C provenance ontology: the standard schema for "who did what with what"

- **Title:** PROV-O: The PROV Ontology (W3C Recommendation 30 April 2013)
- **Author/Site:** W3C Provenance Working Group — Editors: Timothy Lebo (RPI), Satya Sahoo (Case Western), Deborah McGuinness (RPI). W3C Recommendation 30 April 2013.
- **Source URLs:** https://www.w3.org/TR/prov-o/
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the W3C Recommendation page — abstract + starting-point/expanded/qualified term lists verbatim, plus the intro example; page body captured in full to the tool-output path (large page). Legitimacy flag: W3C Recommendation (international standard).

---

## 1. What it says (verbatim excerpts — PROV-O, W3C Rec 2013-04-30)

> "The PROV Ontology (PROV-O) expresses the PROV Data Model [PROV-DM] using the OWL2 Web Ontology Language (OWL2). It provides a set of classes, properties, and restrictions that can be used to represent and interchange provenance information generated in different systems and under different contexts. It can also be specialized to create new classes and properties to model provenance information for different applications and domains."

Starting-point definitions (Section 3.1, verbatim):

> "An prov:Entity is a physical, digital, conceptual, or other kind of thing with some fixed aspects; entities may be real or imaginary."
>
> "An prov:Activity is something that occurs over a period of time and acts upon or with entities; it may include consuming, processing, transforming, modifying, relocating, using, or generating entities."
>
> "An prov:Agent is something that bears some form of responsibility for an activity taking place, for the existence of an entity, or for another agent's activity."

The three primary relations (verbatim narrative):

> "Activities **start** and **end** at particular points in time (described using properties prov:startedAtTime and prov:endedAtTime, respectively) and during their lifespan can **use** and **generate** a variety of Entities (described with prov:used and prov:wasGeneratedBy, respectively)."

> "An Agent's responsibility for an Activity or Entity is described using the properties prov:wasAssociatedWith and prov:wasAttributedTo, respectively. Agents can also be responsible for other Agents' actions. In this case of delegation, the influencing Agent prov:actedOnBehalfOf another Agent that also bears responsibility for the influenced Activity or Entity."

Plan (expanded term, verbatim):

> "A prov:Plan is an entity that represents a set of actions or steps intended by one or more agents to achieve some goals."

Primary source (expanded term, verbatim):

> "prov:hadPrimarySource cites a preceding Entity produced by some agent with direct experience and knowledge about the topic (such as a reading from a sensor, or a journal written during an historical event)."

## 2. Facts

- PROV-O = OWL2 encoding of the PROV Data Model; namespace http://www.w3.org/ns/prov#; W3C Recommendation 30 April 2013 (stable, standard).
- Starting-point classes: Entity, Activity, Agent. Starting-point properties: wasGeneratedBy, wasDerivedFrom, wasAttributedTo, startedAtTime, used, wasInformedBy, endedAtTime, wasAssociatedWith, actedOnBehalfOf.
- Expanded classes include Person, SoftwareAgent, Organization, Location, Bundle; expanded properties include hadPrimarySource, wasQuotedFrom, wasRevisionOf, generatedAtTime, invalidatedAtTime, wasInfluencedBy, atLocation.
- Qualified terms (Usage, Generation, Derivation, Association, Attribution, Delegation, Communication, End, Start, etc.) attach detail (roles, times, plans) to the simple binary relations.
- Full Recommendation page captured (includes worked examples in Turtle).

## 3. What it teaches

- A **ready-made, standard schema** for the artifact Gap 28 needs: what a "consultation actually happened" record must contain — an Activity (the consultation) that used Entities (the KB material / mental-model sources) and generated Entities (the consultation record / decision), associated with an Agent (the editor agent), with explicit start/end times.
- The provenance chain idea: `wasInformedBy` (activity informed by activity) and `wasDerivedFrom` (entity derived from entity) let a claim trace back to the source it cites — exactly the citation-fabrication check surface (Gap 26) made structural.
- Interchangeable and checkable by construction: because the vocabulary is standard, any tool can read the record and answer "who did what with what, when" — the provable skeleton of a consultation.
- prov:Plan is the natural home for "the mental-model consultation protocol" as an entity the editing Agent acts on behalf of / follows.

**Cross-check note:** standard-schema counterpart to the research verification patterns (Thread A) and behavioral proofs (M-99..M-101); pairs with XES event logs (M-103) as the two standards for recording checkable process evidence.

---

**M-102** — Gap 28, Thread B research — proof-of-process / proof-of-work thread.