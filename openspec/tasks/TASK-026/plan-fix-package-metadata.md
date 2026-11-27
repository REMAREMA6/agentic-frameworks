# TASK-026 — Plan — fix the Cognitive-Content Judge's `package.json`

**Written:** 2026-10-03, at the owner's instruction.
**Why this folder:** the broken file belongs to the judge this task built — the Cognitive-Content
Judge, registry entry 11. The defect was found during TASK-027 and deliberately left alone there,
because another task's finished work is not the Builder's to change. The owner has now ruled on it.
**Status:** to be fixed and verified in this folder.

---

## 1. What is wrong, in plain words

`package.json` is the one file that says *"I am the Cognitive-Content Judge, and here is the program
that runs me."*

The Cognitive-Content Judge's copy of that file says **"I am the Traceability Judge."** It is not a
wording slip. It is a **byte-for-byte copy of the Traceability Judge's own `package.json`**, with only
the version number changed.

Four fields are wrong, in both copies of the file:

| Field | Says now | Should say |
|---|---|---|
| `name` | `judge-traceability` | `judge-cognitive-content` |
| `description` | "The **Traceability** Judge's own program…" | "The **Cognitive-Content** Judge's own program…" |
| `bin` | `{ "jtrace": "bin/jtrace.mjs" }` | `{ "jcog": "bin/jcog.mjs" }` |
| `main` | `bin/jtrace.mjs` | `bin/jcog.mjs` |

**The sharpest part:** `bin` and `main` point at `bin/jtrace.mjs`, and **that file does not exist** in
this judge's folder. The Cognitive-Content Judge's folder contains exactly one program,
`bin/jcog.mjs`. So the file that declares how to run this judge declares a program that isn't there.

---

## 2. Why it matters, and why nothing is broken

**What is not broken — the judge works.** The engine reads exactly one value out of this file:
`version`. Everything else in it is a label. So the judge answers correctly, bakes correctly, and
`jcog` on your `PATH` runs correctly, and has done all along. Nothing about the judge's behaviour
changes when this is fixed.

**Why it still matters.** This is the file a person reads to learn what an engine is, and the file any
tool would read to install or link it. Three concrete consequences:

1. **It lies about who it is.** Anyone reading it — including us in ten minutes — is told this is the
   Traceability Judge. It is not.
2. **Its declared entry point does not exist.** Anything that trusted `bin` would look for
   `bin/jtrace.mjs` and find nothing.
3. **It is how the mistake got in.** The Traceability Judge's file was copied when this engine was
   created in TASK-026, and only the version was changed. Fixing it stops the same copy-paste from
   seeding the next judge.

---

## 3. The fix

Two files, four fields each. Nothing else.

```
~/.config/opencode/judge-cognitive-content/package.json      (live — the real thing)
judge-cognitive-content/engine/package.json                  (the kit's copy, by hand)
```

Both already agree with each other today, so both get the same correction and they still agree after.

**Where the corrected wording comes from:** the shape of a correct file is not invented here. It is
copied from `judge-domain-relevance/engine/package.json`, which TASK-027 wrote by hand for exactly
this reason, and which carries the same key order: `name`, `version`, `private`, `type`,
`description`, `bin`, `main`.

---

## 4. What must NOT change

| Must stay | Why |
|---|---|
| `version: 1.0.4` | The version is what projects are stamped with. This fix changes no file any project receives, so moving the version would be noise — and would leave every installed project behind a version they do not need. |
| `lib/master.mjs`, the payload | It holds the identity and the skill. Neither mentions this file. |
| `bin/jcog.mjs`, `lib/bake.mjs` | Already clean — **zero** occurrences of `jtrace` or `judge-traceability` in either. |
| `~/.local/bin/jcog` symlink | Already correct: it points at `judge-cognitive-content/bin/jcog.mjs`. |
| The kit README's mention of `jtrace` | **Not a defect.** That sentence lists which agents share the `init` sharp edge — `jtrace` is genuinely one of them. It is correct and stays. |
| `judge-traceability/` in every respect | That judge's own `package.json` is **correct**. This is not a swap; nothing to put back. |
| Registry entry 11's tick | The Builder is not the ticker. This correction is recorded, not ticked. |

---

## 5. How we will know it worked

1. No occurrence of `jtrace`, `judge-traceability` or "Traceability" in either `package.json`.
2. Both files name `judge-cognitive-content`, and both point `bin` and `main` at `bin/jcog.mjs` —
   a file that now exists.
3. Live and kit copies still byte-identical, both at `1.0.4`.
4. `jcog check` still reports the live global in sync, **2 managed files, none drifted**.
5. `jcog --version` still prints `1.0.4`.
6. The payload is **byte-for-byte unchanged** — proved by md5 before and after, because that is the
   proof that this fix touched behaviour nowhere.
7. A rebuild on a throwaway copy still bakes cleanly and still produces `MODEL = []`.
8. `judge-traceability` untouched: still `1.0.1`, still its own correct labels.

---

## 6. Out of scope

- Changing `judge-traceability`'s own files. They are correct.
- Re-baking the live payload. Nothing it contains has changed.
- Moving any version, in either direction.
- Any change to the judge's identity, skill, verdict shape, or the one question it asks.
- Touching the registry's ticks, or committing anything.

---

## 7. The honest limit

This fix repairs a **label**. It does not raise a question this plan cannot answer: *how did a
byte-copy of another judge's `package.json` survive a build that had an independent test session
behind it?* TASK-026's software assurance report did not catch it, and this plan does not explain
why. Recording that as an open question for the owner, not as a solved one.