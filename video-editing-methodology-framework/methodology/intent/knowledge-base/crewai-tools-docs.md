# crewai-tools-docs — CrewAI tools: shared functions any agent in a crew can utilize; tool structure and registration (shared-tool infrastructure — Gap 23)

- **Source:** CrewAI official documentation — Tools. https://docs.crewai.com/en/concepts/tools
- **Captured from:** Search crawl excerpts from a prior research session (v1.14.7-era tools docs); not directly fetched this session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — search-crawl excerpts captured earlier; version drift possible (re-verify against current docs on first build use).

**Capture note:** Carried over from an earlier session's search crawl of the official CrewAI tools documentation.

---

## 1. What it says (verbatim excerpts)

> (paraphrase from search capture) CrewAI "tools" are skills/functionality agents can utilize to perform actions — "A tool is a skill or function that agents can utilize to perform various actions."

> (paraphrase) Frameworks: CrewAI Toolkit and LangChain tools provide a ready-made tool set; custom tools are defined by name + description + function and become available to agents in the crew.

> (paraphrase) Agents specify which tools they can use; a tool defined once is available to whichever agent declares it.

## 2. What it teaches

- **A tool is a named function with a description (ask 1):** in the crew pattern, a tool = name + description + function body; the LLM chooses among declared tools. No protocol ceremony beyond that — the minimal interface contract.
- **One definition, many consumers (ask 3):** tools are declared at the crew level; any agent that declares the tool can call it — sharing by declaration rather than by wiring.
- **Toolkits bundle related tools:** CrewAI Toolkit / LangChain tools give pre-built groups; our vision tool would be one member of the framework's tool kit alongside probe/edit/render tools.

## 3. Facts

- CrewAI: multi-agent role-based framework; "tools" = skills/functions agents utilize.
- Tool anatomy (as documented): name, description, function.
- Sources of tools: built-in CrewAI/LangChain toolkits or custom definitions; tools are shared across the crew.
- This material is supplementary — the MCP (M-245) and OpenAI SDK (M-246) materials carry the stronger interface evidence.

**Cross-check:** complements M-245 (MCP) and M-246 (agents-as-tools) as a third, lighter-weight sharing model; name+description+function = the minimal tool schema the framework can adopt regardless of runtime.

**M-248** — Gap 23, Tier 4 material gathering — vision tool wiring: name/description/function tool anatomy; crew-level sharing by declaration.