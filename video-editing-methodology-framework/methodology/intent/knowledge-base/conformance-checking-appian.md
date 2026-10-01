# Conformance checking — comparing the event log against the reference model (process mining)

- **Title:** Conformance Checking – The Process Mining Glossary
- **Author/Site:** Appian (vendor) — The Process Mining Glossary
- **Source URLs:** https://appian.com/process-mining/conformance-checking
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the vendor page; the body text is excerpted verbatim below. Legitimacy flag: **vendor marketing page describing an industry-proven discipline** — conformance checking (process mining) has 20+ years of academic and industrial standing (van der Aalst; tools ProM, Celonis; feeds on IEEE 1849 XES event logs, M-103), but this specific page is a vendor glossary entry, not the primary academic source. Reliability: concept = proven; page itself = vendor-styled summary.

---

## 1. What it says (verbatim excerpts — "Conformance Checking", Appian Process Mining Glossary)

Definition:

> "Conformance checking is a technique used to check process compliance by comparing event logs for a discovered process with the existing reference model (target model) of the same process. This technique is used to determine whether the target process corresponds to the actual process, highlighting deviations between the two."

How it works:

> "In process mining, business processes are visualized using event logs. This visualization is also referred to as the discovered model. All logged process activities, as well as their durations and sequences, are represented in this process model. Conformance checking compares the discovered model with a reference or target model, which can be visualized as a superimposition of the two models."

> "While it's ideal to see a high degree of similarity between the basic activities in both models, this isn't always the case. In reality, process workflows can include extra, unnecessary steps, and steps can be missed or performed in the wrong order. Conformance checking is designed to identify these cases."

Why it is used:

> "Conformance checking helps ensure that all process deviations from the target process or reference model are identified, minimizing risk of audit problems or legal violations. Process deviations often require more resources than the target process or may have a negative impact on product or service quality. As a result, most process deviations lead to financial loss, so companies have a great interest in identifying unplanned process sequences and introducing appropriate preventive measures."

Related terms on the page: Event Log, Process Discovery, Process Deviation, Process Enhancement, Target Process.

## 2. Facts

- Conformance checking = comparing the **discovered model** (built from event logs — every logged activity, duration, sequence) against a **reference/target model** of the same process.
- Deviations detected: extra unnecessary steps, missed steps, wrong order.
- Motivation: audit/legal compliance; deviations cost resources, hurt quality, cause financial loss.
- The comparison is a **superimposition** of the two models — the deviation is *visible* and *localized*, not a vibe judgment.
- Stands on event logs (M-103: IEEE 1849 XES is the standard format for exactly this).

## 3. What it teaches

- The enforcement shape for Gap 28: record the actual process as an **event log** (the "discovered model"), then compare it mechanically against the **reference model** (the prescribed consultation flow) and report deviations. If the reference model says "mental model navigation must happen before the edit step" and the event log shows the edit step without it — that is a conformance deviation, identical in kind to a process-mining finding.
- "Superimposition of the two models" is exactly what a diff/alignment check does: the recorded event stream vs the required flow, deviations flagged at the step where they occur.
- This is an *external, mechanical* check on recorded evidence — the same stance as τ-bench comparing end database state (M-99), never the agent's self-report.

**Cross-check note:** the recording-format sibling is IEEE XES event logs (M-103); the discover-then-compare stance matches τ-bench state comparison (M-99) and SWE-bench execution checking (M-100). Enforcement-tier reference for Gap 28 — not methodology.

---

**M-113** — Gap 28, enforcement prior-art — conformance checking (process mining) as the model for a mechanical consultation gate.