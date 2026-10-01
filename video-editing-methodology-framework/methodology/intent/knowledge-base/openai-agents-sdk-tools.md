# openai-agents-sdk-tools — OpenAI Agents SDK: function tools, hosted tools, agents-as-tools vs handoffs, and the manager-stays-in-control pattern (shared-tool infrastructure — Gap 23)

- **Source:** OpenAI — "Agents SDK" official docs: Tools overview, Orchestration and handoffs, Handoffs reference. https://openai.github.io/openai-agents-python/tools ; https://developers.openai.com/api/docs/guides/agents/orchestration
- **Captured from:** Live crawl / search crawl of official OpenAI docs pages (verbatim excerpts, multiple pages).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — first-party official documentation; captured via search crawl of the docs (full-page fetch not performed this session).

**Capture note:** Excerpts from the official OpenAI Agents SDK documentation (tools page, orchestration page, handoffs reference, API comparison table).

---

## 1. What it says (verbatim excerpts)

> "Tools let agents take actions: things like fetching data, running code, calling external APIs, and even using a computer. The SDK supports five categories: Hosted OpenAI tools …; Local/runtime execution tools …; FunctionTool instances: wrap any Python function as a tool; Agents as tools: expose an agent as a callable tool without a full handoff; Experimental: Codex tool"

> "Using tools and Integrations … Tool semantics live in the platform tools docs; SDK-specific MCP and tracing live here."

> "The Agents SDK runner performs the tool loop, switches agents after handoffs, and stops when the run finishes or pauses for approval."

> Pattern table: "Handoffs — A specialist should take over the conversation for that branch of the work — Control moves to the specialist agent" vs "Agents as tools — A manager should stay in control and call specialists as bounded capabilities — The manager keeps ownership of the reply"

> "Use agents as tools for manager-style workflows … Use agent.asTool() when the main agent should stay responsible for the final answer and call specialists as helpers."

```python
from agents import Agent
summarizer = Agent(name="Summarizer", instructions="Generate a concise summary of the supplied text.")
main_agent = Agent(
    name="Research assistant",
    tools=[summarizer.as_tool(tool_name="summarize_text",
           tool_description="Generate a concise summary of the supplied text.")],
)
```

> "Input and output guardrails … The SDK provides the agent loop and lifecycle"

## 2. What it teaches

- **The two share/ownership archetypes (ask 3+4):** *agents-as-tools* — the manager stays in control and calls the specialist as a bounded capability — vs *handoffs* — control moves to the specialist. For a vision capability we want `as_tool`: the vision agent (or function) is *called*, its result returned to the caller, ownership of the reply stays with the main agent.
- **A tool is just a wrapped callable:** `FunctionTool` turns any Python function into a tool with automatic schema generation and Pydantic validation — i.e. our `vision_analyze(path, range, question)` function *is* a tool with zero framework ceremony.
- **MCP is a first-class tool source:** SDK-specific MCP connections behave exactly like function tools — the shared vision MCP server (M-245) plugs into the OpenAI SDK the same way.
- **Tool categories give an interface taxonomy:** hosted (server-side), local/runtime (run in your environment), function (wrap code), agents-as-tools (wrap another agent), plus deferred tool loading (`ToolSearchTool`) to keep tool-schema tokens small — a real consideration when our tool count grows (probing/validation/QC tools).
- **Loops and guardrails are framework-managed:** runner performs the tool loop; input/output guardrails, approvals, sessions — the orchestration rails our agents ride on.

## 3. Facts

- Five SDK tool categories: hosted OpenAI tools (WebSearch, FileSearch, CodeInterpreter, HostedMCP, ImageGeneration, ToolSearch), local/runtime (ComputerTool, ApplyPatchTool, ShellTool), FunctionTool, agents-as-tools, experimental Codex tool.
- Agents-as-tools: `agent.as_tool(tool_name, tool_description)` — no handoff; manager keeps reply ownership.
- Handoffs: `handoff(agent)` / transfer_to_<name>; control transfers; support input filters.
- MCP integration built-in; guardrails (input/output), sessions, human-in-the-loop approvals, tracing.
- Difference from Responses API: Agents SDK = "an agent run"; provides the agent loop and lifecycle.

**Cross-check:** agents-as-tools = the "vision agent as a bounded capability" pattern for ask 4; function-tool wrapping = how the framework would expose vision_analyze; MCP parity links to M-245; deferred tool loading = schema-token budgeting for a large tool surface.

**M-246** — Gap 23, Tier 4 material gathering — vision tool wiring: function-tool wrapping, agents-as-tools vs handoffs, MCP integration, guardrails