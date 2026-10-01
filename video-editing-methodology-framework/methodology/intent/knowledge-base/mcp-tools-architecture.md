# mcp-tools-architecture — Model Context Protocol architecture: host/client/server, tools as a first-class primitive, tool discovery and invocation contracts (shared-tool infrastructure — Gap 23)

- **Source:** Model Context Protocol official documentation — "Architecture overview". https://modelcontextprotocol.io/docs/learn/architecture (and /docs/concepts/architecture)
- **Captured from:** Live-crawl (Playwright-backed) of the official docs pages — full-page content retrieved.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — first-party protocol documentation, full pages captured via live crawl.

**Capture note:** Architecture overview pages from the official MCP docs; protocol-spec architecture pages corroborate the same model. This is the infrastructure layer for "a vision tool any agent can call".

---

## 1. What it says (verbatim excerpts)

> "MCP follows a client-server architecture where an MCP host — an AI application like Claude Code or Claude Desktop — establishes connections to one or more MCP servers. The MCP host accomplishes this by creating one MCP client for each MCP server."

> "Each MCP client maintains a dedicated one-to-one connection with its corresponding MCP server."

> "Server features: Enables servers to provide core functionality including tools for AI actions, resources for context data, and prompts for interaction templates from and to the client"

> "Local MCP servers that use the STDIO transport typically serve a single MCP client, whereas remote MCP servers that use the Streamable HTTP transport will typically serve many MCP clients."

> "Servers provide specialized context and capabilities: Expose resources, tools and prompts via MCP primitives; Operate independently with focused responsibilities; … Maintains security boundaries between servers"

> (spec 2026-07-28) "MCP is a stateless protocol: every request is self-contained and carries its own protocol version and capabilities." — "Built on JSON-RPC, MCP provides a protocol focused on context exchange and sampling coordination between clients and servers."

> "Tool invocation requires the server to declare tool capabilities" — clients discover tools via `*/list` methods ("a client can first list all available tools (tools/list)"), execute via `tools/call`; "Tool responses return an array of content objects, allowing for rich, multi-format" returns.

## 2. What it teaches

- **The registration-once/shared-anywhere pattern (ask 3):** the host creates one client per server; every agent in the host can reach any registered server's tools. A vision MCP server registered once = a tool available to every subagent — the framework's "one vision tool, many agents" is a solved infrastructure pattern.
- **Share scale matters:** local STDIO servers serve ONE client; remote **Streamable HTTP servers serve MANY clients** — the documented way to share a heavy vision server across a fleet/processes.
- **The tool primitive contract (ask 1):** servers declare tool capability, clients list tools (`tools/list`), call them (`tools/call`), and get back "an array of content objects" — i.e. a vision tool result can legally be (text verdict, base64 frames, JSON) in one response.
- **Security isolation is protocol-level design:** "Servers receive only necessary contextual information… Each server maintains isolation… Host process enforces security boundaries" — the vision server does not see the whole conversation, only its call arguments (path/range/question).
- **Stateless requests (2026 spec):** every call self-contained — good for retry/idempotency of a vision tool.

## 3. Facts

- Participants: MCP Host (the AI application, e.g. Claude Code/Desktop, VS Code), MCP Client (one per connection), MCP Server (provides tools/resources/prompts).
- Servers expose tools (AI actions), resources (context data), prompts (templates).
- Data layer: JSON-RPC-based exchange; capability negotiation; discovery via `*/list` (e.g. `tools/list`), invocation via `tools/call`.
- Tool responses = array of content objects (rich, multi-format).
- Local STDIO = single client; remote Streamable HTTP = many clients.
- Client-side features: sampling (server asks host LLM — deprecated 2026-07-28), elicitation (structured input forms), notifications, progress tracking.

**Cross-check:** MCP is the concrete transport for our "vision tool shared across agents" (ask 3); multi-format tool responses support returning frames + verdict (Gemini M-244 outputs text-with-timestamps); isolation-by-design matches the framework's per-tool input contracts (path/range/question).

**M-245** — Gap 23, Tier 4 material gathering — vision tool wiring: host/client/server model; tools as a primitive; shared vision server via Streamable HTTP; multi-format tool responses.