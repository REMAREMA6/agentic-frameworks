import { spawnSync } from "node:child_process"
import { existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const NUL = /\x00/

const SHIM_PATH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "arch-roshim.so")

const DENIED = new Set([
  "python", "python3", "node", "nodejs", "bun", "deno",
  "bash", "sh", "zsh", "perl", "ruby", "php", "java",
  "docker", "podman", "npm", "npx", "yarn", "pnpm",
  "curl", "wget", "ssh", "scp", "openssl",
  "mkfs", "dd", "shred", "tee", "touch", "mkdir", "cp", "mv", "rm",
  "chmod", "chown", "ln", "sed", "awk",
  "env", "export", "alias", "source", "eval", "printf", "echo",
  "vi", "vim", "nano", "sudoedit",
])

const ALLOWED = {
  git: {
    desc: "read-only repository inspection",
    denyFlags: ["-c", "--exec-path", "--git-dir", "-C", "--output", "--prefix"],
    denySubcommands: [
      "checkout", "reset", "clean", "commit", "merge", "rebase", "stash",
      "push", "pull", "fetch", "switch", "restore", "add", "rm", "mv",
      "init", "clone", "config",
      "apply", "checkout-index", "update-ref", "cherry-pick", "revert",
      "am", "fast-import", "format-patch", "bundle", "notes", "replace",
      "symbolic-ref",
    ],
    subcommands: {
      status: {},
      log: {},
      show: {},
      diff: {},
      blame: {},
      grep: {},
      "rev-parse": {},
      branch: {
        noPositionals: { unless: ["-l", "--list"] },
        denyFlags: ["-d", "-D", "-m", "-M", "-f", "--force", "--delete", "--move"],
      },
      tag: {
        noPositionals: { unless: ["-l", "--list"] },
        denyFlags: ["-d", "-a", "-m", "-f", "--force", "--delete"],
      },
      "ls-files": {},
      "ls-tree": {},
      archive: { denyFlags: ["-o", "--output", "--prefix"] },
      remote: { subcommands: {} },
      worktree: { subcommands: { list: {} } },
    },
  },
  rg: { denyFlags: ["--replace", "-r", "--files-with-matches-and-replace"] },
  grep: { denyFlags: ["--replace"] },
  find: { denyFlags: ["-exec", "-execdir", "-ok", "-delete"] },
  "ast-grep": {
    denyFlags: ["--rewrite", "-U", "-W", "-i", "--update-all", "--update"],
  },
  "tree-sitter": {
    subcommands: { parse: {}, query: {}, highlight: {} },
    denySubcommands: ["generate", "test"],
  },
  tsc: {
    mustHaveFlags: ["--noEmit"],
    denyFlags: [
      "--outDir", "--outFile", "--declaration", "--declarationDir",
      "--declarationMap", "--sourceMap", "--incremental",
      "--emitDeclarationOnly", "--noEmitOnError",
    ],
  },
  eslint: { denyFlags: ["--fix", "--fix-dry-run", "-o", "--output-file"] },
  pyright: {},
  mypy: { denyFlags: ["--cache-dir"], appendFlags: ["--cache-dir=/dev/null"] },
  ruff: { denyFlags: ["--fix", "-i"], appendFlags: ["--no-cache"] },
  ctags: { denyFlags: ["-o", "-f", "-e", "-a", "--append", "--output"] },
  head: {},
  tail: {},
  wc: {},
  cat: {},
  pwd: {},
  diff: {},
  file: {},
  du: {},
  lsof: {},
  go: {
    subcommands: { vet: {}, list: {}, test: {}, doc: {} },
    denySubcommands: ["build", "run", "mod", "get", "install", "tidy"],
  },
  cargo: {
    subcommands: { metadata: {}, tree: {} },
    denySubcommands: ["build", "run", "test", "install", "update", "add", "remove"],
  },
  openspec: {
    denySubcommands: [
      "config", "store", "feedback", "completion", "view", "init",
      "update", "workset",
    ],
    subcommands: {
      status: {},
      list: {},
      show: {},
      validate: {},
      doctor: {},
      context: {},
      instructions: {},
      schemas: {},
      schema: {},
      templates: {},
      archive: {},
      new: { subcommands: { change: {} } },
      change: { subcommands: { show: {}, list: {}, validate: {} } },
      spec: { subcommands: { show: {}, list: {}, validate: {} } },
    },
  },
}

