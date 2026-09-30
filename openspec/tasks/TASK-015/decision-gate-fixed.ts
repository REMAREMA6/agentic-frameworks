// decision-gate.ts — TASK 3.2 the decision-governance enforcement plugin
// (design.md D7). Single choke point on `tool.execute.before` for every
// primary-agent tool call. Phase state machine (corrected 2026-09-13, TASK-015;
// validate layer removed 2026-09-25, change remove-validate-layer):
//   idle → decision_declared → acting → evaluating → closed → idle
// Non-editing chore track (TASK-029): a second, minimal track on the SAME gate
// for work whose correctness needs no mental model. Two working states:
//   chore_declared — declaring is the access to the work (mirrors the editing
//                    declare)
//   chore_working  — entered on the first edit-capable call; tools ARE allowed
// When the work is done, chore_close submits it (a marker, not a third state)
// and the three judges check it against the declaration and the work log with
// NO mental model; all three must PASS, a passed cycle reaches the shared
// `closed` lock. Without a close, no new declare — editing or non-editing — is
// accepted. The tracks never share a phase value and each keeps its own record
// and work log (owner rules).
// Tools:
//   decide_declare   — record the full declaration (scope, goal, reason,
//                      informed_by, domain_consulted) and flip the phase
//                      straight to acting (callable only from idle)
//   decide_close     — log completion of the acting decision, move to evaluating
//                      (the evaluation step); a cycle never closes here
//   decide_amend     — amend the declared scope mid-cycle (callable only from
//                      acting); re-checks the structural shape, appends the
//                      amendment (scope + scope_spec + reason + timestamp) to the
//                      record's amendments trail, and updates the gate's current scope
//   decide_compare   — deterministic conformance aid (latest declared scope vs
//                      work log); informational/mechanical ONLY, NOT the
//                      work-evaluator, NOT a substitute for the judges
//   decide_cycle     — record the evaluation outcome (three judges' mental-model
//                      evaluation, or the user's ruling after judge disagreement);
//                      each verdict carries the evidence used and its mental-model
//                      basis; a cycle reaches closed ONLY after evaluation passed,
//                      then returns to idle (revise returns to acting)
//   chore_declare    — declare a non-editing chore (accepted only when no cycle
//                      is open on either track); there is no PDP and no brain
//                      citation — declaring is the access to the work
//   chore_close      — submit the completed chore (a marker, not a state);
//                      blocks further chore tool use while the judges run
//   chore_cycle      — record the three judges' verdicts (no mental model);
//                      all three PASS → closed; disagreement/failure → the owner
//                      rules continue / revise / discard (revise → chore_working)
// The hook blocks every edit-capable call unless the editing phase is acting OR
// the chore track is open (declared/working, un-submitted), and blocks
// task/spawn calls targeting edit-capable subagents by permission profile unless
// the phase is acting. Read-only tools (read, glob, grep, list, probe/validate
// via tools/*, and the governance tools themselves) are never blocked. tools/validate's I1–I5 behavior is untouched.

import { type Plugin, tool } from "@opencode-ai/plugin"
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs"
import { dirname, isAbsolute, relative, resolve, sep } from "node:path"

// ── Global scope (resolved 2026-09-13) ─────────────────────────────────────
// This plugin binds only sessions whose primary agent is the video editing
// agent. Every other agent's tool calls pass through untouched. Subagent
// internals are NEVER gated — `tool.execute.before` does not fire for a
// spawned subagent's calls (D7 blind spot). Instead the hook blocks the
// primary agent from spawning an edit-capable subagent (via `task`) unless the
// phase is `acting` (the D7 spawn gate).
//
// The framework's material is reached by ABSOLUTE path, so a session launched
// from any consumer project resolves the
// same brain and the same probe/validate tooling regardless of cwd.

const FRAMEWORK_ROOT = "/home/lordwhitefire/video-editing-methodology-framework"
const VIDEO_EDITING_AGENT = "video-editing-agent"

// sessionID → primary agent id. Populated from `chat.params` (agent is
// required there, fires before every LLM turn) and `chat.message` (agent is
// optional but fires per user message). Tool calls happen only after the first
// user message in a session, so the map is populated before any gate decision.
const sessionAgents = new Map<string, string>()

type Phase = "idle" | "decision_declared" | "acting" | "evaluating" | "closed"

interface ScopeSpecItem {
  tool: string
  args_includes: string[]
}

// The non-editing chore track (TASK-029). Own state on the same gate — it never
// writes the editing `phase` and the editing track never writes it. `status`
// holds the track's own value with an `idle` default so existing state files
// still load. `submitted` is the chore_close MARKER (not a third state): while
// true, edit-capable calls are refused again so the judges can run.
interface ChoreState {
  status: "idle" | "chore_declared" | "chore_working" | "closed"
  sessionID: string
  choreID: string | null
  recordPath: string | null
  submitted: boolean
}

interface GateState {
  phase: Phase
  sessionID: string
  decisionID: string | null
  recordPath: string | null
  currentScope: ScopeSpecItem[] | null
  transitions: { phase: Phase; at: string }[]
  chore: ChoreState
}

const CHORE_OPEN_STATUSES = new Set(["chore_declared", "chore_working"])

function idleChoreState(): ChoreState {
  return { status: "idle", sessionID: "", choreID: null, recordPath: null, submitted: false }
}

// ── Non-editing chore gate logic (TASK-029) ────────────────────────────────
// Pure functions so the deterministic harness can extract them from the live
// loaded plugin and drive them with a controllable feed (the TASK-023/024/026
// precedent). The tools below call exactly these — no private reimplementation.
//
// A chore is OPEN while it is alive for work — declared or working and not yet
// submitted. chore_close flips `submitted` (a marker); while submitted, the
// OR-branch no longer permits edit-capable calls so the judges run unmolested.
function choreOpen(chore: ChoreState): boolean {
  return CHORE_OPEN_STATUSES.has(chore.status) && !chore.submitted
}

// A chore CYCLE exists unless the track is idle or closed. `submitted` does not
// matter here — while the three judges run the cycle is still open, so the
// single lock holds (design: accept a new declare only from closed/idle).
function choreCycleOpen(chore: ChoreState): boolean {
  return chore.status !== "idle" && chore.status !== "closed"
}

// An editing cycle is open from declare through evaluating. idle (and the
// momentary closed before decide_cycle resets to idle) are the closed states.
function editingOpen(phase: Phase): boolean {
  return phase !== "idle" && phase !== "closed"
}

