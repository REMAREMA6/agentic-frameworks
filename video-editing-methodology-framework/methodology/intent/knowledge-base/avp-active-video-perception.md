# avp-active-video-perception — evidence-seeking agentic LVU: iterative plan-observe-reflect where the agent decides what/when/where to observe; 5.7% better with 18.4% cost (chunking + VLM-as-tool — Gap 23)

- **Source:** Wang, Zhou, Wang, Li, Xiong, Savarese, Bansal, Ryoo, Niebles — "Active Video Perception: Iterative Evidence Seeking for Agentic Long Video Understanding", arXiv:2512.05774 (v1 5 Dec 2025, v2 4 Jun 2026, preprint). https://arxiv.org/abs/2512.05774 — project site: https://activevideoperception.github.io/
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — primary source captured verbatim; preprint (re-verify venue from PDF on first build use).

**Capture note:** Abstract captured verbatim; arXiv license CC-BY-SA-4.0.

---

## 1. What it says (verbatim excerpts)

> "Long video understanding (LVU) is challenging because answering real-world queries often depends on sparse, temporally dispersed cues buried in hours of mostly redundant and irrelevant content."

> "prevailing frameworks rely on a query-agnostic captioner to perceive video information, which wastes computation on irrelevant content and blurs fine-grained temporal and spatial information"

> "Motivated by active perception theory, we argue that LVU agents should actively decide what, when, and where to observe, and continuously assess whether the current observation is sufficient to answer the query."

> "We present Active Video Perception (AVP), an evidence-seeking framework that treats the video as an interactive environment and acquires compact, query-relevant evidence directly from pixels."

> "AVP runs an iterative plan-observe-reflect process with MLLM agents. In each round, a planner proposes targeted video interactions, an observer executes them to extract time-stamped evidence, and a reflector evaluates the sufficiency of the evidence for the query, either halting with an answer or triggering further observation."

> "AVP outperforms the best agentic method by 5.7% in average overall accuracy while only requires 18.4% inference time and 12.4% input tokens."

## 2. What it teaches

- **The anti-dump pattern for chunking (ask 2):** captioning the whole video up front ("query-agnostic captioner") wastes computation and blurs fine-grained detail. Instead: decide *what, when, and where* to observe per query, and halt when evidence suffices.
- **The interactive-environment view:** treat the video as something the agent can probe (frame/time interaction), not something to stuff into context. This is exactly the "vision tool contracts a time range and returns evidence" interface of Gap 23.
- **Plan-observe-reflect roles** = a ready three-role decomposition for our framework: planner (what to ask), observer (the vision tool call that extracts time-stamped evidence), reflector (sufficiency check that loops or halts).
- **Cost numbers to design against:** -5.7%→+5.7% accuracy while using 18.4% of inference time and 12.4% of input tokens vs the best agentic baseline — evidence that active/probing tools beat whole-video ingestion.
- **Time-stamped evidence** is the output contract: observations return where-in-video the evidence came from (needed by any validator that must cite locations — DIRECT-style "defect + location").

## 3. Facts

- AVP = Active Video Perception, evidence-seeking agentic LVU framework.
- Video treated as an interactive environment; evidence acquired "directly from pixels" (not from pre-extracted captions).
- Loop: planner (proposes targeted video interactions) → observer (executes them, extracts time-stamped evidence) → reflector (evaluates sufficiency; halts with answer or triggers further observation).
- Results: +5.7% average overall accuracy over the best agentic method, at 18.4% of inference time and 12.4% of input tokens, across five LVU benchmarks.
- Authors span Salesforce AI Research / Google DeepMind / UNC; preprint v2 (4 Jun 2026).

**Cross-check:** the direct counter-example to DVD's pre-built caption database (M-234) — both acknowledge the captioner's flaw, one fixes it offline (hierarchy), one fixes it online (active probing); reflect-halt loop ≈ the sufficiency check in EGAgent (M-242) and plan-adjust in VideoAgent2 (M-233); time-stamped evidence = the location field in DIRECT-style verdicts (Gap 22, direct-paper.md).

**M-235** — Gap 23, Tier 4 material gathering — vision tool wiring: query-driven observation windows + plan-observe-reflect; time-stamped evidence as the tool output contract; cost ceilings (18.4% time, 12.4% tokens).