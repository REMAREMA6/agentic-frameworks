# Judge verdict — comm-batch6-dom
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 53/54 items manage documentation artifacts (formats, templates, ADRs, architecture-characteristics practice, just-in-time documentation) and serve the declared scope; E-016 is off-task because its core action is persuasion of people, which the owner ruling places out of scope.
- evidence used: caller-supplied declaration (scope per 14-communication-patterns/01-map.md L61-98 as summarized: Part I diagram/notation method, Ch10 documentation as knowledge artifact, Ch11 nonproprietary formats, collaboration techniques as artifact management, just-in-time architecture, Ch12 ADRs and architecture characteristics, Ch15 tool governance; owner ruling 2026-10-09: artifact management IN, documentation craft/people persuasion and people/process/social cognition OUT), caller instruction (items that manage documentation artifacts — formats, templates, ADRs, architecture-characteristics practice, just-in-time documentation — PASS), and the work record /tmp/opencode/judge_inputs/comm-batch6-54items.md (54 items, id/type/source/judgment/quote). Note: the map file itself was not found at the given path in this workspace; the declaration as supplied by the caller was used.
- basis: declared scope and goal — the architect's own cognition about managing documentation artifacts (format choice, who can maintain, templates, duplication/links, product-vs-project organization, ADRs, architecture characteristics, just-in-time documentation) — and the owner ruling excluding documentation craft, persuasion of people, and people/process/social cognition.

