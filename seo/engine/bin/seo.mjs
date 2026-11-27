#!/usr/bin/env node
// seo — the SEO agent's program.
//
// One engine, one payload, two scopes:
//
//   project — `seo init [path]` writes into <path>/.opencode/ and creates <path>/seo-audit/,
//             so the agent exists only inside that project.
//   global  — `seo init --global` writes into ~/.config/opencode/, so the agent exists in
//             every project on this machine.
//
// The same payload is written either way. Nothing is fetched at install time; the 13 files were
// baked into lib/master.mjs from the kit by `seo build --kit <path>`.
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { bake } from "../lib/bake.mjs"

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(HERE, "..")
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"))
const VERSION = PKG.version

const AGENT_REL = "agent/seo-agent.md"
const skillRel = (name) => `skills/${name}/SKILL.md`
const STAMP_REL = ".seo-stamp.json"

// The payload is imported lazily. `build` has to run before lib/master.mjs exists — a static
// import would make the package unable to bake itself from a fresh kit.
let STAMPED = null
let SKILL_NAMES = []
let MANAGED = [AGENT_REL]

async function loadPayload() {
  if (STAMPED) return
  const mod = await import("../lib/master.mjs")
  STAMPED = mod.STAMPED
  SKILL_NAMES = Object.keys(STAMPED.SKILLS).sort()
  MANAGED = [AGENT_REL, ...SKILL_NAMES.map(skillRel)]
}
const DATA_DIR = "seo-audit"

const STAMP_RE = /^\s*generatedBy\s*:\s*["']?([^"'\n]+)["']?\s*$/m

function usage() {
  console.log(`seo — the SEO agent's program (v${VERSION})

  seo init [path]        install into <path>/.opencode (project-scoped) and create seo-audit/
  seo init --global      install into ~/.config/opencode (global, every project)
  seo update [path]      rewrite the managed files from this package
  seo update --global    same, for the global install
  seo check [path]       report drift from this package's payload
  seo check --global     same, for the global install
  seo build --kit <path> bake the payload from the kit (the only way master.mjs is written)
  seo --version          the program version, and what is installed here`)
}

// ─── the stamp in the frontmatter ────────────────────────────────────────────
//
// generatedBy goes under a real `metadata:` key. Appending an indented line to whatever the last
// frontmatter key happened to be would nest it inside `permission:` and quietly corrupt the file.
function stampMarkdown(template, version) {
  const m = template.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) throw new Error("template has no YAML frontmatter to stamp")
  const body = template.slice(m[0].length)
  const lines = m[1]
    .split(/\r?\n/)
    .filter((line) => !/^\s*generatedBy\s*:/.test(line))
  const metadataAt = lines.findIndex((line) => /^metadata\s*:\s*$/.test(line))
  if (metadataAt !== -1) {
    lines.splice(metadataAt + 1, 0, `  generatedBy: "${version}"`)
  } else {
    lines.push("metadata:", `  generatedBy: "${version}"`)
  }
  return `---\n${lines.join("\n")}\n---\n${body}`
}

function expectedFor(rel, version) {
  if (rel === AGENT_REL) return stampMarkdown(STAMPED.IDENTITY, version)
  const name = SKILL_NAMES.find((n) => skillRel(n) === rel)
  if (!name) throw new Error(`no baked content for ${rel}`)
  return stampMarkdown(STAMPED.SKILLS[name], version)
}

function versionOf(file) {
  try {
    const m = fs.readFileSync(file, "utf8").match(STAMP_RE)
    return m ? m[1] : null
  } catch {
    return null
  }
}

// ─── targets ──────────────────────────────────────────────────────────────────

function resolveTarget(arg, opts) {
  if (opts.global) {
    const configRoot = path.join(os.homedir(), ".config", "opencode")
    return { configRoot, projectRoot: null, scope: "global", display: "~/.config/opencode" }
  }
  const projectRoot = path.resolve(arg ?? process.cwd())
  const configRoot = path.join(projectRoot, ".opencode")
  return { configRoot, projectRoot, scope: "project", display: projectRoot }
}

function assertWithin(base, target) {
  const abs = path.resolve(target)
  if (abs !== base && !abs.startsWith(base + path.sep)) {
    throw new Error(`refusing to write outside the target: ${target}`)
  }
  return abs
}

function writeManaged(target, version) {
  fs.mkdirSync(target.configRoot, { recursive: true })
  const written = []
  for (const rel of MANAGED) {
    const abs = assertWithin(target.configRoot, path.join(target.configRoot, rel))
    fs.mkdirSync(path.dirname(abs), { recursive: true })
    fs.writeFileSync(abs, expectedFor(rel, version), "utf8")
    written.push(rel)
  }
  if (target.projectRoot) {
    fs.mkdirSync(path.join(target.projectRoot, DATA_DIR), { recursive: true })
  }
  return written
}

function writeStamp(target) {
  const abs = path.join(target.configRoot, STAMP_REL)
  const stamp = {
    engine: "seo-agent",
    version: VERSION,
    scope: target.scope,
    installedAt: new Date().toISOString(),
  }
  fs.writeFileSync(abs, `${JSON.stringify(stamp, null, 2)}\n`, "utf8")
  return abs
}

function readStamp(target) {
  try {
    return JSON.parse(fs.readFileSync(path.join(target.configRoot, STAMP_REL), "utf8"))
  } catch {
    return null
  }
}

// ─── verbs ────────────────────────────────────────────────────────────────────

