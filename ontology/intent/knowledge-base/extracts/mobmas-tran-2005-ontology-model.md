# Extract — MOBMAS (Tran 2005 thesis), material verified 2026-09-27

**Source file:** `../mobmas/mobmas-tran-2005-thesis.pdf`
**Full citation:** Tran, Quynh Nhu (2005). *MOBMAS: A methodology for ontology-based multi-agent
systems development.* PhD thesis, University of New South Wales. 475pp.
DOI `10.26190/unsworks/23631`. Licence CC BY-NC-ND 3.0 AU. Fetched 2026-09-26 (see
`../SOURCES.md`).

## Why this file exists

`../SOURCES.md` already records the verified §6.2.5 Ontology Manager material, the citation
table, and the §6.4.4.3 drift-control passage. This file adds the passages verified on
2026-09-27 that were **not yet in the index**, plus the two that resolve or extend it.

**Not re-fetched**, per the brief. Text was read from the existing PDF in the repo
(`pdftotext` to a scratch path outside the repo). Extraction emitted non-fatal malformed
page-action warnings for pages 20, 184 and 362; the passages below are outside those pages and
were read as clean prose.

Verbatim, with `fi`/`fl` ligatures restored where the text layer mangled them. Bracketed text is
a transcriber's note.

---

## 1. What the Ontology Model Kind is, and that it is never finished

> **§6.2.4 Step 4 – Develop Ontology Model**
>
> MOBMAS captures all ontologies required by the target MAS in an Ontology Model Kind. This
> model kind is subject to ongoing refinement and verification throughout the development process
> of MOBMAS.

## 2. The four-type taxonomy, and that only one type is needed for software

> **§6.2.4**
>
> Previously in Section 2.3.3, a taxonomy of ontology has been presented. This taxonomy defines
> four types of ontology based on their level of generality: Top-level ontologies, Domain
> ontologies, Task ontologies and Application ontologies. The former three types are generic
> across applications since they are independent of the tasks at hand and/or the domains at hand.
> Meanwhile, Application ontologies are specific to a particular application because concepts in
> these ontologies are related to both domains and tasks at hand (Guarino 1998; van Heijst et
> al. 1997; Gennari et al. 1994).
>
> In the context of software system development, only Application ontologies need to be defined
> and used. This is so because a software system only needs to concern with those concepts that
> are specific to the application at hand (Guarino 1998).

## 3. MAS vs Resource Application ontologies — and the relations clause

> **§6.2.4**
>
> In the development of MAS in particular, MOBMAS recommends classifying Application ontologies
> into two categories: MAS Application ontologies and Resource Application ontologies.
>
> - MAS Application ontologies: conceptualise the application provided by the target MAS. In
>   particular, they define all the concepts and relations that the agents need to know and share
>   about the MAS application (e.g. about the target domains and tasks). By committing to and
>   sharing these MAS Application ontologies, agents in the system are equipped with the (same)
>   conceptual knowledge of their application, thereby being able to operate and communicate with
>   each other.
>
> - Resource Application ontologies: conceptualise the application provided by a resource in the
>   MAS system. In particular: [two cases follow — processing application systems, and
>   information sources]
>
> Resource Application ontologies are only necessary for heterogeneous MASs that contain
> non-agent software resources apart from agents. In these systems, only agents that directly
> interface with the resources will need to hold knowledge of the Resource Application
> ontologies, since only these agents are required to know about the conceptualisation of the
> resources' applications.

## 4. The Ontology Model carries the mappings between ontologies (chapter 7 evaluation)

> **Chapter 7, AOSE comparison**
>
> MOBMAS' step "Develop Ontology Model" (c.f. Section 6.2.4). This step produces an Ontology
> Model to capture all of the application ontologies of the target MAS and the semantic mappings
> between these ontologies.

> **Chapter 7**
>
> Regarding its model definitions, MOBMAS integrates ontologies into five of its nine model
> kinds, namely:
> - Ontology Model Kind;
> - Agent Class Model Kind;
> - Resource Model Kind;
> - Agent Behaviour Model Kind; and
> - Agent Interaction Model Kind.

## 5. Development also runs the other way — it finds concepts the system lacks

> **Chapter 7, AOSE comparison**
>
> In addition, MOBMAS also addresses how the MAS development process can assist in the
> engineering of ontology. Specifically, the investigation of system's functionality, agent
> goals, plans, reflexive rules, actions and exchanged messages helps to identify and validate
> the concepts to be included in ontologies.

> **Chapter 7, item 3**
>
> MOBMAS uses ontological concepts to formulate the content of the exchanged messages
> (particularly the datatypes of the exchanged variables), and requires the developer to validate
> the formulated messages against the ontologies in the Ontology Model and vice versa.

## 6. Chapter 7.2.3 — the two refinements that bear on the Ontology Manager

> **Chapter 7.2.3, item 14**
>
> Use UML "dependency relationship" to depict ontological mappings in the Ontology Diagram instead
> of UML "association relationship".

> **Chapter 7.2.3, item 15**
>
> Refine step "Identify Ontology Management Role" of the "Analysis" activity to note that
> "ontology manager" agent classes may have been provided by the development platform as built-in
> components. These agent classes therefore do not have to be designed from scratch.

`../SOURCES.md` flagged this refinement as "read that before modelling anything on that step."
**Now read.** It says the OM agent class may already be supplied by the platform and need not be
designed from scratch. It does **not** say the OM is optional, though §6.2.5 presents direct
access to the ontology as an alternative to going through the OM — see the discrepancy note in
`../SOURCES.md`.
