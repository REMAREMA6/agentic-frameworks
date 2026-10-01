# Plan — Make the Ontology Manager complete like the video agent

**Written in simple terms on the owner's instruction.**

**Reference:** the video editing agent's build kit (`video-editing-methodology-framework/`) and its live
setup (`~/.config/opencode/` + `~/.config/opencode/video-editing-agent/`). Video is the only built kit
and live setup that exists, so it is the standard. It carries the likely errors and edge cases of v10.
There is no separate spec to walk — **video is the reference.**

---

## The distinction this plan holds

Two different things live in this project, and they must not be confused.

- **The live setup** — `~/.config/opencode/` plus the engine at
  `~/.config/opencode/ontology-manager/`. This is the only place anything is **run**. `build` and
  `update` exist here and nowhere else.
- **The build kit** — `ontology/`. It is **not connected** to the live setup, and **no engine is ever
  run against it**. It is updated by hand, by copying files across.

The kit ships source to **read**:

- `live-global/` — the content
- `engine/bin/om.mjs` and `engine/lib/bake.mjs` — the code
- `README.md` — what is and is not operated

The kit ships **no payload**.

---

## What is different today

Video has seven things ontology does not. Each one is a gap, not a style choice.

| Thing | Video | Ontology today |
|---|---|---|
| `build` verb | bakes the live global, bumps the version | **absent** — `om` has only `init`, `update`, `--version` |
| Source of the bake | the **live global**; refuses to run without it | `build-master.mjs` reads the **kit folder** (hardcoded paths) |
| Direction taught | live global → kit ("edit live, rebuild kit") | kit → live (`README.md:90`: *"Design and edit here; the live copy is what gets made from it"*) |
| Version compare | ordered, part by part | `!==` (`om.mjs:213`) — so it can overwrite a newer project with older |
| Downgrade guard | `isDowngrade`, checked **before** `--force` | **none** |
| Read-only check | `vedit check` | **none** |
| Rebuildable source folder | `live-global/` | **absent** |

Two pieces of dead weight sit in the kit as well: the payload `program/lib/master.mjs` and a
byte-identical duplicate `program/master.mjs`, 18 MB each, and nothing reads the duplicate.

**Why this matters beyond ontology:** the registry says the twelve agents are copied from a reference.
If the other eleven are copied from ontology, they inherit the inverted direction — editing the kit and
pushing it at the live setup. That is the exact wiring video was built to remove.

---

## Part 1 — Live setup (the only place anything is run)

1. Add **`build`** to `bin/om.mjs`. It reads the **live global** — `agent/ontology-manager.md`,
   `skills/ontology-*`, `.mental-model/ontology/` — bakes it into the payload, then bumps `package.json`
   after a successful bake.
2. Add **`lib/bake.mjs`**, replacing `build-master.mjs`. It reads the live global and **refuses to fall
   back to the kit** if the live global is missing. Without the refusal a wrong bake looks correct while
   being built from the wrong tree.
3. **Resolve the output path from the engine root, not from `lib/`.** The bake writes
   `<engine>/lib/master.mjs` and never `<engine>/lib/lib/master.mjs`. This is the same one-line bug
   found and fixed in video; check it here rather than assume it is absent.
4. **Fix the version comparison.** Replace the `!==` at `om.mjs:213` with an ordered comparison, so
   `1.0.10` is newer than `1.0.9` and `1.0` equals `1.0.0`.
5. **Add a downgrade guard.** An install that is newer than the payload is refused, and **`--force` does
   not get past it**. An update only ever moves a project forward.
6. Add **`check`** — read-only, writes nothing. It compares the live global against the baked payload
   and reports drift. This is the verb that would have caught a stale payload; ontology has no way to
   look without writing.
7. Delete the old **`build-master.mjs`** from the live engine.
8. Delete any duplicate or orphan payload in the live engine.
9. Run the lifecycle: `build` twice, `init` on a fresh folder, then `update` on an older install, an
   equal install, a newer install, and `update --force` on a newer install.
10. `om check` clean on the live global, and a fresh install matches the live global.

---

## Part 2 — Build kit, by hand (no engine, no `build` here)

11. **Rename `program/` to `engine/`** — the owner's ruling. Video says `engine/`, and the point is that
    the eleven remaining kits are copied from one reference.
12. Hand-copy the fixed `bake.mjs` to `engine/lib/bake.mjs`.
13. **Delete `engine/lib/master.mjs`.** The payload does not ship. Three reasons, the owner's:
    - Nothing may read it. The kit's engine is never run, so a payload inside it has no reader and
      cannot do the job it would be kept for.
    - It is the proven source of false states. Hand-copying is exactly how the drift happens, silently.
    - `build` regenerates it from `live-global/`, which the kit already carries in full.
