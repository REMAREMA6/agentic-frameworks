# Judge verdict — CD8 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every clause of the demand cell traces to a specific line inside the three fenced pointers — PM 11739-11743 (behaviour model verifies ontology completeness, "In the other way around ... can be used to verify Agent Plan Templates"), PM 11746-11752 (the converse datatype rule: datatypes "should have been defined in a particular MAS Application ontology"), PM 11774-11780 ("reciprocally and iteratively"; "the developer should:" followed by the two ordered actions — use the ontologies as inputs to define states/actions' parameters, then examine those parameters "to determine if any concepts have not been defined"), K 51 ("A person does it, at numbered steps, at design time" ... "and iteratively" ... "There is no automated validator in MOBMAS"), K 47-49 (the §6.4.4.3 drift quote the K line rests on), and M 95-98 / 102-104 ("validate the formulated messages against the ontologies in the Ontology Model and vice versa"; "helps to identify and validate the concepts to be included in ontologies").

- evidence used:
  - /tmp/opencode/mma-gate/pm.txt lines 11731-11781 (read) — §6.4.4.3 heading; both-ways verification 11739-11743; datatype rule 11746-11752; "reciprocally and iteratively develop" 11774; the developer's two ordered actions 11775-11780.
  - /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/SOURCES.md lines 16-58 (read) — K §1; §6.4.4.3 chapter-table row 44; verbatim drift quote 49; "The check runs both ways ... A person does it, at numbered steps, at design time. There is no automated validator in MOBMAS." line 51.
  - /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md lines 91-104 (read) — M §5 heading "Development also runs the other way — it finds concepts the system lacks"; ch.7 AOSE-comparison quote 95-98; ch.7 item 3 quote 102-104.
  - The extracted item as given in the prompt (cognitive demand row 8 of 11, ontology-manager/mental-model.md, Cognitive Demands Table, line 27).

- claim-by-claim check:
  1. "The behaviour model and the ontology verify each other" → PM 11739-11743; M 102-104 ("and vice versa"). TRACED.
  2. "the two directions answer different questions — one finds concepts the ontology is missing" → PM 11739-11741 ("can be used to verify the completeness of the content of MAS Application ontologies"); M 95-98 ("helps to identify ... the concepts to be included in ontologies"). TRACED.
  3. "the other finds behaviour resting on concepts that do not exist" → PM 11746-11752 (datatypes of variables "should have been defined in a particular MAS Application ontology or Resource Application ontology"), the direction in which the ontology tests the behaviour model. TRACED.
  4. "The procedure is directed: define the parameters from the ontologies first, *then* go looking for what the ontologies do not cover" → PM 11775-11780: two developer actions in listed order, first "use the developed ontologies as inputs to define states and actions' parameters", then "examine the states and actions' parameters ... to determine if any concepts have not been defined in the developed ontologies". The ordering is the source's own list order. TRACED.
  5. "It is done by a person, by hand, at numbered steps, at design time" → K 51 verbatim ("A person does it, at numbered steps, at design time"); "the developer should" (PM 11775) supplies the actor; "by hand" is the manual counterpart of the same line's "There is no automated validator in MOBMAS", not an independent invention. TRACED.
  6. "and it is expected to iterate" → K 51 ("and iteratively"); PM 11774 ("reciprocally and iteratively develop"). TRACED.
  7. "There is no automated validator, and no step here may assume one" → K 51 verbatim ("There is no automated validator in MOBMAS"); the trailing clause is the same line restated in the imperative, adding no new content. TRACED.

- no claim in the demand cell rests on an unlined assertion; the K line 51 that carries the person/numbered-steps/design-time/iterative/no-validator content is itself grounded in the §6.4.4.3 verbatim drift quote at 47-49, which matches PM 11746-11749 word for word.

- basis: the fence's own sources — the MOBMAS thesis text (PM §6.4.4.3 and ch.7 as held in the knowledge base) as recorded in the ontology-manager knowledge base, i.e. the workspace domain brain for this row, not a generic standard. Traceability only: I do not judge whether the demand is true, important, or well-formed, nor whether the row's internal cross-references hold.

