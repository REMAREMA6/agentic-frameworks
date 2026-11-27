# TASK-027 — Implementation report — Domain-Relevance Judge

**Built:** 2026-10-03
**By:** the Builder (self-tested — see §9)
**Live version:** `jdom` 1.0.1
**Status:** built and self-tested. **Registry entry 12 is deliberately unticked.** Nothing committed.

---

## 1. What now exists

### Live setup — the real thing

```
~/.config/opencode/judge-domain-relevance/
├── bin/jdom.mjs          the machine
├── lib/bake.mjs          the baker, with yesterday's strengthened guard
├── lib/master.mjs        the payload — 8613 bytes, generated, not hand-written
└── package.json          1.0.1, hand-written, no dependencies
```

`~/.local/bin/jdom` → that `bin/jdom.mjs`.

Two instruction files sit beside it, in the live global, exactly as every other agent's do:

```
~/.config/opencode/agent/judge-domain-relevance.md
~/.config/opencode/skills/judge-domain-relevance-brain-precedence/SKILL.md
```

`jdom check` on the live global: **in sync, 2 managed files, none drifted.**

### Kit — reference material, copied from live by hand

```
judge-domain-relevance/
├── engine/                 bin/jdom.mjs, lib/bake.mjs, package.json
├── live-global/            agent/ + skills/ + README.md
├── data-workspace/         README.md only
└── README.md
```

Five engine/instruction files, all **byte-identical to live** (`diff` clean on every one). No payload
in the kit. No `.opencode/` in the kit. Now tracked by git — removed from `.gitignore`, and the
comment block updated so the hold-out count reads five instead of six and no longer lies.

### The behaviour is unchanged

The judge still asks one question, still answers PASS or FAIL, still writes one verdict, still hands
back one line. The kit gave it an engine, a README and a skill. It did not change the question.

---

## 2. The engine came from the right donor

`plan.md` said to copy `decision/engine/`. We did not. We copied
`judge-cognitive-content/engine` @ **1.0.4**, for one reason: yesterday's build proved the Decision
guard cannot catch a half-copied skill, and section 10 of the agreed plan demands that it can.

Only the two `.mjs` files were copied. `package.json` was written by hand, because the donor's is
**misnamed** — `judge-cognitive-content/package.json` declares itself `judge-traceability` / `jtrace`,
and its `bin` points at `bin/jtrace.mjs`, a file that does not exist there. It is a byte-for-byte copy
of the Traceability Judge's own `package.json` with only the version changed. It is **fixed**, under
the owner's instruction, in `TASK-026/plan-fix-package-metadata.md` — four fields in two files, with the
version, the payload and the engine untouched. Correctly out of scope *here*, and correctly fixed
*there*.

After renaming, **zero** donor identifiers remain — no `jcog`, `jtrace`, `cognitive`, `traceability`,
or `decision` in any of the three files. Both `.mjs` files pass `node --check`.

---

## 3. The identity: four fixes, applied

| # | Fix | Verified |
|---|---|---|
| 1 | `edit` and `write` go from allow/deny to a real rule: `"*": deny` plus `**/judge-domain-relevance/**: allow` | yes |
| 2 | `task` keeps `"*": deny`, so the judge cannot spawn an agent | yes |
| 3 | `.opencode/artifacts` **removed from the body** — the old fallback write path is gone | 0 mentions in all four instruction-file copies |
| 4 | The body names `judge-domain-relevance/<check-id>/judge-domain-relevance.md` and names the precedence skill | yes |

The single write folder is now the only writable path the judge is *told* about, and the only one its
tools allow.

---

## 4. The skill was real work, not a rename

Copied from `judge-cognitive-content-brain-precedence`, then adapted: name, description, and the
table row that says the judge is **handed** material rather than carrying its own model.

**Then it was read, and reading found one fault:** the skill said *"If you were handed none, say the
**basis** was missing"* — but a judge is handed a **declaration**, not a basis. A basis is the thing
a judge checks against; a declaration is what it is given. Left uncorrected, the judge would have
reported the wrong word for the most important thing it can be told is missing. Fixed to
"declaration was missing."

Kept deliberately, unchanged:

- **The precedence sentence**, word for word. Checked against the other two judges: three files, **one**
  distinct wording.
- **"One, two, or all three."** `plan.md` called this a leftover to fix. It is correct — a brain folder
  may hold one, two, or all three parts, and only what is there governs. "Fixing" it would break a
  working skill.

No donor leftovers: zero hits for `cognitive`, `decision`, `scout`, `spawn`, `jcog`, `jtrace`,
`basis`, "only reader", or "carries its own".

---

## 5. The plan's build order was wrong, and the engine caught it

Section 16 originally said: hand-bootstrap, `jdom build`, *then* fix the identity and copy the skill.

**The first bootstrap refused:**

```
live global is missing its skills: judge-domain-relevance-brain-precedence
```

The guard needs the skill to exist before the payload can be built. The plan had the last two steps
before the one that needed them. This is the guard doing its job, found by the guard, not a defect in
the engine — and section 16 is now amended with the corrected order and the reason.

