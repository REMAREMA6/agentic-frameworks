# Case-based reasoning (CBR) methodology — foundations and LLM-era systems

- **Topic:** Case-based reasoning (CBR): the classic 4-RE cycle, knowledge containers, case-base maintenance, and LLM-era CBR architectures (storage, lookup, adaptation, retention) that ground the framework's planned error case bank and CBR sub-agent.
- **Sources:** Aamodt & Plaza 1994; de Mántaras et al. 2005; Ganesan & Chakraborti 2018; Hatalis, Christou & Kondapalli 2025 (arXiv 2504.06943); Guo et al. 2024 (DS-Agent, arXiv 2402.17453); Das et al. 2021 (CBR-KBQA); Guan, Xu & Rogers 2026 (OM-RAG, arXiv 2607.21911); Zhang et al. 2026 (arXiv 2605.12978); Regulagedda, Bangalore Krupashankar & Leake 2026 (ICCBR 2026); Goel et al. 2017 (AAAI-17); Smyth & Keane 1995; Craw & Aamodt 2018; Muñoz-Avila et al. 2010; Richter & Weber 2016.
- **Date accessed:** 2026-09-23 (all URLs listed at the bottom).
- **Capture note:** Full text fetched for the CBR-for-LLM-agents review (via ar5iv HTML), the arXiv abstracts of OM-RAG and "Useful Memories Become Faulty", the IJCAI-18 and ICCBR-26 metadata pages, the ACL Anthology CBR-KBQA entry, and the AAAI-17 "What's Hot in CBR" page. The Aamodt & Plaza 1994 PDF and the de Mántaras et al. 2005 PDFs return raw binaries to webfetch, so those two papers are represented via the review paper's characterisation plus the RRRR survey's own intro text (fetched from the CSIC-hosted PDF preview and the UCC metadata record). No claim below is invented; numbers and quotes come from the fetched sources.

## 1. The classic cycle — Aamodt & Plaza (1994)

The canonical statement of the CBR cycle. Aamodt & Plaza, "Case-based reasoning: foundational issues, methodological variations, and system approaches", AI Communications 7(1), 1994 (pages cited variously as 29–59 and 39–59 in different references).

> CBR operates on the idea that similar problems tend to have similar solutions by using experiences and knowledge stored in previous cases to solve new problems.

The cycle has four principal phases — the "4 REs":
1. **Retrieve** relevant cases from the case base / knowledge repository.
2. **Reuse** the knowledge embedded in the retrieved cases to address the current problem.
3. **Revise** (adapt) the proposed solution to fit the specific constraints of the target problem.
4. **Retain** the new problem-solution pair as a learned case for future reference.

Key properties (as restated across the reviewed literature):
- **Lazy learning / instance-based:** generalization is delayed until a specific problem is encountered — the case base itself holds the expertise, and knowledge is implicit in solutions rather than in rules.
- **CBR as the memory-intensive alternative to rule-based expert systems** (Kolodner 1992): cases can be entered without understanding them, which lowers knowledge-acquisition cost.
- **Cognitive roots:** episodic memory and analogical reasoning (Gentner et al.), casuistic reasoning that privileges experiential knowledge over abstract principles.
- **The similarity assumption:** "similar problems have similar solutions" — and self-reflection on when this assumption fails is itself a learning signal.

## 2. The 4 REs survey — de Mántaras et al. (2005)

de Mántaras, McSherry, Bridge, Leake, Smyth, Craw, Faltings, Maher, Cox, Forbus, Keane, Aamodt, Watson, "Retrieval, reuse, revision and retention in case-based reasoning", The Knowledge Engineering Review 20(3):215–240, 2005. DOI 10.1017/S0269888906000646.

