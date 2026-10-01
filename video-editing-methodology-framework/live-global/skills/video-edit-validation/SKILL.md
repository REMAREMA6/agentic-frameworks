---
name: video-edit-validation
description: "Send the completed work to the three judges and report their verdicts. Use after the mechanical validation has passed and before the declaration is closed."
---

# Edit validation — the judges

## First, the mechanical check: `video-validate`

Run this before the judges, on the finished edit plan:

```bash
video-validate <plan.json>
```

It checks I1–I5 against the framework's rules and prints PASS or FAIL. **Only a PASS finishes the
edit** — it is the one thing that can reject an edit. A FAIL names the invariant that broke; fix
the plan and run it again. Never take a failing plan to the judges.

Only once it passes do you go on. This step is not mechanical. Three independent judges read the
completed work against the basis it was given, and each answers one question.

You do the dispatch. You do not do the judging, and you do not pre-judge the answers.

## Spawn the three judges

Spawn each by name, separately. They are independent — running them in sequence rather than as
one combined judgement is the point.

| Judge | The one question it answers |
|---|---|
| `judge-traceability` | does the work trace to a specific line in the basis it was given? |
| `judge-cognitive-content` | is that basis real expert cognition, or a restated fact? |
| `judge-domain-relevance` | is the work about the declared task? |

## Hand each judge the same two things

1. **The open declaration** — the goal, the reason, the scope in force, and the basis
   (`informed_by`, `domain_consulted`). This is what the work is being judged against.
2. **The completed work** — the edit plan, the work log, and the `video-validate` report.

Hand them the basis and the work. Do not hand them your own conclusion, and do not summarise the
work into a form that already answers the question — the judges are checking the artefact, not
your account of it.

## Report the verdicts

Record each verdict verbatim. Three `PASS` verdicts are what `video-close` requires. Anything
else is the judges reporting that the work does not stand up.

Then, plainly:

- **Three PASS** → the declaration can be closed (`video-close`).
- **Anything not PASS** → the work does not pass. Say which judge and what it found. Fix the
  work, or record that it does not pass. Do not close over it.

## The boundary

`video-validate` is mechanical: I1–I5, objective, and the only thing that can reject an edit. The
judges are not mechanical and they are not gates — they report. The craft knowledge they reason
over is never a gate on either. Nothing here blocks an edit; the work is judged, and the verdict
is recorded either way.