// The single lock (owner rule): a new declare — editing or non-editing — is
// accepted only when no cycle is open on either track. For a chore declare the
// editing phase may be idle OR closed and the chore track must be idle/closed.
function choreDeclareAllowed(phase: Phase, chore: ChoreState): boolean {
  return !editingOpen(phase) && !choreCycleOpen(chore)
}

// The chore track enters `chore_working` on the first edit-capable call that
// the OR-branch permits (mirroring editing's declare → acting move).
function choreOnFirstCall(chore: ChoreState): ChoreState["status"] {
  return chore.status === "chore_declared" ? "chore_working" : chore.status
}

// Termination of a chore cycle: all-PASS and an accepting owner ruling reach
// the shared `closed` lock; revise returns the chore to `chore_working` for
// rework. The end status is the only thing a cycle settlement writes to the
// chore track — the editing phase is never touched.
function choreCycleEndStatus(outcome: string): ChoreState["status"] {
  return outcome === "user-ruled-revise" ? "chore_working" : "closed"
}

// A zod `array` tool argument reaches the gate wrapped as `{ item: [...] }` —
// that is the shape the tool schema itself documents, and the same shape the
// gate already stores in its records (`scope_spec: { item: [...] }`). Reading
// `.length` / `.filter` straight off that object yields `undefined` / empty, so
// `verdicts.length !== 3` was ALWAYS true and both cycle tools were
// unreachable — `judged-pass` could never be satisfied, which is what left
// chore-001 deadlocked. Unwrap the envelope; a plain array passes through.
function asArray<T>(v: unknown): T[] {
  if (Array.isArray(v)) return v as T[]
  if (v && typeof v === "object" && Array.isArray((v as { item?: unknown }).item)) {
    return (v as { item: T[] }).item
  }
  return []
}

const READ_ONLY_TOOLS = new Set([
  "read",
  "glob",
  "grep",
  "list",
  "webfetch",
  "websearch",
  "question",
  "skill",
  "todowrite",
  "lsp",
  "list_mcp_resources",
  "read_mcp_resource",
  "visual_inspect",
])
const GOVERNANCE_TOOLS = new Set([
  "decide_declare",
  "decide_close",
  "decide_amend",
  "decide_compare",
  "decide_cycle",
  "chore_declare",
  "chore_close",
  "chore_cycle",
])
const EDIT_CAPABLE_TOOLS = new Set(["bash", "edit", "write"])

function statePath(): string {
  const p = process.env.OPENCODE_DECISION_GATE_STATE
  if (p) return p
  // Per-project state: each project keeps its own gate state under its own
  // .opencode/ so consumer projects do not interfere with each other or with
  // the framework root.
  return `${process.cwd()}/.opencode/decision-gate/state.json`
}

function loadState(): GateState {
  const p = statePath()
  try {
    const raw = JSON.parse(readFileSync(p, "utf8")) as Partial<GateState>
    // `chore` absent in a pre-chore state file → default to idle so existing
    // state files still load (TASK-029 1.1).
    return {
      phase: raw.phase ?? "idle",
      sessionID: raw.sessionID ?? "",
      decisionID: raw.decisionID ?? null,
      recordPath: raw.recordPath ?? null,
      currentScope: raw.currentScope ?? null,
      transitions: raw.transitions ?? [],
      chore: raw.chore ?? idleChoreState(),
    }
  } catch {
    return {
      phase: "idle",
      sessionID: "",
      decisionID: null,
      recordPath: null,
      currentScope: null,
      transitions: [],
      chore: idleChoreState(),
    }
  }
}

function saveState(s: GateState) {
  const p = statePath()
  mkdirSync(dirname(p), { recursive: true })
  writeFileSync(p, JSON.stringify(s, null, 2))
}

function pushTransition(s: GateState, phase: Phase, sessionID: string) {
  s.phase = phase
  s.sessionID = sessionID
  s.transitions.push({ phase, at: new Date().toISOString() })
}

// The gate's reader for a workspace's declared brain: returns the declared
// brain-part paths — `mental_model`, `ontology`, `knowledge_base` — resolved to
// absolute, normalized paths. `rules`/`skills` in the file are domain-navigation
// keys and are NOT part of the block. A missing/invalid declaration yields no
// blocked paths (today's unblocked behavior). The gate re-reads it before every
// governed call, so an edited declaration takes effect immediately.
function loadDeclaredBrain(cwd: string): string[] {
  try {
    const raw = JSON.parse(readFileSync(`${cwd}/.opencode/domain-brain.json`, "utf8")) as Record<string, unknown>
    const out: string[] = []
    for (const key of ["mental_model", "ontology", "knowledge_base"]) {
      const list = raw[key]
      if (!Array.isArray(list)) continue
      for (const item of list) {
        if (typeof item !== "string" || item.trim() === "") continue
        const abs = resolve(cwd, item)
        if (!out.includes(abs)) out.push(abs)
      }
    }
    return out
  } catch {
    return []
  }
}

// The static prefix of a glob/grep pattern: the part before its first glob
// metacharacter. Used to judge whether a pattern itself resolves into the brain
// (e.g. `methodology/intent/mental-model/**/*.md` → `methodology/intent/mental-model/`).
function staticPrefixOfPattern(pattern: string): string {
  const m = pattern.search(/[*?\[\](){}!|+@]/)
  return m === -1 ? pattern : pattern.slice(0, m)
}

// Whole-component occurrence of `needle` in a bash command string: the match
// must be preceded by a non-path-name character (so `not-domain-brain` never
// matches `domain-brain`) and followed by a non-path-name character or the end
// (so `mental-model-notes` never matches `mental-model`). A `/` after the match
// means a descendant inside the declared path, which is blocked too.
function containsWholeComponent(haystack: string, needle: string): boolean {
  if (needle === "" || haystack === "") return false
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`(^|[^A-Za-z0-9_.-])${escaped}([^A-Za-z0-9_.-]|$)`).test(haystack)
}

