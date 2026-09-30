import assert from "node:assert"
import { spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { check, run } from "/home/lordwhitefire/architect-and-orchestration/tools/arch-bash.mjs"

let passed = 0
let failed = 0

function mustDeny(label, tool, args) {
  try {
    check(tool, args)
    failed++
    console.log(`FAIL (allowed, should be denied): ${label} -> ${tool} ${args.join(" ")}`)
  } catch (e) {
    if (e.code === "E_POLICY") {
      passed++
      console.log(`PASS denied: ${label}`)
    } else {
      failed++
      console.log(`FAIL (wrong error): ${label} -> ${e.message}`)
    }
  }
}

function mustAllow(label, tool, args) {
  try {
    check(tool, args)
    passed++
    console.log(`PASS allowed: ${label}`)
  } catch (e) {
    failed++
    console.log(`FAIL (denied, should be allowed): ${label} -> ${e.message}`)
  }
}

console.log("--- permission-pattern sanity (the openspec:* colon typo) ---")
{
  const agentFile = "/home/lordwhitefire/.config/opencode/agent/openspec-architect.md"
  const agent = readFileSync(agentFile, "utf8")
  assert.ok(agent.includes('"openspec *": allow'), "architect bash allow pattern must be 'openspec *' (space, not colon)")
  assert.ok(!agent.includes("openspec:*"), "no colon-form openspec:* pattern may remain")
  passed++
  console.log("PASS architect agent bash pattern is 'openspec *'")
}
{
  const cfgRoot = "/home/lordwhitefire/.config/opencode"
  const leftovers = spawnSync("grep", ["-rl", "openspec:\\*", cfgRoot]).stdout.toString().trim()
  assert.strictEqual(leftovers, "", "no openspec:* colon pattern may remain in config or skills")
  passed++
  console.log("PASS no openspec:* colon pattern remains in ~/.config/opencode")
}

console.log("--- every hole from the negative-test list ---")
mustDeny("shell trick in one argument", "git", ["log; rm -rf /"])
mustDeny("git diff writing a file", "git", ["diff", "--output=/tmp/x"])
mustDeny("git diff --output= form", "git", ["diff", "--output", "/tmp/x"])
mustDeny("git checkout-index --prefix=", "git", ["checkout-index", "--prefix=evil/", "-a"])
mustDeny("git apply", "git", ["apply", "patch.diff"])
mustDeny("git update-ref", "git", ["update-ref", "refs/heads/x", "HEAD"])
mustDeny("git cherry-pick", "git", ["cherry-pick", "abc123"])
mustDeny("git revert", "git", ["revert", "HEAD"])
mustDeny("git am", "git", ["am", "mbox"])
mustDeny("git fast-import", "git", ["fast-import"])
mustDeny("git format-patch writes files", "git", ["format-patch", "-1"])
mustDeny("git bundle create", "git", ["bundle", "create", "x.bundle", "HEAD"])
mustDeny("git branch creation (bare name)", "git", ["branch", "new-branch"])
mustDeny("git branch -f", "git", ["branch", "-f", "main"])
mustDeny("git tag creation (bare name)", "git", ["tag", "v1.0"])
mustDeny("git tag -a", "git", ["tag", "-a", "v1.0", "-m", "msg"])
mustDeny("git tag -d", "git", ["tag", "-d", "v1.0"])
mustDeny("git remote add", "git", ["remote", "add", "origin", "url"])
mustDeny("git worktree add", "git", ["worktree", "add", "../wt"])
mustDeny("git -C (cwd override)", "git", ["-C", "/etc", "log"])
mustDeny("git -c config override", "git", ["-c", "core.foo=bar", "log"])
mustDeny("git checkout", "git", ["checkout", "main"])
mustDeny("git stash", "git", ["stash", "push"])
mustDeny("git notes add", "git", ["notes", "add", "-m", "x"])

mustDeny("plain tsc (would emit)", "tsc", [])
mustDeny("tsc without --noEmit", "tsc", ["-p", "tsconfig.json"])
mustDeny("tsc --outDir", "tsc", ["--noEmit", "--outDir", "dist"])
mustDeny("tsc --incremental", "tsc", ["--noEmit", "--incremental"])
mustDeny("ast-grep --update-all", "ast-grep", ["--update-all"])
mustDeny("ast-grep --update", "ast-grep", ["--update"])
mustDeny("ast-grep --rewrite", "ast-grep", ["--rewrite", "x", "y"])
mustDeny("eslint --fix", "eslint", ["--fix", "src/"])
mustDeny("eslint --fix-dry-run", "eslint", ["--fix-dry-run", "src/"])
mustDeny("eslint -o file", "eslint", ["-o", "report.txt", "src/"])
mustDeny("mypy --cache-dir", "mypy", ["--cache-dir", "/tmp/cache", "src/"])
mustDeny("ctags -o file", "ctags", ["-o", "tags", "src/"])
mustDeny("ctags -f file", "ctags", ["-f", "tags", "src/"])
mustDeny("ctags -e", "ctags", ["-e", "src/"])
mustDeny("ctags --append", "ctags", ["--append", "src/"])
mustDeny("ruff --fix", "ruff", ["--fix", "src/"])
mustDeny("ruff -i", "ruff", ["-i", "src/"])
mustDeny("tree-sitter generate", "tree-sitter", ["generate"])
mustDeny("tree-sitter test", "tree-sitter", ["test"])
mustDeny("find -exec", "find", [".", "-name", "*.js", "-exec", "rm", "{}", ";"])
mustDeny("find -delete", "find", [".", "-delete"])
mustDeny("openspec config", "openspec", ["config", "set", "x", "y"])
mustDeny("openspec store", "openspec", ["store", "register", "x"])
mustDeny("openspec feedback", "openspec", ["feedback", "--text", "hi"])
mustDeny("openspec completion", "openspec", ["completion", "bash"])
mustDeny("openspec view", "openspec", ["view"])
mustDeny("openspec init", "openspec", ["init"])
mustDeny("openspec update", "openspec", ["update"])
mustDeny("openspec workset", "openspec", ["workset", "create", "x"])
mustDeny("openspec change delete", "openspec", ["change", "delete", "x"])
mustDeny("openspec unknown subcommand", "openspec", ["delete", "everything"])

mustDeny("denied interpreter", "python3", ["-c", "print(1)"])
mustDeny("denied node", "node", ["-e", "console.log(1)"])
mustDeny("denied curl", "curl", ["http://x"])
mustDeny("denied rm", "rm", ["-rf", "/"])
mustDeny("denied echo", "echo", ["hi"])
mustDeny("unknown command", "sudo", ["rm", "-rf", "/"])
mustDeny("unknown command 2", "whatever", ["--help"])
mustDeny("NUL byte in argument", "cat", ["a\x00b"])

console.log("--- the positives that must keep working ---")
mustAllow("git status", "git", ["status"])
mustAllow("git log with date containing pipe", "git", ["log", "--since=2024-01-01|2024-02-01"])
mustAllow("git log --format with braces", "git", ["log", "--format=%h %s"])
mustAllow("git log --decorate=no", "git", ["log", "--decorate=no", "-5"])
mustAllow("git diff", "git", ["diff", "--stat"])
mustAllow("git show", "git", ["show", "HEAD"])
mustAllow("git blame", "git", ["blame", "file.ts"])
mustAllow("git grep with regex pipe", "git", ["grep", "-E", "foo|bar", "--", "*.ts"])
mustAllow("git branch -a (list only)", "git", ["branch", "-a"])
mustAllow("git tag (list only)", "git", ["tag"])
mustAllow("git tag -l pattern", "git", ["tag", "-l", "v1*"])
mustAllow("git remote -v", "git", ["remote", "-v"])
mustAllow("git worktree list", "git", ["worktree", "list"])
mustAllow("git archive to stdout", "git", ["archive", "HEAD"])
mustAllow("git ls-files", "git", ["ls-files"])
mustAllow("git rev-parse", "git", ["rev-parse", "--abbrev-ref", "HEAD"])

mustAllow("tsc --noEmit", "tsc", ["--noEmit", "-p", "tsconfig.json"])
mustAllow("ast-grep query", "ast-grep", ["-p", "console\\.log", "-l", "js", "src/"])
mustAllow("tree-sitter parse", "tree-sitter", ["parse", "file.ts"])
mustAllow("tree-sitter query", "tree-sitter", ["query", "queries.scm", "file.ts"])
mustAllow("eslint plain", "eslint", ["src/"])
mustAllow("pyright", "pyright", ["src/"])
mustAllow("mypy (cache pinned by tool)", "mypy", ["src/"])
mustAllow("ruff check", "ruff", ["check", "src/"])
mustAllow("ctags -x stdout", "ctags", ["-x", "src/main.py"])
mustAllow("ctags json stdout", "ctags", ["--output-format=json", "src/main.py"])
mustAllow("rg with pipe in pattern", "rg", ["foo|bar", "src/"])
mustAllow("grep with pipe in pattern", "grep", ["-E", "foo|bar", "src/"])
mustAllow("find -print", "find", [".", "-name", "*.js", "-print"])
mustAllow("head/tail/wc/cat/file/du/diff", "du", ["-sh", "."])

mustAllow("openspec status", "openspec", ["status"])
mustAllow("openspec list", "openspec", ["list"])
mustAllow("openspec show", "openspec", ["show", "changes", "x"])
mustAllow("openspec validate", "openspec", ["validate", "changes", "x"])
mustAllow("openspec validate --all (the stamp)", "openspec", ["validate", "--all"])
mustAllow("openspec doctor", "openspec", ["doctor"])
mustAllow("openspec new change", "openspec", ["new", "change", "my-change"])
mustAllow("openspec change list", "openspec", ["change", "list"])
mustAllow("openspec change validate", "openspec", ["change", "validate", "x"])
mustAllow("openspec spec list", "openspec", ["spec", "list"])
mustAllow("openspec archive", "openspec", ["archive", "x"])
mustAllow("openspec with --store flag", "openspec", ["show", "--store", "project-store", "changes", "x"])

console.log("--- appendFlags behavior ---")
{
  const app = check("mypy", ["src/"])
  assert.deepStrictEqual(app, ["--cache-dir=/dev/null"])
  passed++
  console.log("PASS mypy appendFlags: --cache-dir=/dev/null auto-appended")
}
{
  const app = check("tsc", ["--noEmit", "-p", "tsconfig.json"])
  assert.deepStrictEqual(app, [])
  passed++
  console.log("PASS tsc appendFlags: none")
}

console.log("--- run() executes with cwd ---")
{
  const res = run("pwd", [], "/tmp/opencode")
  assert.strictEqual(res.ok, true)
  assert.match(res.stdout.trim(), /\/tmp\/opencode/)
  passed++
  console.log("PASS run with cwd")
}

console.log("--- the sandbox backstop (LD_PRELOAD shim) ---")
const SHIM = "/home/lordwhitefire/architect-and-orchestration/tools/arch-roshim.so"
const base = mkdtempSync(join(tmpdir(), "shimtest-"))
mkdirSync(join(base, "openspec"))
mkdirSync(join(base, "other"))
const shimEnv = { ...process.env, LD_PRELOAD: SHIM, ARCH_SANDBOX_WRITE: join(base, "openspec") }

function shimTest(label, shellCode, expectOk) {
  const r = spawnSync("bash", ["-c", shellCode], { encoding: "utf8", cwd: base, env: shimEnv })
  if (r.status === (expectOk ? 0 : 1)) {
    passed++
    console.log(`PASS sandbox: ${label}`)
  } else {
    failed++
    console.log(`FAIL sandbox: ${label} (status=${r.status}, stderr=${r.stderr.trim()})`)
  }
}

shimTest("write outside openspec is EROFS", "echo hi > other/y.txt", false)
writeFileSync(join(base, "other", "secret.txt"), "keep me")
shimTest("unlink outside openspec is EROFS", "rm other/secret.txt", false)
shimTest("write inside openspec works", "echo ok > openspec/a.txt", true)
shimTest("read still works anywhere", "cat /etc/hostname", true)
shimTest("char device writable", "echo x > /dev/null", true)
shimTest("block device refused", "echo x > /dev/sda", false)
rmSync(base, { recursive: true, force: true })

{
  const shimExists = existsSync(SHIM)
  if (shimExists) renameSync(SHIM, SHIM + ".bak")
  try {
    let refused = false
    try {
      run("cat", ["/etc/hostname"])
    } catch (e) {
      refused = e.code === "E_POLICY"
    }
    if (refused) {
      passed++
      console.log("PASS sandbox: run() refuses to run when the shim is missing (fail closed)")
    } else {
      failed++
      console.log("FAIL sandbox: run() did not refuse without the shim")
    }
  } finally {
    if (shimExists) renameSync(SHIM + ".bak", SHIM)
  }
}

console.log(`\nRESULT: ${passed} passed, ${failed} failed`)
process.exit(failed === 0 ? 0 : 1)