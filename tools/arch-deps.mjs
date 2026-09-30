import { readFileSync, readdirSync, statSync, existsSync } from "node:fs"
import { join, extname, dirname, relative, resolve as presolve } from "node:path"
import { fileURLToPath } from "node:url"
import path from "node:path"

const SKIP_DIRS = new Set([
  "node_modules", ".git", "dist", "build", "coverage", "__pycache__",
  ".venv", "venv", "target", ".next", ".nuxt",
])
const MAX_FILE = 1024 * 1024
const MAX_FILES = 5000

const LANGS = {
  ".ts": "js", ".tsx": "js", ".js": "js", ".jsx": "js",
  ".mjs": "js", ".cjs": "js", ".mts": "js", ".cts": "js",
  ".py": "py", ".go": "go", ".rs": "rs",
}

function extractImports(lang, code) {
  const out = []
  const push = (mod) => {
    const m = (mod || "").trim()
    if (m && !out.some((x) => x.module === m)) out.push({ module: m })
  }
  if (lang === "js") {
    const re = /(?:import\s+(?:[\w$*{},\s]+?\s+from\s+)?|import\s*\(\s*|require\s*\(\s*|export\s+(?:type\s+)?(?:[\w$*{},\s]+?\s+from\s+))['"]([^'"]+)['"]/g
    let m
    while ((m = re.exec(code))) push(m[1])
  } else if (lang === "py") {
    const re1 = /^\s*import\s+([\w.]+)/gm
    const re2 = /^\s*from\s+([\w.]+)\s+import/gm
    let m
    while ((m = re1.exec(code))) push(m[1])
    while ((m = re2.exec(code))) push(m[1])
  } else if (lang === "go") {
    const re1 = /^\s*import\s+(?:\w+\s+)?"([^"]+)"/gm
    const re2 = /^\s*import\s*\(([\s\S]*?)\)/gm
    let m
    while ((m = re1.exec(code))) push(m[1])
    while ((m = re2.exec(code))) {
      const re3 = /^\s*"([^"]+)"/gm
      let n
      while ((n = re3.exec(m[1]))) push(n[1])
    }
  } else if (lang === "rs") {
    const re = /^\s*(?:pub\s+)?use\s+(.+?);/gm
    let m
    while ((m = re.exec(code))) {
      let line = m[1].trim()
      line = line.replace(/\s+as\s+\w+$/, "")
      const cut = line.search(/[{]|::\*$/)
      if (cut !== -1) line = line.slice(0, cut)
      push(line.trim())
    }
  }
  return out
}

function tryFile(p) {
  return existsSync(p) && statSync(p).isFile() ? p : null
}

function goModulePrefix(root) {
  try {
    const gomod = readFileSync(join(root, "go.mod"), "utf8")
    const m = /^\s*module\s+(\S+)/m.exec(gomod)
    return m ? m[1] : null
  } catch {
    return null
  }
}

