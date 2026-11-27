# TASK-022 — Software Assurance report — Decision agent

**Tested independently 2026-10-03 by the Software Assurance Agent.** This is *not*
builder-authored. The Builder's own `testing-report.md` and `implementation-report.md` were read
first, their claims were used as the test list, and every claim was re-derived from a run rather
than accepted. Where a claim did not survive, it is named below.

**Verdict: `entry 9` must not be ticked.** Three real faults, three documentation errors, two
wording over-claims. The engine's mechanics are genuinely sound — 33 of 39 checks pass, including
both gaps the Builder admitted were untested — but a build kit that drifts from its live setup and
a baker that silently ships a broken payload are not "done".

---

## 1. What was run, and against what

Every mutating test ran against **copies under `/tmp`**. The live setup was never written to.

| | |
|---|---|
| Harness | `/tmp/opencode/dcon-t2/` (created, then deleted) |
| Disposable `HOME` | `/tmp/opencode/dcon-t2/home` — `agent/decision-agent.md` and both skills copied from live |
| Engine under test | two copies: the **kit** engine (`decision/engine/`, no payload) and the **live** engine (`~/.config/opencode/decision/`) |
| Target projects | `proj` (fresh), `proj-old`, `proj-b` (override), `proj-cwd` (bare init), `proj-noskill`, `empty-dir`, `empty-dir2` |
| Simulated older engine | `engine-old`, `package.json` version rolled to `0.9.0` |
| Simulated second live global | `home-b`, identity given a marker line |
| Baseline | live engine **1.0.2**, `dcon check` clean, 3 managed files, none drifted |

`DCON_LIVE_GLOBAL` was used for every run so the real `~/.config/opencode` was never a bake source.

### Live integrity — proven, not assumed

At the end of the run, all seven live files were compared against the copies taken **before** the
first test:

```
bin/dcon.mjs  lib/bake.mjs  lib/master.mjs  package.json      unchanged
agent/decision-agent.md                                       unchanged
skills/decision-brain-precedence/SKILL.md                     unchanged
skills/decision-consultation/SKILL.md                         unchanged
```

`dcon check ~/.config/opencode` still reports in sync at v1.0.2. `~/.local/bin/dcon` still resolves
to the live `bin/dcon.mjs`. All `/tmp` artefacts were removed.

---

## 2. Results — 39 checks

`HOME` and `DCON_LIVE_GLOBAL` are set in every command below and omitted for brevity. All paths are
relative to the harness root.

