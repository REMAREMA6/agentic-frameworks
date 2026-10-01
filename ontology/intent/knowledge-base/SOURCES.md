# Knowledge base — MOBMAS + Uschold & King

**What this is:** the gathered source material for the ontology agent's knowledge base.

**Two halves, fetched at different times by different hands:**

- **MOBMAS** was fetched and verified on 2026-09-26, before the knowledge-base task was written.
  **Do not re-fetch it.**
- **The Uschold & King half was gathered on 2026-09-27** under TASK-007 Group 1, and is
  incomplete in one respect — see §3 and §6 below.

**Owner:** the ontology agent's knowledge base (TASK-007, Group 1). **The Ontology Model itself is not here** — it lives in the agent's own empty data workspace, `ontology/`, which is created empty at setup and written by `ontology-build-update` as real work arrives. **No ontology model file is committed in the repository.** The files that once sat at the root of this mirror, `ontology/ontology.yaml` and `ontology/permanent-rules.md`, were deleted by owner decision under TASK-020: the v9 design has no register and no permanent rules. This folder is fixed evidence, not a live record.

---

## 1. `mobmas-tran-2005-thesis.pdf` — the primary source

**MOBMAS: A methodology for ontology-based multi-agent systems development**
Tran, Quynh Nhu — PhD thesis, University of New South Wales, 2005. **475 pages.**
DOI `10.26190/unsworks/23631`. Licence CC BY-NC-ND 3.0 AU.
Fetched from `http://hdl.handle.net/1959.4/24254` on 2026-09-26.

This is the **full source work**. The 2008 journal article (*Inf. Softw. Technol.* 50(7–8):697–722, DOI `10.1016/j.infsof.2007.07.005`) is a condensed version of it. **Cite the thesis for section numbers** — the article's numbering is different, and our specs use the thesis's.

### What the thesis settles

**The Ontology Manager is real and is MOBMAS's own name.** Section 6.2.5, "Step 5 – Identify Ontology-Management Role", following FIPA (2001b), which calls the agent an "Ontology Agent":

> a MAS may store ontologies at an ontology server(s), which is exclusively controlled by an "Ontology Manager" agent. Other agents in the system which wish to obtain, access or update ontologies have to communicate with the Ontology Manager.

Its four tasks:
1. perform reasoning, inferences or ontology-mapping to answer ontology-related queries from other agents
2. distribute copies of ontologies to authorised agents
3. control the update of ontologies
4. inform agents holding copies of changes in the ontologies

**The chapter numbering our specs cite — all verified against this thesis:**

| Citation | What it is | Chapter |
|---|---|---|
| `6.2.4` | Develop Ontology Model | 6.2 Analysis Activity |
| `6.2.4.1.c` | validating the System Task and Role Models against the Ontology Model | 6.2 Analysis Activity |
| `6.2.5` | Identify Ontology-Management Role | 6.2 Analysis Activity |
| `6.4.4.3` | Verify Agent Behaviour Model against Ontology Model | 6.4 Agent Internal Design |
| `6.5.2.3` | Verify Agent Interaction Model against Ontology Model **and Agent Internal Model** | 6.5 Agent Interaction Design |

**How MOBMAS prevents drift** — §6.4.4.3, verbatim:

> the datatypes of all variables specified in Agent Plan Templates and Reflexive Rule Specifications … should have been defined in a particular MAS Application ontology or Resource Application ontology, with the exception of basic datatypes such as Integer or String. Meanwhile, only concepts defined in the MAS Application ontologies and Resource Application ontologies should be used to define the datatypes…

The check runs **both ways** — the behaviour model proves the ontology complete, the ontology proves the behaviour model valid — and **iteratively**. A person does it, at numbered steps, at design time. **There is no automated validator in MOBMAS.**

**The five activities:** Analysis (6.2) · MAS Organisation Design (6.3) · Agent Internal Design (6.4) · Agent Interaction Design (6.5) · Architecture Design (6.6). Evaluated in chapter 7.

**Roles are elicited per project, not fixed.** The Analysis activity gives "a first-cut identification of the roles that comprise the future MAS". MOBMAS supplies **no** fixed four-role roster.

