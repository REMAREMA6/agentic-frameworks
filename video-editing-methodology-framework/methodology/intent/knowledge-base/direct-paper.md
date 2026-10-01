# DIRECT: Video Mashup Creation via Hierarchical Multi-Agent Planning and Intent-Guided Editing

- **Title:** DIRECT: Video Mashup Creation via Hierarchical Multi-Agent Planning and Intent-Guided Editing
- **Author/Site:** Ke Li, Maoliang Li, Jialiang Chen, Jiayu Chen, Zihao Zheng, Shaoqi Wang, Xiang Chen — arXiv (Peking University / HUST)
- **Source URL:** https://arxiv.org/pdf/2604.04875
- **Date accessed:** 2026-09-06

Captured from the arXiv PDF (arXiv:2604.04875v1, 6 Apr 2026, DOI 10.48550/arXiv.2604.04875, CC-BY 4.0). Scope: the rule / intent-guided editing formulation, the closed-loop Guidance–Editing–Validation workflow, and the rejecting validator implementation (reject-and-fix is normal). Metadata: Video Editing, Multi-Agent System, Multimodal Retrieval; project page https://github.com/AK-DREAM/DIRECT.

---

## 1. Formulation of the rule (low-level metrics + high-level goals)

> To systematically address video mashup creation as a MMCSP, we first characterize the problem space and formalize it by defining a set of sub-objectives comprising both low-level metrics and high-level goals. Finally, we formulate it into a unified optimization objective to guide the automated creation process.

**Low-Level Metrics** (explicit, quantifiable, across three multimodal dimensions):

- *Semantic - Prompt Relevance (m1):* the semantic relevance between a selected shot and the user prompt.
- *Motion Continuity (m3):* visual continuity across transitions.
- *Framing Consistency (m4):* the shot boundary saliency match — the saliency map at the end of one shot vs. the start of the next.
- *Beat-Cut Synchronization (m5):* sync score based on temporal proximity between the shot boundary and its closest musical beat.
- *Energy Correspondence (m6):* Spearman correlation between average optical flow magnitude of the shot and RMS energy of the music track.

**High-Level Goals:**

> Global Structural Alignment (Gglobal). This objective defines the multimodal structural alignment of the mashup, where the narrative flow, visual elements, and musical progression are orchestrated along a unified timeline to form a coherent global structure.
>
> Local Segment Cohesion (Glocal). Are the visual transitions fluid, and does the synergy between shot semantics and editing styles reflect professional-grade aesthetics?

The rule behind the system: rely on explicit low-level metrics alone often results in a "hollow" video — a collection of well-matched but disjointed shots lacking a holistic structure and local segment cohesion. Editing intent must carry the high-level goals down into the low-level optimization.

## 2. The hierarchical agents

> DIRECT decomposes the complex task into three collaborative modules: (1) The Screenwriter acts as the structural architect… to establish global structural alignment. (2) The Director acts as the middleware, synthesizing visual content with dynamic editing styles to formulate adaptive editing intents that embody local segment cohesion. These abstract intents are then translated into explicit constraints for precise execution. (3) The Editor serves as the executor, performing intent-guided shot retrieval and orchestration to optimize low-level coherency metrics.

## 3. Intent-driven guidance (the editing rule the Director applies)

>The Director partitions each musical section into shorter segments and generates a detailed editing guidance for each segment, including three constraints: (1) Semantic Query (qsem): it expands abstract section keywords into a concrete visual subject for this segment (e.g., motorcycle speeding on the street), filtering the footage library to construct a semantically relevant shot pool. (2) Editing Heuristic (wheu): the Director selects an optimal heuristic from predefined templates (e.g., Motion-Continuity-First vs. Semantic-Precision-First)… ensuring that the Editor prioritizes metrics that align with the specific editing intent. (3) Rhythmic Pacing (τpace): it defines the temporal structure for the segment (e.g., four shots with a 2-beat duration each), ensuring precise beat-cut alignment by matching shot boundaries to musical beats, while modulating the editing pace to reflect the editing intent.

## 4. Closed-loop Validation — the rejecting validator

>A non-trivial challenge in automatic editing is that the Editor may fail to produce shot sequences that align with the Director's guidance… To address this, the Director employs an MLLM-based validator to assess the candidate shot sequences returned by the Editor. If all candidates fail to meet the guidance criteria, the Director dynamically relaxes or alters the semantic query based on validation feedback (e.g., generalizing "man sprinting through dark alley" to "man running fast"). This adaptively expands or shifts the relevant shot pool, allowing the system to escape local optima caused by insufficient shots. This process repeats until a satisfactory sequence is selected or the maximum retry limit is reached.

**Empirical evidence that reject-and-fix is normal:** the validator detects editing failures with a **31% rejection rate** (Acceptance/Rejection figure: Reject 31% / Accept 69%), and the retry-round distribution shows 20% of sequences retried once and 11% retried twice or more (Fig. 7: "Effectiveness of Closed-Loop Validation. The validator detects editing failures (31% rejection rate) and prompts query adjustment to ensure sequence coherence"). A worked example: initial query "A man sprinting through a crowded alley, chased by enemies" → validator verdict "The result contains irrelevant shots and mismatches the query. Try to relax the semantic constraint." → adjusted query "A man running fast on the street" → accepted with verdict "The result perfectly captures the high-energy sprinting action on urban streets with coherent motion."

## 5. The validator's implementation (Director – Validation prompt, from the appendix)

> Role: Quality Assessment Specialist: A senior film editor specialized in evaluating video candidates from beam search results, focusing on narrative alignment, rhythmic pacing, and visual continuity.
>
> Task: Evaluate a batch of video candidates against the "Retrieval Query" and "Guidance Profile." Select the optimal candidate for the current segment or reject the entire batch if no candidate meets the minimum cinematic standard.
>
> Operational Guidelines:
> 1. Semantic Alignment: Verify if the candidate matches the core subject and action of the retrieval query (apply reasonable tolerance for non-literal matches).
> 2. Structural Integrity: Check for visual coherence, avoiding technical glitches, jarring transitions, or artifacts.
> 3. Selection Pragmatism: Prioritize selection over rejection unless candidates are fundamentally unrelated to the query or aesthetically broken.
> 4. Error Feedback: If rejecting all candidates, provide specific diagnostic reasons and actionable suggestions for query re-generation or subject switching.
>
> Output Format (Strict JSON): { "success": boolean, "best_candidate": int | null, "verdict": string, "issues": ["string"], "suggestions": ["string"] } — where issues are specific flaws identified in candidates, and suggestions are feedback for the Director if success is false.

## 6. Error adaptation on rejection (Director – Semantic Query prompt)

> Error Adaptation: If a "Prior Failure" is provided, analyze the feedback and further generalize the description or switch to a different subject within the same vibe to resolve the rejection. … Diversity Protocol: Review the previous 4 segments' queries to ensure visual variety. Avoid repeating the same subjects or actions to maintain montage dynamism.

## 7. Failure case / honest limit

> Agent Hallucination and Retrieval Failure: Despite our closed-loop validation designed to dynamically relax semantic constraints, MLLM agents occasionally generate highly specific queries absent from the available library. Exhausting the retry limit forces the system to fall back on suboptimal sequences.

## 8. What the paper reports

> DIRECT outperforms all baselines by a significant margin across all three dimensions [Global Structural Alignment, Local Segment Cohesion, Overall Quality]. Most notably, our method achieves an average score of 5.3 in Local Segment Cohesion, surpassing the best baseline (VideoAgent) by 40%.