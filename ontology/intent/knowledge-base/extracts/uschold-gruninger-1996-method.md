# Extract — Uschold & Grüninger (1996), *Ontologies: principles, methods and applications*

**Source file:** `../uschold-king/uschold-gruninger-1996-ker.pdf`
**Full citation:** Uschold, M. and Grüninger, M. (1996). *Ontologies: principles, methods and
applications.* The Knowledge Engineering Review, Vol. 11, No. 2, pp. 93–136.
DOI `10.1017/S0269888900007797`. Open access.
**Fetched:** 2026-09-27 from `https://maxapress.com/data/article/ker/preview/pdf/S0269888900007797.pdf`
(sha256 `16cfd3ba6dbf793a…`, 44pp).

## Fidelity note

These are **verbatim extracts**, transcribed from the PDF's text layer. The only change is
typographic: the PDF text layer renders `fi`/`fl` ligatures as `®`/`¯` and mis-sorts some
headings. Those are restored here (`de®nitions` → `definitions`, `brie¯y` → `briefly`) and
headings are given their true numbers. Body wording, clause order, and emphasis are unchanged.
Anything not in the source is in `[square brackets]` and is a transcriber's note, not the author.

Two heading numbers are affected by the text layer and are given here by their true values,
with the raw-layer form noted: §5.1 (raw layer renders "5.7"), §5.2.1 (raw layer renders
"5.2.7"), §5.4 (raw layer renders "5.4 Mela-ontology" for "Meta-ontology").

**Author note:** this 1996 paper is by Uschold and **Grüninger**, not Uschold and King. The
1995 paper is the Uschold & King one. See `../SOURCES.md`.

---

## 1. The informal methodology — four phases

> **§5 Ontology capture** (opening)
>
> We do not present this as a set of normative guidelines, supposing that it is better than all
> other approaches. Rather, it is one approach which worked well in our particular
> circumstances. The emphasis here will be on informal techniques, where the output is a
> "semi-informal" ontology consisting of very carefully defined terms expressed in a restricted
> natural language (e.g. in the form of a glossary). In section 6 we describe a more formal
> approach which is better suited to a different set of circumstances.
>
> We consider the following four phases in turn: scoping, producing definitions, review and
> development of a meta-ontology.

**The four informal phases:** scoping → producing definitions → review → development of a
meta-ontology.

## 2. Scoping — brainstorming, and when the group is not enough

> **§5.1 Scoping — Brainstorming**
>
> Have a brainstorming session to produce all potentially relevant terms and phrases; at this
> stage the terms alone represent the concepts, thus concealing significant ambiguities and
> differences of opinion.
>
> Brainstorming worked well for us; however, if collectively, those involved possess
> insufficient domain expertise, another corpus of knowledge may need to be consulted to ensure
> adequate coverage.

> **§5.1 Scoping — Grouping**
>
> Structure the terms loosely into work areas corresponding to naturally arising sub-groups. In
> our case, groups arose such that terms were more related to other terms within the same group
> than they were to terms in other groups. Specifically, for each term:
> - provisionally categorise it for inclusion or exclusion, or note it as a borderline case.
>   This was determined mainly by reference to a previously agreed requirements document;
> - keep notes to record such decisions for future reference;
> - group similar terms and potential synonyms together for further consideration.
>
> Finally, identify semantic cross-references between the areas; i.e. concepts that are likely
> to refer to or be referred to by concepts in other areas. This information can be used to help
> identify which work area to tackle first to minimise likelihood of re-work.

## 3. Producing definitions — the main work of building

> **§5.2 Produce definitions**
>
> During scoping, most of the important concepts and many terms will have been identified. The
> main work of building an ontology is producing definitions.

> **§5.2.1 Deciding what to do next — Determining meta-ontology**
>
> Initially, do not commit to any particular meta-ontology. Doing so may constrain thinking and
> potentially lead to inadequate or incomplete definitions. Also, if it ends up being wrong, many
> [terms would have to be re-worked].

## 4. The formal methodology — six steps, and the figure that names them

> **§6.2 Overview of a formal methodology**
>
> For any given ontology, the goal is to agree upon a shared terminology and set of constraints on
> this terminology. We must agree on the purpose and ultimate use of our ontologies. We must
> therefore provide a mechanism guiding the design of ontologies, as well as providing a
> framework for evaluating the adequacy of these ontologies. Such a framework allows a more
> precise evaluation of different proposals for an ontology, by demonstrating the competency of
> each proposal with respect to the set of questions that arise from the applications. These
> justify the existence and properties of the objects within the ontology.
>
> This section gives an overview of the methodology used in the Enterprise Integration Laboratory
> for the design and evaluation of integrated ontologies. Figure 5 outlines this methodology. It
> consists of the following steps:
>
> 1. Capture of motivating scenarios.
> 2. Formulation of informal competency questions.
> 3. Specification of the terminology of the ontology within a formal language such as first-order
>    logic.
> 4. Formulation of formal competency questions using the terminology of the ontology.
> 5. Specification of axioms and definitions for the terms in the ontology within the formal
>    language.
> 6. Justification of the axioms and definitions by proving characterisation theorems.