| # | Check | Result |
|---|---|---|
| T1 | A fresh kit copy with no payload refuses to run | **pass** — exit 1, `ERR_MODULE_NOT_FOUND` on `lib/master.mjs` |
| T2 | The hand-run bootstrap bake creates the payload | **pass** — `{"bytes":16504,"skills":2}` |
| T3 | `--version` works after bootstrap | **pass** — `1.0.1` |
| T4 | `build` #1 advances the version and rewrites the payload | **pass** — `1.0.1 → 1.0.2`, mtime `11:33:50 → 11:34:00` |
| T5 | `build` #2 immediately after advances again and rewrites again | **pass** — `1.0.2 → 1.0.3`, mtime → `11:34:02` |
| T6 | The payload lands at `lib/master.mjs`; no `lib/lib/` | **pass** — one `master.mjs` in the tree |
| T7 | The payload carries no version stamp; `MODEL` is empty | **pass** (behaviour) — `MODEL = []`, zero real `generatedBy`; docs wrong, see **D1** |
| T8 | `init` in a brand-new empty folder | **pass** — exactly 3 files, `commands/` empty, `decisions/` empty |
| T9 | No `.mental-model` and no `knowledge-base/` anywhere | **pass** — 0 paths; the only `mental model` hits are prose saying it owns none |
| T10 | `check` on a fresh project | **pass** — in sync, 3 managed files, exit 0 |
| T11 | `check` writes nothing | **pass** — md5 *and* mtime identical across the call |
| T12 | Injected drift is detected | **pass** — names the changed file, exit 1 |
| T13 | `update --force` restores drift | **pass** — rewrote 3 files, check clean again |
| T14 | `init` run twice at the same version changes nothing | **pass with a note** — content identical, **mtime changes** (it rewrites unconditionally; see **W1**) |
| T15 | Hand edit + `update` at the same version | **pass** — the edit survives |
| T16 | Hand edit + **`init`** at the same version | **FAIL** — the edit is silently destroyed. See **W1** |
| T17 | `decisions/` is never touched, even across a version bump | **pass** — md5 and mtime both identical after `build` + `update` |
| T18 | A version bump rewrites the instruction files | **pass** — `1.0.3 → 1.0.4`, all three restamped |
| T19 | An older engine refuses to update a newer project | **pass** — `0.9.0` vs installed `1.0.4`; nothing written, not even mtime |
| T20 | `--force` does **not** override the ahead guard | **pass** — still refused |
| T21 | **A newer engine moves an older project forward** | **pass — new** — `0.9.0 → 1.0.4`, check clean. Closes a gap the Builder listed as untested |
| T22 | **`update --force` over a partial install** | **pass — new** — one skill and the whole `commands/` layer deleted, then fully restored. Closes a gap the Builder listed as unknown |
| T23 | `DCON_LIVE_GLOBAL` is honoured and isolated | **pass** — marker installed from root B; root A and its project untouched |
| T24 | Bare `init` with no path resolves the cwd | **pass** — wrote into `proj-cwd` |
| T25 | An unknown `decision-*` skill fails the bake loudly | **pass** — exit 1, names it, **version preserved** |
| T26 | **A *missing* skill fails the bake loudly** | **FAIL** — the bake succeeds with `1 skills`. See **F1** |
| T27 | `node --check` on every engine source | **pass** — 4/4 OK, kit and live |
| T28 | Zero video wording in the 8 build-written files | **pass** — **0** whole-word and **0** substring for `video`, `ffmpeg`, `remotion`, `clip`, `shot`, `Shorts Studio` |
| T29 | Identity write scope is `**/decisions/**` and nothing else | **pass** — `edit` and `write` both `*: deny` + `**/decisions/**: allow`; the only path token in the file is `decisions/` |
| T30 | The identity names no other agent, and names both of its own skills | **pass** — 0 hits for 10 other agent names; names `decision-brain-precedence` and `decision-consultation` |
| T31 | The two-model rule is real | **pass** — identity line 36 "the workspace being worked in wins on a clash"; the skill states it in 4 places |
| T32 | Kit copies are byte-identical to live | **pass** — identity, both skills, `bin/dcon.mjs`, `lib/bake.mjs` |
| T33 | The kit ships no payload; exactly one identity; the loose copy is retired | **pass** — no `engine/lib/master.mjs`, one identity, no loose `decision/decision-agent.md` |
| T34 | **The kit engine version matches the live engine version** | **FAIL** — kit `1.0.1`, live `1.0.2`. See **F2** |
| T35 | **The kit root README exists** | **FAIL** — `decision/README.md` is absent. See **F3** |
| T36 | `openspec validate --all` | **pass** — 16 passed, 0 failed |
| T37 | `decision/` is tracked, other hold-outs intact, no commit | **pass** — not ignored; no `decision/` line remains; `git log -1` is the ontology commit; `decision/` is untracked and unstaged |
| T38 | Registry entry 9 is recorded and not ticked | **pass** — line 181, `built 2026-10-03, not yet ticked`, and it discloses that the testing was the Builder's own |
| T39 | The live setup is unchanged by this testing | **pass** — see §1 |

---

## 3. Faults

### F1 — the bake does **not** fail loudly when one of the two skills is missing

**Severity: real defect.** `engine/README.md` line 68 and `implementation-report.md` §2 both state
that the two skill names are fixed and *"Both must be present, or the bake fails loudly."* That is
false, and the failure mode is worse than a missing check.

