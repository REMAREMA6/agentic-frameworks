# Judge verdict — comm-batch5-dom
- judge: judge-domain-relevance
- verdict: FAIL
- reason: Most items are about human/social/process/representation (communication craft, knowledge organization principles, documentation perspective framing, visual presentation techniques) rather than the software system / documentation-as-software-artifact domain as defined. Only items that directly address software-system concerns (ADRs, architecture characteristics, tool governance, nonproprietary formats with architectural teeth, just-in-time architecture) qualify; the majority fall on human communication craft and general knowledge management, which are out of scope under the software-only cognition ruling.
- evidence used: /tmp/opencode/judge_inputs/comm-batch5-35items.md (all 35 items), /home/lordwhitefire/agentic-frameworks/openspec-architect/mental-models/architect/14-communication-patterns/01-map.md lines 61-98 ("Scope assessment for the architect mental model"), pref-judge-domain-relevance.txt
- basis: the scope assessment for this build at /home/lordwhitefire/agentic-frameworks/openspec-architect/mental-models/architect/14-communication-patterns/01-map.md, lines 61-98 ("Scope assessment for the architect mental model"). The owner's standing ruling is software-only cognition: a judgment counts only if it lands on a software system — not on a social system, a person, a process, a representation, or an event. For this book, the in-scope band is diagram/notation cognition, documentation-as-knowledge-artifact (knowledge management principles, perspective-driven documentation), ADRs and architecture characteristics, and tool governance. Human-communication craft (rhetoric/persuasion, writing craft, feedback processes) is out of scope.

## Per item

E-001 (chunk 5) FAIL — Communication strategy for trade-off presentation; human/social/process communication craft, not software system.
E-002 (chunk 5) PASS — ADRs as the place to document trade-off analysis and reasoning for decisions; directly in scope (ADRs).
E-003 (chunk 5) PASS — ADRs/trade-off analyses surface counterarguments and provide long-term decision record; ADR-related software-artifact concern.
E-004 (chunk 5) FAIL — Knowledge organization by project vs product (organizational/process mindset); general knowledge management framing, not a software system judgment.
E-005 (chunk 5) FAIL — Hypothetical process failure due to missing information (organizational/knowledge process); not software-system cognition.
E-006 (chunk 5) FAIL — Product mindset for knowledge discoverability (process/organizational strategy); out of scope as software-system judgment.
E-007 (chunk 5) FAIL — Product-centric approach promotes long-term view vs deadlines (mindset/process); not software system.
E-008 (chunk 5) FAIL — Templates/standards from visibility across products (organizational/process benefit); out of scope.
E-009 (chunk 5) FAIL — Organize knowledge by product for holistic view (knowledge organization principle); out of scope.
E-010 (chunk 5) FAIL — Product-centric approach encourages continuous improvement/evolution (process outcome); not software-system cognition.
E-011 (chunk 5) FAIL — Folders outdated, prefer tags/categories (knowledge artifact taxonomy/process); out of scope.
E-012 (chunk 5) FAIL — When only folders, organize by product at highest level (knowledge organization strategy); out of scope.
E-013 (chunk 5) FAIL — Use structured metadata (keys/values) not messy tags (knowledge artifact metadata); out of scope.
E-014 (chunk 5) FAIL — Visuals more effective than paragraphs for communicating software architecture (representation/communication craft); visual presentation technique, not software-system cognition.
E-015 (chunk 5) FAIL — Use tables for certain info (representation/communication craft); out of scope.
E-016 (chunk 5) FAIL — When tables inappropriate (representation/communication craft); out of scope.
E-017 (chunk 5) FAIL — Charts/graphs/diagrams summarize info (representation/communication craft); out of scope.
E-018 (chunk 5) FAIL — Harvey balls for visual abstraction of scores (representation/notation presentation); out of scope.
E-019 (chunk 5) FAIL — Traffic lights: don't rely on color alone (accessibility/representation); out of scope.
E-020 (chunk 5) FAIL — Perspective is collection of artifacts addressing stakeholder concerns (documentation perspective framing); conceptual framing, not software system.
E-021 (chunk 5) FAIL — Refine perspective definition into templates/checklists/forms (process/tooling for perspective framing); out of scope.
E-022 (chunk 5) FAIL — Traditional long docs/spreadsheets hard to maintain; perspectives enhance (knowledge management process critique); out of scope.
E-023 (chunk 5) FAIL — Perspective-driven documentation is DRY; tools must embed one instance in multiple perspectives (knowledge management principle/requirements on tooling framing); out of scope as software-system cognition.
E-024 (chunk 5) FAIL — Distinguish brittle vs dynamic links (knowledge artifact linking concern); general documentation/tool concern, out of scope.
E-025 (chunk 5) FAIL — Trade-off to DRY: sometimes want frozen point-in-time copies (knowledge artifact versioning practice); out of scope.
E-026 (chunk 5) FAIL — Perspectives are fractal (can embed) keeping DRY (perspective framing principle); out of scope.
E-027 (chunk 5) FAIL — Use layers in diagrams to follow DRY/single responsibility (diagram/representation technique); out of scope.
E-028 (chunk 5) FAIL — Apply single responsibility principle to documentation artifacts (knowledge artifact design principle); out of scope as software-system cognition (general design principle applied to docs).
E-029 (chunk 5) FAIL — To keep knowledge DRY, embed artifacts; prefer embedding over link (knowledge artifact presentation/process); out of scope.
E-030 (chunk 5) FAIL — Prefer flat structure with tags over folder hierarchies (knowledge organization); out of scope.
E-031 (chunk 5) FAIL — Chose 'perspective' over 'view' deliberately (terminology framing); not software system.
E-032 (chunk 5) FAIL — Incorrect assumption early can steer architecture wrong; get feedback (process/feedback practice); human/social process, out of scope (feedback is craft, not software-system cognition).
E-033 (chunk 5) FAIL — Cost to change increases with time between decision and challenge (process cost principle); out of scope.
E-034 (chunk 5) FAIL — Get feedback on assumptions, give IDs, get sign-off if possible (process/feedback practice for assumptions); out of scope.
E-035 (chunk 5) FAIL — Creation/maintenance of documentation never fall to one person alone; shared responsibility (process/roles practice); out of scope.
