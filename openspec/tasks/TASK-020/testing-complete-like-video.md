# Testing — Make the Ontology Manager complete like the video agent

**Your report goes to:** `openspec/tasks/TASK-020/testing-report-complete-like-video.md` (this folder)

**The work order you test against:** `openspec/tasks/TASK-020/plan-complete-like-video.md`

**Reference:** the video editing agent's build kit and live setup. Video is the standard.

**You did not do the building.** You are a separate session. If you built any of it, say so and stop.

---

## The one rule for you

**Do not write to the Builder's live setup or the kit.** Test on a **copy**.

Install or copy the engine to `/tmp/opencode/` and run every write test there. Read the live setup and
the kit directly, but never run a command that writes in either. At the end, delete your copies and
state that you did.

---

## What you are checking

The plan is one claim in several parts: **the Ontology Manager now has the same shape as video** — the
same verbs, the same direction of truth, the same separation between the live setup and the kit.

You check the claim, not the Builder's honesty. If a part is not done, say which part and what you saw.

### Part 1 — the live setup (test on a copy)

- **T1 — `build` exists.** `om` accepts `build`, and `--help` lists it.
- **T2 — `build` reads the live global.** The bake takes its content from `~/.config/opencode/`, not
  from the kit. Prove it: change nothing, bake, and confirm the payload content matches the live
  global's skills, identity and model.
- **T3 — `build` refuses without the live global.** Point it at a config root with no live global and
  confirm it **fails** rather than silently falling back to the kit.
- **T4 — the payload lands where the CLI reads it.** `om.mjs` imports `../lib/master.mjs`. After a build,
  that exact file must carry the current content. Assert on the **file**, not on the version counter.
- **T5 — two builds move the file.** Run `build` twice. The payload file's mtime (or hash) must change
  each time. The earlier video suite missed this: it checked the counter and never the file.
- **T6 — no `lib/lib/`.** After building, the engine has no nested `lib/lib/`.
- **T7 — version comparison is ordered.** `1.0.10` is treated as newer than `1.0.9`; `1.0` equals
  `1.0.0`.
- **T8 — `update` moves forward.** On an install stamped older than the payload, `update` writes and the
  stamp advances.
- **T9 — `update` on an equal install writes nothing** — files byte-unchanged.
- **T10 — `update` refuses a newer install.** An install ahead of the payload is left byte-unchanged.
- **T11 — `--force` does not override T10.** The refusal holds even with `--force`.
- **T12 — `check` exists and is read-only.** It reports the live global and the payload in sync, and it
  writes nothing — prove no file changed after running it.
- **T13 — a fresh install matches the live global.** `om init` in a throwaway folder produces the same
  content as the live global.

### Part 2 — the kit (read only)

- **T14 — `program/` is renamed `engine/`.** No `program/` remains; `engine/bin/om.mjs` exists.
- **T15 — the kit ships no payload.** `engine/lib/` holds `bake.mjs` and nothing else. No
  `engine/lib/master.mjs`.
- **T16 — the 18 MB duplicate is gone.** No `engine/master.mjs`.
- **T17 — `live-global/` exists and holds the content** — agent, skills (3), commands, and
  `mental-model/ontology/` with the **568** files.
- **T18 — `data-workspace/` exists** with a README.
- **T19 — the kit carries no `.gitignore`.** One file governs the repo, at the root. *(Owner's ruling,
  2026-10-01, after the first report scored this a FAIL: the earlier wording of this test asked for
  the file to exist, which contradicted the ruling. The test now asserts the ruling.)*
- **T20 — `engine/bin/om.mjs` is byte-identical to the live engine's copy**, import untouched.
- **T21 — the kit's `package.json` carries the real version**, the same as live, not a pinned one.
- **T22 — no `lib/lib/` anywhere in the kit.**

### Part 3 — the README (read only)

- **T23 — the kit says it is never operated** and that it is copied by hand.
- **T24 — the kit says `build` and `update` belong to the live setup only.**
- **T25 — the kit says the payload is absent on purpose**, and says why.
- **T26 — the kit warns its own `om.mjs` will not run** — expected, not a defect.
- **T27 — `README.md:90` no longer says the kit is the source.** It must say the live global is the source
  and the kit is rebuilt to match it.
- **T28 — no instruction anywhere tells a reader to run a command inside the kit.**

### Part 4 — signposts

- **T29 — the `ontology/openspec/` specs no longer point at `ontology.yaml` or `permanent-rules.md` as
  live files**, or carry a dated line saying they are gone.
- **T30 — `build-master.mjs` references are corrected or dated**, not left pointing at a deleted file.
- **T31 — history was not rewritten.** Reports keep their original claims; corrections are added
  alongside, dated.

### Part 5 — the separation

- **T32 — kit `live-global/` matches the live global, file for file** (content, not paths).
- **T33 — no payload and no `lib/lib/` in either place.**
- **T34 — the live payload header names the current builder**, and live `check` passes.

---

## How you know a test passed

- Each test above is a **yes or no**, with the command you ran and what you saw.
- A test that could not be run because it would write to the live setup is **not** a pass. Run it on a
  copy, or record it as **not tested** and say why.
- **Never edit the disk to make a record true.** If a record claims something and the disk disagrees,
  the finding says so.
- **Never rewrite history.**
- **Where you cannot tell which is right, do not guess.** Write it as an open question.

---

## The bar the report must meet

- **B1** — every test T1–T34 has a verdict: **pass**, **fail**, or **not tested** (with why).
- **B2** — every fail names the file, the line, and what you saw instead.
- **B3** — the report states which parts you tested on a copy, and proves you left the live setup and the
  kit unmodified (hashes or a before/after listing).
- **B4** — the report states whether the kit still mirrors the live global, with the count.
- **B5** — a reader can tell, without re-running anything, whether ontology now has the same shape as
  video.

**Sign-off is the owner's call, not yours. Report what you found and stop.**
