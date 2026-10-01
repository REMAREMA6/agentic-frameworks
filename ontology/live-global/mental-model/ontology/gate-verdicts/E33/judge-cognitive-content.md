# Judge verdict — E33

verdict: PASS

reason: The item is a decision heuristic with a diagnostic test ("check whether a proposed concept is a role before treating it as a primary concept"), not a restatement — it encodes a precedence rule (roles are secondary and defined in terms of the primary relationship; legal entities + relationships are primary), a root-cause diagnosis of why a chosen method (top-down) misfires, a named failure signature (A/B dispute, double statements, lending to existing debtors), and a trade-off position (middle-out over top-down and bottom-up) that only an expert would apply when deciding what is fundamental.

evidence used:
- /tmp/opencode/mma-gate/p96.txt lines 757-843 (the only evidence read):
  - 757 §5.2.7 "Deciding what to do next" — the decision context
  - 762-764 do not commit to a meta-ontology up front; let consideration of concepts and their interrelationships determine it; keep role/entity/relationship/type/instance used consistently
  - 771-773 work-area ordering by semantic overlap: overlap = most important to get right first, because mistakes there cost the most rework (a priority judgment)
  - 775-784 middle-out vs top-down/bottom-up; what counts as "fundamental/basic" is the pivot; expertise can shift what is basic
  - 790-798 trade-off analysis: bottom-up (detail, effort, missed commonality, inconsistency, rework) vs top-down (arbitrary imposed high-level categories, instability, missed commonality)
  - 821-824 failure signature of top-down: same entity cannot be recognised as both buyer and seller w.r.t. a given organisation — the A/B mutual-debt complaint
  - 825-826 the precedence/root-cause claim: primary concepts are the legal entities and their relationships (sale agreement); buyer and seller are secondary concepts, roles defined in terms of the sale agreement
  - 827-832 consequence of getting this precedence wrong: systems on roles-as-primary cannot recognise multiple roles mapping to one legal entity → banks lend to companies already in debt, duplicate statements per account
  - 833-842 the strategy that avoids it: BSDM/middle-out, shared understanding as unifying framework, with stability as the benefit that makes generic models reusable

basis: The governing mental model is the ontology/expert-method mental model of P96 §5.2.7 "Deciding what to do next" — how an ontology practitioner decides what is fundamental (middle-out, role vs entity vs relationship precedence, stability and rework cost as the criteria). Judged against that, the item is a judgment/strategy a practitioner exercises (is this candidate concept a role or an entity? which concept must be primary so the model stays stable?), not a fact a non-expert could restate.
