#!/usr/bin/env node
// vedit.mjs — the video editing agent's own program.
//
// This is the engine. It is global: one copy per machine, never inside a workspace.
// The data it works on is per workspace. That split is ruling 26, and it is the same split
// the Ontology Manager's own program uses — which is the thing being copied here.
//
//   vedit build                       bake the live global into the payload and advance the
//                                     version — the only command that makes the payload newer
//   vedit init [path]                 write the instruction files, create the command
//                                     layer and the empty data folder
//   vedit update [path]               copy a newer payload over an older install. It never goes
//                                     backwards: an install already ahead of this payload is left
//                                     alone, and --force does not override that.
//   vedit update --force              rewrite them even when the version has not moved on
//   vedit declare [flags]             open a declaration (refuses if one is already open)
//   vedit amend [flags]               amend the open declaration
//   vedit close [flags]               close it — only after all three verdicts are PASS
//   vedit status [path]               show the open declaration
//   vedit check [path]                the standing drift check — read-only, writes nothing
//   vedit scope-check --spec --work-log   the deterministic scope conformance check
//   vedit --version
//
// What this program does NOT do, on purpose:
//
//   * On the init/update path it never reads the content of an instruction file. It reads
//     one thing: the `generatedBy` stamp. Edit an instruction file by hand and init/update
//     will not notice, will not warn, and will not touch your edit. The one command that
//     does read content is `vedit check`, and it only reports — it never writes, repairs,
//     or prompts.
//   * It never backs up, merges, diffs, or prompts. When the version moves, the old
//     instruction files — the mental model among them — are overwritten and gone.
//   * It never judges. A verdict is written by the checking step; this only records three
//     verdicts it is handed, and refuses to close on anything but three PASSes.
//   * It never gates an edit. The declaration ledger records what was declared and what was
//     done. It is not a permission system, and a declaration being open does not stop any
//     other command from running.

import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { STAMPED, MODEL } from "../lib/master.mjs"
import { bake } from "../lib/bake.mjs"

/**
 * The live global — the one real place the agent's instructions live, and the source the payload
 * is built from (plan of record 18-20, 51-52, 116-118). Overridable for a non-default config root.
 */
const LIVE_GLOBAL = process.env.VEDIT_LIVE_GLOBAL || path.join(os.homedir(), ".config", "opencode")

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(HERE, "..")
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"))

/** The program's own version. This is what the stamp is compared against. */
export const VEDIT_VERSION = PKG.version

/** The data workspace. One empty directory. Created, never written to by the engine. */
const DATA_DIR_NAME = "edits"

/** The command layer — part of the v9 shape, created whether or not anything is in it. */
const COMMANDS_DIR = path.join(".opencode", "commands")

/** Where the declaration ledger lives, per workspace. */
const LEDGER_REL = path.join(".opencode", "declarations.json")

const STAMP_RE = /^\s*generatedBy:\s*["']?([^"'\n]+)["']?\s*$/m
const STAMP_MARK = /generatedBy:\s*["']?([\d.]+)["']?/

// ─── The instruction files ─────────────────────────────────────────────────────

const SKILLS_DIR = ".opencode/skills"
const IDENTITY_REL = ".opencode/agent/video-editing-agent.md"

function commandRels() {
  return STAMPED.COMMANDS.map((c) => `.opencode/commands/${c.name}.md`)
}

/** The files the version check reads. First one found wins. */
const STAMPED_FILES = [
  { rel: IDENTITY_REL, template: STAMPED.IDENTITY },
  ...STAMPED.SKILLS.map((s) => ({ rel: `${SKILLS_DIR}/${s.name}/SKILL.md`, template: s.body })),
  ...STAMPED.COMMANDS.map((c) => ({ rel: `.opencode/commands/${c.name}.md`, template: c.body })),
]

/** The trailing note for a file that has no frontmatter to put one in. */
const NOTE_LINE = `<!-- generatedBy: "${VEDIT_VERSION}" -->\n`

function stampPlain(content) {
  if (STAMP_RE.test(content)) return content
  return (content.endsWith("\n") ? content : content + "\n") + NOTE_LINE
}

// Parse the frontmatter into keys, set generatedBy, re-emit. Idempotent.
function stampMarkdown(template, version) {
  const m = template.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!m) throw new Error("template has no YAML frontmatter to stamp")
  const front = m[1]
  const body = template.slice(m[0].length)

  const lines = front.split("\n")
  const out = []
  let i = 0
  let metadataEnd = -1

  while (i < lines.length) {
    const line = lines[i]
    if (/^metadata:\s*$/.test(line)) {
      if (metadataEnd !== -1) { i++; continue }
      out.push("metadata:")
      i++
      while (i < lines.length && (/^\s+\S/.test(lines[i]) || lines[i].trim() === "")) {
        if (/^\s+generatedBy:/.test(lines[i])) { i++; continue }
        out.push(lines[i])
        i++
      }
      while (out.length && out[out.length - 1].trim() === "") out.pop()
      metadataEnd = out.length
      continue
    }
    if (/^generatedBy:/.test(line)) { i++; continue }
    out.push(line)
    i++
  }

  const stamp = `  generatedBy: "${version}"`
  if (metadataEnd === -1) {
    while (out.length && out[out.length - 1].trim() === "") out.pop()
    out.push("metadata:", stamp)
  } else {
    out.splice(metadataEnd, 0, stamp)
  }

  return `---\n${out.join("\n")}\n---\n${body}`
}

