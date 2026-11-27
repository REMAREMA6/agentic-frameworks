# Judge verdict — comm-batch8-dom

- judge: judge-domain-relevance
- verdict: PASS
- reason: All 17 items concern software/tool behavior, documentation-artifact management, or software tool-selection criteria, i.e. the declared task of extracting software-architecture-relevant expert cognition; none lands on documentation craft, people/roles/training, or remote-working people practice.
- evidence used: the declaration (extract software-architecture-relevant expert cognition of the source, within the SOFTWARE-ONLY cognition ruling and the documentation-artifact scope ruling); the supplied chunk `/tmp/opencode/judge_inputs/comm-batch8-17items.md` (17 items with judgments and verbatim quotes); the caller's supplied scope guidance and precedents.
- basis: declared scope = software-architecture-relevant expert cognition of *Communication Patterns* (Jacqui Read 2023); SOFTWARE-ONLY ruling (a judgment counts only if it lands on a software system — not a social system, person, process, representation, or event); owner ruling 2026-10-09: documentation ARTIFACTS in scope, documentation CRAFT / PEOPLE-ROLES-training / remote-working-meeting-communication PEOPLE practice out of scope.

## Per-item assessment

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Judgments the configured behavior of a messaging tool's channel/team feature (managing proliferation) — lands on the software system, not people practice. |
| E-002 | PASS | Knowledge-artifact judgment: which system form (Q&A platform vs email/chat) preserves/searchable knowledge — documentation-artifact scope. |
| E-003 | PASS | Documentation-artifact storage/format/access/permissions choice (wikis vs digital documents) — in scope. |
| E-004 | PASS | System-configuration judgment: SSO / security groups / built-in permission models automate access — lands on the system's configured behavior. |
| E-005 | PASS | Software-feature automation: prepopulate a status update from the last one — the cognition is the tool's configured behavior, not people practice. |
| E-006 | PASS | System-automation judgment: Power Automate/Zapier/IFTTT auto-populate information among tools — lands on the system's configured behavior. |
| E-007 | PASS | Documentation-artifact judgment: automatically produced documentation needs managing for access/efficiency — in scope. |
| E-008 | PASS | Software-selection/security judgment: SaaS/SSO reduces access-management burden and attack vectors — lands on the system. |
| E-009 | PASS | Applies the symmetrical-email structure to automated emails/notifications — a configured system output (alert/notification configuration), not human writing craft. |
| E-010 | PASS | Documentation-artifact judgment: link to single source of truth instead of attaching copies — storage/versioning practice, in scope. |
| E-011 | PASS | Software tool-selection cognition: use architecture characteristics to prioritize/derive tool requirements — in scope. |
| E-012 | PASS | Software tool-selection cognition: prioritize requirements supporting architecture characteristics — in scope. |
| E-013 | PASS | Software tool-selection cognition: structure tool choice with an ADR (context/drivers/criteria/options) — in scope. |
| E-014 | PASS | Software tool-selection cognition: consider all features, YAGNI, consolidate overlapping tools — in scope. |
| E-015 | PASS | Software tool-selection cognition: use architecture characteristics as ADR evaluation criteria for COTS — in scope. |
| E-016 | PASS | It lands on procurement/evaluation criteria for selecting a software system ("its list of architecture characteristics for assessing software procurement"), a system-selection decision — not people management. |
| E-017 | PASS | Software tool-selection/knowledge-artifact cognition: use a private Q&A platform for answers that must not be lost — in scope. |

## Result

- PASS: 17
- FAIL: 0
- Failed ids: (none)