**Figure 5** (as labelled in the source), "Procedure for a formal approach to ontology design and
evaluation", gives this flow:

| Motivating Scenarios | Informal Competency Questions | Formal Terminology |
|---|---|---|
| | | Formal Competency Questions |
| | | Formal Axioms |
| Completeness Theorems | | |

[Transcriber's note: the table above reproduces Figure 5's labels and their left-to-right
arrangement; the original figure is a flow diagram, not a table, and the vertical placement of
"Completeness Theorems" is approximate.]

## 5. Motivating scenarios — the rationale an object must have

> **§6.3 Motivating scenarios**
>
> The development of ontologies is motivated by scenarios that arise in the applications. In
> particular, such scenarios may be presented by industrial partners as problems which they
> encounter in their enterprises. The motivating scenarios are story problems or examples which
> are not adequately addressed by existing ontologies. A motivating scenario also provides a set
> of intuitively possible solutions to the scenario problems. These solutions provide an informal
> intended semantics for the objects and relations that will later be included in the ontology.
>
> Any proposal for a new ontology or extension to an ontology should describe one or more
> motivating scenarios, and the set of intended solutions to the problems presented by the
> scenarios. This provides a rationale for the objects in an ontology, particularly in cases when
> there are different objects in different proposals for the same ontology. By providing a
> scenario, we can understand the motivation for the prior ontology in terms of its applications.

## 6. Competency questions — the demand, and the anti-triviality rule

> **§6.4 Informal competency questions**
>
> Given the motivating scenario, a set of queries will arise which place demands on an underlying
> ontology. We can consider these queries to be expressiveness requirements that are in the form
> of questions. An ontology must be able to represent these questions using its terminology, and
> be able to characterise the answers to these questions using the axioms and definitions. These
> are the informal competency questions, since they are not yet expressed in the formal language
> of the ontology.
>
> By specifying the relationship between the informal competency questions and the motivating
> scenario, we give an informal justification for the new or extended ontology in terms of these
> questions. This also provides an initial evaluation of the new or extended ontology; the
> evaluation must determine whether the proposed extension is required or whether the competency
> questions can already be answered by existing ontologies.
>
> It may happen that people have prior informal ontologies for some application. In this case,
> for every object, attribute, relation, and axiom in the prior ontology or proposed extension to
> the ontology, there should first be an informal competency question which requires the objects
> or constraints defined with the object.
>
> Ideally, the competency questions should be defined in a stratified manner, with higher level
> questions requiring the solution of lower level questions. It is not a well-designed ontology
> if all competency questions have the form of simple lookup queries; there should be questions
> that use the solutions to such simple queries.

**Figure 6** (as labelled in the source) gives the structure of a competency question: *How do we
use the solution to the question? (Rationale)*, given *input data*, *assumptions*, *constraints*,
and a *query*; and *What do we need to know in order to answer the question?*

## 7. Equivalence, and the core/extensions relationship

> **§6.7 Specification of formal axioms** (closing)
>
> axiomatisations can represent a competency question and characterise its solutions, then they
> are equivalent with respect to the question, and any comparison must use other criteria.
>
> In some applications, there may be a common core ontology that is shared, while different
> groups use extensions specific to their applications. If this is the case, it is necessary to
> explicitly characterise the relationships between the core and the different extensions. In
> fact, the advantage of specifying ontologies in formal languages is that we are able to
> represent and reason about the ontological commitments for different applications.

## 8. Completeness theorems — the extension test

> **§6.8 Completeness theorems**
>
> Once the competency questions have been formally stated, we must define the conditions under
> which the solutions to the questions are complete. This forms the basis for completeness
> theorems for the ontology. These theorems have one of the following forms, where T_ontology is
> the set of axioms in the ontology, T_ground is a set of ground literals (instances), Q is a
> first-order sentence specifying the query in the competency question, and $ is a set of
> first-order sentences defining the set of conditions under which the solutions to the problem
> are complete:
>
> [Transcriber's note: the four theorem forms are set-theoretic entailment statements printed in
> the source; they are not reproduced here because the glyph layer is unreliable. They are stated
> in the source immediately after this sentence and end with: "All models of T_ontology ∪
> T_ground agree on the extension of some predicate P."]
>
> Completeness theorems can also provide a means of determining the extendibility of an ontology,
> by making explicit the role that each axiom plays in proving the theorem. Any extension to the
> ontology must be able to preserve the completeness theorems.