function contentFor(rel, version) {
  if (rel === IDENTITY_REL) return stampMarkdown(STAMPED.IDENTITY, version)
  const skill = STAMPED.SKILLS.find((s) => rel === `${SKILLS_DIR}/${s.name}/SKILL.md`)
  if (skill) return stampMarkdown(skill.body, version)
  const cmd = STAMPED.COMMANDS.find((c) => rel === `.opencode/commands/${c.name}.md`)
  if (cmd) return stampMarkdown(cmd.body, version)
  throw new Error(`no template for ${rel}`)
}

// ─── Version detection ────────────────────────────────────────────────────────

/** A dotted version, split into numbers. Anything non-numeric counts as 0. */
function parseVersion(v) {
  return String(v)
    .trim()
    .replace(/^v/, "")
    .split(".")
    .map((part) => {
      const n = parseInt(part, 10)
      return Number.isFinite(n) ? n : 0
    })
}

/**
 * Is `a` strictly newer than `b`?
 *
 * Compared part by part, left to right, so 1.0.10 is newer than 1.0.9. A string compare would get
 * that wrong, and so would `!==` — which cannot tell "newer" from "older" at all. A missing side is
 * treated as 0, so 1.0 and 1.0.0 are the same version.
 */
function versionIsNewer(a, b) {
  if (a === null || a === undefined || b === null || b === undefined) return false
  const A = parseVersion(a)
  const B = parseVersion(b)
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    const x = A[i] || 0
    const y = B[i] || 0
    if (x !== y) return x > y
  }
  return false
}

/** The next version up, bumping the patch: 1.0.0 -> 1.0.1. */
function nextVersion(v) {
  const parts = parseVersion(v)
  while (parts.length < 3) parts.push(0)
  parts[parts.length - 1] += 1
  return parts.join(".")
}

function extractGeneratedByVersion(file) {
  try {
    if (!fs.existsSync(file)) return null
    const m = fs.readFileSync(file, "utf8").match(STAMP_RE)
    return m && m[1] ? m[1].trim() : null
  } catch {
    return null
  }
}

function getVersionStatus(workspace) {
  let configured = false
  let generatedByVersion = null
  for (const f of STAMPED_FILES) {
    const abs = path.join(workspace, f.rel)
    if (fs.existsSync(abs)) {
      configured = true
      generatedByVersion = extractGeneratedByVersion(abs)
      break
    }
  }
  return {
    configured,
    generatedByVersion,
    // A newer payload is the ONLY thing that makes an install stale (plan 137-142). Anything else —
    // equal, or the installed copy being newer than this payload — leaves the install alone. An
    // unreadable or absent stamp cannot be compared, so it is treated as stale and rewritten.
    needsUpdate:
      configured &&
      (generatedByVersion === null || versionIsNewer(VEDIT_VERSION, generatedByVersion)),
    /** The installed copy is ahead of this payload. Rewriting it would be a downgrade. */
    isDowngrade: configured && generatedByVersion !== null && versionIsNewer(generatedByVersion, VEDIT_VERSION),
  }
}

// ─── Writing ──────────────────────────────────────────────────────────────────

function assertPathWithin(baseDir, target) {
  const base = path.resolve(baseDir)
  const abs = path.resolve(target)
  if (abs !== base && !abs.startsWith(base + path.sep)) {
    throw new Error(`refusing to write outside the workspace: ${target}`)
  }
  let real = abs
  try {
    real = fs.realpathSync(abs)
  } catch {
    let dir = path.dirname(abs)
    while (dir !== path.dirname(dir)) {
      try {
        real = path.join(fs.realpathSync(dir), path.relative(dir, abs))
        break
      } catch {
        dir = path.dirname(dir)
      }
    }
  }
  const realBase = fs.existsSync(base) ? fs.realpathSync(base) : base
  if (real !== realBase && !real.startsWith(realBase + path.sep)) {
    throw new Error(`refusing to write through a symlink that leaves the workspace: ${target}`)
  }
  return abs
}

function writeInstructionFiles(workspace) {
  let written = 0
  for (const f of STAMPED_FILES) {
    const abs = assertPathWithin(workspace, path.join(workspace, f.rel))
    fs.mkdirSync(path.dirname(abs), { recursive: true })
    fs.writeFileSync(abs, contentFor(f.rel, VEDIT_VERSION))
    written++
  }
  // A skill's reference files travel with it, so an installed skill is self-contained. They are
  // verbatim captures, so they are written as held — no stamp, exactly like the mental model.
  for (const s of STAMPED.SKILLS) {
    for (const extra of s.extras || []) {
      const abs = assertPathWithin(workspace, path.join(workspace, extra.rel))
      fs.mkdirSync(path.dirname(abs), { recursive: true })
      fs.writeFileSync(abs, extra.content, "utf8")
      written++
    }
  }
  for (const [rel, encoding, content] of MODEL) {
    const abs = assertPathWithin(workspace, path.join(workspace, rel))
    fs.mkdirSync(path.dirname(abs), { recursive: true })
    // The mental model is written BYTE FOR BYTE, with no generatedBy stamp. The Ontology
    // Manager's program stamps its model with a trailing comment; this one must not. The model
    // here is frozen by owner ruling — it is never read, never edited, and never authored by an
    // agent — and a stamp is an edit. Its build-artifacts/source-map.md also cites positions
    // inside the model, so any change to the bytes is a change the citations no longer match.
    if (encoding === "base64") fs.writeFileSync(abs, Buffer.from(content, "base64"))
    else fs.writeFileSync(abs, content, "utf8")
    written++
  }
  return written
}