async function cmdInit(arg, opts) {
  await loadPayload()
  const target = resolveTarget(arg, opts)
  const written = writeManaged(target, VERSION)
  writeStamp(target)
  const shown = (rel) =>
    target.scope === "global" ? `~/.config/opencode/${rel}` : `.opencode/${rel}`
  console.log(`SEO agent setup complete (v${VERSION}) — ${target.scope}-scoped`)
  console.log(`  location:  ${target.display}`)
  console.log(`  agent:     ${shown(AGENT_REL)}`)
  console.log(`  skills:    ${SKILL_NAMES.length} — ${SKILL_NAMES.join(", ")}`)
  if (target.projectRoot) {
    console.log(`  data:      ${DATA_DIR}/ — the only folder the agent may write in`)
  } else {
    console.log(`  data:      none at global scope — each project gets its own ${DATA_DIR}/ via \`seo init\``)
  }
  console.log(`  written:   ${written.length} files`)
  console.log(`  stamp:     ${shown(STAMP_REL)} — v${VERSION}, written now`)
}

async function cmdUpdate(arg, opts) {
  await loadPayload()
  const target = resolveTarget(arg, opts)
  const stamp = readStamp(target)
  if (!stamp) {
    console.log(`No install stamp in ${target.display}. Run: seo init${opts.global ? " --global" : ""}`)
    process.exitCode = 2
    return
  }
  const written = writeManaged(target, VERSION)
  writeStamp(target)
  if (stamp.version === VERSION) {
    console.log(`already at ${VERSION} — ${written.length} files rewritten from this package (no version change)`)
  } else {
    console.log(`${stamp.version} → ${VERSION} — ${written.length} files rewritten`)
  }
}

async function cmdCheck(arg, opts) {
  await loadPayload()
  const target = resolveTarget(arg, opts)
  const stamp = readStamp(target)
  if (!stamp) {
    console.log(`NOT RUN — no install stamp in ${target.display}; this target was not installed by this engine`)
    process.exitCode = 2
    return
  }
  const problems = []
  for (const rel of MANAGED) {
    const abs = path.join(target.configRoot, rel)
    if (!fs.existsSync(abs)) {
      problems.push(`missing ${rel}`)
      continue
    }
    const expected = Buffer.from(expectedFor(rel, stamp.version), "utf8")
    const actual = fs.readFileSync(abs)
    if (!actual.equals(expected)) problems.push(`drifted ${rel}`)
  }
  if (stamp.version !== VERSION) {
    problems.push(`installed v${stamp.version}, package is v${VERSION}`)
  }
  if (problems.length) {
    console.log(`DRIFT — ${problems.length} problem(s) in ${target.display}`)
    for (const p of problems) console.log(`  ${p}`)
    process.exitCode = 1
  } else {
    console.log(
      `✓ ${target.display} is in sync with this package (v${VERSION}) — ${MANAGED.length} managed files, none drifted.`,
    )
  }
}

function cmdBuild(opts) {
  const kit = opts.kit || process.env.SEO_KIT
  if (!kit) {
    throw new Error("build needs the kit: `seo build --kit <path>` or SEO_KIT. No default path is baked in.")
  }
  const baked = bake(kit)
  const js = (v) => JSON.stringify(v)
  const skillLines = Object.entries(baked.STAMPED.SKILLS)
    .map(([name, content]) => `    ${js(name)}: ${js(content)},`)
    .join("\n")
  const out = [
    "// lib/master.mjs — the payload, baked from the kit by `seo build --kit <path>`.",
    `// Version ${VERSION}. ${baked.files.length} files: the agent and ${Object.keys(baked.STAMPED.SKILLS).length} skills.`,
    "//   STAMPED — identity and skills as strings, keyed by skill directory name.",
    "//   MODEL — empty: this agent's knowledge is its skills, not an extracted mental model.",
    "",
    "export const STAMPED = {",
    `  IDENTITY: ${js(baked.STAMPED.IDENTITY)},`,
    "  SKILLS: {",
    skillLines,
    "  },",
    "}",
    "",
    "export const MODEL = []",
    "",
  ].join("\n")
  fs.writeFileSync(path.join(ROOT, "lib", "master.mjs"), out, "utf8")
  console.log(
    `baked ${baked.files.length} files (${Object.keys(baked.STAMPED.SKILLS).length} skills), ${Math.round(baked.bytes / 1024)} KB — v${VERSION}`,
  )
}

// ─── entry ────────────────────────────────────────────────────────────────────

const [cmd, ...rest] = process.argv.slice(2)
const opts = {}
const positional = []
for (let i = 0; i < rest.length; i++) {
  if (rest[i] === "--kit") {
    opts.kit = rest[i + 1]
    i++
  } else if (rest[i] === "--global" || rest[i] === "-g") {
    opts.global = true
  } else if (rest[i] === "--help" || rest[i] === "-h") {
    opts.help = true
  } else {
    positional.push(rest[i])
  }
}

try {
  if (opts.help) {
    usage()
  } else {
    switch (cmd) {
      case "init":
        await cmdInit(positional[0], opts)
        break
      case "update":
        await cmdUpdate(positional[0], opts)
        break
      case "check":
        await cmdCheck(positional[0], opts)
        break
      case "build":
        cmdBuild(opts)
        break
      case "--version":
      case "-v": {
        const here = readStamp({ configRoot: path.resolve(process.cwd(), ".opencode") }) ||
          readStamp({ configRoot: process.cwd() }) ||
          readStamp({ configRoot: path.join(os.homedir(), ".config", "opencode") })
        console.log(VERSION)
        if (here) console.log(`installed here: v${here.version} (${here.scope}, ${here.installedAt})`)
        break
      }
      default:
        usage()
    }
  }
} catch (err) {
  console.error(`FAILED — ${cmd}: ${err.message}`)
  process.exit(2)
}
