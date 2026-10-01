---
name: video-edit-artifacts
description: "The runtime artifacts a finished edit must carry — shot list, edit plan, validation report, decision record, work log — and the two kinds of artifact. Use when persisting the output of an edit, or when deciding what evidence to leave behind."
---

# Edit artifacts — what a finished edit carries

A finished edit is not just the output file. It is the output **plus** the artifacts that let
someone check how it was made. The full record:

| Artifact | Required when | Carries |
|---|---|---|
| **shot list** | edits starting from raw footage | the discovered shots, their time spans and labels, and the material that informed each discovery/labeling decision |
| **edit plan** | every edit | what was built; which brain elements informed each decision, with links; the technique used and why; sacrifices |
| **validation report** | every edit | per check: the invariant, the observed value, pass/fail, a verdict; plus the overall verdict |
| **decision record** | every decision cycle | declared scope, goal, reason, informed-by elements, and the evaluation outcome |
| **work log** | every cycle | the edit-changing calls that were made: decision tag, arguments, timestamp, outcome |

**These live alongside the output**, not inside it.

## The two kinds of artifact

**Kind 1 — the work's own record.** The shot list, the edit plan, the validation report. These
are about *this edit*. They are written by you, and they carry information.

**Kind 2 — the decision record.** What was declared before the work, and how it was settled
after. This is the artifact the judges are pointed at: in State A it is the decision artifact
holding what was decided and why, and in State B the declaration is the whole standard.

The distinction matters because kind 1 describes **what happened** and kind 2 describes **what
was intended** — and the judges measure the first against the second.

## Writing them

- **The edit plan is written in the framework's vocabulary** — sequences → beats → elements with
  frame windows and source references. It must be in the shape   `video-validate` consumes; see
  `video-edit-validation`.
- **The validation report is the command's output.** You do not compose it. `video-validate`
  emits it, and its exit code is the verdict.
- **The work log records edit-changing calls only.** Read-only probing, governance calls, and
  failed-validation runs are not edit-changing and do not belong in it.
- **Every artifact names the check it belongs to**, so a judge handed a directory can tell which
  evaluation it is looking at.

## It is not finished without them

An edit with no artifacts is not finished, however good the output is — because there is nothing
to check it against. If you cannot produce one of these, say which and why, rather than shipping
the output as though it were finished.