function createDataStructure(workspace) {
  const root = assertPathWithin(workspace, path.join(workspace, DATA_DIR_NAME))
  fs.mkdirSync(root, { recursive: true })
  return root
}

function createCommandsLayer(workspace) {
  const dir = assertPathWithin(workspace, path.join(workspace, COMMANDS_DIR))
  fs.mkdirSync(dir, { recursive: true })
  return dir
}

// ─── Removing stale managed files ─────────────────────────────────────────────
//
// Only files WE wrote are ever removed. A file carrying our stamp is ours and may go;
// anything else in the tree is somebody's own work and is left completely alone. The
// directory itself is removed only when it is empty afterwards.
const COMMAND_LAYER_README = path.join(".opencode", "commands", "README.md")

function isOurs(workspace, rel) {
  try {
    if (rel === COMMAND_LAYER_README) return false
    const abs = assertPathWithin(workspace, path.join(workspace, rel))
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return false
    return STAMP_MARK.test(fs.readFileSync(abs, "utf8"))
  } catch {
    return false
  }
}

function removeEmptyDir(dir) {
  try {
    if (fs.readdirSync(dir).length === 0) {
      fs.rmdirSync(dir)
      return true
    }
  } catch {
    /* not empty, not a directory, or already gone */
  }
  return false
}

function removeStaleManagedFiles(workspace) {
  const current = new Set([
    ...STAMPED_FILES.map((f) => f.rel),
    ...MODEL.map(([rel]) => rel),
  ])
  let removedFiles = 0
  let removedDirs = 0

  for (const root of [
    path.join(workspace, SKILLS_DIR),
    path.join(workspace, ".opencode", "agent"),
    path.join(workspace, COMMANDS_DIR),
  ]) {
    if (!fs.existsSync(root)) continue
    for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
      const rel = path.relative(workspace, path.join(root, entry.name))
      if (current.has(rel)) continue
      if (entry.isDirectory()) {
        const skillFile = path.join(root, entry.name, "SKILL.md")
        if (!fs.existsSync(skillFile) || !isOurs(workspace, path.relative(workspace, skillFile))) continue
        for (const inner of fs.readdirSync(path.join(root, entry.name))) {
          const innerRel = path.relative(workspace, path.join(root, entry.name, inner))
          if (current.has(innerRel)) continue
          if (isOurs(workspace, innerRel)) {
            fs.unlinkSync(path.join(root, entry.name, inner))
            removedFiles++
          }
        }
        if (removeEmptyDir(path.join(root, entry.name))) removedDirs++
      } else if (isOurs(workspace, rel)) {
        fs.unlinkSync(path.join(root, entry.name))
        removedFiles++
      }
    }
  }

  return { removedFiles, removedDirs }
}

// ─── The standing drift check ─────────────────────────────────────────────────
//
// The spec's rule — "if the two disagree, the live global wins and the payload is
// regenerated" — is a rule for when you ALREADY KNOW they disagree. Every other rule in the
// spec that touches drift begins "WHEN a difference is found", which is to say nothing is
// required to go looking. That is this command: `vedit check` recomputes the baked payload
// from the live global and reports every file in a workspace that has drifted from it.
//
// It is read-only. It writes nothing, repairs nothing, and prompts for nothing. It exits
// non-zero when something has drifted so a script or an agent can act on it, but the fix is
// always `vedit update --force` — never an edit made by this program. It is the one command
// in this engine that deliberately reads an instruction file's CONTENT; init and update read
// only the `generatedBy` stamp, and the header note below is scoped to those two.

/** The expected content of one managed file, exactly as init would write it. */
function expectedContent(rel) {
  if (STAMPED_FILES.some((f) => f.rel === rel)) return contentFor(rel, VEDIT_VERSION)
  const model = MODEL.find(([mrel]) => mrel === rel)
  if (!model) return null
  const [, encoding, content] = model
  return encoding === "base64" ? Buffer.from(content, "base64") : Buffer.from(content, "utf8")
}

/** Every file this engine manages — the stamped instruction files and the mental model. */
function managedRels() {
  return [
    ...STAMPED_FILES.map((f) => f.rel),
    ...STAMPED.SKILLS.flatMap((s) => (s.extras || []).map((e) => e.rel)),
    ...MODEL.map(([rel]) => rel),
  ]
}

function bytesEqualOnDisk(abs, expected) {
  const onDisk = fs.readFileSync(abs)
  return Buffer.isBuffer(expected)
    ? onDisk.equals(expected)
    : onDisk.equals(Buffer.from(expected, "utf8"))
}

