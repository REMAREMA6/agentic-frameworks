// decision-gate.ts — the deterministic check tool. TASK-019 v7, ruling 16–17.
//
// WHAT THIS IS: a tool. The agent calls it, it answers one question — pass or fail — and the
// agent decides what to do next. Nothing here moves an agent, and nothing here runs unless the
// agent asked for it.
//
// WHAT THIS IS NOT: a flow controller. There is no phase state machine, no
// idle → acting → evaluating progression, no track that opens and closes, and nothing that
// decides that one agent talks to another. If you are looking for something that advances a
// phase or decides who may spawn whom, it is gone, deliberately (rulings 16, 21).
//
// WHAT WAS REMOVED AND WHY (v7, 2026-09-28):
//   1. The phase state machine (was `idle | decision_declared | acting | evaluating | closed`)
//      plus the non-editing chore track and every transition between them. Ruling 16: "no phase
//      machine moves an agent from one state to the next."
//   2. Capability classification by substring-scanning an agent's own description for the
//      literal text `artifact_writer: true`. Ruling 18: an agent must not be able to grant itself
//      an exemption by describing itself. Three judge files carried that phrase inside their
//      descriptions, so the hole was already live. The scan is deleted outright — the capability
//      it fed no longer exists, so there is nothing left for an agent to exempt itself from.
//   3. The hard requirement that a decision document contain a particular labelled section
//      before the tool would work. Ruling 16: the tool answers the question it is asked; it does
//      not insist the question was written down a particular way first. The judges are pointed at
//      a target by the skill that calls them — not by this file, and not by a required heading.
//   4. The D7 spawn gate (refusing edit-capable subagents unless a phase was `acting`) and the
//      phase gate on edit-capable calls. Both existed only to enforce the state machine.
//   5. The automatic work-log writer on `tool.execute.after`. A work log is a record of what the
//      agent chose to do; the agent maintains it. Ruling 17: no tool runs unless the agent asked.
//
// WHAT IS KEPT — the capability, not the control (ruling 17):
//   - `scope_check` — a deterministic conformance check between a declared scope and a work log.
//   It is a pure function of its inputs. It answers pass or fail. It advances nothing, it does not
//   read an agent's description, and it does not require a labelled section to exist.
//   Keeping it is the point: "even if something is deterministic, keep the code" (§4.4). What
//   was removed is the control, not the checking.
//
// `scope_check` is described in the skill `scope-check`; a skill is what decides whether a check
// runs at all.

import { type Plugin, tool } from "@opencode-ai/plugin"

interface ScopeSpecItem {
  tool: string
  args_includes: string[]
}

export const DecisionGate: Plugin = async () => {
  // ── Did the work stay inside the declared scope? ──────────────────────────
  // Every edit-changing call in the work log is matched against the latest declared scope: a
  // tool is listed, and every `args_includes` token appears in that entry's arguments. Scope is
  // resolved by timestamp, so work done before an amendment is judged against the scope that was
  // in force when it was done. Mechanical and informational: it does not evaluate the work, and
  // passing it does not close anything.
  function scopeCheck(args: {
    scope_spec?: ScopeSpecItem[]
    work_log?: Array<{ tool: string; args: string; at?: string }>
    amendments?: Array<{ scope_spec: ScopeSpecItem[]; at?: string }>
  }): { pass: boolean; mismatches: string[]; extra_work: number } {
    const spec = Array.isArray(args.scope_spec) ? args.scope_spec : []
    const log = Array.isArray(args.work_log) ? args.work_log : []
    const amendments = Array.isArray(args.amendments) ? args.amendments : []
    const mismatches: string[] = []
    for (const entry of log) {
      const governing = scopeForEntry(entry.at, spec, amendments)
      if (!entryMatchesScope(entry, governing)) {
        mismatches.push(
          `work outside declared scope: tool "${entry.tool}" at ${entry.at ?? "unrecorded time"} is not covered by the scope in force`,
        )
      }
    }
    return { pass: mismatches.length === 0, mismatches, extra_work: mismatches.length }
  }

  return {
    tool: {
      scope_check: tool({
        description:
          "Deterministic conformance check between a declared scope and a work log: is every edit-changing call covered by the scope that was in force when it ran? Answers pass or fail. Mechanical and informational — it does not evaluate the work and it closes nothing. Call it when a skill tells you to check scope.",
        args: {
          scope_spec: tool.schema
            .array(
              tool.schema.object({
                tool: tool.schema.string().describe("Tool name the scope permits (e.g. bash, write)."),
                args_includes: tool.schema
                  .array(tool.schema.string())
                  .describe("Tokens that must all appear in the call's arguments for it to be in scope."),
              }),
            )
            .describe("The declared scope."),
          work_log: tool.schema
            .array(
              tool.schema.object({
                tool: tool.schema.string(),
                args: tool.schema.string().describe("JSON-stringified arguments of the call."),
                at: tool.schema.string().optional().describe("ISO timestamp of the call."),
              }),
            )
            .describe("The work log to check against the scope."),
          amendments: tool.schema
            .array(
              tool.schema.object({
                scope_spec: tool.schema.array(
                  tool.schema.object({
                    tool: tool.schema.string(),
                    args_includes: tool.schema.array(tool.schema.string()),
                  }),
                ),
                at: tool.schema.string().optional(),
              }),
            )
            .optional()
            .describe("Scope amendments with their timestamps, so pre-amendment work is judged against the scope that governed it."),
        },
        async execute(args) {
          const result = scopeCheck(args)
          return JSON.stringify(
            result.pass
              ? { check: "scope", result: "PASS" }
              : { check: "scope", result: "FAIL", mismatches: result.mismatches, extra_work: result.extra_work },
          )
        },
      }),
    },
  }
}

// ── Helpers (pure; no state, no phases, no agent introspection) ─────────────

function entryMatchesScope(entry: { tool: string; args: string }, scope: ScopeSpecItem[]): boolean {
  for (const item of scope) {
    if (item.tool !== entry.tool) continue
    if (item.args_includes.every((token) => entry.args.includes(token))) return true
  }
  return false
}

function scopeForEntry(
  at: string | undefined,
  base: ScopeSpecItem[],
  amendments: Array<{ scope_spec: ScopeSpecItem[]; at?: string }>,
): ScopeSpecItem[] {
  if (!at) return base
  let governing = base
  for (const amendment of amendments) {
    if (!amendment.at) continue
    if (amendment.at <= at) governing = amendment.scope_spec
  }
  return governing
}