- Restates the Aamodt & Plaza cycle as the field's shared model (the paper's Figure 1 diagrams Prior Cases / Case Base / Problem → RETRIEVE → Reuse → Revise → Retain → Updated Solution).
- Reviews decades of research on each of the four tasks; among the notable threads it covers:
  - **Retrieval:** retrieval is often two-stage — a first stage identifies the *footprint* case most similar to the target, a second searches a small related subset; structural similarity can be defined as "the most specific graph structure the target problem has in common with a stored case" plus transformation rules.
  - **Reuse:** can be as easy as returning the retrieved solution unchanged; the harder problem is *adaptable retrieval* — Smyth & Keane question that the most similar case is always the easiest to adapt ("sometimes the most similar [case] is not the one that is easiest to adapt").
  - **Revise/adaptation:** includes transformational adaptation for design (substitution, deletion, insertion; crossover on design structure).
  - **Retention and maintenance:** the paper argues the field moved from "case learning can be automatic" to *case-base maintenance* — a broader perspective on what to keep, update, and delete. Smyth & Keane's "Remembering to forget" (IJCAI-95, pp. 384–390) introduced competence-preserving case deletion; Smyth & McKenna (2001) formalised competence models for the maintenance problem.
- **Cognitive science foundations:** CBR mirrors human practice — we solve new problems by reusing adapted solutions to similar past problems; the survey ties CBR to analogical reasoning research (matching, retrieval, mapping, transfer).

## 3. Knowledge containers — Richter (1995/2016), Ganesan & Chakraborti (2018)

CBR knowledge lives in four "containers" that can be traded off against each other (Richter 1995; Richter & Weber, "Case-based reasoning: A Textbook", Springer 2016):
1. **Vocabulary** (the case representation).
2. **Case base** (the stored cases themselves).
3. **Similarity measure.**
4. **Adaptation rules.**

> The case base plays a special role because the cases can be entered without understanding them.

Ganesan & Chakraborti, "An Empirical Study of Knowledge Tradeoffs in Case-Based Reasoning", IJCAI 2018, pp. 1817–1823, DOI 10.24963/ijcai.2018/251:
- It is known that "knowledge can be interchanged between the containers", but the explicit interplay and how it is affected by the knowledge richness of the domain was not fully understood.
- They propose **footprint size reduction** as a unified measure for quantifying knowledge tradeoffs between containers, evaluated on synthetic and real datasets — giving "a unified way of estimating the impact of a given piece of knowledge in any knowledge container", and a way to characterise domains from ill-defined to well-defined.
- Their study "makes evident the need for maintenance approaches that go beyond case base and competence to include other containers and performance objectives."

Implication for a CBR design: you decide how much knowledge to put in the case representation (vocabulary), how much in cases, how much in the similarity metric, and how much in adaptation (or none — see §7). Adding rules later moves knowledge out of the cases; the same competence must be re-achieved.

## 4. CBR for LLM agents — the review (Hatalis, Christou & Kondapalli 2025)

"Review of Case-Based Reasoning for LLM Agents: Theoretical Foundations, Architectural Components, and Cognitive Integration", arXiv:2504.06943 (full text fetched via ar5iv). The most directly useful source for an LLM-agent-implemented CBR, because it formalises every stage in a way an agent can implement.

**4.1 Case representation.** A case is the tuple c = (P, S, O, M):
- P = problem space (features p1..pn)
- S = solution space (actions s1..sm)
- O = outcome space (success metrics o1..ok)
- M = metadata (temporal markers, environmental conditions, provenance)

Case library L = {c1, c2, ..., cl}. This gives a storage schema: problem + solution + outcome + metadata per case.

**4.2 Retrieval.** Retrieval as optimisation — find cases whose problem part is most similar to the query problem q:
- Cq = {ci in L | sim(q, Pi) ≥ τ} — a similarity threshold τ controls retrieval selectivity.
- Per-feature weighted similarity: sim(q, Pi) = Σ_j w_j · sim_j(q_j, p_ij) — you can weight which features matter.
- Semantic similarity via embeddings: sim_semantic(q, Pi) = E(q)·E(Pi) / (||E(q)||·||E(Pi)||) — cosine similarity in the LLM's latent space.
- **Hybrid retrieval:** R(q, L) = λ1·R_semantic ∪ λ2·R_feature ∪ λ3·R_structural — semantic embedding search + explicit feature matching + structural/pattern matching, with weighting coefficients.

**4.3 Adaptation.** The LLM itself performs adaptation: ŝ = A(q, Cq) = f_LLM(q, Cq, Θ), decomposed as **select → transform → compose**:
- A_select: identify the most relevant components of retrieved solutions.
- A_transform: modify them to align with the target problem's constraints.
- A_compose: integrate the transformed components into a coherent solution.
- Also named: **transformational adaptation** (substitution/deletion/insertion), **compositional adaptation** (weighted combination of multiple solutions), **generative adaptation** (the LLM synthesises a novel solution guided by retrieved cases).