// Decides whether a covered call's arguments resolve into a declared brain path.
// Whole-component path match only: both sides are resolved with `path.resolve`
// and a candidate is "into the brain" when it equals a declared path or starts
// with `declared + path.sep` — so a looks-alike component (`mental-model-notes`)
// is never blocked. Covered tools and argument rules per the change design:
//   read/write/edit → `filePath`; list → `path`; glob/grep → the `path` argument
//   AND the `pattern`'s static prefix before its first glob metacharacter;
//   bash → the command string, blocked when it contains a declared path
//   (absolute form, or the cwd-relative form, whole-component). A call is
//   blocked only when an ARGUMENT resolves into a declared path — never because
//   an implicit search scope could reach one. The declaration file itself
//   (`$cwd/.opencode/domain-brain.json`) is exempt for read and write: it is the
//   block's own configuration, not brain content.
function resolveIntoDeclaredBrain(tool: string, args: Record<string, unknown>, declared: string[]): boolean {
  if (declared.length === 0) return false
  const covered =
    tool === "read" || tool === "write" || tool === "edit" || tool === "list" || tool === "glob" || tool === "grep" || tool === "bash"
  if (!covered) return false
  const cwd = process.cwd()
  const declarationFile = `${cwd}/.opencode/domain-brain.json`
  const intoDeclared = (abs: string): boolean => {
    if (abs === declarationFile) return false
    return declared.some((d) => abs === d || abs.startsWith(`${d}${sep}`))
  }
  if (tool === "bash") {
    const command = typeof args.command === "string" ? args.command : ""
    if (command.trim() === "") return false
    for (const d of declared) {
      if (containsWholeComponent(command, d)) return true
      const rel = relative(cwd, d)
      if (rel !== "" && !rel.startsWith("..") && !isAbsolute(rel) && containsWholeComponent(command, rel)) return true
    }
    return false
  }
  if (tool === "read" || tool === "write" || tool === "edit") {
    const filePath = typeof args.filePath === "string" ? args.filePath : ""
    if (filePath.trim() === "") return false
    return intoDeclared(resolve(cwd, filePath))
  }
  if (tool === "list") {
    const p = typeof args.path === "string" ? args.path : ""
    if (p.trim() === "") return false
    return intoDeclared(resolve(cwd, p))
  }
  if (typeof args.path === "string" && args.path.trim() !== "") {
    if (intoDeclared(resolve(cwd, args.path))) return true
  }
  const pattern = typeof args.pattern === "string" ? args.pattern : ""
  const prefix = staticPrefixOfPattern(pattern)
  if (prefix.trim() === "") return false
  return intoDeclared(resolve(cwd, prefix))
}

// Best-effort description of what a covered call targeted, for the block error.
function brainTarget(tool: string, args: Record<string, unknown>): string {
  if (tool === "bash") return typeof args.command === "string" ? args.command : tool
  if (typeof args.filePath === "string") return args.filePath
  if (typeof args.path === "string") return args.path
  if (typeof args.pattern === "string") return args.pattern
  return tool
}

// The domain-consulted evidence rule (D1, workspace-brain-and-entry): declare
// requires the decision record to carry a `Domain consulted` entry that is
// either non-empty (workspace brain found and consulted, elements named) or
// explicitly states the workspace was checked and none found ("workspace absent
// — checked, none found"). The mechanical rule is "present and non-empty" —
// wording beyond that is deliberately not constrained. Missing or empty → a
// non-null error naming the field, wired into the structural `missing` array in
// the same style as the informed_by check. Pure function so the deterministic
// harness can extract it from the live plugin.
function domainConsultedError(domainConsulted: string): string | null {
  if (!domainConsulted.trim()) return "domain_consulted"
  return null
}

function isReadOnlyBashCmd(command: string): boolean {
  const c = command.trim().replace(/^\.\//, "")
  // Accepts both the relative form (`tools/probe …`) and the absolute form the
  // global agent uses (`/home/…/tools/probe …`), no matter which project's cwd.
  if (c.startsWith("tools/probe") || c.startsWith("tools/validate")) return true
  if (c.startsWith(`${FRAMEWORK_ROOT}/tools/probe`) || c.startsWith(`${FRAMEWORK_ROOT}/tools/validate`)) return true
  return false
}

// Reads the `permission:` block of an agent file. Agent files are YAML
// frontmatter (`---` … `---`); the permission block lists indented scalar keys
// such as `  edit: deny`. Returns a map of key → value, or null when there is no
// frontmatter or no permission block (caller then defaults to edit-capable).
function readPermissionProfile(body: string): { [key: string]: string } | null {
  const fm = body.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!fm) return null
  const lines = fm[1].split(/\r?\n/)
  const permIdx = lines.findIndex((l) => /^permission:\s*$/.test(l))
  if (permIdx === -1) return null
  const profile: { [key: string]: string } = {}
  // Artifact-writer marker (2026-09-24, junior/senior split): the marker lives
  // in the agent file's DESCRIPTION text (`artifact_writer: true` appears in the
  // frontmatter description string), NOT as a permission key — opencode's
  // permission schema only accepts allow/deny rule values, a boolean key
  // there is a config error. Scanned as a substring of the whole frontmatter.
  if (fm[1].includes("artifact_writer: true")) profile["artifact_writer"] = "true"
  for (let i = permIdx + 1; i < lines.length; i++) {
    const line = lines[i]
    if (line.trim() === "") continue
    if (!/^\s/.test(line)) break // next top-level frontmatter key
    const kv = line.trim().match(/^([a-z_]+):\s*(.*)$/)
    if (kv) profile[kv[1]] = kv[2].trim()
  }
  return profile
}

// Classifies a subagent as edit-capable by reading its permission profile from
// disk — generic, never by subagent name. Changed 2026-09-22 (owner ruling):
// opencode requires `bash: allow` on every custom subagent (bash deny → the
// platform refuses to spawn the agent), so "read-only" can no longer require
// bash to be denied. The framework's edit capability is the write/edit tools:
// an agent denying edit AND write is non-edit-capable (spawnable in any phase)
// even with bash allowed (decider + judges), while any agent allowing edit or
// write stays edit-capable (acting-phase only via the D7 spawn gate). Any
// other profile (or no parseable block) defaults to edit-capable
// (deny-by-default, safe direction). Changed 2026-09-24 (owner ruling,
// junior/senior split): the decision sub-agent and the three judges may now
// write their thinking/verdict artifacts, so they deny edit but allow write
// AND carry the `artifact_writer: true` marker in their frontmatter text — the
// carve-out below keeps them non-edit-capable (spawnable/resumable in any
// phase). Artifact-writers write thoughts to paper; they are not workers.
function agentPermissionEditCapable(agent: string): boolean {
  const candidates = [
    `${process.cwd()}/.opencode/agent/${agent}.md`,
    `${process.cwd()}/.opencode/agents/${agent}.md`,
    `${FRAMEWORK_ROOT}/.opencode/agent/${agent}.md`,
    `${process.env.HOME}/.config/opencode/agent/${agent}.md`,
  ]
  for (const f of candidates) {
    if (!existsSync(f)) continue
    const perm = readPermissionProfile(readFileSync(f, "utf8"))
    if (perm === null) return true // no parseable permission block → default edit-capable
    // Artifact-writer carve-out (owner ruling 2026-09-24, junior/senior split): a
    // thinking sub-agent (decision sub-agent, judges) denies edit but may write ONLY
    // into artifact/records/declaration paths — persisting thoughts is not editing.
    // Marked `artifact_writer: true` in its frontmatter text so it stays
    // non-edit-capable (spawnable and resumable in any phase) despite `write:
    // allow`. No name-based exceptions.
    if (perm["edit"] === "deny" && perm["artifact_writer"] === "true") return false
    const deniesEditAndWrite = perm["edit"] === "deny" && perm["write"] === "deny"
    return !deniesEditAndWrite
  }
  // Built-in subagents (explore, plan) ship without a local agent file, so their
  // read-only profile cannot be read from disk; keep a fixed fallback for those
  // built-ins only. Custom/on-disk agents are never classified by name here.
  const knownReadOnly = new Set(["explore", "plan"])
  return !knownReadOnly.has(agent)
}

