// bake.mjs — the bake, as an internal module.
//
// This is what `om build` calls. It is NOT the master and it is NOT a second source of truth.
// The master is lib/master.mjs, which the program reads. This module only exists so the master can
// be reproduced byte-exactly from the sources it was taken from.
//
//   om build
//
// SOURCE OF TRUTH: the LIVE GLOBAL (~/.config/opencode), never the build kit.
//
// This is the inversion the old build-master.mjs had backwards. It read hardcoded paths into the
// kit folder, which taught the direction "design in the kit, push it at the live setup" — the exact
// wiring video was built to remove, and if the other eleven agents are copied from this kit they
// would all inherit it. The live global is where the agent is designed and edited; the kit is kept
// to match it by copying files across.

import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

// The engine root, NOT lib/. The old loose script sat at the engine root, so `HERE` was the engine
// root and path.join(HERE, "lib") was right. The baker moved into lib/ and HERE became lib/, so the
// output path silently became lib/lib/ — in video that made `build` advance the version counter
// while writing a payload the CLI never reads. Resolving the root explicitly means the path is
// correct wherever this module is imported from.
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")

/** This agent's own names in the shared global: a prefix for skills, exact names below. */
const PREFIX = "ontology-"
const IDENTITY_FILE = "ontology-manager.md"
const MODEL_DIR = "ontology"

/**
 * The payload's STAMPED keys are named constants, not an array, because bin/om.mjs looks each one
 * up by name. Skills are therefore mapped to their key here rather than discovered positionally —
 * a new skill is added to this table on purpose, so it cannot be picked up by accident and shipped
 * under a key nothing reads.
 */
const SKILL_KEYS = {
  "ontology-build-update": "SKILL",
  "ontology-decision-making": "DECISION_SKILL",
  "ontology-validation": "VALIDATION_SKILL",
}

function walk(dir, base) {
  const acc = []
  for (const name of fs.readdirSync(dir).sort()) {
    const abs = path.join(dir, name)
    const rel = base ? `${base}/${name}` : name
    const st = fs.statSync(abs)
    if (st.isDirectory()) acc.push(...walk(abs, rel))
    else acc.push({ abs, rel })
  }
  return acc
}

/** A file that survives a utf8 round trip is held as text; anything else goes in as base64. */
function isText(abs) {
  const b = fs.readFileSync(abs)
  if (b.includes(0)) return false
  return Buffer.from(b.toString("utf8"), "utf8").equals(b)
}

/**
 * Bake the payload from the live global.
 *
 * Returns a summary of what was written, so the caller decides what to print. The version counter
 * is NOT touched here — the caller bumps it, because the rule is that the counter only moves after
 * a bake has actually succeeded.
 */
export function bake(liveGlobal) {
  if (!liveGlobal || !fs.existsSync(liveGlobal)) {
    // Fail loudly. Falling back to the kit is what produced the inverted direction: a payload that
    // looks correct because it was built from a folder nobody runs. Better no payload at all.
    const err = new Error(`live global not found: ${liveGlobal}`)
    err.hint = "set OM_LIVE_GLOBAL to the config root that holds agent/, skills/ and .mental-model/"
    throw err
  }

  const sources = {
    identity: path.join(liveGlobal, "agent", IDENTITY_FILE),
    skills: path.join(liveGlobal, "skills"),
    model: path.join(liveGlobal, ".mental-model", MODEL_DIR),
  }

  for (const [what, abs] of Object.entries(sources)) {
    if (!fs.existsSync(abs)) {
      const err = new Error(`live global is missing its ${what}: ${abs}`)
      err.hint = "the live global is the source of truth; fix it there, then rebuild"
      throw err
    }
  }

  /** This agent's skill directories in the shared global, in name order. */
  const skillNames = fs
    .readdirSync(sources.skills, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((n) => n.startsWith(PREFIX))
    .sort()

  const unknown = skillNames.filter((n) => !SKILL_KEYS[n])
  if (unknown.length) {
    // A new `ontology-*` skill in the live global with no key here would be silently dropped from
    // the payload, and the workspace would be missing a file the agent's own identity names.
    const err = new Error(`live global has skills the payload has no key for: ${unknown.join(", ")}`)
    err.hint = "add each one to SKILL_KEYS in lib/bake.mjs and to STAMPED_FILES in bin/om.mjs"
    throw err
  }

  const stamped = [{ key: "IDENTITY", abs: sources.identity }]
  for (const name of skillNames) {
    stamped.push({ key: SKILL_KEYS[name], abs: path.join(sources.skills, name, "SKILL.md") })
  }

  const model = walk(sources.model, `.mental-model/${MODEL_DIR}`)

  const out = []
  out.push("// lib/master.mjs — the master's content. Generated by `om build`; do not hand-edit.")
  out.push("//")
  out.push("// Baked from the live global. This module IS the master: the program never reads an")
  out.push("// instruction file from a workspace as a source, only the stamp in it.")
  out.push("//")
  out.push("// Three kinds of entry:")
  out.push("//   stamped — a text template with YAML frontmatter. The program injects")
  out.push("//            `metadata.generatedBy: <program version>` at write time.")
  out.push("//   model   — the mental model, carried file for file. Text entries are written as")
  out.push("//            they are held here plus an appended `<!-- generatedBy: ... -->` comment:")
  out.push("//            injecting frontmatter at the top would shift every line number the gate")
  out.push("//            verdicts cite and quietly invalidate the audit record, so the note goes")
  out.push("//            at the end. Binary entries are written byte for byte with no note — see")
  out.push("//            bin/om.mjs for why. The version check reads the stamp from the `stamped`")
  out.push("//            entries only, which is what OpenSpec does with its command files.")
  out.push("")
  out.push("export const STAMPED = {")
  for (const e of stamped) {
    out.push(`  ${e.key}: ${JSON.stringify(fs.readFileSync(e.abs, "utf8"))},`)
  }
  out.push("}")
  out.push("")
  out.push("export const MODEL = [")
  for (const e of model) {
    if (isText(e.abs)) {
      out.push(`  [${JSON.stringify(e.rel)}, "text", ${JSON.stringify(fs.readFileSync(e.abs, "utf8"))}],`)
    } else {
      out.push(
        `  [${JSON.stringify(e.rel)}, "base64", ${JSON.stringify(fs.readFileSync(e.abs).toString("base64"))}],`,
      )
    }
  }
  out.push("]")
  out.push("")

  const libDir = path.join(ROOT, "lib")
  fs.mkdirSync(libDir, { recursive: true })
  const content = out.join("\n")
  fs.writeFileSync(path.join(libDir, "master.mjs"), content, "utf8")

  // Buffer.byteLength, not content.length: the payload carries em-dashes and box characters, so
  // the character count is short of the file size and "bytes" would not match `wc -c`.
  return {
    bytes: Buffer.byteLength(content, "utf8"),
    skills: skillNames.length,
    model: model.length,
  }
}

/** The live global, resolved the way the CLI and the bake must agree on it. */
export function defaultLiveGlobal() {
  return process.env.OM_LIVE_GLOBAL || path.join(os.homedir(), ".config", "opencode")
}