**4.4 Retention (learning).** Retention is selective, gated by a utility function:
- Include c_new in L iff U(c_new, L) ≥ δ (a utility threshold).
- U(c_new, L) = α·novelty(c_new, L) + β·effectiveness(c_new) + γ·generalizability(c_new).
- I.e. keep a new case only if it is sufficiently novel relative to the library, effective, and generalizable — this is the mechanism that prevents the case base from growing unboundedly with redundant cases.

**4.5 Architectures in the review:**
- **DS-Agent** (Guo et al., ICML 2024): two stages — a development stage running the full CBR cycle to capitalise on expert knowledge; a deployment stage using a simplified CBR to adapt past successful solutions for direct code generation. Reported: "100% success rate in the development stage and a 99% one-pass rate in the deployment stage with GPT-4", outperforming other state-of-the-art LLM agents with cost efficiency.
- **Dynamic few-shot prompting** (Dannenhauer et al., ICML 2024): maintains a case base of problem-solution pairs (problem = natural language task description, solution = executable Python code); on a new problem it retrieves the most similar cases to guide the LLM, which adapts them to context. Improved over zero-shot and static few-shot prompting in generating task plans, "particularly in reducing common errors such as incorrect function calls, missed function calls, and improper ordering of operations", and identified seven distinct failure modes in LLM code generation. (Directly relevant to an error case bank: cases keyed by failure symptom.)
- **CaseGPT / CBR-RAG** (Wiratunga et al. 2024): semantic case search instead of database queries; or using the retrieval stage of CBR to augment LLM queries with contextually relevant cases (improved legal QA).
- **CBR-GDA** (Muñoz-Avila et al. 2010): two case bases — a Planning Case Base mapping state-goal pairs to expected states and plans, and a Mismatch-Goal Case Base mapping discrepancies (expected vs actual state) to new goals; enables discrepancy detection → explanation → goal formulation → goal management. Outperformed rule-based GDA and non-GDA replanners in adversarial scenarios.

**4.6 CBR vs CoT vs vanilla RAG (Table 1 of the review):**

| Dimension | CBR-LLM | CoT | Vanilla RAG |
| --- | --- | --- | --- |
| Knowledge Utilization | Experiential | Parametric | Reference-based |
| Reasoning Transparency | Precedent-based | Step-based | Source-based |
| Adaptation Capacity | High | Limited | Moderate |
| Domain Specificity | Explicit | Implicit | Reference-dependent |
| Learning Mechanism | Case acquisition | Parameter updates | Corpus expansion |
| Cognitive Capabilities | Rich | Limited | Moderate |
| Goal Reasoning | Dynamic | Static | Static |

Empirical summary in 7.6: "integrating CBR with language models improves both the accuracy and generalizability in logical fallacy detection" (Sourati et al. 2023); DS-Agent's 100%/99% numbers above; **Wilkerson 2024: "providing the nearest neighbor case, along with explicit statements of difference between the current problem and the retrieved case, elicited the highest user scores on trust metrics"** — case-based explanations beat domain-rule explanations on trust.

**4.7 Explanation of the 4.6 trust result for designing reports:** when the CBR agent reports a fix, presenting the matched case + "here is how your problem differs from it" is the most convincing format.

**4.8 Cognitive dimensions (Craw & Aamodt 2018, via the review):** self-reflection (understanding contexts a case applies to; domain insight — dense similar-case clusters = high confidence regions, sparse regions = need slow deliberation), introspection (understand whether failures come from retrieval — wrong cases — or adaptation — wrong transformation), curiosity (identifying knowledge gaps: known unknowns vs unknown unknowns). These give the *meta* design for a CBR agent: it should be able to say "my case bank has nothing similar" (a gap) rather than forcing a match.

## 5. A production error case bank — OM-RAG (Guan, Xu & Rogers 2026)

"Leveraging Resolved Incident History for LLM-Assisted Software Bug Diagnosis", arXiv:2607.21911 (IEEE SMC 2026). The closest published analogue to the framework's planned error case bank:

- Problem statement: "Effective software bug diagnosis requires two ingredients: the right knowledge source (operational failure history, not just system documentation) and the right retrieval structure (structured records, not unstructured chunks)." Current RAG approaches fall short on one or both.
- **OM-RAG indexes resolved issues as structured symptom → root-cause → resolution triples and retrieves the most similar historical precedent via single-hop embedding.** It operationalises the Knowledge component of the MAPE-K feedback loop with the system's own resolved failure history.
- Results (controlled four-configuration ablation): **Diagnosis Accuracy 0.931, Fix Correctness 0.809**, outperforming chunk-based retrieval (+186%) and a documentation-anchored concept graph (+77%); model-free retrieval metrics (mean similarity 0.880) independently corroborate the ranking.
- Direct transfer to our error case bank: store past failures as **structured symptom → root cause → fix** records (not free-text chunks), and retrieve the most similar precedent by embedding similarity before reasoning about a new error.

## 6. The retention warning — Zhang et al. (2026)

"Useful Memories Become Faulty When Continuously Updated by LLMs", arXiv:2605.12978. The cautionary result that must shape the case bank's maintenance policy:

- Two memory forms: **episodic traces** (raw trajectories of what happened) vs **consolidated abstractions** (LLM-rewritten schema-like lessons).
- Finding: LLM-consolidated memories "are often faulty even when derived from useful experiences. As consolidation proceeds, memory utility first rises, then degrades, and can fall below the no-memory baseline."
- Stark example: "even when consolidating from ground-truth solutions, GPT-5.4 fails on 54% of a set of ARC-AGI problems it had previously solved without memory" — the regression traces to the consolidation step, not the experience.
- In a controlled environment exposing Retain/Delete/Consolidate actions, "agents preserve raw episodes by default and double the accuracy of their forced-consolidation counterparts"; disabling consolidation entirely (episodic management only) matches this auto regime.
- Practical guidance: **"robust agent memory should treat raw episodes as first-class evidence and gate consolidation explicitly rather than firing it after every interaction"**; reliable memory requires LLMs "that can consolidate without overwriting the evidence they depend on."