function resolveLocal(fileDir, root, mod, lang) {
  let m = mod
  if (lang === "py" && m.startsWith(".") && !m.startsWith("./") && !m.startsWith("../")) {
    m = "./" + m.slice(1)
  }
  if (m.startsWith("./") || m.startsWith("../")) {
    const base = presolve(fileDir, m)
    const exts =
      lang === "js" ? [".ts", ".tsx", ".js", ".jsx", ".mts", ".cts", ".mjs", ".cjs"]
      : lang === "py" ? [".py"]
      : lang === "go" ? [".go"]
      : [".rs"]
    for (const e of exts) {
      const p = tryFile(base + e)
      if (p) return p
    }
    if (lang === "js") {
      for (const e of [".ts", ".tsx", ".js", ".jsx", ".mts", ".cts", ".mjs"]) {
        const p = tryFile(presolve(base, "index" + e))
        if (p) return p
      }
    }
    if (lang === "py") {
      const p = tryFile(presolve(base, "__init__.py"))
      if (p) return p
    }
    if (lang === "go") {
      const p = tryFile(presolve(base, "mod.go"))
      if (p) return p
    }
    return null
  }
  if (lang === "py") {
    const rel = m.split(".")
    const base = presolve(root, ...rel)
    const p = tryFile(base + ".py")
    if (p) return p
    return tryFile(presolve(base, "__init__.py"))
  }
  if (lang === "go") {
    const prefix = goModulePrefix(root)
    let rel = m
    if (prefix && m === prefix) rel = "."
    else if (prefix && m.startsWith(prefix + "/")) rel = m.slice(prefix.length + 1)
    if (rel !== m) {
      const base = presolve(root, rel)
      for (const e of ["", ".go", "/mod.go"]) {
        const p = tryFile(base + e)
        if (p) return p
      }
      try {
        if (statSync(base).isDirectory()) {
          for (const f of readdirSync(base)) {
            if (f.endsWith(".go")) {
              const p = join(base, f)
              if (statSync(p).isFile()) return p
            }
          }
        }
      } catch {}
      const last = rel.split("/").pop()
      const p = tryFile(presolve(root, rel, last + ".go"))
      if (p) return p
    }
  }
  if (lang === "rs" && mod.startsWith("crate::")) {
    const rel = mod.slice(7).replace(/::/g, "/")
    const p = tryFile(presolve(root, "src", rel + ".rs"))
    if (p) return p
    return tryFile(presolve(root, "src", rel, "mod.rs"))
  }
  if (lang === "rs" && (mod.startsWith("self::") || mod.startsWith("super::"))) {
    const base = mod.startsWith("self::") ? fileDir : dirname(dirname(fileDir))
    const rel = mod.slice(mod.indexOf("::") + 2).replace(/::/g, "/")
    const p = tryFile(presolve(base, rel + ".rs"))
    if (p) return p
    return tryFile(presolve(base, rel, "mod.rs"))
  }
  return null
}

function walkFiles(root, out = [], count = { n: 0 }) {
  if (count.n > MAX_FILES) return out
  let entries
  try {
    entries = readdirSync(root, { withFileTypes: true })
  } catch {
    return out
  }
  for (const e of entries) {
    if (count.n > MAX_FILES) return out
    if (SKIP_DIRS.has(e.name)) continue
    const full = join(root, e.name)
    if (e.isDirectory()) {
      walkFiles(full, out, count)
    } else if (e.isFile() && LANGS[extname(e.name)] && statSync(full).size <= MAX_FILE) {
      out.push(full)
      count.n++
    }
  }
  return out
}

function analyzeFile(root, file) {
  const lang = LANGS[extname(file)]
  const code = readFileSync(file, "utf8")
  const fileDir = dirname(file)
  return extractImports(lang, code).map(({ module }) => {
    const resolved = resolveLocal(fileDir, root, module, lang)
    return { module, resolved }
  })
}

export function deps({ root, file, op }) {
  if (!root || !existsSync(root)) return { ok: false, error: "root not found: " + root }
  if (!file || !existsSync(file)) return { ok: false, error: "file not found: " + file }
  const lang = LANGS[extname(file)]
  if (!lang) return { ok: false, error: "unsupported language: " + extname(file) }

  if (op === "imports") {
    const imports = analyzeFile(root, file)
    return { ok: true, op, file: relative(root, file), imports }
  }

  if (op === "importers") {
    const target = presolve(file)
    const importers = []
    for (const f of walkFiles(root)) {
      if (f === target) continue
      for (const imp of analyzeFile(root, f)) {
        if (imp.resolved === target) {
          importers.push({ file: relative(root, f), via: imp.module })
          break
        }
      }
    }
    return { ok: true, op, file: relative(root, file), importers }
  }

  return { ok: false, error: "unknown operation: " + op }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2]
  if (!arg) {
    process.stdout.write(JSON.stringify({ ok: false, error: "usage: architecture-deps <json args>" }))
    process.exit(2)
  }
  try {
    const res = deps(JSON.parse(arg))
    process.stdout.write(JSON.stringify(res))
    process.exit(res.ok ? 0 : 1)
  } catch (e) {
    process.stdout.write(JSON.stringify({ ok: false, error: e.message }))
    process.exit(2)
  }
}