function audit(recordPath: string | null, line: string) {
  if (!recordPath) return
  try {
    const p = `${recordPath}.log`
    writeFileSync(p, `${new Date().toISOString()} ${line}\n`, { flag: "a" })
  } catch {
    /* audit must never break the gate */
  }
}

// A work entry falls inside a scope when its tool is listed and every
// args_includes token is present in its args (same shape as I1–I5).
function entryMatchesScope(entry: { tool: string; args: string }, scope: ScopeSpecItem[]): boolean {
  return scope.some((item) => {
    if (!item || item.tool !== entry.tool) return false
    return (item.args_includes ?? []).every((tok) => String(entry.args).includes(tok))
  })
}

// Scope-change path: resolve which scope applies to a work entry by timestamp.
// The latest declared scope is the original declared scope_spec plus any
// amendments in the record's amendments array. An entry recorded before an
// amendment's `at` timestamp is judged against the then-current (pre-amendment)
// scope, an entry at/after against the amended scope; entries without a
// timestamp are judged against the latest declared scope. Returns the matching
// scope_spec for the entry, or null when none applies.
function scopeForEntry(
  record: { scope_spec?: unknown; state?: { amendments?: AmendmentRecord[] } },
  entry: { tool: string; args: string; at?: string }
): ScopeSpecItem[] | null {
  const original = record.scope_spec as ScopeSpecItem[] | undefined
  if (!Array.isArray(original)) return null
  const amendments = (record.state?.amendments ?? []).slice().sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0))
  if (!entry.at) {
    const last = amendments[amendments.length - 1]
    return Array.isArray(last?.scope_spec) ? last.scope_spec : original
  }
  let applicable = original
  for (const am of amendments) {
    if (am.at <= entry.at) applicable = am.scope_spec
  }
  return applicable
}

interface AmendmentRecord {
  scope: string
  scope_spec: ScopeSpecItem[]
  reason: string
  at: string
}

// Scope guard: the gate binds ONLY sessions whose primary agent is the video
// editing agent. Every other primary agent passes through untouched. Subagent
// sessions are never gated (their internal calls do not reach this hook — the
// D7 blind spot); edit-capable subagents are handled by the spawn gate on the
// `task` tool below. The map is populated by chat.params (fires before every
// LLM turn, agent required) and chat.message (fires per user message), so it is
// always set before the first tool call of a turn.
function isVideoEditingSession(sessionID: string): boolean {
  return sessionAgents.get(sessionID) === VIDEO_EDITING_AGENT
}