14. **Delete the duplicate `engine/master.mjs`** — 18 MB, byte-identical, read by nobody.
15. Delete the old `build-master.mjs` from the kit.
16. **Create `live-global/`** holding the content, in the config-root layout:
    - `live-global/agent/ontology-manager.md`
    - `live-global/skills/ontology-*/` — 3 skills
    - `live-global/commands/` (may be empty)
    - `live-global/mental-model/ontology/` — the **568-file** model, copied in
17. **Create `data-workspace/`** with a README. Video has one; ontology does not. It is a placeholder for
    the folder the engine creates per project, and stays empty.
18. Hand-copy the live `package.json`. The real version, **not** a pinned one — a version number is a
    label on real content, and pinning invents one that never existed.
19. Leave `engine/bin/om.mjs` byte-identical to live, import untouched. It will not run as-is, and that
    is correct for reference-only code. The import is **not** patched to make kit code loadable.
20. No `lib/lib/` anywhere.

---

## Part 3 — README, so the kit says what it is

21. State plainly: the kit is **reference material, copied by hand, never operated**.
22. State that `build` and `update` belong to the **live setup only**.
23. State that `engine/lib/master.mjs` is **absent on purpose**: generated output, created by installing
    the engine and running `om build` in the live setup.
24. Warn that `engine/bin/om.mjs:` imports `../lib/master.mjs`, so the kit's copy will not run. That is
    expected, not a defect. Without this line a builder files it as a broken kit.
25. **Flip `README.md:90`.** It currently says the mirror is the source and the live copy is made from it.
    The live global is the source of truth; the kit is rebuilt to match it.
26. Remove every instruction anywhere in the kit that would have a reader run a command inside the kit.
27. **Correct the stale signposts** in `ontology/openspec/`: its two specs still name `ontology.yaml` and
    `permanent-rules.md`, files deleted under TASK-020, and `bin/om.mjs` says no code path writes them.
    Correct the pointers; do not rewrite what was decided.

---

## Part 4 — Report signposts, not history

The report holds two kinds of sentence. They are treated differently.

- **History** — "I replaced the live script with the kit's copy" was true when written. **Leave it.**
- **Signposts** — "The file is at `program/build-master.mjs`" points at something. If the thing is gone,
  the signpost sends a reader nowhere.

28. Leave history alone.
29. Correct only the pointers into things that no longer exist — `build-master.mjs` is the one to fix,
    and `program/` becomes `engine/` throughout.
30. Where a sentence cannot be corrected in place without rewriting history, add one dated line:
    `this path no longer exists, removed on 2026-10-01.` The registry already uses that pattern — it
    keeps the dated measurement and annotates it.

---

## Part 5 — Verify the separation holds

31. Kit `live-global/` matches the live global, file for file.
32. No payload in the kit; no duplicate; no `lib/lib/` in either place.
33. Live `lib/master.mjs` header names the current builder, and live `check` passes.
34. `om build` twice moves the payload **file**, not only the version counter.
35. `om update` refuses older-over-newer, and `--force` cannot get past it.

---

## What is deliberately not done

| Thing | Why not |
|---|---|
| Running `build` or `update` in the kit | The kit is not operated. Ever. |
| Patching the import so kit code loads | Would turn reference source into something runnable |
| Shipping a payload snapshot "as evidence" | Keeps a false state unless the README carries a staleness rule, which is worse |
| Pinning the kit's version to `1.0.0` | Would label real content with a version that never existed |
| Renaming the data folder | `ontology` is this agent's own correct name; video's is `edits` |
| Rewriting report history | Only signposts get corrected; history stays as written |
| Changing the `live-global/` layout | The model stays visible in the kit, by the plan of record |
| Adding a `.gitignore` inside the kit | One `.gitignore` governs the repo, at the root. Video's per-kit copy is legacy from when that folder was its own repo; it adds nothing the root does not already exclude |
| Touching the video kit or its live setup | Video is done; this plan changes ontology only |
| Committing, software assurance sign-off | Owner's call |

---

## How we will know it worked

1. `om build` reads the live global and writes `lib/master.mjs`, and that file's header proves it.
2. Two builds move the payload's mtime, not only the counter.
3. `om update` never writes an older version over a newer one, and `--force` cannot override it.
4. `om check` reports the live global and the payload in sync, and writes nothing.
5. The kit contains no payload, no duplicate, no hidden files/folders and no `lib/lib/`.
6. The kit README says the kit is never operated and that the live global is the source.
7. Kit `live-global/` matches the live global, including the 568-file model.
8. The kit's reports keep their history and their signposts point at things that exist.
