# Judge verdict — comm-batch9-cog

- judge: judge-cognitive-content
- verdict: FAIL (26 PASS / 2 FAIL)
- reason: Checked each item's one-line judgment for a decision rule, a directive, a strategy, or an evaluative stance usable to act; 26 items carry that cognition, while E-007 and E-008 only state bare consequences of tool proliferation with no decision or stance attached (E-007 is the exact bare fact the caller named).
- evidence used: `/tmp/opencode/judge_inputs/comm-batch6-28items.md` — the 28-item basis the caller described. NOTE: the caller-named path `/tmp/opencode/judge_inputs/comm-batch9-28items.md` does not exist, and no `comm-batch9-*28items*` file exists anywhere under `/tmp/opencode`; the only file matching the description (28 extraction items, chunk 9, lines 6060-6288 of `14-communication-patterns-2023.txt`) is `comm-batch6-28items.md`, which `/tmp/opencode/mkjudge9.py` (line 22) writes and which is the work checked here. Brain precedence read at `/tmp/opencode/pref-judge-cognitive-content.txt`; no workspace brain declared (`.opencode/domain-brain.json` absent), so the model handed to me governs.
- basis: the extractor's one-line judgment per item, as supplied in the batch (E-001..E-028); each judged on the judgment line, not the declared type.

## Per-item verdicts

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Evaluative security stance usable to act: per-tool identity management "creates a new attack vector" and a lost-account burden — drives centralised identity. |
| E-002 | PASS | Evaluative stance on data duplication ("copies go out of sync"; maintain a golden copy / single source of truth) — decision-useful. |
| E-003 | PASS | Selection checklist/directive: before using a tool, consider transfer, encryption, access, storage, and GDPR/HIPAA/PCI/ISO compliance. |
| E-004 | PASS | Directive: mitigate remote-working attack vectors with SSO, vendor approval, and licence/ToS checks. |
| E-005 | PASS | Risk stance with reasons: shadow IT is a security risk (known software risky; unknown apps malware/vulnerable). |
| E-006 | PASS | Evaluative determination on tool proliferation (overlap/incompatibility; lack of oversight wastes money) — decision-useful (oversight/consolidation). |
| E-007 | FAIL | Bare consequence/fact: "costs can easily spiral ... thousands of wasted dollars per month"; no decision or stance — the caller's named example of a restated fact. |
| E-008 | FAIL | Bare consequence/threshold fact: tool count "slows employees down ... probably lower than you think"; no rule or actionable decision. |
| E-009 | PASS | Strategy: begin governance with an audit, ask the listed questions, and record why each tool is used. |
| E-010 | PASS | Strategy: retain renewal/end-of-support dates and build an application portfolio assessed against policy (HIPAA/GDPR, encryption at rest/in transit). |
| E-011 | PASS | Directive: add inter-tool dependencies to the portfolio and map business data flows. |
| E-012 | PASS | Directive: evaluate all tools against policies, objectives, pros/cons, and (possibly changed) requirements. |
| E-013 | PASS | Decision rule: decide which duplicate-feature tool to keep vs migrate, and consolidate where possible. |
| E-014 | PASS | Decision rule: mark for replacement/phasing-out tools that miss needs, laws, ROI, or use; change licence levels. |
| E-015 | PASS | Decision criterion/directive: when consolidating users, account for the licence models' cost-effectiveness. |
| E-016 | PASS | Directive: for tools being phased out, find out how data can be migrated (manual fallback). |
| E-017 | PASS | Selection criterion/stance: integration/compatibility "could be a deal breaker" when selecting or keeping a tool. |
| E-018 | PASS | Strategy: phased strangler-fig migration with selected early adopters reporting issues. |
| E-019 | PASS | Directive: consider optimizations such as integrating upstream/downstream services and exploiting APIs. |
| E-020 | PASS | Strategy + trade-off: communicate the portfolio with a technology radar, provide a searchable version, note the TRM is the heavier option. |
| E-021 | PASS | Directive: make the application catalog searchable/accessible and tag tools by features and reasons for use. |
| E-022 | PASS | Directive: for BYOD, use a tool like Microsoft Intune so company data/security are controlled. |
| E-023 | PASS | Process rule: expect existing tools to be used, and keep a process for granting exceptions. |
| E-024 | PASS | Decision rule: on a pattern of exceptions, review the policies; document granted exceptions in the portfolio. |
| E-025 | PASS | Trade-off strategy: balance red tape against too-easy; keep compliance checks, automate, self-service. |
| E-026 | PASS | Counter-consideration/stance: processes that are too restrictive let shadow IT creep in via circumnavigated governance. |
| E-027 | PASS | Directive: track application ownership and assign it to a role, then assign that role to a person. |
| E-028 | PASS | Prescriptive strategy: governance should be agile/ongoing and feed back into the catalog; every tool must prove itself. |

## Result

FAIL — 26 of 28 items carry real expert cognition (decision rule, directive, strategy, or evaluative stance usable to act); 2 items restate facts with no decision or stance: **E-007** (cost spiral) and **E-008** (tool-count threshold). Per the caller's own standard, E-007 "alone is a fact" and fails; E-008 is the same bare-consequence form.

VERDICT: FAIL