// A workspace comes in the layout init wrote — `.opencode/…`, every file stamped — and a live
// global is the same agent at the config root, unstamped, because it is where the payload is
// baked FROM. Same files, two roots, and the expected bytes differ by exactly the stamp. Detect
// which one we are looking at rather than making the caller say.
const PROJECT_IDENTITY = path.join(".opencode", "agent", "video-editing-agent.md")
const LIVE_GLOBAL_IDENTITY = path.join("agent", "video-editing-agent.md")

function detectLayout(ws) {
  if (fs.existsSync(path.join(ws, PROJECT_IDENTITY))) return "project"
  if (fs.existsSync(path.join(ws, LIVE_GLOBAL_IDENTITY))) return "live-global"
  return null
}

/** Map a target-project rel to the same file's rel inside a live global, and back. */
function toLiveGlobalRel(rel) {
  // The target project's `.opencode/` becomes the config root in a live global:
  // `.opencode/agent/x.md` → `agent/x.md`, `.opencode/skills/x/SKILL.md` → `skills/x/SKILL.md`,
  // `.opencode/commands/x.md` → `commands/x.md`. The hidden `.mental-model/` sits at the root in
  // both and carries no `.opencode/` prefix, so it passes through unchanged.
  if (rel.startsWith(".opencode/")) return rel.slice(".opencode/".length)
  return rel
}

/** The unstamped source bytes for a live-global file — the template as held, no stamp added. */
function liveGlobalExpected(rel) {
  if (rel === LIVE_GLOBAL_IDENTITY) return STAMPED.IDENTITY
  const skill = STAMPED.SKILLS.find((s) => rel === `skills/${s.name}/SKILL.md`)
  if (skill) return skill.body
  const cmd = STAMPED.COMMANDS.find((c) => rel === `commands/${c.name}.md`)
  if (cmd) return cmd.body
  const extra = STAMPED.SKILLS.flatMap((s) => s.extras || []).find((e) => toLiveGlobalRel(e.rel) === rel)
  if (extra) return extra.content
  const model = MODEL.find(([mrel]) => mrel === rel)
  if (model) {
    const [, encoding, content] = model
    return encoding === "base64" ? Buffer.from(content, "base64") : Buffer.from(content, "utf8")
  }
  return null
}

function cmdCheck(arg) {
  let ws = resolveWorkspace(arg)
  let layout = detectLayout(ws)

  // With no path given, the cwd is usually a real target project — but it is not always. Run from
  // inside an installed engine it is the engine's own folder, which holds no managed files, and
  // the check would report "nothing to check" while the tree that actually matters went unexamined.
  // Under v10 the live global is the reference, so fall back to it rather than no-op silently.
  if (arg === undefined && layout === null && detectLayout(LIVE_GLOBAL) !== null) {
    console.log(`No path given and ${ws} holds no video editing files; checking the live global instead.`)
    ws = LIVE_GLOBAL
    layout = detectLayout(ws)
  }

  if (layout === null) {
    const status = getVersionStatus(ws)
    if (!status.configured) {
      console.log(`No video editing instruction files in ${ws}. Nothing to check.`)
      console.log(`  give a path to check a target project, or check the live global: vedit check ${LIVE_GLOBAL}`)
      return
    }
    console.log(`Cannot tell which layout ${ws} is — no identity file at either root. Nothing to check.`)
    return
  }

  const drifted = []
  const missing = []
  let checked = 0

  for (const rel of managedRels()) {
    const target = layout === "live-global" ? toLiveGlobalRel(rel) : rel
    const abs = path.join(ws, target)
    let expected
    if (layout === "live-global") {
      expected = liveGlobalExpected(target)
    } else {
      expected = expectedContent(rel)
      if (expected === null) {
        // A reference file travels with its skill and is written as held — compare those to the
        // captured bytes rather than to a stamped template.
        const skill = STAMPED.SKILLS.find((s) => (s.extras || []).some((e) => e.rel === rel))
        const extra = skill && skill.extras.find((e) => e.rel === rel)
        expected = extra ? Buffer.from(extra.content, "utf8") : null
      }
    }
    if (expected === null) continue
    if (!fs.existsSync(abs)) {
      missing.push(target)
      continue
    }
    checked++
    if (!bytesEqualOnDisk(abs, expected)) drifted.push(target)
  }

  const where = layout === "live-global" ? "live global" : "target project"
  const fix =
    layout === "live-global"
      ? "the live global is the source of truth — fix it there, then rebuild the payload"
      : `vedit update --force "${ws}"   (this program changed nothing)`

  if (!drifted.length && !missing.length) {
    console.log(`✓ ${where} ${ws} is in sync with the baked payload (v${VEDIT_VERSION}) — ${checked} managed files, none drifted.`)
    return
  }

  console.log(`DRIFT — ${where} ${ws} has diverged from the baked payload (v${VEDIT_VERSION}).`)
  if (missing.length) {
    console.log(`  missing (${missing.length}):`)
    for (const rel of missing) console.log(`    + ${rel}`)
  }
  if (drifted.length) {
    console.log(`  changed (${drifted.length}):`)
    for (const rel of drifted) console.log(`    ~ ${rel}`)
  }
  console.log(`  fix by:      ${fix}`)
  process.exitCode = 1
}