function policyError(message) {
  const e = new Error(message)
  e.code = "E_POLICY"
  return e
}

export function check(tool, args) {
  if (!tool || typeof tool !== "string") throw policyError("tool must be a single command name")
  if (!/^[a-zA-Z0-9._-]+$/.test(tool)) throw policyError("invalid command name: " + tool)
  for (const a of args) {
    if (NUL.test(a)) throw policyError("NUL bytes are not allowed in arguments")
  }
  if (DENIED.has(tool)) throw policyError("command not permitted: " + tool)
  const rule = ALLOWED[tool]
  if (!rule) throw policyError("command not in allowlist: " + tool)

  const first = args.find((a) => !a.startsWith("-"))
  if (first && rule.denySubcommands && rule.denySubcommands.includes(first)) {
    throw policyError("subcommand not permitted: " + tool + " " + first)
  }

  const deniedFlags = new Set(rule.denyFlags || [])
  const appendFlags = [...(rule.appendFlags || [])]
  const requiredFlags = new Set(rule.mustHaveFlags || [])
  const positionalsSeen = []
  let node = rule
  let rest = args

  for (;;) {
    for (const a of rest) {
      if (a.startsWith("-")) {
        const name = a.split("=")[0]
        if (deniedFlags.has(name)) throw policyError("flag not permitted: " + name)
      } else {
        positionalsSeen.push(a)
      }
    }
    if (node.noPositionals && positionalsSeen.length > 0) {
      const except =
        node.noPositionals && typeof node.noPositionals === "object"
          ? node.noPositionals.unless
          : null
      const allowed =
        except && args.some((a) => except.includes(a.split("=")[0]))
      if (!allowed) {
        throw policyError("positional arguments not permitted: " + positionalsSeen[0])
      }
    }
    if (node.subcommands) {
      const pos = positionalsSeen[0]
      if (pos) {
        const sub = node.subcommands[pos]
        if (!sub) throw policyError("subcommand not permitted: " + pos)
        for (const f of sub.denyFlags || []) deniedFlags.add(f)
        if (sub.appendFlags) appendFlags.push(...sub.appendFlags)
        for (const f of sub.mustHaveFlags || []) requiredFlags.add(f)
        const idx = rest.indexOf(pos)
        rest = rest.slice(idx + 1)
        positionalsSeen.length = 0
        node = sub
        continue
      }
    }
    break
  }

  for (const f of requiredFlags) {
    if (!args.includes(f)) throw policyError("required flag missing: " + f)
  }
  return appendFlags
}

export function run(tool, args, cwd) {
  const appendFlags = check(tool, args)
  if (!existsSync(SHIM_PATH)) {
    throw policyError("sandbox shim not built at " + SHIM_PATH + " — refusing to run unsandboxed")
  }
  const writeDir = cwd ? path.resolve(cwd, "openspec") : ""
  const extraEnv =
    tool === "tree-sitter" && writeDir
      ? { XDG_CACHE_HOME: path.join(writeDir, ".ts-cache") }
      : {}
  const res = spawnSync(tool, [...args, ...appendFlags], {
    encoding: "utf8",
    timeout: 60000,
    cwd: cwd || undefined,
    env: { ...process.env, LD_PRELOAD: SHIM_PATH, ARCH_SANDBOX_WRITE: writeDir, ...extraEnv },
  })
  if (res.error) {
    return { ok: false, error: String(res.error), exitCode: res.status ?? 1, stdout: "", stderr: "" }
  }
  return { ok: res.status === undefined || res.status === 0, exitCode: res.status, stdout: res.stdout || "", stderr: res.stderr || "" }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [tool, ...rest] = process.argv.slice(2)
  if (!tool) {
    process.stdout.write(JSON.stringify({ ok: false, error: "usage: architecture-bash <tool> [args...]" }))
    process.exit(2)
  }
  try {
    const res = run(tool, rest, process.env.ARCH_CWD || undefined)
    process.stdout.write(JSON.stringify(res))
    process.exit(res.ok ? 0 : 1)
  } catch (e) {
    process.stdout.write(JSON.stringify({ ok: false, error: e.message, code: e.code }))
    process.exit(e.code === "E_POLICY" ? 1 : 2)
  }
}
