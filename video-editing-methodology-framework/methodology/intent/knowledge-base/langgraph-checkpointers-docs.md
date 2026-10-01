# LangGraph checkpointers — saving graph state at every super-step (official docs)

- **Title:** Checkpointers (LangGraph documentation, "Checkpointers" page)
- **Author/Site:** LangChain (vendor) — official docs at docs.langchain.com
- **Source URLs:** https://docs.langchain.com/oss/python/langgraph/checkpointers
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the official documentation page (markdown conversion); excerpts verbatim below, code blocks omitted. Legitimacy flag: **official vendor documentation** for a real, actively-used open-source tool — reliability: the *concept* (persistent state at each step + human-in-the-loop interrupts) is established engineering practice; the *implementation* is young (LangGraph launched ~2024, still moving). Docs detail may drift with versions.

---

## 1. What it says (verbatim excerpts — LangGraph "Checkpointers")

Page summary:

> "LangGraph checkpointers save graph state as checkpoints at each step, enabling persistence, human-in-the-loop, and fault-tolerant execution."

> "A checkpointer saves a snapshot of graph state at each super-step, organized into **threads**. Compile a graph with a checkpointer to enable human-in-the-loop workflows, time travel debugging, fault-tolerant execution, and conversational memory."

Why use checkpointers (the features they gate):

> "**Human-in-the-loop**: Checkpointers facilitate human-in-the-loop workflows by allowing humans to inspect, interrupt, and approve graph steps. Checkpointers are needed for these workflows as the person has to be able to view the state of a graph at any point in time, and the graph has to be able to resume execution after the person has made any updates to the state."

> "**Memory**: Checkpointers allow for 'memory' between interactions…"

> "**Time travel**: Checkpointers allow for 'time travel', allowing users to replay prior graph executions to review and / or debug specific graph steps. In addition, checkpointers make it possible to fork the graph state at arbitrary checkpoints to explore alternative trajectories."

> "**Fault-tolerance**: Checkpointing provides fault-tolerance and error recovery: if one or more nodes fail at a given superstep, you can restart your graph from the last successful step."

Threads:

> "A thread is a unique ID or thread identifier assigned to each checkpoint saved by a checkpointer. It contains the accumulated state of a sequence of runs."

> "The checkpointer uses `thread_id` as the primary key for storing and retrieving checkpoints. Without it, the checkpointer cannot save state or resume execution after an interrupt, since the checkpointer uses `thread_id` to load the saved state."

Super-steps (the recording granularity):

> "LangGraph creates a checkpoint at each **super-step** boundary. A super-step is a single 'tick' of the graph where all nodes scheduled for that step execute (potentially in parallel). For a sequential graph like `START -> A -> B -> END`, there are separate super-steps for the input, node A, and node B — producing a checkpoint after each one."

Update state (the approve/edit mechanism):

> "You can edit the graph state using `update_state`. This creates a new checkpoint with the updated values — it does not modify the original checkpoint."

Durability modes:

> "`exit`: persists changes only when graph execution exits… `async`: persists changes asynchronously while the next step executes… `sync`: persists changes synchronously before the next step starts. This ensures that LangGraph writes every checkpoint before continuing execution, providing high durability at the cost of some performance overhead."

## 2. Facts

- A checkpointer writes a **snapshot of graph state after every super-step**, keyed by `thread_id` — an append-only, resumable trail of what actually happened.
- Required for: human-in-the-loop (inspect → interrupt → approve), memory across interactions, time-travel replay/fork, fault tolerance, pending-write recovery.
- `get_state` / `get_state_history` read back the trail; `update_state` creates a *new* checkpoint (never mutates old ones — the record is preserved).
- Durability is tunable (exit/async/sync) — the sync mode writes every checkpoint *before* continuing, which is the audit-grade setting.
- Agent Server handles checkpointing automatically in their managed stack.

## 3. What it teaches

- The concrete machinery for an **enforced, mechanical consultation gate**: record state at every step (super-step checkpoints = the event log), pause for approval at a gate (interrupt), let the human inspect the recorded state, resume only from a recorded checkpoint. Nothing happens that is not recorded; nothing continues past a gate without an explicit verdict.
- "The graph has to be able to resume execution after the person has made any updates to the state" — the exact human-in-the-loop shape Gap 28 enforcement needs: the mental-model consultation is a gate node whose approval (or edited state) is itself part of the recorded trail.
- Immutability of the trail (`update_state` forks instead of overwriting) is the property that keeps the record usable as evidence.

**Cross-check note:** super-step checkpoints are a generic form of the XES event log (M-103) — both record the executed process step-by-step; the interrupt/approve node is the enforcement point whose verdict should be compared against the reference flow (conformance checking, M-113); the "state is the proof" stance matches τ-bench (M-99). Enforcement-tier reference for Gap 28 — not methodology.

---

**M-114** — Gap 28, enforcement prior-art — checkpointed graph state + interrupts as the recording-and-gate machinery.