// ─── The declaration ledger ───────────────────────────────────────────────────
//
// One open declaration per workspace. This is the lock: a second declare is refused while
// one is open, an amendment is the only way to change what is open, and closing needs three
// PASSes. It is a ledger, not a gate — nothing here stops another command from running.

const REQUIRED_COMMON = ["decision_id", "scope", "scope_spec", "goal", "reason", "record_path"]
const REQUIRED_VIDEO = ["informed_by", "domain_consulted"]

function ledgerPath(workspace) {
  return path.join(workspace, LEDGER_REL)
}

function readLedger(workspace) {
  const p = ledgerPath(workspace)
  if (!fs.existsSync(p)) return { open: null, closed: [] }
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"))
  } catch {
    return { open: null, closed: [] }
  }
}

function writeLedger(workspace, ledger) {
  const p = assertPathWithin(workspace, ledgerPath(workspace))
  fs.mkdirSync(path.dirname(p), { recursive: true })
  fs.writeFileSync(p, JSON.stringify(ledger, null, 2) + "\n", "utf8")
}

/** Fields where an empty list means "you supplied nothing" rather than a deliberate value. */
const MUST_NOT_BE_EMPTY = new Set(["informed_by"])

/**
 * Which required fields are absent.
 *
 * An empty ARRAY is not automatically a missing field. For informed_by it is: citing no basis is
 * not a basis. For scope_spec it is the opposite — `[]` is a deliberate statement that no
 * tool call is in scope, which is a real declaration for reasoning-only work. Treating both the
 * same would force an author to invent a tool call to get past the check.
 */
function missingFields(obj, names) {
  return names.filter((n) => {
    const v = obj[n]
    if (Array.isArray(v)) return MUST_NOT_BE_EMPTY.has(n) && v.length === 0
    return typeof v !== "string" || v.trim() === ""
  })
}

function cmdDeclare(workspace, opts) {
  const flow = opts.standard ? "standard" : "video"
  const required = flow === "video" ? [...REQUIRED_COMMON, ...REQUIRED_VIDEO] : REQUIRED_COMMON

  // The lock is checked FIRST. A second declare is refused for the reason that matters — one is
  // already open — not for whatever else might also be wrong with its fields. Reporting a
  // missing field here would send the caller off to fix a declaration that should never exist.
  const ledger = readLedger(workspace)
  if (ledger.open) {
    console.error(`REFUSED — a declaration is already open: ${ledger.open.decision_id}`)
    console.error(`  One open declaration at a time. To change it: vedit amend --decision-id ${ledger.open.decision_id} ...`)
    console.error(`  To finish it: vedit close --decision-id ${ledger.open.decision_id} --verdict-* PASS`)
    process.exitCode = 1
    return
  }

  // An absent --scope-spec is a missing field, not a JSON error: parsing undefined would report
  // a parse failure for a flag the caller never wrote, which names the wrong problem. And JSON
  // that parses but is not a list is neither valid nor missing — it is the wrong shape, and it
  // gets its own message so nobody goes looking for a flag they did write.
  let scopeSpec
  if (opts.scopeSpec !== undefined) {
    scopeSpec = parseJson(opts.scopeSpec, "--scope-spec")
    if (!Array.isArray(scopeSpec)) {
      console.error('REFUSED — --scope-spec must be a JSON array, one entry per authorised call: [{"tool":"bash","args_includes":["ffmpeg"]}]')
      process.exitCode = 1
      return
    }
    // Each entry must carry a tool name, because that is the field scope-check matches on. A
    // list of bare strings parses fine and then never matches anything, so the scope check would
    // report every call as out of scope — a trap that only shows up much later, as a false FAIL.
    const malformed = scopeSpec.findIndex(
      (e) => e === null || typeof e !== "object" || typeof e.tool !== "string" || e.tool.trim() === "",
    )
    if (malformed !== -1) {
      console.error(
        `REFUSED — --scope-spec entry ${malformed} has no "tool" string. Each entry is {"tool": ..., "args_includes": [...]} — scope-check matches on tool.`,
      )
      process.exitCode = 1
      return
    }
  }
  const supplied = {
    decision_id: opts.decisionId,
    scope: opts.scope,
    scope_spec: scopeSpec,
    goal: opts.goal,
    reason: opts.reason,
    informed_by: opts.informedBy ? opts.informedBy.split(",").map((s) => s.trim()).filter(Boolean) : [],
    domain_consulted: opts.domainConsulted,
    record_path: opts.recordPath,
  }
  const missing = missingFields(supplied, required)
  if (missing.length) {
    console.error(`REFUSED — declaration is missing: ${missing.join(", ")}`)
    process.exitCode = 1
    return
  }

  const record = {
    decision_id: supplied.decision_id,
    flow,
    scope: supplied.scope,
    scope_spec: supplied.scope_spec,
    goal: supplied.goal,
    reason: supplied.reason,
    record_path: supplied.record_path,
    declared_at: new Date().toISOString(),
    amendments: [],
  }
  if (flow === "video") {
    record.informed_by = supplied.informed_by
    record.domain_consulted = supplied.domain_consulted
  }
  ledger.open = record
  writeLedger(workspace, ledger)
  console.log(`DECLARED ${record.decision_id} (${flow} flow) at ${record.declared_at}`)
  console.log(`  record: ${record.record_path}`)
  console.log(`  Next: act within the declared scope, amend if the work goes beyond it.`)
}

