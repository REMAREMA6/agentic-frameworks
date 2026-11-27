# Judge verdict — comm-batch7-dom
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 27/30 items are about the declared task (documentation-as-code practice / documentation-artifact management: formats, storage, version control, diagram handling, automated generation, tests for docs) and within scope; E-003, E-022 and E-023 are off-task because each lands on a social/people concern — documentation culture, nondeveloper upskilling/training, and audiences/authors — which the owner ruling places out of scope.
- evidence used: caller-supplied declaration (software-only cognition ruling; owner binding ruling 2026-10-09: documentation ARTIFACT management IN — documentation-as-code practice, format/storage/version-control/tooling choices, automated generation, tests for docs, diagram handling, email-as-storage — while documentation CRAFT (writing mechanics, human feedback, persuasion, reader preferences), PEOPLE/ROLES/training, and remote-working/meeting/communication PEOPLE practice are OUT; Chapter 13 exception only where the judgment lands on a software system's behavior — alert configuration, data-store schema — with E-030 assessed against the accepted email-as-storage precedent); the workspace model at 14-communication-patterns/01-map.md L61-98 (in-scope band per source); precedent verdicts judge-domain-relevance/comm-batch6-dom and comm-batch5-dom; and the work record /tmp/opencode/judge_inputs/comm-batch7-30items.md (30 items, id/type/source/judgment/quote).
- basis: the declared scope and goal — the architect's own expert cognition about managing documentation artifacts (documentation-as-code practice: markup/format choice, storage, version control, tooling, automated generation, tests, diagram handling, email-as-storage) — together with the software-only cognition ruling that a judgment counts only if it lands on a software system, not on a social system, a person, a process, a representation, or an event.

## Per-item verdicts

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | ADR to record architecture-characteristic selection and supersede it — documentation-artifact management, in scope. |
| E-002 | PASS | Documentation-as-code principles (Markdown, version control, automation, generation) — in scope. |
| E-003 | FAIL | Off-task: lands on documentation culture/workflow (social/people behavior); verbatim: "When documentation is easy and part of the standard workflow, it is much more likely to be created and kept up-to-date". |
| E-004 | PASS | Subject documentation to code quality-control incl. tests — tests for docs, in scope. |
| E-005 | PASS | Markdown/simple formats and not changing tools for maintainability — format/tooling choice, in scope. |
| E-006 | PASS | Markdown/Asciidoc auto-conversion to HTML/PDF via tool/pipeline — format/conversion tooling, in scope. |
| E-007 | PASS | Store documentation with the code or in a known repository — storage choice, in scope. |
| E-008 | PASS | Store documentation in version control; approval/merge — version-control practice, in scope. |
| E-009 | PASS | Draft docs for review before deployment; Hugo draft status/test build — deployment tooling, in scope. |
| E-010 | PASS | Documentation-as-code principles: VCS, reviewers, tests, automated build, publish — in scope. |
| E-011 | PASS | Automate docs with the same CI systems as code testing/building/deployment — in scope. |
| E-012 | PASS | Markdown files in same repo; GitHub Pages — format/storage/tooling, in scope. |
| E-013 | PASS | Tests for docs (broken links, readability) run automatically — tests for docs, in scope. |
| E-014 | PASS | Text-based diagram tools (Mermaid/PlantUML) for version control — diagram handling, in scope. |
| E-015 | PASS | Diagram-tool selection criteria (output types, conversion support, language) — tooling choice, in scope. |
| E-016 | PASS | Automation for generating/deploying docs; versioned docs; doc-only PR auto-approval — in scope. |
| E-017 | PASS | Automatic generation best for code that changes regularly — automated generation, in scope. |
| E-018 | PASS | Documentation-generator trade-offs/limitations — tooling cognition, in scope. |
| E-019 | PASS | Documentation-generator selection; annotations; automatic fitness functions — tooling/fitness functions, in scope. |
| E-020 | PASS | Choosing a documentation tool (auto-generation is developer-optimized) — tooling choice, in scope. |
| E-021 | PASS | Verify AI-generated documentation output — generation/verification of docs artifact, in scope. |
| E-022 | FAIL | Off-task: lands on people/training (nondeveloper upskilling); verbatim: "forcing people to upskill in areas not particularly connected to their job does not accomplish that goal". |
| E-023 | FAIL | Off-task: lands on audiences/authors (people/roles) and process; verbatim: "It has different audiences, different authors, and different reasons for existing". |
| E-024 | PASS | Plain text/Markdown format and WYSIWYG editor options — format/tooling, in scope. |
| E-025 | PASS | Version control for all docs via appropriate tools (GitHub Desktop/GitBook); meta documentation — in scope. |
| E-026 | PASS | Build/publish docs without intervention — pipeline or batch process — in scope. |
| E-027 | PASS | Include original diagram files with generated files; draw.io text format — diagram handling/storage, in scope. |
| E-028 | PASS | Chapter 13 exception: alert/notification system configuration (time-zone and urgency scheduling, shared mailbox) — lands on system behavior, in scope. |
| E-029 | PASS | Chapter 13 exception: include time zone when storing date/time in a data store — data-store schema, in scope. |
| E-030 | PASS | Email-as-storage/archiving practice assessed against the accepted Chapter 10 email-as-storage precedent — in scope. |

## Failing items

- **E-003** — off-task (documentation culture / social system). Offending text: "When documentation is easy and part of the standard workflow, it is much more likely to be created and kept up-to-date".
- **E-022** — off-task (people/training). Offending text: "forcing people to upskill in areas not particularly connected to their job does not accomplish that goal".
- **E-023** — off-task (audiences/authors = people/roles). Offending text: "It has different audiences, different authors, and different reasons for existing".
