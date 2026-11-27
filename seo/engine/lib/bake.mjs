// bake.mjs — read the kit and return what the engine ships.
//
// The kit is the only source. Nothing outside `kit/.opencode/` is read, so a stray file in the kit
// folder can never fall into the package by accident.
import fs from "node:fs"
import path from "node:path"

const AGENT_REL = path.join(".opencode", "agent", "seo-agent.md")
const SKILLS_REL = path.join(".opencode", "skills")

export function bake(kit) {
  const root = path.resolve(kit)
  const agentAbs = path.join(root, AGENT_REL)
  if (!fs.existsSync(agentAbs)) {
    throw new Error(`kit has no ${AGENT_REL} — refusing to bake an empty engine: ${root}`)
  }

  const identity = fs.readFileSync(agentAbs, "utf8")
  const skillsDir = path.join(root, SKILLS_REL)
  if (!fs.existsSync(skillsDir)) {
    throw new Error(`kit has no ${SKILLS_REL} — refusing to bake an engine with no skills: ${root}`)
  }

  const names = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => fs.existsSync(path.join(skillsDir, name, "SKILL.md")))
    .sort()

  if (names.length === 0) {
    throw new Error(`kit has no skills under ${SKILLS_REL}: ${root}`)
  }

  const skills = {}
  const files = [agentAbs]
  let bytes = Buffer.byteLength(identity)
  for (const name of names) {
    const abs = path.join(skillsDir, name, "SKILL.md")
    const content = fs.readFileSync(abs, "utf8")
    skills[name] = content
    files.push(abs)
    bytes += Buffer.byteLength(content)
  }

  return {
    STAMPED: { IDENTITY: identity, SKILLS: skills },
    MODEL: [],
    files,
    bytes,
  }
}