---

## 6. Three sharp edges, confirmed rather than assumed

Each was checked on a throwaway machine, and each was checked against the donor so we know whether a
difference is ours or inherited.

**`init` overwrites without asking.** Running it twice destroys a hand edit, with no prompt and no
backup. Confirmed, and confirmed identical to the donor's behaviour. Documented in the kit README.

**A downgrade is refused even with `--force`.** `update --force` rewrites drift at the *same* version,
but it will not move a project *backwards* — including when the engine's payload is older. The
message says what to do: re-run `build` to re-bake and advance the version. Matches the donor.

**An unknown command exits 0.** `jdom frobnicate` prints the help and exits **0**; so does no
arguments. Verified the donor behaves identically, so this is inherited, not introduced. It means a
script that typos a sub-command gets no failure signal — worth knowing, not worth changing here.

One more, worth writing down because it surprised us: **`check` with no path checks the current
directory**, not the live global. It only falls back to the live global when the current directory is
the engine folder itself. Our first test run called `check` from the repository root and got a DRIFT
report about a directory that simply has no judge files — correct behaviour, wrong assumption on our
part.

---

## 7. What was checked

Two suites on disposable copies. Nothing touched the real `~/.config`.

**The guard — 11 cases, all passing.** Folder deleted, `SKILL.md` deleted, zero-byte, ten-byte stub,
no frontmatter, frontmatter opened but never closed, name ≠ folder name — all seven **refused, with
the version and the payload held byte for byte**. Complete good skill, name quoted, another agent's
skill renamed into place — all three **accepted**. Eleventh case: a skill the payload has no key for
is refused **and named**.

**The machine — 71 assertions, all passing.** Bootstrap, build, version moves, live check, `init` on a
fresh project (identity, one skill, empty `commands/`, empty `judge-domain-relevance/`, **no**
`.mental-model/` anywhere, no payload in the project), stamp correctness, installed files identical to
live apart from the stamp, `init` twice, `update` forward-only, downgrade refused with and without
`--force`, `--force` at equal version, drift reported by `check`, `check` writes nothing, a refused
bake moves nothing, the whole command surface, and `init` defaulting to the current directory.

**File facts:** kit and live byte-identical on all five files; no payload in the kit; precedence
sentence identical across all three judges; **zero** video words across kit, live and payload; 172
old verdicts still in place (7 root, 165 ontology); the other two judges' engines untouched at
1.0.1 and 1.0.4.

**OpenSpec:** `openspec validate --specs --strict` passes.

---

## 8. A mistake I made and fixed, in full

While comparing the donor's downgrade behaviour, I pointed `JCOG_LIVE_GLOBAL` at a probe directory and
ran a real `jcog build`. That **re-baked the Cognitive-Content Judge's live payload from the probe
and moved it 1.0.4 → 1.0.5.** A finished agent's live state, changed by me, by accident.

Fixed immediately: version set back to 1.0.4, payload re-baked from the real live global, `jcog check`
reports in sync at 1.0.4, kit matches live again at 1.0.4. No consumer project was left behind by it.
Verified, not assumed.

It is written here because the honest version of this report includes it. Nothing else in TASK-026 or
TASK-027 was disturbed, and the two finished judges' versions are exactly where the plan says they are.

---

## 9. Disclosure

- **The Builder tested the Builder's own work.** The owner chose self-testing for this task. **No
  independent agent checked any of this.** There is no separate tester and no assurance report for
  TASK-027. `plan.md`'s claim that a separate session tests this one is false.
- **The judge has never been run.** Nobody has watched it answer a question, write a verdict into
  `judge-domain-relevance/`, or hand back a path. Everything above is a file-level and engine-level
  fact. The judge's actual behaviour on real work is **untested**, and that is the owner's to watch.
- **Three test runs failed before the suites passed — all three were our own wrong expectations, not
  engine defects.** Hardcoded version numbers where the kit's version is whatever live was at copy
  time; a `check` run against the wrong directory; and `--force` tested while the engine was older
  than the project, where refusing is correct. Each was traced to the real behaviour and the test
  fixed. The engine was not changed to make a test pass.
- **`bash: allow` is still unrestricted**, so the single write folder is a rule the tools enforce
  rather than a wall. All three judges carry this; changing one alone would make them inconsistent.
  Recorded in the kit README and in agreed-plan §14.
- **172 old verdicts were not touched**, including 7 written by this judge. Some belong to other
  judges. They are history.
- **The jcog `package.json` metadata defect was found here and not fixed here** — correctly, since it
  is TASK-026's file. It has since been fixed at the owner's instruction; see §2 and
  `TASK-026/plan-fix-package-metadata.md`.
- **Registry entry 11's heading and body disagree** — it is headed `✅ DONE` while its body says
  unticked. Not ours to fix; the Builder is not the ticker.
- **Nothing was ticked. Nothing was committed.** No file in `decision/`, `jtrace` or `jcog` was
  edited. The only files changed outside this task's own scope are `.gitignore` (a comment and one
  removed ignore line) and the `jcog` live payload, which was damaged and restored.