```
rm -rf home-d/.config/opencode/skills/decision-consultation
DCON_LIVE_GLOBAL=$PWD/home-d/.config/opencode node engine-d/bin/dcon.mjs build
```

```
✓ Baked the live global into lib/master.mjs
  version:    1.0.4 → 1.0.5
  contents:   1 skills, no mental model
  size:       12184 bytes
  exit=0
```

The bake **succeeds**, reports `1 skills`, and **advances the version counter** — so the broken
payload is stamped as the newest thing that exists.

Then the damage reaches the install path:

```
DCON_LIVE_GLOBAL=... node engine-d/bin/dcon.mjs init proj-noskill
FAILED — init could not complete: Cannot read properties of undefined (reading 'match')
exit=1
  files written:  .opencode/agent/decision-agent.md
                  .opencode/skills/decision-brain-precedence/SKILL.md      <- 2 of 3
```

`init` **crashes halfway through and leaves a half-installed, broken project behind**, and
`dcon check` on that project crashes with the same error instead of reporting anything. The payload
is missing the `DECISION_CONSULTATION_SKILL` key, so `STAMPED[skill.key]` is `undefined` and
`stampMarkdown(undefined, …)` throws on `.match`.

**Cause.** `lib/bake.mjs` guards only one direction — that every `decision-*` skill it *finds* has a
key (`unknown`, lines 87–94). It never checks that *both* expected skills were *found*. The
`SKILL_KEYS` table is a lookup, not a checklist.

**Fix.** After collecting `skillNames`, assert that every key in `SKILL_KEYS` was resolved, and
throw the same way `unknown` throws — before any write, so the version does not move.

**Reachable in practice** whenever a skill is renamed, removed, or half-copied in the live global.
A loud refusal is exactly the case this check exists for.

### F2 — the kit engine has drifted from the live engine

**Severity: real drift, contradicting the plan.**

```
kit  decision/engine/package.json           1.0.1
live ~/.config/opencode/decision/package.json  1.0.2
```

All three sibling kits match their live engine exactly:

| kit | kit engine | live engine | |
|---|---|---|---|
| ontology | 1.0.8 | 1.0.8 | match |
| product-management | 1.0.3 | 1.0.3 | match |
| video-editing-methodology-framework | 1.0.15 | 1.0.15 | match |
| **decision** | **1.0.1** | **1.0.2** | **drift** |

The name correction rebuilt the payload `1.0.1 → 1.0.2` in the live setup, but `engine/package.json`
was never re-copied into the kit. `plan.md` §6 requires the kit to be *"kept matching it by copying
files across"*, and `implementation-report.md` §1 presents the engine as *"same three sources"*.

The engine *code* is in parity — only the version stamp is behind. It is a one-line fix, but it is
the exact drift the kit exists to prevent, and it is the one thing a fresh rebuild inherits: a new
owner bootstrapping the kit starts the version counter at `1.0.1` again.

### F3 — `decision/README.md` does not exist

**Severity: missing file, and the kit is structured the wrong way round.**

`agreed-plan.md` §6 lists the kit as:

```
decision/
├── engine/
├── live-global/
├── data-workspace/
└── README.md        how to install it
```

and `plan.md` §2 named *"No README anywhere in the kit"* as real missing work. The README that
exists is at `engine/README.md`, and **all three sibling kits have the README at the kit root and no
`engine/README.md` at all**:

| kit | kit root `README.md` | `engine/README.md` |
|---|---|---|
| ontology | present | absent |
| product-management | present | absent |
| video-editing-methodology-framework | present | absent |
| **decision** | **absent** | **present** |

The content is good — `engine/README.md` explains the three files, the four commands, the bootstrap
bake, and `DCON_LIVE_GLOBAL`, and would satisfy `plan.md` §14.4 on its own. The fault is placement
and deviation from the established convention, not quality. A newcomer opening `decision/` sees no
README at all.

---

## 4. Documentation errors

### D1 — "the payload is stamped with a version" is false, in two places

`implementation-report.md` §2.2:

> "The payload carries no version of its own — it carries `generatedBy: "<version>"` inside the
> three files."

`engine/README.md` line 36:

> "`lib/master.mjs` is the baked master copy, stamped with a version."

Both are wrong, and the first sentence contradicts itself. Proven:

```
grep -c 'generatedBy' lib/master.mjs     →  1
```

The single occurrence is a comment: *"The program injects `metadata.generatedBy: <program version>`
at write time."* Decoding the three payload templates: `IDENTITY`, `BRAIN_PRECEDENCE_SKILL`,
`DECISION_CONSULTATION_SKILL` — frontmatter keys `name, description, mode, permission` and
`name, description`, **`has generatedBy: false`** for all three.

The version lives in `package.json` only. `stampMarkdown()` injects the stamp into the **target
project's** files at write time.

This is also why two consecutive builds produced **byte-identical payloads** while the version moved
`1.0.1 → 1.0.2 → 1.0.3`. That behaviour is **correct** — the inputs did not change — but the
documentation makes it look like the payload is not being rewritten. The payload *is* rewritten
every time; its mtime changed on all three builds.

### D2 — `engine/README.md` describes `check` behaviour and attributes it to `init`

Line 31:

> "`dcon init` on a path with no Decision files in it prints a message and checks the master copy
> instead, so running it with no argument is safe."

`init` has no such branch. `cmdInit` writes unconditionally. Run in an empty folder it printed the
normal setup message and wrote 3 files. The fallback belongs to `cmdCheck` (lines 550–555), and it
works there:

```
$ node dcon.mjs check          # in a folder holding no Decision files
No path given and …/empty-dir2 holds no Decision files; checking the live global instead.
✓ live global … is in sync with the baked payload (v1.0.4)
```

The sentence is not merely misplaced — read literally it claims `init` does nothing on an empty
folder, which is the opposite of what a new owner needs to know.

---

## 5. Wording that over-claims

### W1 — "running it twice changes nothing" is true for `update`, false for `init`

`plan.md` §14.3 and `agreed-plan.md` §8.5 promise that at the same version *"a hand edit is neither
noticed nor overwritten"*. Verified:

| sequence | result |
|---|---|
| hand edit → `update` (same version) | edit **survives** ✓ |
| hand edit → **`init`** (same version) | edit **destroyed**, silently ✗ |

`cmdInit` calls `writeInstructionFiles()` with no version check, so a same-version `init` overwrites
a hand edit with no warning. Confirmed by md5: the edited file changed.

**This is inherited, not a Decision regression.** `om.mjs`, `pman.mjs` and `vedit.mjs` all have the
same unconditional `cmdInit`. What is wrong is the documentation on both sides:

- `bin/dcon.mjs` lines 18–24 state that on the init/update path the program *"will not notice, will
  not warn, and will not touch your edit."* True for `update`; **false for `init`**.
- `plan.md` §14.3 and `agreed-plan.md` §8.5 state it with no command named.

Either narrow the claim to `update`, or give `init` the same version gate `update` has. Narrowing
the wording is the smaller change and matches the siblings.

A related nuance: `init` twice at the same version leaves **content** identical but changes
**mtime** on all three files, because it rewrites unconditionally. "Nothing changes" is true of the
bytes, not of the filesystem.

### W2 — a stray `.mental-model` is silently ignored, not a hard error

`engine/README.md` line 63: *"A mental-model file appearing in the master copy is a **hard error**,
not a warning."* Tested both readings:

| case | behaviour |
|---|---|
| an unknown `decision-*` skill in the live global | **hard error** — exit 1, named, version preserved ✓ |
| a `.mental-model/decision/model.md` in the live global | **silently ignored** — exit 0, bake succeeded, version advanced |

The safety outcome still holds: the model text never reached the payload (0 occurrences) and
`MODEL` stayed `[]`. So this is a wording precision fault, not a leak. But the sentence promises a
loud failure that does not happen, and the loud failure that *does* exist is for a different case.

---

## 6. Confirmed, and correctly disclosed

