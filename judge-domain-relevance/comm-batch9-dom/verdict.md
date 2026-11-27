# Judge verdict — comm-batch9-dom

- judge: judge-domain-relevance
- verdict: PASS
- reason: All 28 items land on a software system's behaviour, configuration, selection, or management — data proliferation (auth attack vectors, out-of-sync copies, golden copy, security/compliance/PII), security mitigation (SSO, vendor approval, shadow IT), tool efficiency (overlap, incompatibility, cost spiral, threshold), and tool governance (audit, application portfolio, consolidation, licence models, data migration, compatibility, strangler-fig phased migration, API integration, technology radar, searchable catalog, BYOD, exceptions, red-tape balance, ownership by role, agile governance loop) — i.e. the declared Chapter 15 tool-governance task; none lands on people practice, training, roles-as-social-practice, a social process, or a representation/event.
- evidence used: caller-supplied declaration (check id comm-batch9-dom; 28 items; the Chapter 15 tool-governance territory listed in the scope rulings); the supplied scope rulings (SOFTWARE-ONLY cognition ruling; owner ruling 2026-10-09: documentation ARTIFACTS and tool-landscape governance IN, documentation CRAFT / people-roles-training / meeting-communication people practice OUT); and the work record actually read at /tmp/opencode/judge_inputs/comm-batch6-28items.md titled "Items from 14-communication-patterns/10-extract-chunk9.md — 28 items". Pointer note: the path the caller named, /tmp/opencode/judge_inputs/comm-batch9-28items.md, does not exist on disk; the only 28-item comm batch matching the declared Chapter 15 description is comm-batch6-28items.md (chunk 9), whose chunk-to-batch position (chunk1..chunk8 = batch1..batch8) makes it the "batch9 / chunk9" work the caller points at. That is the file checked; no different target was substituted.
- basis: declared scope, goal, and reason as supplied — extract the software-architecture-relevant expert cognition of Communication Patterns (Jacqui Read 2023), file 14-communication-patterns-2023.txt; a judgment counts only if it lands on a software system (not a social system, person, process, representation, or event); this batch is the Chapter 15 tool-governance territory (data proliferation, security mitigation, tool efficiency, tool governance).

## Per-item verdicts

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Each tool managing its own authentication/authorization creates an attack vector (stale/insecure accounts) — software-system auth behaviour/security config, in scope. |
| E-002 | PASS | Data copies go out of sync; tools sharing data need a golden copy; automated sync via APIs/shared store adds complexity — software data-management behaviour, in scope. |
| E-003 | PASS | Tool-adoption security/compliance questions (transport, encryption, access control, storage, PII/GDPR/HIPAA/PCI/ISO) — tool selection/security, in scope. |
| E-004 | PASS | Remote working attack vectors mitigated by security policies: SSO, vendor approval, licence/ToS checks — SSO and vendor-approval named in scope. |
| E-005 | PASS | Shadow IT (software in use but not controlled) is a security risk — shadow IT named in scope. |
| E-006 | PASS | Tool proliferation causes overlapping/duplicate features and incompatibilities; lack of oversight wastes money — overlap/incompatibility named in scope. |
| E-007 | PASS | SaaS per-user-per-month costs spiral across many tools/users — cost spiral named in scope. |
| E-008 | PASS | A threshold of tool count at which the landscape slows work — tool efficiency "threshold" named in scope; the subject is the tool landscape, not people practice. |
| E-009 | PASS | Governance begins with an audit of the tool landscape (apps, users, licences, costs, ROI, why the tool is used) — audit named in scope. |
| E-010 | PASS | Record renewal/end-of-support dates and build an application portfolio assessed against security/compliance policies — application portfolio named in scope. |
| E-011 | PASS | Add inter-tool dependencies to the portfolio for impact analysis, data lineage, security; map integrations/APIs — application portfolio + API integration, in scope. |
| E-012 | PASS | Evaluate tools against policies, objectives, and pros/cons (pricing model, effort to use/manage, scalability) — tool-evaluation criteria; the "training availability" mention is a property of the tool under selection, not people-practice cognition. |
| E-013 | PASS | Duplicate-feature tools: decide keep vs migrate, consolidate to reduce tools/vendors/attack surface — consolidation named in scope. |
| E-014 | PASS | Mark for replacement/phasing-out tools failing needs, policy/law, ROI, or over-licensing; change licence levels — licence models named in scope. |
| E-015 | PASS | Account for licence models (per-repository vs per-user) when consolidating — licence models named in scope. |
| E-016 | PASS | Determine how data can be migrated off phased-out tools, else manually — data migration named in scope. |
| E-017 | PASS | Compatibility/integration requirements can be a deal-breaker in tool selection — compatibility named in scope. |
| E-018 | PASS | Implement tool-landscape change with a phased approach like strangler fig, migrating users and data in phases — strangler-fig phased migration named in scope; early-adopter selection is a supporting tactic, not the taught cognition. |
| E-019 | PASS | Optimise by integrating upstream/downstream services and tools via APIs for value/efficiency — API integration named in scope. |
| E-020 | PASS | Communicate the portfolio with a technology radar (text-based/searchable plus visual); TRM as heavier option — technology radar named in scope. |
| E-021 | PASS | Make the application catalog searchable/accessible, tagging tools by features and reasons for use — searchable catalog named in scope. |
| E-022 | PASS | For BYOD, use a tool like Microsoft Intune to control company data/security on unmanaged devices — BYOD named in scope. |
| E-023 | PASS | Expect existing tools to be used; a process should exist for granting exceptions — exceptions named in scope. |
| E-024 | PASS | A pattern of exceptions triggers policy review; exceptions documented in the application portfolio — exceptions + application portfolio, in scope. |
| E-025 | PASS | Balance red tape against too-easy tool additions; keep checks for policy/process compliance, automate, self-service — red-tape balance named in scope. |
| E-026 | PASS | Over-restrictive tool-addition processes cause shadow IT — shadow IT / tool-governance process, in scope. |
| E-027 | PASS | Track application ownership in the portfolio, assigning ownership to a role rather than a person — ownership by role named in scope (tool-governance management), not people-role social practice. |
| E-028 | PASS | The software-tool governance/management process should be agile: audit/analyse/evaluate/consolidate/manage as a recurring loop feeding the application catalog — agile governance loop named in scope. |

## Result

- PASS: 28
- FAIL: 0
- Failed ids: (none)
