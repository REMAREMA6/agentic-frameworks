# TASK-006 — cbr-standalone-agent implementation tasks

## 0. Repair the architecture tool wiring (prerequisite)

The five `architecture_*` tools (files, bash, lsp, deps, task) are broken: the plugins in `~/.config/opencode/plugins/*.ts` hardcode `IMPL = "/home/lordwhitefire/architect-and-orchestration/tools/<script>.mjs"`, but that directory no longer exists — the tools moved to `agentic-frameworks/tools/`. Every tool call fails with `MODULE_NOT_FOUND`.

- [ ] 0.1 Update the five plugin IMPL paths in `~/.config/opencode/plugins/architecture-{bash,deps,files,lsp,task}.ts` from `/home/lordwhitefire/architect-and-orchestration/tools/` to `/home/lordwhitefire/agentic-frameworks/tools/`
- [ ] 0.2 Verify each tool loads and runs (bash → trivial command, files → list/read/create/delete on a scratch openspec, lsp → diagnostics on a small file, deps → imports on a small file, task → delegates a tiny investigation)
- [ ] 0.3 Record the repair in the implementation report (what was stale, what the new paths are, live evidence per tool)

## 1. Copy the patterns to CBR's side

- [ ] 1.1 Create CBR's own mental-model artifact holding the 27 CBR patterns (P062–P066, T054–T060, TC091–TC098, V089–V095) with source-trace pointers
- [ ] 1.2 Verify the copy is complete and faithful (all 27 patterns, all source lines, all gate notes)

## 2. Make the CBR agent standalone

- [ ] 2.1 Update the global definition `~/.config/opencode/agent/cbr-subagent.md` (and its byte-identical project copy) for mode: all: sub-agent (spawned inside a declared non-editing chore) AND primary agent (user-directed in any workspace)
- [ ] 2.2 Update the definition to state CBR owns its mental model (the 27 patterns live with CBR), removing the "built on the CBR mental model inside the video-editing framework" dependency
- [ ] 2.3 Keep all established mechanics verbatim in the definition (bank location derivation, first-case creation, verification gate, novelty gate τ = 0.5, case file format, append-only, mirror discipline)

## 3. Prove standalone CBR works

- [ ] 3.1 Run the CBR agent as a primary agent in a verification workspace and record one verified solved error as a case
- [ ] 3.2 Verify the case file was created with exactly the four fields (problem, solution, outcome, metadata) and the refused paths work (unverified fix → refuse, near-duplicate → refuse naming existing case)

## 4. Remove the patterns from the video-editing model (only after proof)

- [ ] 4.1 Remove the 27 CBR patterns from the video-editing mental model (286 → 259)
- [ ] 4.2 Re-validate the video-editing mental model's coverage and gate records after removal

## 5. Validation

- [ ] 5.1 Validate this change: `openspec validate cbr-standalone-agent` passes
- [ ] 5.2 Validate the whole overseer: `openspec validate --all` passes