These were open questions in the Builder's report. Each was re-tested and each is a clean pass.

- **The update-forward gap is closed.** `testing-report.md` §5 listed *"No update-forward test"* as a
  gap. A `0.9.0` engine stamped a project; a `1.0.4` engine moved it forward to `1.0.4` and check
  reported clean.
- **The partial-install gap is closed.** `testing-report.md` §5 listed `init`/`update` over a partial
  install as unknown. With one skill and the entire `commands/` layer removed, `check` reported the
  missing file and `update --force` restored everything.
- **The absent payload is correct.** A fresh kit copy refuses to run until the baker is called by
  hand, exactly as `implementation-report.md` §2.1 describes.
- **No knowledge base is invented.** 0 `knowledge-base` paths. Its absence is correct.
- **No video wording.** 0 matches, word-boundary and substring, across all 8 build-written files —
  stricter than the Builder's own check. The one exception they disclosed
  (`live-global/README.md` naming `.opencode/artifacts/`) is a **path**, not a video word, and the
  sentence explains the path is gone on purpose.
- **The loose copy at the kit root is gone**, and the kit holds exactly one identity.
- **`decision-gate.ts` untouched**, as `plan.md` §13 requires.

### The known loose end, stated accurately

`testing-report.md` §5 called `decision/.opencode/skills/` *"the most likely real-world problem left
in the build."* It is smaller than that:

- the folder is still `brain-precedence` (unprefixed), while its `SKILL.md` declares
  `name: decision-brain-precedence` and is **byte-identical** to the live file — so opencode
  registers the prefixed name and there is no content drift;
- the agreed plan (A1/A4) requires the folder itself to be renamed, so the convention is broken;
- opencode will still read the folder, so the skill is present twice.

The Builder's claim that its contents *"were synced to the live versions"* is **true**. Only the
folder name and the duplication remain, and the owner still owes a ruling on deletion.

---

## 7. Not tested — the honest gaps

| Gap | Why it matters |
|---|---|
| **No agent was run** | Nothing spawned `decision-agent`. The engine's file mechanics are tested; the agent's behaviour — deciding, citing, writing into `decisions/`, handing back a path — is not. |
| **The two-model precedence is still unexercised** | `plan.md` §9 and §14.17 require a tester to *show the workspace's model winning a real disagreement*. Not attempted. The rule is present in the identity and the skill (T31), which is the most that can be checked without running the agent. |
| **`decisions/` end-to-end** | §14.16 wants an agent consulting, receiving a path, and reading a real file out of it. Only the engine's non-interference with `decisions/` was tested (T17). |
| **Windows / non-Linux** | The `HOME` override the whole harness depends on was confirmed for Linux only. |
| **No concurrent-use test** | Two `dcon` runs at once remains unexamined. |
| **No full-repo diff** | Whether anything outside `decision/` and `.gitignore` moved was not checked beyond `openspec validate` and the registry entry. |
| **TypeScript was not compiled** | `plugins/decision-gate.ts` is out of scope per plan §13 and was not type-checked. |

---

## 8. Recommendation

**Do not tick `entry 9`.** The mechanical core is solid — 33 of 39 checks pass, including both gaps
the Builder flagged, plus drift detection, partial-install recovery, the ahead guard under `--force`,
and byte-level kit/live parity.

Order of work:

1. **F1** — make the bake assert that *both* skills resolved. This is the only defect that can
   corrupt an install, and its failure mode is a silent bad bake plus a half-written project.
2. **F2** — re-copy `engine/package.json` into the kit so kit and live agree at `1.0.2`.
3. **F3** — move the README to the kit root, matching all three siblings.
4. **D1, D2, W1, W2** — correct four statements of fact. Cheap, and two of them are the kind of
   sentence a future reader will act on.
5. **The owner's ruling on `decision/.opencode/skills/`** — still outstanding from the Builder.
6. Then an independent run of the **agent itself**, with a genuine two-model disagreement, for
   §14.16 and §14.17. No file-level test can close those two.