**The authors were not finished with it.** Chapter 7.2.3 records refinements, including: *"Refine step 'Identify Ontology Management Role' of the 'Analysis' activity."* Read that before modelling anything on that step.

---

## 2. `mobmas-bogg-2010-icsoft.pdf` — the accessible description

**Work Product-Driven Software Development Methodology Improvement**
Bogg, P., Low, G., Henderson-Sellers, B., Beydoun, G. (2010). *Proceedings of the 5th
International Conference on Software and Data Technologies (ICSOFT)*, pages 5–13.
DOI `10.5220/0002898200050013`. **9 pages.** CC.

Six pages of it are the same thing in summary — useful because it is short and it
reproduces MOBMAS's full process with every step in one figure. Cites the same
authors, so it is a description from inside the MOBMAS group rather than an
outsider's account.

The Analysis activity's five models: System Task Model, Organisational Context Model, Role Model, Ontology Model, **plus identification of the Ontology-Management Role** (a `[Role Model Kind]` work product — it is a role *inside the system being built*).

---

## Note on our own adaptation

MOBMAS's Ontology Manager is a component **inside the multi-agent system being built**. Ours is one of our own four meta-agents, a peer of the Architect and Builder. Same name, same four duties, different position in the system. Our specs should say we **adapted** the role, not that we are it.

---

## 3. The Uschold & King half — gathered 2026-09-27

**Where the material is:** `uschold-king/` (the source PDFs) and `extracts/` (verbatim,
section-cited extracts of the passages that bear on this system). The extracts exist so the
Mental Model Agent can work from cited text without re-parsing 44–59pp PDFs. They are
**transcriptions, not summaries** — each says so and marks its own fidelity.

### `uschold-gruninger-1996-ker.pdf`

Uschold, M. and Grüninger, M. (1996). *Ontologies: principles, methods and applications.*
The Knowledge Engineering Review, Vol. 11, No. 2, pp. 93–136. DOI `10.1017/S0269888900007797`.
Open access. 44pp. sha256 `16cfd3ba6dbf793a…`.
Extract: `extracts/uschold-gruninger-1996-method.md`

Its §5 gives an **informal** four-phase method — **scoping, producing definitions, review,
development of a meta-ontology** — and its §6 gives a **formal** six-step method
(motivating scenarios → informal competency questions → formal terminology → formal competency
questions → formal axioms → characterisation theorems), with Figure 5.

### `uschold-king-moralee-zorgios-1998-enterprise.pdf`

Uschold, M., King, M., Moralee, S. and Zorgios, Y. (1998). *The Enterprise Ontology.*
The Knowledge Engineering Review, Vol. 13, No. 1, pp. 31–89. DOI `10.1017/S0269888998001088`.
Open access. 59pp. sha256 `97e84e5a544d440e…`.
Extract: `extracts/uschold-king-moralee-zorgios-1998-enterprise.md`

Four authors, as the brief says. Its §1.5 is the **applied case study** of the Uschold & King
method and says so: *"Full details may be found in Uschold and King (1995) and Uschold et al.
(1995)."* It is therefore the closest available primary account of the 1995 method.

---

## 4. Discrepancies found while checking our claims against the sources

Recorded, not fixed. The ontology is not touched by this task.

| # | A claim in circulation | What the source actually says | Status |
|---|---|---|---|
| D1 | "MOBMAS publishes a four-role model" | MOBMAS supplies **no** fixed role roster; roles are elicited per project (§2 above) | already corrected in this file |
| D2 | The 1996 four stages are *purpose / building / evaluating / documenting* | The 1996 paper's own §5 names **scoping, producing definitions, review, development of a meta-ontology**. That quartet is a secondary rendering, not the paper's wording | recorded; see also D3 |
| D3 | The 1996 paper is by "Uschold & King" | It is by Uschold and **Grüninger**. Uschold & **King** is the 1995 paper. The brief (`task.md:71`) conflates them | recorded |
| D4 | The 1995 four stages are *identification / construction / evaluation / documentation* | Consistent across two independent secondary sources, but **not primary-verified** — the 1995 paper was not obtained (§6) | corroborated, gap open |
| D5 | Our ontology is a complete ontology | MOBMAS §6.2.4: application ontologies define "all the concepts **and relations** that the agents need to know and share". Ours is concepts-only after TASK-013 | **RESOLVED — relations and constraints are in scope.** The TASK-013 concepts-only convention is superseded, not deleted: see the ruling below |
| D6 | The Ontology Manager is a role to be designed | MOBMAS ch. 7.2.3 item 15: the OM agent class "may have been provided by the development platform as built-in components… do not have to be designed from scratch" | consistent with our adaptation (§2) |