export const DecisionGate: Plugin = async () => {
  return {
    // Agent tracking: sessionID → primary agent. chat.params fires before every
    // LLM turn with agent required; chat.message fires per user message with
    // agent optional. Either way the map is populated before any tool call.
    "chat.params": async (input) => {
      sessionAgents.set(input.sessionID, input.agent)
    },
    "chat.message": async (input) => {
      if (input.agent) sessionAgents.set(input.sessionID, input.agent)
    },
    tool: {
      decide_declare: tool({
        description:
          "Declare a decision: records the full declaration (decision_id, scope, scope_spec, goal, reason, informed_by[], domain_consulted, record_path), writes the decision record JSON with declared_at set at declare time (structural completeness check only — fields present, non-empty; no referential/brain resolution), and moves the phase straight to acting in the same call. Callable ONLY from idle (no other open decision). There is no separate approval step and no approved phase.",
        args: {
          decision_id: tool.schema.string().describe("Unique decision cycle id, e.g. dec-001"),
          scope: tool.schema.string().describe("The action(s) the agent intends to take, in words (human record)"),
          scope_spec: tool.schema
            .array(
              tool.schema.object({
                tool: tool.schema.string().describe("Tool name (e.g. bash, write)"),
                args_includes: tool.schema.array(tool.schema.string()).describe("Tokens that must appear in args for a work entry to fall inside scope"),
              })
            )
            .describe("The machine-checkable declared scope the conformance check compares work against (D3/D4)"),
          goal: tool.schema.string().describe("What the action is for"),
          reason: tool.schema.string().describe("Why this action, in the agent's own words"),
          informed_by: tool.schema.array(tool.schema.string()).describe("Mental-model patterns / ontology concepts consulted"),
          domain_consulted: tool.schema.string().describe("The 'Domain consulted' evidence from the decision document: either names the workspace's consulted domain brain elements, or explicitly states the workspace was checked and none found ('workspace absent — checked, none found'). Present and non-empty, or the declaration is refused at declare (structural check only)."),
          record_path: tool.schema.string().describe("Filesystem path to persist the machine decision record JSON"),
        },
        async execute(args, context) {
          const s = loadState()
          if (s.phase !== "idle") {
            return JSON.stringify({ ok: false, reason: `declare+act allowed only from idle (current: ${s.phase})` })
          }
          // Single lock (TASK-029, owner rule): an open non-editing chore also
          // refuses a new declare, editing or non-editing, until it closes.
          if (choreCycleOpen(s.chore)) {
            return JSON.stringify({
              ok: false,
              reason: `declare refused — a non-editing chore is open (${s.chore.status}); it must close before any new declare, editing or non-editing`,
            })
          }
          const missing: string[] = []
          if (!args.decision_id.trim()) missing.push("decision_id")
          if (!args.scope.trim()) missing.push("scope")
          if (!args.scope_spec.length) missing.push("scope_spec")
          if (!args.goal.trim()) missing.push("goal")
          if (!args.reason.trim()) missing.push("reason")
          if (!args.informed_by.length) missing.push("informed_by")
          const dcErr = domainConsultedError(args.domain_consulted ?? "")
          if (dcErr) missing.push(dcErr)
          if (missing.length) {
            return JSON.stringify({ ok: false, reason: `declaration incomplete: missing ${missing.join(", ")}` })
          }
          const record = {
            decision_id: args.decision_id,
            scope: args.scope,
            scope_spec: args.scope_spec as unknown,
            goal: args.goal,
            reason: args.reason,
            informed_by: args.informed_by,
            domain_consulted: args.domain_consulted,
            state: {
              declared_at: new Date().toISOString(),
              acted: [] as unknown[],
              closed_at: null as string | null,
              judged: null as unknown | null,
              amendments: [] as AmendmentRecord[],
            },
          }
          s.decisionID = args.decision_id
          s.recordPath = args.record_path
          s.currentScope = args.scope_spec as ScopeSpecItem[]
          pushTransition(s, "acting", context.sessionID)
          saveState(s)
          mkdirSync(dirname(args.record_path), { recursive: true })
          writeFileSync(args.record_path, JSON.stringify(record, null, 2))
          audit(args.record_path, `declare ${args.decision_id} -> acting (record written)`)
          return JSON.stringify({ ok: true, phase: "acting", record_path: args.record_path })
        },
      }),
      decide_close: tool({
        description:
          "Post-decision step: log completion of the acting decision and open the evaluation step — move the phase to evaluating. This does NOT close the cycle: a cycle reaches closed only after evaluation has passed (all three judges PASS the mental-model evaluation, or the user ruled on judge disagreement). Closing is the result of a passed evaluation, not a prelude to it. While evaluating, edit-capable calls are blocked (the boundary gate) until evaluation concludes.",
        args: {
          decision_id: tool.schema.string().describe("Decision id being closed"),
        },
        async execute(args, context) {
          const s = loadState()
          if (s.phase !== "acting") {
            return JSON.stringify({ ok: false, reason: `work-completion allowed only from acting (current: ${s.phase})` })
          }
          pushTransition(s, "evaluating", context.sessionID)
          saveState(s)
          audit(s.recordPath, `close ${args.decision_id} -> evaluating`)
          return JSON.stringify({ ok: true, phase: "evaluating" })
        },
      }),
      decide_amend: tool({
        description:
          "Amend the declared scope mid-cycle (P-2, scope-change path). Callable ONLY from acting. Re-runs the structural shape check on the amendment (scope and scope_spec must be non-empty, decision_id must match the open decision id), appends the amendment to the decision record's amendments trail, updates the gate's current scope so decide_compare checks the latest declared scope, and keeps the phase acting (no state transition).",
        args: {
          decision_id: tool.schema.string().describe("Decision id matching the open decision"),
          scope: tool.schema.string().describe("The amended scope of the decision, in words (human record)"),
          scope_spec: tool.schema
            .array(
              tool.schema.object({
                tool: tool.schema.string().describe("Tool name (e.g. bash, write)"),
                args_includes: tool.schema.array(tool.schema.string()).describe("Tokens that must appear in args for a work entry to fall inside the amended scope"),
              })
            )
            .describe("The machine-checkable amended scope the conformance check compares work against"),
          reason: tool.schema.string().describe("Why the scope changed, in the agent's own words"),
        },
        async execute(args) {
          const s = loadState()
          if (s.phase !== "acting") {
            return JSON.stringify({ ok: false, reason: `amend allowed only from acting (current: ${s.phase})` })
          }
          const missing: string[] = []
          if (!args.scope.trim()) missing.push("scope")
          if (!args.scope_spec.length) missing.push("scope_spec")
          if (args.decision_id !== s.decisionID) missing.push("decision_id mismatch with open decision")
          if (missing.length) {
            return JSON.stringify({ ok: false, reason: `amend structural shape incomplete: missing ${missing.join(", ")}` })
          }
          const amendment: AmendmentRecord = {
            scope: args.scope,
            scope_spec: args.scope_spec,
            reason: args.reason,
            at: new Date().toISOString(),
          }
          if (s.recordPath) {
            try {
              const rec = JSON.parse(readFileSync(s.recordPath, "utf8")) as { state?: { amendments?: AmendmentRecord[] } }
              if (!rec.state) rec.state = {}
              if (!Array.isArray(rec.state.amendments)) rec.state.amendments = []
              rec.state.amendments.push(amendment)
              writeFileSync(s.recordPath, JSON.stringify(rec, null, 2))
            } catch {
              /* amend must never break the gate */
            }
          }
          s.currentScope = args.scope_spec
          saveState(s)
          audit(s.recordPath, `amend ${args.decision_id} scope=${JSON.stringify(args.scope_spec)}`)
          return JSON.stringify({ ok: true, description: "scope amended; phase remains acting" })
        },
      }),
      decide_compare: tool({
        description:
          "Deterministic conformance aid (same shape as I1–I5): does every edit-capable work-log entry fall inside the LATEST declared scope? A scope is [{tool, args_includes[]}]; a work entry matches when its tool is listed and every args_includes token is present in its args. The latest declared scope is the original declared scope_spec or the scope_spec of the most recent amendment in the record's amendments array — an amended scope is NOT an automatic violation. Entries recorded before an amendment's timestamp are judged against the previous scope, entries at/after against the amended scope, so work that exceeded the pre-amendment scope is still flagged. Returns PASS, or FAIL naming the out-of-scope entries. This is an informational, mechanical check ONLY — it is NOT the work evaluation and NOT a substitute for the three judges, and its PASS/FAIL neither opens nor closes a cycle. Read-only; does not change the phase.",
        args: {
          record_path: tool.schema.string().describe("The decision record JSON written by decide_declare (and possibly amended via decide_amend)"),
          work_log_path: tool.schema.string().describe("The work log JSON array written by the gate"),
        },
        async execute(args) {
          let record: { scope_spec?: unknown; state?: { amendments?: AmendmentRecord[] }; decisionID?: string }
          try {
            record = JSON.parse(readFileSync(args.record_path, "utf8"))
          } catch (err) {
            return JSON.stringify({ ok: false, reason: `cannot read decision record: ${err instanceof Error ? err.message : err}` })
          }
          let work: { tool: string; args: string; decisionID?: string; at?: string }[]
          try {
            work = JSON.parse(readFileSync(args.work_log_path, "utf8"))
          } catch (err) {
            return JSON.stringify({ ok: false, reason: `cannot read work log: ${err instanceof Error ? err.message : err}` })
          }
          const original = record.scope_spec as ScopeSpecItem[] | undefined
          if (!Array.isArray(original)) {
            return JSON.stringify({ ok: false, reason: "decision record scope_spec must be an array of {tool, args_includes[]}" })
          }
          const outOfScope: string[] = []
          for (const entry of work) {
            const scope = scopeForEntry(record, entry)
            if (scope === null || entryMatchesScope(entry, scope)) continue
            outOfScope.push(`${entry.tool} ${entry.args}`)
          }
          audit(args.record_path, `compare ${outOfScope.length ? `FAIL entries=${outOfScope.join(" | ")}` : "PASS"}`)
          if (outOfScope.length) {
            return JSON.stringify({ ok: false, comparison: "FAIL", mismatches: outOfScope, extra_work: outOfScope.length })
          }
          return JSON.stringify({ ok: true, comparison: "PASS" })
        },
      }),
      decide_cycle: tool({
        description:
          "Record the evaluation outcome and conclude the cycle. The evaluation step evaluates the work against the framework's mental model (is the edit aligned with how the framework says editing should be done?) using the decision record, the work log, and the work report. Each of the three verdicts carries the evidence the judge used (decision record / work log / work report / actual edit, with a citation) and the mental-model basis for the verdict. outcome=judged-pass records that all three judges evaluated the work and all three PASSed. outcome=user-ruled-* records the user's ruling after the judges disagreed — the user is called ONLY on judge disagreement. A cycle reaches closed only after evaluation has passed — judged-pass or a user ruling that accepts the work — and then returns to idle; user-ruled-revise returns the cycle to acting for revision; user-ruled-discard ends it void. Never auto-resolves judge disagreement — a user ruling is required for those paths.",
        args: {
          decision_id: tool.schema.string().describe("Decision id being settled"),
          outcome: tool.schema.enum(["judged-pass", "user-ruled-continue", "user-ruled-revise", "user-ruled-discard"]).describe("The evaluation outcome: judged-pass = all three judges PASS the mental-model evaluation; user-ruled-* = the user ruled after judge disagreement"),
          verdicts: tool.schema
            .array(
              tool.schema.object({
                judge: tool.schema.string().describe("Judge identity"),
                verdict: tool.schema.string().describe("PASS or non-PASS"),
                evidence: tool.schema.string().describe("Which inputs the judge used (decision record / work log / work report / actual edit) — free-text citation"),
                basis: tool.schema.string().describe("The judge's mental-model reasoning for the verdict — free text"),
              })
            )
            .describe("The three judge verdicts (judge + verdict + evidence used + mental-model basis)"),
          user_decision: tool.schema.string().optional().describe("The user's ruling, recorded verbatim, when the user ruled"),
          record_path: tool.schema.string().describe("The decision record JSON to annotate"),
        },
        async execute(args, context) {
          const s = loadState()
          if (s.phase !== "evaluating") {
            return JSON.stringify({ ok: false, reason: `cycle settlement allowed only from evaluating (current: ${s.phase})` })
          }
          const verdicts = asArray<{ judge: string; verdict: string; evidence: string; basis: string }>(args.verdicts)
          if (args.outcome === "judged-pass" && verdicts.length !== 3) {
            return JSON.stringify({ ok: false, reason: "judged-pass requires all three judge verdicts" })
          }
          const disagreed = verdicts.filter((v) => v.verdict !== "PASS").length
          if (args.outcome === "judged-pass" && disagreed > 0) {
            return JSON.stringify({ ok: false, reason: "judged-pass requires all three judges to agree (PASS); disagreement must be raised to the user" })
          }
          if (
            args.outcome === "user-ruled-continue" ||
            args.outcome === "user-ruled-revise" ||
            args.outcome === "user-ruled-discard"
          ) {
            if (!args.user_decision) {
              return JSON.stringify({ ok: false, reason: "user-ruled outcomes require the user decision text" })
            }
          }
          const passes = args.outcome === "judged-pass" || args.outcome === "user-ruled-continue"
          try {
            const rec = JSON.parse(readFileSync(args.record_path, "utf8"))
            rec.state.judged = { outcome: args.outcome, verdicts, user_decision: args.user_decision ?? null }
            if (passes || args.outcome === "user-ruled-discard") {
              rec.state.closed_at = new Date().toISOString()
            }
            writeFileSync(args.record_path, JSON.stringify(rec, null, 2))
          } catch {
            /* annotate best-effort */
          }
          if (args.outcome === "user-ruled-revise") {
            pushTransition(s, "acting", context.sessionID)
          } else {
            if (passes) pushTransition(s, "closed", context.sessionID)
            pushTransition(s, "idle", context.sessionID)
            s.decisionID = null
          }
          saveState(s)
          audit(args.record_path, `cycle ${args.outcome}`)
          const endPhase = args.outcome === "user-ruled-revise" ? "acting" : "idle"
          return JSON.stringify({ ok: true, phase: endPhase })
        },
      }),
      chore_declare: tool({
        description:
          "Declare a non-editing chore: records a claimed chore id and moves the chore track to chore_declared. There is NO PDP and NO brain citation for a chore — declaring IS the agent's access to the work. Accepted only when no cycle is open on either track (editing phase idle/closed AND the chore track not open). After declaring, do the chore work — the first edit-capable call moves the track to chore_working and is permitted — then chore_close to submit it to the three judges.",
        args: {
          chore_id: tool.schema.string().describe("Unique chore cycle id, e.g. chore-001"),
          goal: tool.schema.string().describe("What the chore is for"),
          scope: tool.schema.string().describe("The work the chore covers, in words (human record)"),
          scope_spec: tool.schema
            .array(
              tool.schema.object({
                tool: tool.schema.string().describe("Tool name (e.g. bash, write)"),
                args_includes: tool.schema.array(tool.schema.string()).describe("Tokens that must appear in args for a work entry to fall inside the chore scope"),
              })
            )
            .describe("The machine-checkable declared scope of the chore"),
          record_path: tool.schema.string().describe("Filesystem path to persist the chore record JSON"),
        },
        async execute(args, context) {
          const s = loadState()
          if (!choreDeclareAllowed(s.phase, s.chore)) {
            return JSON.stringify({
              ok: false,
              reason: `chore declare refused — no cycle may be open on either track (editing: ${s.phase}, chore: ${s.chore.status})`,
            })
          }
          s.chore.choreID = args.chore_id
          s.chore.recordPath = args.record_path
          s.chore.submitted = false
          s.chore.sessionID = context.sessionID
          s.chore.status = "chore_declared"
          saveState(s)
          mkdirSync(dirname(args.record_path), { recursive: true })
          const record = {
            record_type: "chore",
            chore_id: args.chore_id,
            goal: args.goal,
            scope: args.scope,
            scope_spec: args.scope_spec as unknown,
            state: {
              declared_at: new Date().toISOString(),
              submitted_at: null as string | null,
              acted: [] as unknown[],
              judged: null as unknown | null,
              closed_at: null as string | null,
            },
          }
          writeFileSync(args.record_path, JSON.stringify(record, null, 2))
          audit(args.record_path, `chore declare ${args.chore_id}`)
          return JSON.stringify({ ok: true, status: "chore_declared" })
        },
      }),
      chore_close: tool({
        description:
          "Submit the completed chore: marks the chore submitted and blocks further chore tool use while the three judges run. This is a MARKER, not a third chore state — the track stays chore_working, but edit-capable calls are refused again while judging runs. After chore_close, call chore_cycle with the three judges' verdicts.",
        args: {
          chore_id: tool.schema.string().describe("Chore id being submitted"),
        },
        async execute(args) {
          const s = loadState()
          if (s.chore.status !== "chore_working" && s.chore.status !== "chore_declared") {
            return JSON.stringify({ ok: false, reason: `chore_close allowed only from an open chore (current: ${s.chore.status})` })
          }
          if (s.chore.choreID !== args.chore_id) {
            return JSON.stringify({ ok: false, reason: `chore_id mismatch with the open chore` })
          }
          const submittedAt = new Date().toISOString()
          s.chore.submitted = true
          saveState(s)
          try {
            const rec = JSON.parse(readFileSync(s.chore.recordPath ?? "", "utf8"))
            rec.state.submitted_at = submittedAt
            writeFileSync(s.chore.recordPath ?? "", JSON.stringify(rec, null, 2))
          } catch {
            /* close must never break the gate */
          }
          audit(s.chore.recordPath, `chore close ${args.chore_id} -> submitted`)
          return JSON.stringify({ ok: true, submitted: true })
        },
      }),
      chore_cycle: tool({
        description:
          "Record the three judges' verdicts for a submitted chore and conclude the chore cycle. The judges check the completed chore against ITS declaration and ITS work log — there is NO mental model for a chore and no brain citation is involved; each verdict carries the judge, the verdict, the evidence used, and the basis (the existing verdict shape). All three verdicts must PASS for the cycle to reach closed; disagreement or any failure goes to the owner, who rules continue, revise, or discard — revise returns the chore to chore_working. Never auto-resolves judge disagreement — a user ruling is required for those paths.",
        args: {
          chore_id: tool.schema.string().describe("Chore id being settled"),
          outcome: tool.schema.enum(["judged-pass", "user-ruled-continue", "user-ruled-revise", "user-ruled-discard"]).describe("The evaluation outcome: judged-pass = all three judges PASS (no mental model, judged against the declaration and the work log); user-ruled-* = the user ruled after judge disagreement"),
          verdicts: tool.schema
            .array(
              tool.schema.object({
                judge: tool.schema.string().describe("Judge identity"),
                verdict: tool.schema.string().describe("PASS or non-PASS"),
                evidence: tool.schema.string().describe("Which inputs the judge used (chore declaration / chore work log / actual work) — free-text citation"),
                basis: tool.schema.string().describe("The judge's reasoning for the verdict, from the declaration and the work log — free text, no mental model"),
              })
            )
            .describe("The three judge verdicts (judge + verdict + evidence used + basis)"),
          user_decision: tool.schema.string().optional().describe("The user's ruling, recorded verbatim, when the user ruled"),
          record_path: tool.schema.string().describe("The chore record JSON to annotate"),
        },
        async execute(args) {
          const s = loadState()
          // A chore that did no edit-capable work never leaves `chore_declared`
          // (CBR may be dispatched, refuse, and record nothing — an empty work
          // log). Such a chore is still submittable and still settleable, so
          // settlement is accepted from `chore_declared` as well as
          // `chore_working`. `submitted` is the real precondition: only a
          // submitted chore may be settled (TASK-006 deadlock fix).
          const settleable = s.chore.status === "chore_working" || s.chore.status === "chore_declared"
          if (!settleable || !s.chore.submitted) {
            return JSON.stringify({ ok: false, reason: `chore cycle settlement allowed only from a submitted chore in chore_declared or chore_working (current: ${s.chore.status}, submitted: ${s.chore.submitted})` })
          }
          if (s.chore.choreID !== args.chore_id) {
            return JSON.stringify({ ok: false, reason: `chore_id mismatch with the submitted chore` })
          }
          const verdicts = asArray<{ judge: string; verdict: string; evidence: string; basis: string }>(args.verdicts)
          if (args.outcome === "judged-pass" && verdicts.length !== 3) {
            return JSON.stringify({ ok: false, reason: "judged-pass requires all three judge verdicts" })
          }
          const disagreed = verdicts.filter((v) => v.verdict !== "PASS").length
          if (args.outcome === "judged-pass" && disagreed > 0) {
            return JSON.stringify({ ok: false, reason: "judged-pass requires all three judges to agree (PASS); disagreement must be raised to the user" })
          }
          if (
            args.outcome === "user-ruled-continue" ||
            args.outcome === "user-ruled-revise" ||
            args.outcome === "user-ruled-discard"
          ) {
            if (!args.user_decision) {
              return JSON.stringify({ ok: false, reason: "user-ruled outcomes require the user decision text" })
            }
          }
          const passes = args.outcome === "judged-pass" || args.outcome === "user-ruled-continue"
          try {
            const rec = JSON.parse(readFileSync(args.record_path, "utf8"))
            rec.state.judged = { outcome: args.outcome, verdicts, user_decision: args.user_decision ?? null }
            if (passes || args.outcome === "user-ruled-discard") {
              rec.state.closed_at = new Date().toISOString()
            }
            writeFileSync(args.record_path, JSON.stringify(rec, null, 2))
          } catch {
            /* annotate best-effort */
          }
          // Termination on the CHORE track only — the editing phase is never
          // touched here, so closing one track leaves the other unchanged (B4).
          s.chore.status = choreCycleEndStatus(args.outcome)
          s.chore.submitted = false
          saveState(s)
          audit(s.chore.recordPath, `chore cycle ${args.outcome}`)
          return JSON.stringify({ ok: true, status: choreCycleEndStatus(args.outcome) })
        },
      }),
    },
    "tool.execute.before": async (input, output) => {
      // Two tracks share this hook. The CHORE track is workspace-agnostic: a
      // declared/working chore governs work in ANY session, not only the video
      // editing agent's — otherwise a chore declared by any other agent could
      // never advance, never be worked, and never be settled (TASK-006 fix).
      // The EDITING/DECISION track below stays scoped to the video editing
      // agent's primary session exactly as before; for a non-video session with
      // no chore open this hook still returns before any editing enforcement,
      // which is the behaviour non-video sessions always had.
      const s = loadState()
      const videoSession = isVideoEditingSession(input.sessionID)
      const t = input.tool
      const args = output.args as Record<string, unknown> | undefined

      if (videoSession) {
        // T0 carve-out: the declaration file is the block's own configuration, not
        // brain content. Writing/editing exactly $cwd/.opencode/domain-brain.json
        // is permitted in any phase — including idle, before any decision cycle —
        // so the discovery write that declares the workspace's brain works at
        // entry. (Reads are already never refused by the phase gate.)
        if ((t === "write" || t === "edit") && typeof args?.filePath === "string") {
          if (resolve(process.cwd(), args.filePath) === resolve(process.cwd(), ".opencode/domain-brain.json")) return
        }

        // Declared-brain hard block: the video-editing agent never reads or writes
        // the brain, in ANY phase, regardless of decision approval or tags. The
        // declaration is re-read here on every governed call, so an edited
        // declaration takes effect immediately.
        const declared = loadDeclaredBrain(process.cwd())
        if (declared.length > 0 && args && resolveIntoDeclaredBrain(t, args, declared)) {
          throw new Error(
            `DECISION-GATE: ${t} of declared brain path "${brainTarget(t, args)}" blocked — the video-editing agent never reads or writes the brain; consult the decision sub-agent`
          )
        }
      }

      if (GOVERNANCE_TOOLS.has(t) || READ_ONLY_TOOLS.has(t)) return
      if (t === "bash") {
        const cmd = typeof args?.command === "string" ? args.command : ""
        if (isReadOnlyBashCmd(cmd)) return
      }
      if (t === "task") {
        const target = typeof args?.subagent_type === "string" ? args.subagent_type : ""
        if (target && !agentPermissionEditCapable(target)) return
        // Owner ruling 2026-09-24 (CBR gate enabler, change cbr-error-case-bank
        // task 4.3 / TASK-030 task.md §6): an edit-capable subagent may be
        // spawned while the chore track is open (declared/working, not
        // submitted) in addition to editing acting — a chore never sets the
        // editing phase, so without this the CBR agent could never be spawned
        // inside a declared recording chore. No name-based exceptions; the
        // edit-capable classification stays by permission profile. The
        // chore-track OR-branch below is untouched. The refusal stays scoped to
        // the editing track, so a non-video session is unaffected exactly as
        // before (it previously returned above, before this check).
        if (videoSession && s.phase !== "acting" && !choreOpen(s.chore)) {
          throw new Error(
            `DECISION-GATE: cannot spawn edit-capable subagent '${target}' — phase is ${s.phase} and no chore is open; the decision must be in acting or a chore must be open (declared/working, not submitted) before edit-capable subagents run`
          )
        }
        return
      }
      if (!EDIT_CAPABLE_TOOLS.has(t)) return
      // Chore-track OR-branch (TASK-029, design D4): an edit-capable call is
      // also permitted while the chore track is open (declared/working and not
      // submitted). Additive — when no chore is open the editing path below is
      // unchanged. The first permitted call flips chore_declared → chore_working
      // (mirroring the editing declare → acting move).
      if (choreOpen(s.chore)) {
        const before = s.chore.status
        s.chore.status = choreOnFirstCall(s.chore)
        saveState(s)
        if (before !== s.chore.status) audit(s.chore.recordPath, `chore ${before} -> ${s.chore.status}`)
        audit(s.chore.recordPath, `chore action ${t}`)
        return
      }
      // No chore is open: from here on this is the editing/decision track, which
      // is governed only in the video editing agent's primary session.
      if (!videoSession) return
      if (s.phase !== "acting") {
        throw new Error(
          `DECISION-GATE: edit-capable tool call '${t}' blocked — phase is ${s.phase}; declare a decision (decide_declare) before edit-changing work`
        )
      }
      audit(s.recordPath, `action ${t}`)
    },
    "tool.execute.after": async (input, output) => {
      const s = loadState()
      // Both open tracks log their own edit-changing work into their own work
      // log. At most one track is open at a time (the single lock), but each is
      // handled on its own condition and its own record path. The CHORE log is
      // written in ANY session (a chore governs any agent's work); the
      // EDITING/DECISION log stays scoped to the video editing session (TASK-006).
      const choreAlive = choreOpen(s.chore)
      const editingAlive = isVideoEditingSession(input.sessionID) && s.phase === "acting"
      if (!choreAlive && !editingAlive) return
      const t = input.tool
      // The work log records edit-changing work only: governance calls, read-only
      // tools, and read-only probe/validate runs are never edit-changing.
      if (GOVERNANCE_TOOLS.has(t)) return
      if (READ_ONLY_TOOLS.has(t)) return
      if (t === "bash") {
        const cmd = typeof input.args?.command === "string" ? input.args.command : ""
        if (isReadOnlyBashCmd(cmd)) return
      }
      try {
        const p = choreAlive ? (s.chore.recordPath ? `${s.chore.recordPath}.worklog.json` : null) : s.recordPath ? `${s.recordPath}.worklog.json` : null
        if (!p) return
        const arr = existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as unknown[]) : []
        const entry: Record<string, unknown> = {
          tool: t,
          args: JSON.stringify(input.args ?? {}),
          outcome: typeof output?.output === "string" ? output.output : "",
        }
        if (choreAlive) entry.choreID = s.chore.choreID
        else entry.decisionID = s.decisionID
        entry.at = new Date().toISOString()
        arr.push(entry)
        writeFileSync(p, JSON.stringify(arr, null, 2))
      } catch {
        /* work log must never break the gate */
      }
    },
  }
}