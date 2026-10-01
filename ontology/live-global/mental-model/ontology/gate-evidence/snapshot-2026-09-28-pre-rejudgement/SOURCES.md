# Knowledge base — MOBMAS + Uschold & King

**What this is:** the gathered source material for the ontology agent's knowledge base.

**Two halves, fetched at different times by different hands:**

- **MOBMAS** was fetched and verified on 2026-09-26, before the knowledge-base task was written.
  **Do not re-fetch it.**
- **The Uschold & King half was gathered on 2026-09-27** under TASK-007 Group 1, and is
  incomplete in one respect — see §3 and §6 below.

**Owner:** the ontology agent's knowledge base (TASK-007, Group 1). **The Ontology Model itself is not here** — it lives one level up in `ontology/ontology.yaml` and `ontology/permanent-rules.md`. This folder is fixed evidence, not a live record.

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
| D5 | Our ontology is a complete ontology | MOBMAS §6.2.4: application ontologies define "all the concepts **and relations** that the agents need to know and share". Ours is concepts-only after TASK-013 | **divergence, deliberate, unresolved** |
| D6 | The Ontology Manager is a role to be designed | MOBMAS ch. 7.2.3 item 15: the OM agent class "may have been provided by the development platform as built-in components… do not have to be designed from scratch" | consistent with our adaptation (§2) |

**D5 is the one that matters.** It is a real, deliberate divergence from the source, not an
error to be quietly carried as agreement. The KB records it so a later reader does not read
MOBMAS's endorsement of relations as endorsement of *our* relations.

> **Withdrawn claim, 2026-09-28 — recorded so it is not repeated.** On that date a change was made
> to this row and to the whole mental model, on the statement that the owner had ruled relations
> and constraints **in scope**. **The owner never said that.** The concepts-only position recorded
> above was introduced by the Architect, not by the owner: the owner's rule is about **links
> between agents** (see below) and was wrongly turned into a claim about ontology content. **D5 is
> restored to the row above, and the change was reverted.** The owner's actual rule, which stands
> untouched and was never in question: *an agent must not link to another agent in its identity,
> and must not link in its mental model; linking to another agent is allowed only in skills or
> commands, and only when a specific instruction needs it.*
>
> **What survives from that episode is a lesson about this file, not about the ontology.** This
> file is the one door a claim enters the model from outside the material, and D5's divergence was
> carried forward on a MOBMAS citation that **says the opposite**. The check that would have caught
> it is now recorded at `fence-rule.md`, "a citation that *refutes* a claim is not a citation that
> supports it". **The rule this file was already protecting is the one that held:** read the source,
> and do not let a claim in circulation pass as agreement.

---

## 5. Material deliberately excluded from this knowledge base

Per approved `tasks.md` 1.1 and `design.md` Decision 1 (ruling 15), the KB is **not** built from
this repository's own ontology artifacts as source material. Excluded:

| Excluded | Why |
|---|---|
| `ontology/ontology.yaml` | describes our own system; a model built from it would only restate what the Ontology Manager already enforces deterministically |
| `ontology/permanent-rules.md` | same |
| `openspec/specs/ontology/spec.md` | same |

**Tension to note:** `task.md:77-79` calls these files "sources, not things to rewrite." That is
compatible with *reading* them and incompatible with *building the KB from* them. This KB
follows the approved plan (build from the external literature) and uses the repo artifacts only
for claim-checking, which is what `task.md:83` asks for. Both statements are recorded here
rather than one being dropped.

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