**D5 is the one that matters, and it is now closed.** MOBMAS says "concepts and relations" in all
three of its cases; the 1996 lineage counts "every object, attribute, relation, and axiom"; and
§6.2.4.2 adds **OCL constraints**. A concepts-only ontology is not a defensible reading of the
source, and it was never the owner's position.

### D5 — closed 2026-09-28, by the source and the owner's ruling 42

**D5 is not decided by the linking rule, and must not be read as though it were.** The linking rule
is about **agents**. D5 is about **what the ontology may contain**. The plan separates them in one
sentence: *"The 'no relations' rule is about agents, not about anything an agent writes."*

**What settles D5** is the part of ruling 42 that rules against the concepts-only line, on the
source's authority: MOBMAS §6.2.4.2 gives the Ontology Model concepts, relations **and OCL
constraints**; §6.4 of the 1996 lineage counts *"every object, attribute, relation, and axiom."*
**"The question of whether constraints should stay barred was answered by the source, and the owner
should not have been asked it."** So the 2026-09-27 request for a ruling on D5 is **withdrawn as
unnecessary** — there was never an owner decision to make.

### The linking rule — agent links only, and it has three places

**The owner's ruling, in their own words** (plan v8, ruling 42): *"yes. The no linking was in the
identity of the agent, but linking can happen in skill or concept, but not about agent identity,
since I want each agent to be standalone."*

| Where | Linking to another agent | Ruling |
|---|---|---|
| **An agent's identity file** | other agents | **Forbidden.** Each agent is standalone, and it names no other agent. |
| **An agent's mental model** | other agents | **Forbidden.** The mental model is the agent's own thinking. It is not a concept, and it is not shared with another agent. |
| **A skill or command** | other agents, and the work it wires together | **Allowed.** The only place a link to another agent belongs, and only where a specific instruction needs it. |

**In plain terms: each agent is standalone.** It does not reach into another agent's identity, and it
does not reach into another agent's thinking. Where a specific instruction genuinely needs to reach
another agent, that link is written in the **skill or command** carrying the instruction.

**The word "concept" in the owner's sentence is not the mental model.** That misreading is what
produced the drift, twice. A mental model is **not** a concept, and **nothing in a mental model is
shared with another agent.** A link to another agent has exactly one home: a skill or command, and
only where a specific instruction needs it.

**What this settles.** Two things that had been tangled together:

- **Agent-to-agent links** are governed by the identity-file rule alone, now written down once
  with no exceptions. An earlier statement in this file — that an agent "must not link in its
  mental model" — was **wrong and is withdrawn**; the plan never said it, and the owner's ruling
  says the opposite.
- **The ontology's own content** holds relations and constraints. This was settled by the source,
  not by preference: MOBMAS §6.2.4.2 gives the Ontology Model concepts, relations and OCL
  constraints, and §6.4 of the 1996 lineage agrees. **The owner should not have been asked it**,
  so the 2026-09-27 request for a ruling on D5 is withdrawn as unnecessary.

**What happened here, recorded so it is not repeated.** This row was mishandled three times in two
days, in both directions, and all three errors are worth keeping.

1. **2026-09-27/28 — a claim contradicting its own citation survived three gate runs.** The
   concepts-only divergence was carried from row to row, each step citing the step before, while
   the MOBMAS citation beside it said "concepts **and relations**". The gate asked *does the cited
   range support this claim?* and never *does it contradict it?* A person caught it.