Implication for the case bank: store raw, verified records of each solved error (the agent's own work log + what actually fixed it). Do NOT let a sub-agent rewrite old cases into summaries on every interaction; treat any consolidation/abstraction step as an explicit, gated, reviewable operation — or skip it and keep raw cases.

## 7. Keep adaptation simple — Regulagedda, Bangalore Krupashankar & Leake (2026)

"Keep Adaptation Simple: Implicit vs. Explicit Adaptation for LLM-Based CBR", ICCBR 2026 (LNCS, pp. 285–300; DOI 10.1007/978-3-032-33865-5_18).

- The paper "dissects the critical differences between explicit and implicit adaptation strategies, revealing a surprising truth: **less is often more**."
- Explicit adaptation = hand-coded/rule-based transformation of retrieved solutions; implicit adaptation = letting the LLM adapt naturally when given the retrieved case (the review's generative adaptation).
- For an LLM-implemented CBR, the finding points to making the case available to the model and letting it adapt implicitly, rather than building an adaptation-rule engine.

## 8. Neuro-symbolic case reuse — Das et al. (2021)

"Case-Based Reasoning for Natural Language Queries over Knowledge Bases" (CBR-KBQA), EMNLP 2021, pp. 9594–9611; DOI 10.18653/v1/2021.emnlp-main.755; arXiv 2104.08762.

- CBR-KBQA = a nonparametric memory storing cases (question + logical form) + a parametric model that generates a logical form for a new question by retrieving relevant cases.
- On CWQ it outperformed the then-state-of-the-art by **11% accuracy**.
- New cases are usable **without any further training**: injecting a few human-labeled examples into the case memory lets it generate logical forms containing unseen entities and relations.
- Has an explicit **revise** step at inference: if the retrieved cases lack needed relations, it injects relevant simple cases to reuse those relations (works with expert-in-the-loop injection).
- Relevance: the case bank needs zero-retraining ingestion — a new solved error becomes usable as soon as it is stored.

## 9. Context — "What's Hot in Case-Based Reasoning" (Goel et al., AAAI-17)

Short position/review: "Case-based reasoning addresses new problems by remembering and adapting solutions previously used to solve similar problems. Pulled by the increasing number of applications and pushed by a growing interest in memory intensive techniques, research on case-based reasoning appears to be gaining momentum." The memory-intensive framing is why CBR resurfaces in the LLM-agent era (LLM long-term memory = the case bank).

## 10. Synthesis — implications for a video-editing agent's error case bank

Derived from the sources above (this section is the framework's own inference, not paper text):

- **Case schema (from §4.1 and §5):** one case per solved error = Problem (symptom: command, error message, expected vs actual) + Solution (the fix that worked, verified) + Outcome (how verified) + Metadata (date, project, workspace, tool versions, related files). Store the symptom-to-root-cause-to-fix triple explicitly, not unstructured logs.
- **Lookup (§4.2, §5):** before reasoning about a new error, embed the symptom and retrieve the most similar cases (cosine similarity over the case's problem text); optional feature weights; a similarity threshold τ below which the agent treats the case as "no similar precedent" (a knowledge gap — report it, do not force a match).
- **Adaptation (§4.3, §7):** prefer implicit adaptation — give the retrieved case(s) + a statement of how the current error differs, and let the model adapt the stored fix. Keep adaptation rules out where possible.
- **Retention (§4.4, §6):** a new case is stored only after the fix is verified (effectiveness) and only if it adds novelty (utility threshold); keep raw verified records as first-class evidence; never auto-rewrite existing cases into abstractions after every interaction.
- **Retrieval-first workflow (§5):** the error-handling path is: STOP → read the error → retrieve similar cases → reuse/adapt a verified fix → verify → retain. This is the research-first rule given a machine: check the case bank before reasoning or trial-and-error.
- **Reporting (§4.7):** when presenting a reused fix, show the matched case and the explicit difference between it and the current problem — that is the format shown to maximise trust.
- **Metacognition (§4.8):** a CBR sub-agent should classify its own failures: retrieval failure (no similar case / wrong match) vs adaptation failure (right case, wrong fix) — and surface case-bank gaps as "known unknowns".

## Source URLs

- Aamodt & Plaza 1994 PDF (raw binary for webfetch): https://www.iiia.csic.es/~enric/papers/AICom.pdf ; citation record: https://dl.acm.org/doi/10.5555/196108.196115
- de Mántaras et al. 2005 (RRRR survey): https://www.iiia.csic.es/~mantaras/RRR_paper_KER.pdf ; https://folk.idi.ntnu.no/agnar/publications/KER-05-mantaras-et-al.pdf ; metadata: https://research.ucc.ie/en/publications/retrieval-reuse-revision-and-retention-in-case-based-reasoning ; DOI 10.1017/S0269888906000646
- Ganesan & Chakraborti, IJCAI 2018: https://www.ijcai.org/proceedings/2018/251 ; DOI 10.24963/ijcai.2018/251
- Review of CBR for LLM Agents: https://arxiv.org/abs/2504.06943 ; full text: https://ar5iv.labs.arxiv.org/html/2504.06943
- OM-RAG: https://arxiv.org/abs/2607.21911
- Useful Memories Become Faulty: https://arxiv.org/abs/2605.12978
- CBR-KBQA: https://aclanthology.org/2021.emnlp-main.755/ ; DOI 10.18653/v1/2021.emnlp-main.755 ; arXiv 2104.08762
- Keep Adaptation Simple (ICCBR 2026): https://researchr.org/publication/iccbr-2026 ; DOI 10.1007/978-3-032-33865-5_18 ; Springer: https://link.springer.com/book/9783032338648
- What's Hot in CBR (AAAI-17): https://ojs.aaai.org/index.php/AAAI/article/view/10643/10502
- Smyth & Keane, "Remembering to forget" (IJCAI-95): cited in https://ai-cbr.cs.auckland.ac.nz/biblio/CBR%20techniques.html (IJCAI-95 pp. 384–390)
- DS-Agent: arXiv 2402.17453 (full-text fetch truncated; numbers quoted from the review paper §7.6)
- CBR-GDA (Muñoz-Avila et al. 2010) and Craw & Aamodt 2018: cited via the review paper's reference list (ICCBR 2010 pp. 228–241; ICCBR 2018 pp. 62–77)