## Per-item verdicts

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Nonproprietary format choice for documentation — Ch11 artifact management, in scope. |
| E-002 | PASS | Proprietary vs nonproprietary trade-offs for durable documentation/tools — format/tool selection, in scope. |
| E-003 | PASS | Format/notation selection for artifacts incl. who can maintain them — "format choice, who can maintain" named in scope by the owner ruling. |
| E-004 | PASS | Simple notation/standards to "increase your pool of maintainers" — maintainership/format choice, in scope. |
| E-005 | PASS | Pick documentation formats (HTML/CSS vs Markdown/Asciidoc) — format choice, in scope. |
| E-006 | PASS | Where knowledge artifacts live (email is not a repository) — Ch10 knowledge-artifact management, in scope. |
| E-007 | PASS | Automated notifications for documentation updates — collaboration technique serving artifact maintenance ("helps create expectations around maintaining documentation"), in scope. |
| E-008 | PASS | Templates for repeatedly created artifacts — templates named in scope by caller. |
| E-009 | PASS | YAGNI applied to knowledge management and documentation — documentation scoping/management, in scope. |
| E-010 | PASS | Just-in-time architecture and documentation — just-in-time named in scope by caller. |
| E-011 | PASS | Waste of producing architecture/documentation ahead of time; chain of artifacts — just-in-time, in scope. |
| E-012 | PASS | Just-in-time documentation reduces search burden — in scope. |
| E-013 | PASS | Net value of documentation (incorrectness/maintenance cost) — documentation as knowledge artifact, in scope. |
| E-014 | PASS | Just-in-time architecture applied to waterfall, ordering decisions/artifacts — just-in-time, in scope. |
| E-015 | PASS | Just-long-enough: retire documentation artifacts, mark as out-of-date — artifact lifecycle management, in scope. |
| E-016 | FAIL | Off-task: persuasion of people, explicitly out of scope per owner ruling. Quote: "These are the people you need to convince by doing . Tell them as well, but show them the benefits by practicing just-in-time architecture as much as possible" — the item's core action is convincing stakeholders, not managing an artifact. |
| E-017 | PASS | A place (wiki page) to record future-relevant information, checked for later artifacts — just-in-time/artifact management, in scope. |
| E-018 | PASS | Deferring architecture decisions (flexibility, learning, risk) — just-in-time cognition, in scope; people-input is a stated benefit, not the cognition taught. |
| E-019 | PASS | Deferring decisions reduces complexity/rewrites — just-in-time, in scope. |
| E-020 | PASS | ADR definition and why decisions must be documented — Ch12 ADRs, in scope. |
| E-021 | PASS | Rationale for recording early decisions so they can be safely revisited — ADR practice, in scope. |
| E-022 | PASS | When to write an ADR — ADR practice, in scope. |
| E-023 | PASS | ADR storage/format (Markdown, Asciidoc, wiki) and adapting the ADR template — format/template, in scope. |
| E-024 | PASS | ADR title/filename naming convention — artifact management, in scope. |
| E-025 | PASS | ADR immutability except status; supersession linking — artifact management, in scope. |
| E-026 | PASS | ADR status set (Decided vs Accepted/Rejected) — ADR artifact practice, in scope. |
| E-027 | PASS | ADR Context section content (assumptions, constraints, decision drivers) — ADR structure, in scope per caller ("ADRs ... PASS"). |
| E-028 | PASS | ADR Evaluation Criteria section incl. architecture characteristics — ADR + Ch12 characteristics, in scope. |
| E-029 | PASS | ADR Options section: evaluate against criteria, state trade-offs — ADR practice, in scope. |
| E-030 | PASS | ADR Implications: positive/negative consequences — ADR content, in scope. |
| E-031 | PASS | ADR Consultation section recording advice/research/references — ADR artifact content, in scope. |
| E-032 | PASS | Show your work in ADR calculations so they are repeatable — ADR content, in scope. |
| E-033 | PASS | ADR length/noise trade-off; link external data or hide details with `<details>`/`<summary>` — embedding, in scope per owner ruling. |
| E-034 | PASS | ADR detail level matched to decision ramifications — ADR practice, in scope. |
| E-035 | PASS | Reference ADRs from code, documentation, and diagrams — artifact cross-linking, in scope. |
| E-036 | PASS | Making ADRs part of a governance process (sign-off gate), avoiding red tape — ADR artifact governance, not people/process social cognition; borderline but serves artifact management. |
| E-037 | PASS | ADR storage location and access for all — artifact storage/access, in scope. |
| E-038 | PASS | Keep ADRs separate from RAID log, link rather than duplicate — duplication/DRY, named in scope by owner ruling. |
| E-039 | PASS | ADR storage/mechanism must fit writers' workflow; link from Readme — artifact storage management, in scope. |
| E-040 | PASS | Never break ADR links; process/tool to fix broken links — brittle links, named in scope by owner ruling. |
| E-041 | PASS | Store ADRs against the product, not the project — product-vs-project organization, named in scope by owner ruling. |
| E-042 | PASS | Create ADRs in tools colleagues already use; easy-to-fill template with mandatory/optional parts — tool/format/template choice, in scope. |
| E-043 | PASS | Iterate ADR/proposal until decided; revisit and reuse recorded ADRs — ADR practice, in scope. |
| E-044 | PASS | Limit ADR/proposal to ≤3 options; use visual abstractions — ADR artifact content, in scope. |
| E-045 | PASS | Architecture characteristics as system priorities, recorded for use — Ch12, in scope. |
| E-046 | PASS | Draw architecture characteristics from documented requirements — Ch12, in scope. |
| E-047 | PASS | No ultimate list of characteristics; good-enough list for company/product — Ch12, in scope. |
| E-048 | PASS | Choose no more than seven characteristics; prioritize — Ch12, in scope. |
| E-049 | PASS | Implicit characteristics and counting against the seven — Ch12, in scope. |
| E-050 | PASS | Characteristics change over time; agile redefinition — Ch12, in scope. |
| E-051 | PASS | Revisit characteristics at product phases/milestones — Ch12, in scope. |
| E-052 | PASS | Use characteristics to back design and as ADR criteria — Ch12, in scope. |
| E-053 | PASS | Record characteristics with scope, source, identity, considered list, dated history — recording practice, in scope. |
| E-054 | PASS | ADR as structure for recording characteristics decisions — Ch12, in scope. |

## Failing items

- **E-016** — off-task (persuasion of people). Offending text: "These are the people you need to convince by doing . Tell them as well, but show them the benefits by practicing just-in-time architecture as much as possible."
