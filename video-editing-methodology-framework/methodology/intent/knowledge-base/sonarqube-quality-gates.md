# sonarqube-quality-gates — review as a gate: named conditions over metrics, pass/fail status, and blocking the pipeline (review orchestration, software-QA analogue — Gap 21)

- **Source:** SonarSource, "Introduction to quality gates" — SonarQube Server documentation (docs.sonarsource.com).
- **Captured from:** https://docs.sonarsource.com/sonarqube-server/quality-standards-administration/managing-quality-gates/introduction-to-quality-gates.md — fetched directly and verbatim (note: the older URL …/latest/quality-gates/… now returns 404; the docs moved to the quality-standards-administration path).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — official product documentation (authoritative for the named system it describes); full page captured verbatim.

**Capture note:** Direct fetch of the docs page, full body, verbatim. The old documented URL ("latest/quality-gates/understanding-quality-gates") returns Page Not Found at access time — the current canonical path is the captured one. Legitimacy flag: official product documentation (primary for the tool itself).

---

## 1. What it says (verbatim excerpts)

> "Quality gates enforce a quality policy. This policy is a set of conditions that your code should meet — the minimum requirements you define for the code you develop."

> "By answering one question: 'Is my project ready for release?' a quality gate gives you a simple pass/fail status."

> "A quality gate is a set of conditions, each condition being a metric, a comparison operator, and an error value."

> "You can apply a quality gate to your CI pipeline as well — if the quality gate fails, the CI pipeline fails, and the release is blocked."

> "For pull requests, the quality gate status will also be displayed in the repository platform as a pull request decoration. It can be used to block the merge of the pull request if the quality gate fails."

> "Sonar way — the built-in quality gate … 4 conditions (pass on new code only, not on overall code)."

> "Quality gate conditions are evaluated on … the 'new code' period … a leakage period. … Two metrics — duplication and coverage — include a fudge factor: their values are only taken into account if there is at least 20 new lines of code."

## 2. Facts

- A quality gate = **a set of named conditions**, each defined as (metric, comparison operator, error value) — e.g. "coverage ≤ 80% on new code" — evaluated together into a single **pass/fail status** that answers a binary release question.
- The gate is wired into the pipelined so that failure **blocks the pipeline / merge** (CI fail; PR decoration), i.e. the verdict itself is an enforcement point, not a report.
- Defaults are opinionated: Sonar way = four conditions evaluated on **new code** (a fixed "leakage period"), with a **fudge factor** (duplication/coverage ignored until ≥20 new lines).
- Metric valuation happens on a defined period and always relative to the chosen baseline — reviewing *changes* matters as much as reviewing the whole.

## 3. What it teaches

- In software, quality *review* is already productized as: **named conditions over metrics → one pass/fail → block release**. The framework's post-assembly review stage should have the same contract shape: a defined set of checks (metrics + thresholds), a single verdict, and an enforcement hook that stops delivery on failure.
- "Evaluate on the new-code period" is the sampling principle in disguise: check *what changed* (new segments, new clips) with full strictness, not everything equally — the analogue of cut-focused sampling (M-214) and fragment sampling (M-210).
- The fudge-factor idea (ignore tiny changes below a floor) is a concrete, named policy for avoiding false negatives on trivial deltas — usable as a threshold policy in the framework's review configuration.

**Cross-check:** the gate-with-pass/fail-and-block is exactly Google's QC gate (M-207) and the EBU template/profile idea (M-208) expressed as release enforcement; the "conditions = metric + operator + error value" schema is a writeable configuration format for the framework's review stage.

**M-213** — Gap 21, Tier 4 material gathering — review orchestration (software-QA analogue): named conditions → pass/fail gate → pipeline block; evaluate-on-new-code = change-focused sampling.