# Plan — Give the engine its three commands: build, init, update

**Written in simple terms on the owner's instruction.**

Today the engine is missing one of its three commands, its version number never moves, and its
`update` compares versions the wrong way. This plan fixes all three.

---

## What the v10 plan says

From `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md`:

- **Line 120** — "Every agent has the same three commands." They are `build`, `init`, `update`.
- **Line 127** — `build` bakes the newer live-global content into the payload. It is the only
  command that makes the payload newer.
- **Line 129** — `update` copies a newer payload over older installed files.
- **Lines 138 to 142** — every install writes a version stamp. `update` reads it, and only rewrites
  when the payload is **newer**. "Every bake makes the payload a newer version."

The engine does not follow this yet. The plan does.

---

## The three problems, in plain words

1. **There is no `build` command.** You have to run a loose script by hand.
2. **The version is frozen at `1.0.0`.** So no bake ever makes the payload newer.
3. **`update` compares wrongly.** It asks "are these different?" instead of "is this newer?". A
   different-but-older version gets written over a newer one.

Problem 3 is why the live payload went stale while `vedit check` still said everything was fine.

---

## The three decisions already made by the owner

1. **`build` becomes a real CLI command.** The loose baker becomes an internal module the CLI calls.
   Not a step you run by hand.
2. **The version bumps itself.** Every bake moves it forward: `1.0.0 → 1.0.1 → 1.0.2`. No human has
   to remember.
3. **`update` compares properly.** It writes only when the payload is genuinely newer. Equal or
   newer installed means "up to date", and it refuses to go backwards.

**Where the counter lives — the owner's call, taken as recommended:** in `package.json`. The code
already reads it in one place (`VEDIT_VERSION`), and it is what writes the install stamp and what
`check` reports. Keeping it there means the counter, the stamp and the report can never disagree.

---

## The steps, in order

### Part A — Clear the stale payload first

1. Re-bake the live payload from the live global.
2. Confirm the live and kit payloads are now byte-identical. They are not today.
3. Fresh-install from the live CLI and confirm the installed files match the source.
4. Fix two wrong claims in the implementation report.

**Why first:** so the live CLI never serves stale content while the rest of the work happens. The
cost is the payload gets baked twice.

### Part B — Make `build` a real command

5. Move the baker from the engine root into `lib/`, as a module the CLI imports.
6. Add `build` to the command list in `bin/vedit.mjs`.
7. `vedit build` reads the live global, bakes the payload, and prints what it wrote.
8. Add `build` to the help text.
9. Keep a matching copy of the module in the kit engine.

### Part C — Make the version move by itself

10. Bump the version in `package.json` on every successful bake.
11. Bump **after** the bake succeeds, so a failed bake does not advance the counter.
12. Write the new version back, so the payload and the counter never disagree.
13. Copy the bumped `package.json` to the kit.

### Part D — Make `update` compare properly

14. Replace the "different?" check with a real "newer?" check.
15. `update` writes only when the payload is strictly newer.
16. Equal or newer installed → say "up to date", touch nothing, refuse to downgrade. No way to force
    past this.
17. Fix the progress line so it can never print a backwards version.

### Part E — Mirror and write it down

18. Copy every engine change into the kit engine, so live and kit stay in step.
19. Add these items to `plan-v10-fixes.md`. The current 53 items do not cover `build`, the automatic
    version, or correct `update` behaviour.
20. Record the `package.json` decision in the plan.

### Part F — Prove it works

21. Two `build` runs in a row give `1.0.0 → 1.0.1 → 1.0.2`.
22. `init` writes the current version stamp.
23. `update` on an older install writes the newer files.
24. `update` on an equal install says "up to date" and changes nothing.
25. `update` on a newer install refuses and leaves the files alone.
26. A fresh install from the live CLI matches the source.
27. `check` reports no drift, on both live and kit.
28. Both payloads are byte-identical after a build.

---

## What is deliberately not done

| Thing | Why not |
|---|---|
| `~/.config/opencode/skills/ontology-decision-making/SKILL.md` | Owner said it is not video work. Not touched. |
| Any file under `openspec/` | Standing rule: architecture is not edited by this work. Only the plan files named above. |
| Any other report | Only the implementation report named in Part A is corrected. |
| Software assurance sign-off | Owner's call, not mine. |
| Committing anything | Only when the owner asks. |

---

## How we will know it worked

1. `vedit build` exists and bakes without a hand-run script.
2. Running it twice moves the version twice.
3. `update` never writes an older version over a newer one.
4. Live and kit payloads match byte for byte.
5. `check` is clean on both.
6. The implementation report no longer claims something that is not true.