function cmdAmend(workspace, opts) {
  const ledger = readLedger(workspace)
  if (!ledger.open) {
    console.error("REFUSED — no declaration is open. Declare first.")
    process.exitCode = 1
    return
  }
  if (opts.decisionId && opts.decisionId !== ledger.open.decision_id) {
    console.error(`REFUSED — the open declaration is ${ledger.open.decision_id}, not ${opts.decisionId}`)
    process.exitCode = 1
    return
  }
  if (!opts.reason || opts.reason.trim() === "") {
    console.error("REFUSED — an amendment needs a reason (--reason).")
    process.exitCode = 1
    return
  }
  const amendment = {
    at: new Date().toISOString(),
    reason: opts.reason,
  }
  if (opts.scope) amendment.scope = opts.scope
  if (opts.scopeSpec) amendment.scope_spec = parseJson(opts.scopeSpec, "--scope-spec")
  ledger.open.amendments.push(amendment)
  writeLedger(workspace, ledger)
  console.log(`AMENDED ${ledger.open.decision_id} at ${amendment.at}`)
}

const VERDICTS = ["verdictTraceability", "verdictCognitive", "verdictDomain"]

function cmdClose(workspace, opts) {
  const ledger = readLedger(workspace)
  if (!ledger.open) {
    console.error("REFUSED — no declaration is open.")
    process.exitCode = 1
    return
  }
  if (opts.decisionId && opts.decisionId !== ledger.open.decision_id) {
    console.error(`REFUSED — the open declaration is ${ledger.open.decision_id}, not ${opts.decisionId}`)
    process.exitCode = 1
    return
  }
  const verdicts = {
    verdictTraceability: opts.verdictTraceability,
    verdictCognitive: opts.verdictCognitive,
    verdictDomain: opts.verdictDomain,
  }
  const absent = VERDICTS.filter((k) => !verdicts[k])
  if (absent.length) {
    console.error(`REFUSED — a close needs all three verdicts. Missing: ${absent.join(", ")}`)
    process.exitCode = 1
    return
  }
  const notPass = Object.entries(verdicts).filter(([, v]) => v.toUpperCase() !== "PASS")
  if (notPass.length) {
    console.error(`REFUSED — close needs three PASSes. Not PASS: ${notPass.map(([k]) => k).join(", ")}`)
    console.error(`  Raise the failure to the user. Do not close, and do not resolve it yourself.`)
    process.exitCode = 1
    return
  }

  const closedAt = new Date().toISOString()
  ledger.closed = ledger.closed || []
  ledger.closed.push({ ...ledger.open, closed_at: closedAt, verdicts })
  ledger.open = null
  writeLedger(workspace, ledger)
  console.log(`CLOSED ${opts.decisionId ?? "declaration"} at ${closedAt} — three PASSes recorded.`)
}

function cmdStatus(workspace) {
  const ledger = readLedger(workspace)
  if (!ledger.open) {
    console.log(`No open declaration. ${(ledger.closed || []).length} closed.`)
    return
  }
  console.log(`OPEN ${ledger.open.decision_id} (${ledger.open.flow} flow), declared ${ledger.open.declared_at}`)
  console.log(`  amendments: ${ledger.open.amendments.length}`)
}

// ─── scope_check ──────────────────────────────────────────────────────────────
//
// Ported from the Decision agent's decision-gate plugin, which is where this check lived
// before the plugin was removed. The logic is unchanged: every edit-changing call in the
// work log is matched against the scope that was in force when it ran, resolved by
// timestamp so pre-amendment work is judged against the scope that governed it.

function entryMatchesScope(entry, scope) {
  for (const item of scope) {
    if (item.tool !== entry.tool) continue
    if ((item.args_includes || []).every((token) => String(entry.args || "").includes(token))) return true
  }
  return false
}

function scopeForEntry(at, base, amendments) {
  if (!at) return base
  let governing = base
  for (const amendment of amendments) {
    if (!amendment.at) continue
    if (amendment.at <= at) governing = amendment.scope_spec
  }
  return governing
}

