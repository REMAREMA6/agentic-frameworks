# Design — the generic Decision sub-agent

## Context

`decision/openspec/README.md` states the rule this change builds:

> **No agent consults its own framework directly. Only the Decision sub-agent
> consults frameworks / mental models — it checks the question against them and
> hands the decision over.**

`proposal.md` says why. This file says how.

## Decisions

### D1 — `mode: all`

The agent is usable as a sub-agent (spawned by an agent that has a decision) and as
a primary agent (opened directly by the user).

**Because** a rule that only holds when the consultant is reachable by the right
caller is not a rule. Opening it directly is the same act of consultation with a
different caller.

### D2 — read-only except the decision artifact: `edit`/`write` scoped to `.opencode/artifacts/**`

The agent is read-only for the workspace, the frameworks, and everyone's data —
with one exception: it may write or update **its own decision artifact**
(`decision.md` under the workspace's `.opencode/artifacts/<decision-id>/`), so the
asking agent's judges and the human can review the decision after the consultant
is gone.

```yaml
permission:
  read: allow
  bash: allow
  edit:
    "*": deny
    "**/.opencode/artifacts/**": allow
  write:
    "*": deny
    "**/.opencode/artifacts/**": allow
```

**Because** the consultant's value is that it does not act on what it decides —
it never executes, never probes, never fixes. But a decision it hands back is not
reviewable or comparable once the spawn ends, and the video editing framework's
decision-gate flow is built on a written `decision.md` artefact that its judges
evaluate. Recording the decision is the one act that belongs to the consultant,
so the write permission is scoped to exactly that path: `.opencode/artifacts/**`.
A write anywhere else is still structurally refused by the toolchain, and the
last-match-wins matcher resolves the `*` deny after the allow, so the exception
cannot widen by pattern accident.

**Consequence, recorded not hidden:** the video editing framework's decision-gate
flow expected written `decision.md` artefacts. That flow now works again as
described. The video framework is still untouched by this change and remains
aligned in its own register.

### D3 — no framework, no mental model, no knowledge base

`decision/` holds **design only** — `config.yaml`, `README.md`, and this change.
There is no `specs/` directory here because there is nothing of the agent's own to
promote into one.

**Because** the rule's integrity depends on the consultant having nothing of its
own. An agent that owns a framework is the one agent permitted to read its own
thinking, and the exception would sit precisely where the rule is meant to be
absolute. Borrowed authority must be visible as borrowed, or the citation becomes
decoration.

### D4 — the workspace's own brain outranks the framework

When the workspace the decision is about has its own brain, that **domain layer**
decides anything it covers. The framework layer fills the rest.

**Because** the domain is the specific truth and the framework is the general one.
A general rule that overrode a specific one would make the workspace's own memory
decorative.

### D5 — the handover carries the basis, or it is not a decision

The return is: the decision, the elements consulted (each named and located, domain
first), the precedence applied, and the gaps.

**Because** a decision handed over without its basis cannot be reviewed, cannot be
learned from, and cannot be told apart from a guess. The gaps matter most: a
caller that cannot see what was missing will treat the answer as more complete
than it is.

### D6 — disagreement is handed over intact

When consulted sources conflict and the domain layer does not settle it, the
consultant returns both positions in full rather than picking, averaging, or
majority-voting them.

**Because** a conflict between sources is information about the situation, and
collapsing it destroys the only evidence that the decision was contested. The
human rules; the consultant reports.

## Scenarios

### S1 — an agent with a framework needs a decision

**Given** an agent whose framework is `documentation/`, and a question its
documentation does not answer
**When** it needs a decision
**Then** it spawns the Decision sub-agent with the whole package and the question,
**And** it does not open its own framework,
**And** it receives a decision with the consulted elements named.

### S2 — the domain and the framework disagree

**Given** a workspace whose own mental model says X and a framework pattern that
says Y
**When** the Decision sub-agent consults both
**Then** the domain rule wins, the returned basis says so explicitly, and both are
cited.

### S3 — the sources are silent

**Given** a question no consulted source covers
**When** the Decision sub-agent is asked
**Then** it says the sources are silent and names the gap,
**And** it does not decide from its own opinion.

### S4 — the sources genuinely conflict and the domain is silent

**Given** two framework sources in conflict that the domain layer does not settle
**When** the Decision sub-agent is asked
**Then** it returns both positions in full,
**And** it does not pick, average, or vote,
**And** the asking agent takes the disagreement to the human.

### S5 — the boundary is tested

**Given** the Decision sub-agent
**When** any write or edit is attempted outside `.opencode/artifacts/**`
**Then** the toolchain denies it before intent is consulted,
**And** a write to `.opencode/artifacts/<decision-id>/decision.md` succeeds,
**Because** D2 makes the boundary structural rather than behavioural — the
exception is one exact path class, nothing else.

### S6 — the folder is inspected for the thing it must not hold

**Given** `decision/`
**When** it is listed
**Then** it contains only `openspec/` design artefacts,
**And** no framework, mental model, or knowledge base,
**Because** D3 is the rule's integrity condition.

## Out of scope

- Any change to an existing framework folder or mental model.
- Changing what any other agent may read — they keep their frameworks; they hand
  decisions over instead of reading.
