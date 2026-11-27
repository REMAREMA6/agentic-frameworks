// bake.mjs — the bake, as an internal module.
//
// This is what `jcog build` calls. It is NOT the master and it is NOT a second source of truth.
// The master is lib/master.mjs, which the program reads. This module only exists so the master can
// be reproduced byte-exactly from the sources it was taken from.
//
//   jcog build
//
// SOURCE OF TRUTH: the LIVE GLOBAL (~/.config/opencode), never the build kit.
//
// This is the inversion the old build-master.mjs had backwards. It read hardcoded paths into the
// kit folder, which taught the direction "design in the kit, push it at the live setup" — the exact
// wiring an earlier agent was built to remove, and if the other eleven agents are copied from this
// kit they would all inherit it. The live global is where the agent is designed and edited; the kit
// is kept to match it by copying files across.

import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

// The engine root, NOT lib/. The old loose script sat at the engine root, so `HERE` was the engine
// root and path.join(HERE, "lib") was right. The baker moved into lib/ and HERE became lib/, so the
// output path silently became lib/lib/ — in the agent this was copied from, that made `build`
// advance the version counter while writing a payload the CLI never reads. Resolving the root
// explicitly means the path is correct wherever this module is imported from.
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")

/** This agent's own names in the shared global: a prefix for skills, exact names below. */
const PREFIX = "judge-cognitive-content-"
const IDENTITY_FILE = "judge-cognitive-content.md"

/**
 * The payload's STAMPED keys are named constants, not an array, because bin/jcog.mjs looks each one
 * up by name. Skills are therefore mapped to their key here rather than discovered positionally —
 * a new skill is added to this table on purpose, so it cannot be picked up by accident and shipped
 * under a key nothing reads. The one key here is this judge's own single skill, and the list matches
 * the SKILLS table in bin/jcog.mjs; a skill in one and not the other is a wiring error, and the
 * checks below make each one loud rather than silent.
 */
const SKILL_KEYS = {
  "judge-cognitive-content-brain-precedence": "BRAIN_PRECEDENCE_SKILL",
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
    err.hint = "set JCOG_LIVE_GLOBAL to the config root that holds agent/ and skills/"
    throw err
  }

  // No `model` entry, and that is not an omission. This agent owns no mental model, so there is
  // nothing to require and nothing to bake. The other three engines list it here and stop with an
  // error when it is missing; listing it here would make this engine refuse to run on its own
  // agent. The check below therefore only guards identity and skills.
  const sources = {
    identity: path.join(liveGlobal, "agent", IDENTITY_FILE),
    skills: path.join(liveGlobal, "skills"),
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
    // A new `judge-cognitive-content-*` skill in the live global with no key here would be silently dropped from
    // the payload, and the workspace would be missing a file the agent's own identity names.
    const err = new Error(`live global has skills the payload has no key for: ${unknown.join(", ")}`)
    err.hint = "add each one to SKILL_KEYS in lib/bake.mjs and to SKILLS in bin/jcog.mjs"
    throw err
  }

  // The other direction, and the one that actually bites. `unknown` asks whether every skill found
  // has a key; this asks whether every key was found. Without it, a skill that is renamed, removed
  // or half-copied in the live global bakes a payload with a hole in it, advances the version
  // counter, and then leaves `init` crashing halfway through a project with half its files written.
  const missing = Object.keys(SKILL_KEYS).filter((n) => !skillNames.includes(n))
  if (missing.length) {
    // Thrown before anything is written and before the caller moves the version, so a refusal here
    // costs nothing and leaves the previous payload as the newest thing that exists.
    const err = new Error(`live global is missing its skills: ${missing.join(", ")}`)
    err.hint =
      "the live global is the source of truth; restore each skill there, then rebuild. a half-copied " +
      "skill folder is the usual cause."
    throw err
  }

  // The check above cannot see this failure, and testing found it twice. `skillNames` is a list of
  // directory names, so a folder that exists but holds a truncated or absent `SKILL.md` looks
  // perfectly healthy to it: the name is there, the key is there, and the build goes ahead. What
  // gets baked is a payload whose skill file is empty or unusable, which is the same broken install
  // the guard above exists to prevent, reached by a different road. The comment above promises
  // half-copied folders are caught; before this check they were not.
  //
  // An emptiness test was tried first and was not enough — it caught a zero-byte file and sailed
  // past a ten-byte one, which is just as hollow. So this tests the invariant that actually holds
  // instead of guessing a size: a real skill file opens with frontmatter and names itself after its
  // own folder. Every skill in the live global already satisfies this, which is why it is safe to
  // insist on. A file that fails it is truncated, garbage, or renamed away from its folder.
  const hollow = Object.keys(SKILL_KEYS).filter((n) => {
    let text
    try {
      text = fs.readFileSync(path.join(sources.skills, n, "SKILL.md"), "utf8")
    } catch {
      return true
    }
    if (!/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.test(text)) return true
    const declared = text.match(/^name:[ \t]*"?([^\r\n"]+)"?[ \t]*$/m)
    return !declared || declared[1].trim() !== n
  })
  if (hollow.length) {
    const err = new Error(`live global has half-copied skills, not a usable SKILL.md: ${hollow.join(", ")}`)
    err.hint =
      "the folder is there but its content is not — truncated, empty, or renamed away from its folder. " +
      "copy the whole skill folder across, then rebuild. nothing was written and the version did not move."
    throw err
  }

  const stamped = [{ key: "IDENTITY", abs: sources.identity }]
  for (const name of skillNames) {
    stamped.push({ key: SKILL_KEYS[name], abs: path.join(sources.skills, name, "SKILL.md") })
  }

  // No model collection happens here, and that is the whole of this agent's difference from the
  // other three engines. See the note on `sources` above.
  const out = []
  out.push("// lib/master.mjs — the master's content. Generated by `jcog build`; do not hand-edit.")
  out.push("//")
  out.push("// Baked from the live global. This module IS the master: the program never reads an")
  out.push("// instruction file from a workspace as a source, only the stamp in it.")
  out.push("//")
  out.push("// One kind of entry:")
  out.push("//   stamped — the identity and its one skill. Text templates with YAML frontmatter.")
  out.push("//            The program injects `metadata.generatedBy: <program version>` at write time.")
  out.push("//")
  out.push("// There is no second kind. The other engines carry a mental model beside the stamped")
  out.push("// entries; this agent owns none, so MODEL below is deliberately empty and stays an")
  out.push("// export only because the CLI imports it. Nothing is invented to fill the gap.")
  out.push("")
  out.push("export const STAMPED = {")
  for (const e of stamped) {
    out.push(`  ${e.key}: ${JSON.stringify(fs.readFileSync(e.abs, "utf8"))},`)
  }
  out.push("}")
  out.push("")
  // MODEL is emitted as an empty array rather than dropped. The CLI imports it by name, so the
  // export has to exist; an empty array is the honest content for an agent that owns no model.
  out.push("export const MODEL = []")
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
  }
}

/** The live global, resolved the way the CLI and the bake must agree on it. */
export function defaultLiveGlobal() {
  return process.env.JCOG_LIVE_GLOBAL || path.join(os.homedir(), ".config", "opencode")
}