function scopeCheck(args) {
  const spec = Array.isArray(args.scope_spec) ? args.scope_spec : []
  const log = Array.isArray(args.work_log) ? args.work_log : []
  const amendments = Array.isArray(args.amendments) ? args.amendments : []
  const mismatches = []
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

function cmdScopeCheck(opts) {
  const spec = parseJsonFile(opts.spec, "--spec")
  const log = parseJsonFile(opts.workLog, "--work-log")
  const result = scopeCheck({ scope_spec: spec, work_log: log, amendments: opts.amendments ? parseJsonFile(opts.amendments, "--amendments") : [] })
  console.log(JSON.stringify(result.pass ? { check: "scope", result: "PASS" } : { check: "scope", result: "FAIL", failures: result.mismatches }, null, 2))
  if (!result.pass) process.exitCode = 1
}

// ─── Input helpers ────────────────────────────────────────────────────────────

function parseJson(raw, flag) {
  try {
    return JSON.parse(raw)
  } catch (e) {
    console.error(`REFUSED — ${flag} is not valid JSON: ${e.message}`)
    process.exit(1)
  }
}

function parseJsonFile(file, flag) {
  if (!file || file === "-") return parseJson(readStdinOrExit(flag), flag)
  if (!fs.existsSync(file)) {
    console.error(`REFUSED — ${flag}: no such file: ${file}`)
    process.exit(1)
  }
  return parseJson(fs.readFileSync(file, "utf8"), flag)
}

function readStdinOrExit(flag) {
  try {
    return fs.readFileSync(0, "utf8")
  } catch {
    console.error(`REFUSED — ${flag} needs a file path, or JSON on stdin.`)
    process.exit(1)
  }
}

// ─── Argument parsing ─────────────────────────────────────────────────────────

/** Flags that take no value. Everything else takes the next argument as its value. */
// `quiet` belongs here because build reads it (cmdBuild) to drop its "next:" line. Without this
// declaration the parser treats it as value-taking, swallows whatever follows as its value, and
// `vedit build --quiet` is refused — the flag was readable in the body but unparseable on the line.
const BOOLEAN_FLAGS = new Set(["standard", "force", "help", "quiet"])

/**
 * Split argv into flags and positionals correctly.
 *
 * The previous version derived positionals by filtering out anything starting with "--", which
 * cannot work: a flag's VALUE is not a flag, so `--decision-id DEC-1` put "DEC-1" in the
 * positionals and `vedit declare` then treated "DEC-1" as the workspace path. Value-taking and
 * boolean flags are declared here, and a flag's value is never a positional.
 */
function parseArgs(argv) {
  const flags = {}
  const positionals = []
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (!a.startsWith("--")) {
      positionals.push(a)
      continue
    }
    const key = a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    if (BOOLEAN_FLAGS.has(key)) {
      flags[key] = true
      continue
    }
    const next = argv[i + 1]
    if (next === undefined) {
      console.error(`REFUSED — --${key} needs a value.`)
      process.exit(1)
    }
    flags[key] = next
    i++
  }
  return { flags, positionals }
}

function resolveWorkspace(arg) {
  return path.resolve(arg ?? process.cwd())
}

function cmdInit(arg) {
  const ws = resolveWorkspace(arg)
  const written = writeInstructionFiles(ws)
  createCommandsLayer(ws)
  createDataStructure(ws)
  const refs = STAMPED.SKILLS.reduce((n, s) => n + s.extras.length, 0)
  // writeInstructionFiles returns the whole install, mental model included. The instructions line
  // must count instructions only, so its number matches its own breakdown; the model is counted on
  // its own line and the two together are the total. (The label once printed the grand total here,
  // so "42 files" sat above a breakdown summing to 34.)
  const instructions = written - MODEL.length
  console.log(`Video editing agent setup complete (v${VEDIT_VERSION})`)
  console.log(`  workspace:     ${ws}`)
  console.log(
    `  instructions:  ${instructions} files — 1 identity, ${STAMPED.SKILLS.length} skills` +
      (refs ? ` (+${refs} reference files)` : "") + `, ${STAMPED.COMMANDS.length} commands`,
  )
  console.log(`  mental model:  ${MODEL.length} files, written verbatim`)
  console.log(`  total:         ${written} files`)
  console.log(`  identity:      ${IDENTITY_REL}`)
  console.log(`  data:          ${DATA_DIR_NAME}/ (empty — the data workspace)`)
  console.log(`  stamped with:  generatedBy: "${VEDIT_VERSION}" (the mental model is not stamped)`)
}

function cmdUpdate(arg, opts) {
  const ws = resolveWorkspace(arg)
  const status = getVersionStatus(ws)
  if (!status.configured) {
    console.log(`No video editing instruction files in ${ws}. Run: vedit init "${ws}"`)
    return
  }
  const hadCommands = fs.existsSync(path.join(ws, COMMANDS_DIR))
  createCommandsLayer(ws)

  // A project installed from a NEWER payload than this one is not stale — it is ahead of the
  // engine. Rewriting it would push older content over newer, so it is refused outright. --force
  // does not override this: there is no way to downgrade by accident.
  if (status.isDowngrade) {
    console.log(`✓ Already up to date — this project is AHEAD of the engine`)
    console.log(`  installed:  v${status.generatedByVersion}`)
    console.log(`  this build: v${VEDIT_VERSION}`)
    console.log(`\nNothing written. An update only moves a project forward, never back.`)
    console.log(`  If this payload really is the newer one, re-run \`vedit build\` to re-bake and advance the version.`)
    return
  }

  if (!opts.force && !status.needsUpdate) {
    console.log(`✓ All instruction files up to date (v${status.generatedByVersion})`)
    if (!hadCommands) console.log(`  Created ${COMMANDS_DIR}/`)
    const { removedFiles, removedDirs } = removeStaleManagedFiles(ws)
    if (removedFiles || removedDirs) {
      console.log(`  Removed ${removedFiles} stale file(s) and ${removedDirs} empty folder(s) from an older version.`)
    }
    console.log(`\nUse --force to rewrite the files anyway.`)
    return
  }
  if (status.generatedByVersion && status.generatedByVersion !== VEDIT_VERSION) {
    console.log(`Updating ${status.generatedByVersion} → ${VEDIT_VERSION}`)
  }
  const written = writeInstructionFiles(ws)
  createCommandsLayer(ws)
  // Same rule as init: written is the whole install, mental model included, so instructions count
  // instructions only and the model is named separately below.
  console.log(`✓ Wrote ${written - MODEL.length} instruction files (+${MODEL.length} mental-model files) at v${VEDIT_VERSION}`)
  if (!opts.force) console.log(`  The previous copies, including the mental model, were overwritten. No backup was kept.`)
  const { removedFiles, removedDirs } = removeStaleManagedFiles(ws)
  if (removedFiles || removedDirs) {
    console.log(`  Removed ${removedFiles} stale file(s) and ${removedDirs} empty folder(s) from an older version.`)
  }
}

