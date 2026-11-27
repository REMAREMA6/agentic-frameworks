# Judge verdict — posd-batch2-trace

- judge: judge-traceability
- verdict: FAIL
- reason: 83 of 84 items trace to their cited lines; E-003 FAILs because its closing clause — "consistent with the investment mindset of spending a bit more time up front to save time later" — draws on line 754 ("where you spend a bit more time up front to save time later on"), which lies outside E-003's cited line 752, whose text stops at "...the investment mindset discussed in". The same trailing-clause-outside-the-citation defect that failed E-013 in batch 1.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch2-84items.md; source 12-a-philosophy-of-software-design-2e-2021.txt (lines 743–1348)
- basis: the source file per-item cited line ranges as declared in the work record

| id | cited lines | verdict | note |
|---|---|---|---|
| E-001 | 745 | PASS | quote and all judgment clauses in line 745 |
| E-002 | 746 | PASS | general-purpose API, eliminate special cases, efficiency all in 746 |
| E-003 | 752 | FAIL | closing clause's content ("spending a bit more time up front to save time later") is on line 754, not cited 752 |
| E-004 | 755 | PASS | special-purpose alternative, refactor, incremental all in 755 |
| E-005 | 756 | PASS | student projects, deeper, less code, better without reuse all in 756 |
| E-006 | 757-759 | PASS | "somewhat general-purpose" sweet spot all in range |
| E-007 | 773 | PASS | little benefit, cognitive load, shallow methods all in 773 |
| E-008 | 776-777 | PASS | information leakage, new methods, tying classes all in range |
| E-009 | 779 | PASS | API in basic text features only, in 779 |
| E-010 | 804-807 | PASS | obviousness at call site and less code all in range |
| E-011 | 808-812 | PASS | potential reuse, backspace/delete low value, general-purpose functionality in range |
| E-012 | 816 | PASS | cleaner separation, information hiding, cognitive load all in 816 |
| E-013 | 819-822 | PASS | false abstraction, who-knows-what, explicitness, obscurity all in cited range |
| E-014 | 825-830 | PASS | simplest interface, method count, argument caveat in range |
| E-015 | 831-834 | PASS | situations question, red flag, replace methods in range |
| E-016 | 835-840 | PASS | easy-to-use question, single-character loops, inefficiency, ranges in range |
| E-017 | 843 | PASS | cannot eliminate fully; separate by pushing up/down in 843 |
| E-018 | 844 | PASS | push upwards, top-level specialized, editor example in 844 |
| E-019 | 845-847 | PASS | push downwards, device drivers, OS interface in range |
| E-020 | 851-852 | PASS | undo-in-text-class awkwardness and leakage in range |
| E-021 | 853 | PASS | extract general-purpose core to separate class in 853 |
| E-022 | 879-890 | PASS | History list, undo/redo walk, History.Actions all in range |
| E-023 | 918-923 | PASS | three categories in range |
| E-024 | 924-929 | PASS | independent implementation of categories in range |
| E-025 | 930-932 | PASS | key design decision, separate class, subclasses in range |
| E-026 | 933-935 | PASS | mechanism-scoped separation, text class example in range |
| E-027 | 937-939 | PASS | if-statements, bugs, normal case handles edges in range |
| E-028 | 940-942 | PASS | no-selection state variable, empty selection, regenerates line in range |
| E-029 | 951 | PASS | layers different abstraction, abstractions change per call in 951 |
| E-030 | 954-955 | PASS | adjacent similar abstractions red flag + chapter purpose in 954 |
| E-031 | 983 | PASS | pass-through method definition and clean-division point in 983 |
| E-032 | 986-994 | PASS | shallower, no added functionality, dependencies in range |
| E-033 | 995-999 | PASS | confusion over responsibility, interface with implementation in range |
| E-034 | 1000-1013 | PASS | refactor options + collapsing three classes to two in range |
| E-035 | 1015 | PASS | same signature not always bad; must contribute functionality in 1015 |
| E-036 | 1016-1019 | PASS | dispatcher definition and function in range |
| E-037 | 1023-1024 | PASS | multiple implementations, disk drivers, same layer in range |
| E-038 | 1026-1045 | PASS | decorator pattern, boilerplate, overuse, Java I/O in range |
| E-039 | 1046-1055 | PASS | decorator alternatives list in range |
| E-040 | 1056 | PASS | wrappers occasionally sensible, external class, rare in 1056 |
| E-041 | 1058-1064 | PASS | interface vs implementation, line-oriented burden in range |
| E-042 | 1065-1069 | PASS | character-oriented interface, encapsulation, deeper class in range |
| E-043 | 1073-1085 | PASS | pass-through variable, cert example, later addition in range |
| E-044 | 1086-1100 | PASS | shared object approach and its own pass-through risk in range |
| E-045 | 1101-1103 | PASS | globals, two instances, testing in range |
| E-046 | 1104-1108 | PASS | context object definition and coexistence in range |
| E-047 | 1130-1134 | PASS | context as pass-through, save reference, constructor-only arg in range |
| E-048 | 1135 | PASS | unify global state, new variable, testing convenience all in 1135 |
| E-049 | 1136 | PASS | context drawbacks, grab-bag, thread-safety, immutable, no better solution in 1136 |
| E-050 | 1138 | PASS | infrastructure adds complexity; net gain required in 1138 |
| E-051 | 1139-1140 | PASS | different-layer rule, same abstraction, pass-through args in range |
| E-052 | 1145-1146 | PASS | handle internally, more users than developers, simple interface in range |
| E-053 | 1148-1149 | PASS | punt hard problems, exceptions, config params, amplified complexity in range |
| E-054 | 1156 | PASS | line-oriented simple impl but higher-level complexity in 1156 |
| E-055 | 1157-1159 | PASS | character-oriented pulls complexity down; encapsulation in range |
| E-056 | 1161 | PASS | config params move complexity up, cache/retry, popularity in 1161 |
| E-057 | 1162-1163 | PASS | advocates' case, domain familiarity, better performance in range |
| E-058 | 1164-1165 | PASS | easy excuse, auto determination, retry example, avoid config params in range |
| E-059 | 1167 | PASS | overdoing it, single class, three conditions, minimize complexity in 1167 |
| E-060 | 1170 | PASS | UI knowledge in text class, leakage outcome in 1170 |
| E-061 | 1177 | PASS | together-or-apart question, all levels in 1177 |
| E-062 | 1178-1183 | PASS | reduce complexity goal, subdivision costs in range |
| E-063 | 1184-1188 | PASS | relatedness indications incl. bidirectional disk cache in range |
| E-064 | 1192-1193 | PASS | HTTP read/parse shared knowledge, combine shorter in range |
| E-065 | 1195 | PASS | combined interface simpler, HTTP interface eliminated in 1195 |
| E-066 | 1196-1202 | PASS | automatic functions, Java I/O buffering by default in range |
| E-067 | 1204-1205 | PASS | factor repeated code, long snippet/simple signature conditions in range |
| E-068 | 1206-1216 | PASS | refactor to one place, goto cleanup, caveats in range |
| E-069 | 1218-1220 | PASS | one general-purpose mechanism, special-purpose elsewhere, editor example in range |
| E-070 | 1222 | PASS | repetition red flag in 1222 |
| E-071 | 1240-1242 | PASS | selection/cursor relation, combined object awkward, boolean in range |
| E-072 | 1243-1248 | PASS | not closely related, Position class, two Positions/cursor in range |
| E-073 | 1251 | PASS | special-general mixture definition and consequences in 1251 |
| E-074 | 1291-1292 | PASS | logging methods shallow, dependencies, eliminate in range |
| E-075 | 1295 | PASS | length rarely good reason, extra interfaces, don't split in 1295 |
| E-076 | 1296 | PASS | long methods, 20-line blocks, hundreds of lines, deep in 1296 |
| E-077 | 1299-1301 | PASS | clean abstractions, one thing, simple interface, deep in range |
| E-078 | 1302-1306 | PASS | split only if cleaner; child-method factoring; Conjoined Methods in range |
| E-079 | 1307-1310 | PASS | two caller-visible methods, simpler interfaces, generality in range |
| E-080 | 1311-1317 | PASS | splits rarely sensible, shallow risk, judge by caller simplification in range |
| E-081 | 1318-1319 | PASS | benefits of joining methods in range |
| E-082 | 1322 | PASS | understand methods independently; physically separated case in 1322 |
| E-083 | 1339-1341 | PASS | shorter functions, few dozen lines, conjoined, depth over length in range |
| E-084 | 1343 | PASS | split/join based on complexity, hiding/dependencies/depth in 1343 |
