import { readFileSync, writeFileSync, readdirSync, lstatSync, realpathSync, mkdirSync, rmSync, existsSync } from "node:fs"
import { join, normalize, relative, isAbsolute, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import path from "node:path"

const DENIED_DIRS = new Set(["node_modules", ".git", "dist", "build", "coverage"])

function policyError(message) {
  const e = new Error(message)
  e.code = "E_POLICY"
  return e
}

export function resolve(root, p) {
  if (isAbsolute(p)) throw policyError("absolute paths are not allowed: " + p)
  const norm = normalize(p)
  if (norm === ".." || norm.startsWith("../") || norm.startsWith("/")) throw policyError("path escapes the allowed root: " + p)
  const rootReal = realpathSync(root)
  const allowed = join(rootReal, "openspec")
  let cur = rootReal
  const parts = norm.split(/[\\/]/).filter(Boolean)
  for (let i = 0; i < parts.length; i++) {
    cur = join(cur, parts[i])
    let st
    try {
      st = lstatSync(cur)
    } catch {
      cur = join(cur, ...parts.slice(i + 1))
      break
    }
    if (st.isSymbolicLink()) throw policyError("symlinks are not allowed in paths: " + p)
  }
  const rfull = cur
  const rel = relative(allowed, rfull)
  if (rel.startsWith("..") || isAbsolute(rel)) throw policyError("path escapes openspec/: " + p)
  for (const part of rel.split(/[\\/]/)) {
    if (DENIED_DIRS.has(part)) throw policyError("denied directory: " + part)
  }
  return rfull
}

export function run(root, op, path, content) {
  const target = resolve(root, path)
  switch (op) {
    case "list": {
      if (!existsSync(target)) throw Object.assign(new Error("not found: " + path), { code: "E_NOT_FOUND" })
      const out = []
      for (const e of readdirSync(target, { withFileTypes: true })) out.push(e.name + (e.isDirectory() ? "/" : ""))
      return { output: out.join("\n"), path }
    }
    case "read": {
      if (!existsSync(target)) throw Object.assign(new Error("not found: " + path), { code: "E_NOT_FOUND" })
      if (lstatSync(target).isDirectory()) throw Object.assign(new Error("is a directory: " + path), { code: "E_IS_DIR" })
      return { output: readFileSync(target, "utf8"), path }
    }
    case "create": {
      if (existsSync(target)) throw Object.assign(new Error("already exists: " + path), { code: "E_EXISTS" })
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, content ?? "")
      return { output: "created " + path, path }
    }
    case "delete": {
      if (!existsSync(target)) throw Object.assign(new Error("not found: " + path), { code: "E_NOT_FOUND" })
      rmSync(target, { recursive: true, force: false })
      return { output: "deleted " + path, path }
    }
    default:
      throw Object.assign(new Error("unknown operation: " + op), { code: "E_USAGE" })
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [root, op, path, ...rest] = process.argv.slice(2)
  if (!root || !op || !path) {
    process.stdout.write(JSON.stringify({ ok: false, error: "usage: architecture-files <root> <list|read|create|delete> <path> [content]" }))
    process.exit(2)
  }
  try {
    const res = run(root, op, path, rest.join(" "))
    process.stdout.write(JSON.stringify({ ok: true, ...res }))
  } catch (e) {
    process.stdout.write(JSON.stringify({ ok: false, error: e.message, code: e.code }))
    process.exit(e.code === "E_POLICY" ? 1 : 2)
  }
}