/**
 * `build` — bake the live global into the payload and advance the version.
 *
 * The only command that makes the payload newer (plan 127, 141). It reads the live global, which is
 * the one real source, and writes lib/master.mjs from it. The version counter moves AFTER a
 * successful bake, so a failed bake leaves the counter where it was and no install thinks it is
 * stale when nothing actually changed.
 */
function cmdBuild(opts) {
  const pkgPath = path.join(ROOT, "package.json")
  let from
  let result
  try {
    from = JSON.parse(fs.readFileSync(pkgPath, "utf8")).version
    result = bake(LIVE_GLOBAL)
  } catch (err) {
    console.error(`build failed: ${err.message}`)
    if (err.hint) console.error(`  ${err.hint}`)
    process.exitCode = 1
    return
  }

  // The bake succeeded, so the payload is now newer than the version it was baked under. Move the
  // counter and re-bake, so the header and the payload agree about what was just written.
  const to = nextVersion(from)
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"))
  pkg.version = to
  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8")
  result = bake(LIVE_GLOBAL)

  console.log(`✓ Baked the live global into lib/master.mjs`)
  console.log(`  source:     ${LIVE_GLOBAL}`)
  console.log(`  version:    ${from} → ${to}`)
  console.log(`  contents:   ${result.skills} skills, ${result.commands} commands, ${result.model} model files`)
  console.log(`  size:       ${result.bytes} bytes`)
  console.log(`\nThe payload is now the newest thing after the live global.`)
  if (!opts.quiet) {
    console.log(`  Next: \`vedit update <project>\` moves any installed project up to v${to}.`)
  }
}

function usage() {
  console.log(`vedit — the video editing agent's program (v${VEDIT_VERSION})

  vedit build              bake the live global into the payload, advancing the version
  vedit init [path]        write the instruction files, command layer, data folder
  vedit update [path]      copy a NEWER payload over an older install — never backwards
  vedit update --force     rewrite them even when the version has not moved on
  vedit declare [flags]    open a declaration (refuses if one is already open)
  vedit amend [flags]      amend the open declaration
  vedit close [flags]      close it — only after all three verdicts are PASS
  vedit status [path]      show the open declaration
  vedit check [path]       the standing drift check — read-only, writes nothing
  vedit scope-check        the deterministic scope conformance check
  vedit --version          print the program's version

  declare/amend/close flags:
    --decision-id, --scope, --scope-spec (JSON), --goal, --reason,
    --record-path, --informed-by (comma-separated), --domain-consulted,
    --standard            declare in the standard flow (no --informed-by needed)
    --verdict-traceability, --verdict-cognitive, --verdict-domain   (close)`)
}

// ─── Entry ────────────────────────────────────────────────────────────────────

const [, , cmd, ...rest] = process.argv
// Positionals and flags come from one parse. Deriving positionals separately cannot tell a
// flag's value from a path, which is how "DEC-1" once became the workspace.
const { flags: opts, positionals: positional } = parseArgs(rest)

// A CLI that writes to disk will eventually hit a permission error, a full disk, or a path it
// cannot create. None of those is the caller's fault, and a Node stack trace hides the one line
// that matters — which path, and why. Report it and stop.
function fail(message, err) {
  const reason = err && err.code ? ` (${err.code})` : ""
  console.error(`FAILED — ${message}${reason}`)
  if (err && err.path) console.error(`  path: ${err.path}`)
  process.exit(1)
}

try {
  switch (cmd) {
  case "build":
    cmdBuild(opts)
    break
  case "init":
    cmdInit(positional[0])
      break
    case "update":
      cmdUpdate(positional[0], opts)
      break
    case "declare":
      cmdDeclare(resolveWorkspace(positional[0]), opts)
      break
    case "amend":
      cmdAmend(resolveWorkspace(positional[0]), opts)
      break
    case "close":
      cmdClose(resolveWorkspace(positional[0]), opts)
      break
    case "status":
      cmdStatus(resolveWorkspace(positional[0]))
      break
    case "check":
      cmdCheck(positional[0])
      break
    case "scope-check":
      cmdScopeCheck(opts)
      break
    case "--help":
    case "-h":
    case "help":
      usage()
      break
    case "--version":
    case "-v":
      console.log(VEDIT_VERSION)
      break
    default:
      usage()
  }
} catch (err) {
  fail(`${cmd} could not complete: ${err.message}`, err)
}
