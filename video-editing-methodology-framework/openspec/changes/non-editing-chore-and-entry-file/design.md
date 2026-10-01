## Context

See proposal.md for motivation. This design relies on facts verified in the live decision gate:

- The gate plugin is loaded from the global path `~/.config/opencode/plugins/decision-gate.ts`; `plugins/decision-gate.ts` in this repo is its mirror, differing only by a MIRROR header. Change global first, mirror second (existing discipline).
- The plugin binds only sessions whose primary agent is the video editing agent; every other agent passes untouched.
- Its phase machine is `idle → decision_declared → approved → acting → evaluating → closed → idle`. The boundary hook blocks edit-capable tools unless the phase is `approved` or `acting`. Read-only tools and the governance tools are never blocked.
- State is per project: `<cwd>/.opencode/decision-gate/state.json`. The decision record is JSON written by the validate step; the work log is written by the after-hook next to the record.
- The three judges are read-only subagents, so they are never blocked by the spawn gate and can run in any phase.
- Entry-file first-read is already wired in the video agent, the video-editing skill, and the decision sub-agent — they already read `ENTRY.md` at a workspace root first. That wiring is untouched.

Owner constraints carried into this design: both mechanisms belong to the video editing agent only; touch no existing artifact except the one unavoidable plugin change; no workspace ever receives an entry file automatically.

## Goals / Non-Goals

**Goals:**
- A governed, minimal path for non-editing work that is the same machine the framework already trusts.
- The chore track and the editing track never conflict and never share state.
- The `closed` state is the single lock: no new declare of any kind until the open cycle closes.
- A skill the video agent holds for creating/updating entry files, always owner-gated.

**Non-Goals:**
- Changing the editing lifecycle, the PDP, the judges, or the mental model.
- Giving any workspace an entry file automatically.
- Modifying `methodology/manifest.md`, the agent files, the judge files, or any existing spec.
- Making the entry-file read a mechanical gate (it remains procedural, as previously decided).

## Decisions

**1. The chore track lives inside the existing plugin, not a second plugin.**
Reason: the gate's boundary hook blocks edit-capable tools whenever its phase is not `approved`/`acting`. A separate plugin cannot override that block — permission to run tools must live in the same instance as the gate.
Alternatives: (a) a standalone lightweight plugin — rejected, it cannot unblock the gate; (b) routing chores through the editing machine's `approved` phase — rejected, the validate step requires brain-resolved citations a chore does not have.

**2. Two chore states, plus the shared `closed` lock.**
`chore_declared` is entered by the declare and is the agent's access to the work (mirroring editing's `approved`). `chore_working` is entered on the first edit-capable call (mirroring `approved → acting`) and is where tools are allowed. A passed cycle closes. The `closed` state is shared: while any cycle is open, no new declare — editing or non-editing — is accepted.
Alternative: a per-track lock — rejected by the owner, who fixed one lock across both machines.

**3. The three judges are reused with no file changes.**
Judging is driven by the dispatch prompt. For a chore the dispatch states that there is no mental model and points the judges at the declaration and the work log. The verdict schema already carries a free-text basis, so no judge file and no verdict-schema change is needed.
Alternative: dedicated chore judge files — deferred, adds files without need.

**4. Tool permission becomes an OR over the two tracks.**
The boundary hook allows an edit-capable call when the editing phase is `approved`/`acting` OR the chore track is `declared`/`working`. This is additive to the existing condition.

**5. The entry-file mechanism is a skill, and its write goes through the chore track.**
The skill `.opencode/skills/entry-file/SKILL.md` teaches create and update and begins by asking the owner. Because creating an entry file is non-editing work, the write happens inside a declared chore — which is exactly what the chore track is for, so no separate carve-out in the gate is needed.

**6. The existing `methodology/workspace-entry-file` spec is not modified.**
It still describes an older "live index" shape that the owner has since corrected, and it also names `methodology/manifest.md` as the framework's entry file. The owner has ruled that no existing artifact is touched, so the conflict is recorded here rather than silently changed.

## Risks / Trade-offs

- [A second track inside one plugin raises the chance of a state bug] → The tracks never share a phase value; each cycle keeps its own record and work log; establish that with a check that closes one track and reads the other unchanged.
- [The chore declare could be used to bypass editing judgment] → The chore is limited to work whose correctness needs no mental model; judge disagreement still goes to the owner; the one-open-cycle lock prevents a chore from being used as a side door while an edit is open.
- [The cognitive-content judge's question fits file work weakly] → For a chore it is read as "real executed work versus a restated plan"; if the fit proves poor in practice, a dedicated chore judge can be added later.
- [Skill discovery] → If the skill's path is not registered in the global config it will not load automatically; the fallback is that the agent reads it by path when the owner asks.

## Migration Plan

1. Change the global plugin first, then mirror it into the repo keeping the MIRROR header, and prove parity by hashing the mirrored file with the header stripped.
2. Typecheck clean.
3. Add the skill file; optionally register its path in the global config.
4. Verify: a chore declares, works with tools allowed, is judged without a mental model, closes; a new declare is refused while any cycle is open and accepted after close; closing one track leaves the other's state unchanged; an entry-file write is refused unless it happens inside a chore and only after the owner approves.
5. Rollback: revert the plugin (single file, global then mirror) and delete the skill file.

## Open Questions

- The existing `methodology/workspace-entry-file` spec conflicts with the owner's corrected entry-file shape (owner's notes, owner-gated, no automatic creation). Resolve later by a separate change or by a delta spec once the owner decides whether that spec should be corrected — it does not change this change's specs, approach, or tasks.
