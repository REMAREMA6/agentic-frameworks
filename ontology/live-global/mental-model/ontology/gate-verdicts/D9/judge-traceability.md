# Judge verdict — D9
- judge: judge-traceability
- verdict: PASS
- reason: every element of the D9 decision point traces to a specific line in the fence — the manager/direct-access question to PM 9815–9818 and 9860–9861; the two warranting reasons to PM 9842–9845; the priced alternative to PM 9862–9865; exclusive control to PM 9815–9818 (echoed verbatim at K §1 line 29); inherit-and-fine-tune + owed Role Model to PM 9852–9857 (and M 113–117); the candidate duty list "Potential tasks… and/or" to PM 9832 + 9836–9837; per-project roles with no fixed roster to K §1 line 55.
- evidence used: PM §6.2.5 (/tmp/opencode/mma-gate/pm.txt lines 9814–9866); M §6 item 15 (extracts/mobmas-tran-2005-ontology-model.md lines 106–123); K §1 (SOURCES.md lines 16–58); K §4 (SOURCES.md lines 100–114, 131–146). The artifact under review (decision-model.md D9) was not read as evidence.
- basis: the cited pointers themselves — MOBMAS thesis §6.2.5 as reproduced in pm.txt, with the knowledge-base extract and SOURCES.md discrepancy record as the two declared secondary pointers. No other file, line or verdict was consulted.

## Quote-to-line check (every quoted phrase)

| Item element | Traced to | Check |
|---|---|---|
| Question "manager or direct access?" | PM 9815–9818 (manager) vs PM 9860–9861 ("let the agents to have direct access to the ontologies, without using any specialised 'Ontology Manager' agent") | Both horns present as distinct lines in the source; the question is the source's own either/or. |
| "relieves the workload of other agents by taking on ontology-related reasoning and mapping" | PM 9842–9844: "it helps to relieve the workload from other agents by taking care of all ontology-related reasoning and mapping activities" | Verbatim. |
| "ensures security by checking whether an agent is authorised to obtain or update an ontology" | PM 9844–9845: "It also helps to ensure security by checking whether a particular agent is authorised to obtain a requested ontology or to update an ontology" | Verbatim. Two reasons, two lines, nothing added. |
| Alternative "direct access is simpler" | PM 9862: "The advantage of this design is its simplicity" | Verbatim ("simplicity" → "simpler"). |
| "any agent can access or change the ontologies (unless set read-only)" | PM 9862–9863: "any agent can access or change the ontologies (unless the ontologies are set to 'read only' mode)" | Paraphrase, not quoted; the parenthetical is the source's. |
| "the agents must perform all the reasoning and mapping themselves" | PM 9864–9865: "the agents have to perform all the reasoning and mapping activities on the ontologies to satisfy their ontology-related queries" | Verbatim. |
| Default "exclusive control" | PM 9815–9816: "a MAS may store ontologies at an ontology server(s), which is exclusively controlled by an 'Ontology Manager' agent" | Verbatim. Note: source frames this as what a MAS *may* do, not as a mandate; K line 27 repeats "may". |
| Default "other agents have to communicate with the manager to obtain, access or update" | PM 9817–9818: "Other agents in the system which wish to obtain, access or update ontologies have to communicate with the Ontology Manager"; quoted again at K line 29 | Verbatim, two lines. |
| "inherit and fine-tune rather than build from scratch" | PM 9852–9855: "provided by the implementation framework… does not have to design one from scratch, but can fine-tune the provided specification"; same at M 115–117 and K line 126 | Verbatim. |
| "the Role Model is still owed an 'Ontology Manager' role" | PM 9856–9857: "However, the Role Model of the target MAS needs to be updated to add an 'Ontology Manager' role" | Verbatim, including the "However" that makes it a residual duty. |
| four duties are a **candidate list** — "Potential tasks… and/or" | PM 9832: "Potential tasks of the 'Ontology Manager' agent are:"; PM 9836–9837: "to control the update of ontologies (e.g. when suggestions of updates are sent by other agents); and/or" | Both quoted fragments verbatim. "Potential" + "and/or" is what carries "candidate list". |
| "with notification optional in form" | PM 9836–9839: the "and/or" closes item 3 and item 4 is "to inform other agents (which are holding copies of ontologies) of changes in the ontologies" | Weakest link, and it does rest on a line: the source joins the inform duty to the list with "and/or" rather than "and". No line asserts the inform duty is *omittable*, only that the source's own list connective is disjunctive. |
| "Roles are elicited per project; there is no fixed roster to appeal to in either direction" | K line 55: "**Roles are elicited per project, not fixed.** … MOBMAS supplies **no** fixed four-role roster"; same at K line 121 (D1) | Verbatim within the fence (line 55 is inside K §1, 16–58). |

## Notes on fence scope
- K §4 D1 (line 121) and D6 (line 126) fall outside the two ranges the pointer names (100–114, 131–146). I did not rely on them: D1's content is independently present at K line 55 (inside 16–58), and D6's content at M lines 113–117 (inside 106–123). Every traced element has support inside the stated ranges.
- "in either direction" is the extract's own framing (no roster supports ruling *for* or *against* a manager). K line 55 states the absence of a fixed roster; the absence is what licenses both directions. This is an inference from a stated line, not a separate claim.
- No element of the item rests on no line in any fence. No quotation was found to say something other than what the item claims.

Verdict: PASS — the item traces to named lines in PM §6.2.5, M §6 item 15, and K §1/K §4.
