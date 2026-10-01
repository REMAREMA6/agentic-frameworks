## 1. Chore track in the decision gate plugin (global first)

- [x] 1.1 In `~/.config/opencode/plugins/decision-gate.ts`, add a chore track to the per-project state (`<cwd>/.opencode/decision-gate/state.json`) with an `idle` default so existing state files still load
- [x] 1.2 Add a `chore_declare` tool: accepted only when no cycle is open, it enters `chore_declared` and records the chore's declaration (goal, scope, scope_spec)
- [x] 1.3 In the boundary hook, flip `chore_declared → chore_working` on the first edit-capable call and allow edit-capable tools when the chore track is `declared`/`working` (OR with the editing track's `approved`/`acting`)
- [x] 1.4 Enforce the single lock: refuse ANY declare — editing or chore — while an open cycle exists; accept a new declare only from the closed/idle state
- [x] 1.5 Add a `chore_close` tool: marks the chore submitted and blocks further chore tool use while judging runs (a marker, not a third chore state)
- [x] 1.6 Add a `chore_cycle` tool: records the three judge verdicts; all three pass → the cycle reaches `closed`; disagreement or failure → owner ruling (continue / revise / discard), with revise returning to `chore_working`
- [x] 1.7 Keep the chore record and work log separate from the editing record and work log (own files, own tags) so neither track writes into the other
- [x] 1.8 Typecheck the plugin clean (`tsc --noEmit --strict`)

## 2. Entry-file creation skill

- [x] 2.1 Create `.opencode/skills/entry-file/SKILL.md` with frontmatter `name: entry-file` and a description covering create and update of a workspace entry file
- [x] 2.2 Skill body — what the entry file is: the owner's important notes plus enough identity to orient the agent; NOT a catalogue of mechanisms; it replaces nothing
- [x] 2.3 Skill body — the rule: name the exact workspace and ASK THE OWNER FIRST; without approval, do nothing; never create one for the framework workspace or any unapproved workspace
- [x] 2.4 Skill body — how to create (minimal template) and how to update (add a dated note; keep it short); state that the write happens inside a declared non-editing chore
- [x] 2.5 (Optional) register the skill's path in the global opencode config so it loads by itself; otherwise the agent reads it by path when the owner asks. — DECLINED by the owner (2026-09-21): the skill is not registered; it is read by absolute path when the owner asks.

## 3. Mirror and parity

- [x] 3.1 Mirror the changed global plugin into `plugins/decision-gate.ts`, keeping the MIRROR header
- [x] 3.2 Prove parity: the mirrored file with the MIRROR header stripped hashes equal to the global copy

## 4. Verification

- [x] 4.1 A chore declares and works with tools allowed in `chore_working`, and no declare (editing or chore) is accepted while any cycle is open
- [x] 4.2 The three judges judge a completed chore against the declaration and work log with no mental model; all pass closes the cycle; disagreement goes to the owner
- [x] 4.3 Closing one track leaves the other track's state unchanged
- [x] 4.4 An entry-file write is refused outside a chore and allowed inside one, and nothing is created without the owner's approval
- [x] 4.5 No existing file other than the plugin (and optionally the global config) is changed, and no workspace gains an `ENTRY.md`
- [x] 4.6 `openspec validate --all` and `openspec doctor` pass
