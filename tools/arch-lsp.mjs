import { spawn } from "node:child_process"
import { readFileSync, existsSync } from "node:fs"
import { extname, join } from "node:path"
import { pathToFileURL, fileURLToPath } from "node:url"
import path from "node:path"

const SERVERS = [
  {
    name: "typescript-language-server",
    exts: [".ts", ".tsx", ".js", ".jsx", ".mts", ".cts"],
    bin: "typescript-language-server",
    args: ["--stdio"],
  },
  {
    name: "pyright-langserver",
    exts: [".py"],
    bin: "pyright-langserver",
    args: ["--stdio"],
  },
  {
    name: "gopls",
    exts: [".go"],
    bin: "gopls",
    args: ["serve"],
  },
  {
    name: "rust-analyzer",
    exts: [".rs"],
    bin: "rust-analyzer",
    args: [],
  },
]

const LANGUAGE_IDS = {
  ".ts": "typescript", ".tsx": "typescriptreact", ".mts": "typescript",
  ".cts": "typescript", ".js": "javascript", ".jsx": "javascriptreact",
  ".py": "python", ".go": "go", ".rs": "rust",
}

function binOnPath(bin) {
  for (const dir of (process.env.PATH || "").split(":")) {
    const p = join(dir, bin)
    if (existsSync(p)) return p
  }
  return null
}

function initOptionsFor() {
  return undefined
}

function pickServer(file) {
  const ext = extname(file).toLowerCase()
  for (const s of SERVERS) {
    if (s.exts.includes(ext)) return s
  }
  return null
}

function encode(msg) {
  const body = JSON.stringify(msg)
  return `Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`
}

function createClient(proc) {
  let buffer = Buffer.alloc(0)
  const waiters = []
  const notifications = []
  const pending = new Map()
  let nextId = 1
  proc.stdout.on("data", (chunk) => {
    buffer = Buffer.concat([buffer, chunk])
    for (;;) {
      const headerEnd = buffer.indexOf("\r\n\r\n")
      if (headerEnd === -1) return
      const m = /Content-Length: (\d+)/i.exec(buffer.slice(0, headerEnd).toString())
      if (!m) {
        buffer = buffer.slice(headerEnd + 4)
        continue
      }
      const len = parseInt(m[1], 10)
      if (buffer.length < headerEnd + 4 + len) return
      const body = buffer.slice(headerEnd + 4, headerEnd + 4 + len).toString()
      buffer = buffer.slice(headerEnd + 4 + len)
      let msg
      try {
        msg = JSON.parse(body)
      } catch {
        continue
      }
      if (msg.id !== undefined && msg.id !== null) {
        const w = pending.get(msg.id)
        if (w) {
          pending.delete(msg.id)
          w(msg)
        }
      } else {
        if (process.env.ARCH_LSP_DEBUG) process.stderr.write("LSP-DEBUG notif: " + JSON.stringify(msg).slice(0, 400) + "\n")
        notifications.push(msg)
        for (let i = waiters.length - 1; i >= 0; i--) {
          const w = waiters[i]
          if (w.filter(msg)) {
            waiters.splice(i, 1)
            w.resolve(msg)
          }
        }
      }
    }
  })
  return {
    request(method, params) {
      const id = nextId++
      return new Promise((resolve) => {
        pending.set(id, resolve)
        proc.stdin.write(encode({ jsonrpc: "2.0", id, method, params }))
      })
    },
    notify(method, params) {
      proc.stdin.write(encode({ jsonrpc: "2.0", method, params }))
    },
    waitFor(filter, timeoutMs) {
      const idx = notifications.findIndex((n) => !filter || filter(n))
      if (idx !== -1) {
        return Promise.resolve(notifications.splice(idx, 1)[0])
      }
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(undefined), timeoutMs)
        waiters.push({
          filter: (msg) => !filter || filter(msg),
          resolve: (msg) => {
            clearTimeout(timer)
            resolve(msg)
          },
        })
      })
    },
  }
}

function withTimeout(p, ms) {
  return Promise.race([
    p,
    new Promise((resolve) => setTimeout(() => resolve(undefined), ms)),
  ])
}

function normalizeLocations(result) {
  if (!result) return []
  const items = Array.isArray(result) ? result : [result]
  const out = []
  for (const it of items) {
    if (it.targetUri) {
      out.push({ file: fileURLToPath(it.targetUri), line: it.targetRange.start.line, character: it.targetRange.start.character })
    } else if (it.uri) {
      out.push({ file: fileURLToPath(it.uri), line: it.range.start.line, character: it.range.start.character })
    }
  }
  return out
}

function flattenSymbols(result, depth, out) {
  for (const s of result || []) {
    const kind = s.kind ?? s.kindName ?? "?"
    out.push({ name: s.name, kind, line: s.range?.start?.line ?? s.location?.range?.start?.line ?? 0, depth })
    if (s.children) flattenSymbols(s.children, depth + 1, out)
  }
  return out
}

