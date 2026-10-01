# langgraph-toolnode-shared-tools — LangGraph ToolNode: tools as graph nodes, shared graph state injection into tools, validation and error handling (shared-tool infrastructure — Gap 23)

- **Source:** LangChain — LangGraph prebuilt `ToolNode` documentation and API reference. https://reference.langchain.com/python/langgraph.prebuilt/tool_node ; https://github.com/langchain-ai/langgraph/blob/main/libs/prebuilt/langgraph/prebuilt/tool_node.py
- **Captured from:** Search crawl of official LangChain reference + GitHub source (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — first-party official documentation/source via search crawl (full-page fetch not performed this session).

**Capture note:** Excerpts from the official `langgraph.prebuilt.tool_node` module reference and docs.

---

## 1. What it says (verbatim excerpts)

> "A node for executing tools in LangGraph workflows." — "Tools are functions that models can call to interact with external systems, APIs, databases, or perform computations."

> "The module implements design patterns for: Parallel execution of multiple tool calls for efficiency; Robust error handling with customizable error messages; State injection for tools that need access to graph state; Store injection for tools that need persistent storage; Command-based state updates for advanced control flow"

> "ToolNode … Input Formats: 1. Graph state with messages key that has a list of messages … 3. Direct Tool Calls: [{"name": "tool", "args": {...}}] — Bypasses message parsing for direct tool execution … For programmatic tool invocation and testing"

> "For standard ReAct-style agents, use create_agent … It uses ToolNode internally with sensible defaults for the agent loop, conditional routing, and error handling."

> "tools_condition: Utility function for conditional routing based on tool calls"

> "InjectedState: Annotation for injecting graph state into tools" — "InjectedStore: Annotation for injecting persistent store into tools"

> "When used inside tools, goto adds a dynamic edge … official multi-agent handoffs"

## 2. What it teaches

- **Tools as first-class graph nodes (ask 3):** in LangGraph a tool is executed by a node; any agent/subgraph in the graph can route to the same ToolNode via `tools_condition`. One tool definition, shared graph-wide — the wiring story for "every subagent can call the vision tool".
- **State injection is the sharing mechanism:** `InjectedState` lets a tool read the *shared graph state* (e.g. current project, selected segment, prior verdicts) without the model passing it — the tool has context; the model only passes intent. Exactly the contract we want: the vision tool knows the project path from state, agent passes range+question.
- **Direct tool calls for programmatic use:** besides the model loop, ToolNode accepts `[{name, args}]` directly — means the framework's deterministic/planning code can invoke the same vision tool with no LLM in the loop.
- **Robustness rails:** parallel execution, customizable error handling (ToolMessage templates), `ValidationNode` validating tool args against a pydantic schema before execution — tool-call validation as a built-in stage.
- **Subgraph/parent state:** "send updates from a subgraph node to a parent graph node for a key shared by both" — sub-agent tool results can propagate to the parent graph.

## 3. Facts

- LangGraph = low-level orchestration framework for stateful, long-running agents (graphs: state, nodes, edges).
- ToolNode executes tool calls; used internally by create_react_agent (ReAct-style agent loop).
- Key annotations: InjectedState (graph state into tools), InjectedStore (persistent store into tools); ToolRuntime bundles state/context/config/stream_writer/tool_call_id/store for tools.
- ValidationNode validates tool calls against Pydantic schemas; tools_condition routes on tool calls; Command can update state / trigger navigation ("goto" dynamic edge, multi-agent handoffs pattern).
- Direct Tool Calls input format allows bypassing message parsing for deterministic/programmatic invocation.

**Cross-check:** shared-graph-state injection = the pattern behind "one project context, many agents" (ask 3); deterministic direct calls = how the framework's planner invokes vision_analyze without an LLM; ValidationNode ≈ tool-arg schema validation (cf. OpenAI FunctionTool Pydantic validation, M-246).

**M-247** — Gap 23, Tier 4 material gathering — vision tool wiring: ToolNode + InjectedState/Store sharing, validation, direct programmatic tool calls, subgraph-to-parent state propagation.