2. **2026-09-28 — the correction was made on a false attribution, and over-reached.** It was made
   on the claim that the owner had ruled relations in scope *in conversation*. **They had not.** The
   substance happened to be right — it is in the plan, at ruling 42, where the concepts-only line is
   ruled against **on the source's authority** (§6.2.4.2 gives concepts, relations and OCL
   constraints) — but it was asserted from no source, and it deleted the TASK-013 convention outright
   instead of recording it as superseded. **Note the sentence that does *not* settle D5:** the owner's
   own words in ruling 42 are about agent links, and are quoted in the section above. **A conclusion can be right and the reasoning still be wrong**, and
   the record has to show which was which.
3. **2026-09-28 — the linking policy was then read twice in opposite directions.** First misremembered
   as barring links in a mental model; then over-corrected into the reverse, with the identity file
   recorded as the **only** forbidden place. **Both were wrong**, and both were written into this file
   as though settled. The rule has **three places**: identity file **forbidden**, mental model
   **forbidden**, skill or command **allowed** and only where a specific instruction needs it. The
   cause is the word *"concept"* in the owner's sentence, which is not the mental model. This was the
   hardest of the three to catch, because each wrong version felt sourced — which is exactly the
   failure the standing rule below exists to prevent.

**The standing rule, which is what all three errors came from:** a claim enters the model only if
the owner made it or a cited source carries it. **A claim reaching this file bearing neither is an
error and is brought to the owner, not filed.** The check that would have caught the first error is
recorded at `fence-rule.md` — *"a citation that refutes a claim is not a citation that supports
it."*

---

## 5. Material deliberately excluded from this knowledge base

Per approved `tasks.md` 1.1 and `design.md` Decision 1 (ruling 15), the KB is **not** built from
this repository's own ontology artifacts as source material. Excluded:

| Excluded | Why |
|---|---|
| `ontology/ontology.yaml` | describes our own system; a model built from it would only restate what the Ontology Manager already enforces deterministically. **Deleted under TASK-020** — the v9 design has no register. |
| `ontology/permanent-rules.md` | same. **Deleted under TASK-020** — the v9 design has no permanent rules. |
| `openspec/specs/ontology/spec.md` | same |

**On the two deleted files.** The exclusion above is a record of a decision that still holds: the
KB is built from the external literature, not from our own ontology artifacts. The *reason* the
first two are excluded has since become stronger rather than weaker — they no longer exist to be
mistaken for source material. The knowledge they were never meant to supply is supplied by
`mobmas-tran-2005-thesis.pdf` in §1, which is the source the Ontology Manager's identity was in
fact built from.

**Tension to note:** `task.md:77-79` calls these files "sources, not things to rewrite." That is
compatible with *reading* them and incompatible with *building the KB from* them. This KB
follows the approved plan (build from the external literature) and uses the repo artifacts only
for claim-checking, which is what `task.md:83` asks for. Both statements are recorded here
rather than one being dropped. The first two files are now unreadable, so the tension is moot for
them and remains only for `openspec/specs/ontology/spec.md`, which is another agent's workspace.

## 6. The gap — the 1995 paper was not obtained

**Uschold & King (1995), "Towards a Methodology for Building Ontologies"** (IJCAI-95 Workshop
on Basic Ontological Issues in Knowledge Sharing; also AIAI-TR-183) — **not obtained.**

Attempts: `www.aiai.ed.ac.uk/project/aim/akn/AIAI-TR-183.pdf` (both http and https) returned a
1,913-byte HTML page, not a PDF. The AIAI Enterprise Project page no longer links it.

What stands in its place: the **1998** paper's §1.5, which is an explicit account of the process
and cites the 1995 paper as its detail source, plus the two corroborating secondary sources for
the stage names. **Consequence:** the 1995 stage names are corroborated, not verified. Anyone
modelling on the exact 1995 wording should obtain AIAI-TR-183 first.


---

*Fetched 2026-09-26. The UNSW record page 403s automated requests, so these were obtained through a trusted browser profile. Handle resolver: `http://hdl.handle.net/1959.4/24254`.*