export async function runLsp({ workspace, file, op, line, column }) {
  const server = pickServer(file)
  if (!server) return { ok: false, error: "no language server configured for " + extname(file) }
  const bin = binOnPath(server.bin)
  if (!bin) return { ok: false, error: server.name + " not installed (looked in PATH)" }
  if (!existsSync(file)) return { ok: false, error: "file not found: " + file }

  const text = readFileSync(file, "utf8")
  const proc = spawn(bin, server.args, { cwd: workspace, stdio: ["pipe", "pipe", "pipe"] })
  let stderr = ""
  proc.stderr.on("data", (d) => { stderr += d })

  try {
    const c = createClient(proc)
    const init = await withTimeout(
      c.request("initialize", {
        processId: null,
        rootUri: pathToFileURL(workspace).href,
        capabilities: {
          textDocument: {
            publishDiagnostics: { relatedInformation: true },
            definition: { dynamicRegistration: true, linkSupport: true },
            references: { dynamicRegistration: true },
            documentSymbol: {
              dynamicRegistration: true,
              hierarchicalDocumentSymbolSupport: true,
            },
          },
          window: { workDoneProgress: true },
        },
        initializationOptions: initOptionsFor(server),
      }),
      20000,
    )
    if (!init) return { ok: false, error: "server did not answer initialize: " + tail(stderr) }
    if (init.error) return { ok: false, error: "initialize failed: " + (init.error.message || JSON.stringify(init.error)) }
    c.notify("initialized", {})

    const uri = pathToFileURL(file).href
    c.notify("textDocument/didOpen", {
      textDocument: { uri, languageId: LANGUAGE_IDS[extname(file)] || "plaintext", version: 1, text },
    })

    {
      const depsMod = await import("./arch-deps.mjs")
      const depRes = depsMod.deps({ root: workspace, file, op: "imports" })
      for (const d of depRes.imports || []) {
        if (!d.resolved) continue
        if (!existsSync(d.resolved)) continue
        c.notify("textDocument/didOpen", {
          textDocument: {
            uri: pathToFileURL(d.resolved).href,
            languageId: LANGUAGE_IDS[extname(d.resolved)] || "plaintext",
            version: 1,
            text: readFileSync(d.resolved, "utf8"),
          },
        })
      }
    }

    const position = { line: line ?? 0, character: column ?? 0 }
    const respond = (r) => {
      if (!r) return { ok: false, error: op + " request timed out" }
      if (r.error) return { ok: false, error: op + " failed: " + (r.error.message || JSON.stringify(r.error)) }
      return null
    }
    switch (op) {
      case "definition": {
        const r = await withTimeout(
          c.request("textDocument/definition", { textDocument: { uri }, position }),
          20000,
        )
        const err = respond(r)
        if (err) return err
        if (process.env.ARCH_LSP_RAW) process.stderr.write("LSP-RAW definition: " + JSON.stringify(r) + "\n")
        return { ok: true, locations: normalizeLocations(r.result) }
      }
      case "references": {
        if (server.name === "pyright-langserver") {
          return {
            ok: false,
            error:
              "references unsupported for Python: pyright-langserver never completes find-all-references in this setup (its source-graph handler hangs). Use rg/grep instead, e.g. rg -n \"name\" --glob \"*.py\".",
          }
        }
        const r = await withTimeout(
          c.request("textDocument/references", {
            textDocument: { uri },
            position,
            context: { includeDeclaration: true },
          }),
          process.env.ARCH_LSP_REF_TIMEOUT ? Number(process.env.ARCH_LSP_REF_TIMEOUT) : 20000,
        )
        const err = respond(r)
        if (err) return err
        return { ok: true, locations: normalizeLocations(r.result) }
      }
      case "symbols": {
        const r = await withTimeout(
          c.request("textDocument/documentSymbol", { textDocument: { uri } }),
          20000,
        )
        const err = respond(r)
        if (err) return err
        return { ok: true, symbols: flattenSymbols(r.result, 0, []) }
      }
      case "diagnostics": {
        const msg = await c.waitFor(
          (m) => m.method === "textDocument/publishDiagnostics" && m.params?.uri === uri,
          25000,
        )
        if (!msg) return { ok: false, error: "no diagnostics received (timeout): " + tail(stderr) }
        return { ok: true, diagnostics: msg.params.diagnostics }
      }
      default:
        return { ok: false, error: "unknown operation: " + op }
    }
  } catch (e) {
    return { ok: false, error: String(e?.message || e) }
  } finally {
    try {
      proc.stdin.end()
    } catch {}
    proc.kill()
  }
}

function tail(s, n = 300) {
  return s ? s.slice(-n).trim() : "no server output"
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2]
  if (!arg) {
    process.stdout.write(JSON.stringify({ ok: false, error: "usage: architecture-lsp <json args>" }))
    process.exit(2)
  }
  try {
    const res = await runLsp(JSON.parse(arg))
    process.stdout.write(JSON.stringify(res))
    process.exit(res.ok ? 0 : 1)
  } catch (e) {
    process.stdout.write(JSON.stringify({ ok: false, error: e.message }))
    process.exit(2)
  }
}
