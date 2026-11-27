# TASK-030 — Build the Product Management agent the way video and ontology are built

**Registry entry 6 of 12.** This agent is being built from nothing, so there is nothing to fix — the
work is to build it once, in the right shape.

**If you read nothing else, read this:** video and ontology are the two finished examples. This plan
follows the same shape as both. The shape itself is `agentic-framework-plan-v10.md`. Where this plan
and an older file in this folder disagree, this plan wins.

**One thing this plan does not do, on purpose:** it does not build the mental model. The owner has
already built it. It is finished material, and this plan's only job is to put it where it belongs. If
you find yourself writing model prose, you are off the task — stop and report.

## The words this plan uses

- **The live setup** — where the agent really lives: `~/.config/opencode/`, with the engine at
  `~/.config/opencode/product-management-agent/`. It is the **only place anything is run**, and it is
  the **truth**. If the kit and the live setup ever disagree, the live setup is right.
- **The build kit** — the `product-management/` folder in this repo. Reference material. You read it
  and copy from it. **You never run anything inside it.**
- **The payload** — one generated file, `lib/master.mjs`. A command builds it from the live setup. It
  is never written by hand, and it is **not shipped in the kit**.
- **The model** — the agent's own thinking, **already built by the owner**. In the live setup it is
  hidden in a dot-folder; in the kit the same content is plainly named. The agent never reads it. It
  is there for the Decision agent and the 3 judges.

---

## Part 1 — What exists right now

Two things exist. Both are finished material. Neither is run.

**1. The knowledge base** — `product-management/intent/knowledge-base/`, **25 files**:

| Pack | Files | What it holds |
|---|---|---|
| `circles/` | 8 | The CIRCLES method — the agent's core method |
| `continuous-discovery/` | 3 | Teresa Torres |
| `prioritization/` | 4 | RICE, plus two academic papers |
| `product-model-svpg/` | 8 | Cagan / SVPG product model and discovery |
| `shape-up/` | 1 | Ryan Singer's Shape Up |
| `sources.md` | 1 | The index — where every file came from |

**2. The mental model** — `product-management/mental-models/product-manager/`, **11 files**, built by
the owner and **complete**:

`mental-model.md`, `decision-model.md`, `cue-strategy-model.md`, `judgment-criteria-model.md`,
`source-map.md`, `build-report.md`, `extraction-log.md`, `traceability-audit.md`,
`traceability-verdict.md`, `cognitive-content-verdict.md`, `relevance-verdict.md`.

**You do not touch the content of either.** You move files. Step 5 copies the model into place; nothing
in this plan edits a model file, a knowledge-base file, or a verdict.

**What does not exist yet:** the identity, the seven skills, the engine, the command, the kit's
`live-global/`, the `engine/`, the `data-workspace/`, the `README.md`, and anything at all live in
`~/.config/opencode/`.

---

## Part 2 — Build the live setup first

This is the half that runs. Do it before the kit exists.

1. **Copy ontology's engine as the starting point.** Do not write one from scratch. Ontology's is the
   closer of the two references: it has `build`, `init`, `update` and a read-only `check`, and no
   tool commands. Video's engine has ten commands wired to ffmpeg, and none of that applies here.

   ```bash
   cp -r /home/lordwhitefire/agentic-frameworks/ontology/engine \
         ~/.config/opencode/product-management-agent
   ```

2. **Rename the command inside it.** `om.mjs` → `pman.mjs`, and `om` → `pman` where the command line
   is printed. Nothing else about the engine changes.

3. **Change the names it looks for.** Ontology's engine knows its own file names. It must now know
   ours. Near the top of `pman.mjs` there is a short list of exact paths — the identity file and the
   skill paths. Change them to `agent/product-management-agent.md` and the `product-management-*`
   skills this plan sets out in Part 5. **Also change the model folder name** in the same list:
   ontology's engine looks for `.mental-model/ontology`; ours must look for
   `.mental-model/product-management`. This one edit decides what the engine installs and what it
   manages.

4. **Put the command on `PATH`**, the way `om` and `vedit` are:

   ```bash
   ln -s ~/.config/opencode/product-management-agent/bin/pman.mjs ~/.local/bin/pman
   ```

5. **Copy the finished model into the live global, unchanged.** The owner's model is at
   `product-management/mental-models/product-manager/`. The live global wants it hidden, one folder
   per agent (v10 §2):

   ```bash
   mkdir -p ~/.config/opencode/.mental-model/product-management
   cp -r /home/lordwhitefire/agentic-frameworks/product-management/mental-models/product-manager/. \
         ~/.config/opencode/.mental-model/product-management/
   ```

   All 11 files, byte for byte. **Folder name is `product-management`, matching the agent** — the
   same convention as `.mental-model/ontology` and `.mental-model/video-editing`, so the Decision
   agent and the 3 judges can find it by the agent's name. The owner's build folder is called
   `product-manager`; that is where it was built, not where it lives. **Edit nothing inside.**

6. **Write the identity and the skills into the live global** — `~/.config/opencode/agent/` and
   `~/.config/opencode/skills/`. Part 5 says what they are. This comes **before** any build, because
   the build reads them. There is nothing to build from until they exist.

7. **Run the lifecycle, in the live setup:**

   ```bash
   pman build        # builds the payload from the live setup, advances the version
   pman --version
   pman check ~/.config/opencode
   ```

8. **Prove `build` really works.** Run it twice. The **payload file has to change**, not only the
   number. A version counter that moves while the file stays frozen is the exact failure video had.

9. **Test `init` and `update` on a throwaway folder** under `/tmp/opencode/`, never on the real one.
   Three cases must hold:
   - `pman init <folder>` writes the identity, the skills and the model into the folder, and creates
     the empty data folder.
   - `pman update <folder>` refuses when the folder's installed copy is **newer** than the engine, and
     leaves every file alone when it refuses.
   - `pman update <folder> --force` **still cannot** get past that refusal.
   Delete the throwaway folder afterwards and say so in the report.

---

## Part 3 — Build the kit by hand

The kit is a copy of the live setup, made by copying files across. **You do not run anything here.**

10. **Create `product-management/live-global/`** in the config-root layout:
    - `live-global/agent/product-management-agent.md`
    - `live-global/skills/product-management-*/` — the seven skills
    - `live-global/mental-model/product-management/` — the model, **copied in**, plainly named here.
      v10 §2 is explicit that the mirror need not be byte-identical to the hidden live global: compare
      the two by content and intent, not by diffing paths. This folder is the plainly-named visible
      copy the same content gets.
11. **Copy the engine in, byte for byte:**
    - `engine/bin/pman.mjs`
    - `engine/lib/bake.mjs`
    - `engine/package.json`
12. **Do not copy the payload.** `engine/lib/master.mjs` stays absent, on purpose. Nobody would ever
    read it here, it is the proven source of stale lies, and `pman build` recreates it exactly. The
    same rule video follows. Say this in the README, or the next reader files it as a broken kit.
13. **Create `data-workspace/` with a README.** The real one is created per project by `init`; the
    kit's is a placeholder and stays empty. v10 §2 requires the README — the empty folder alone
    leaves a builder guessing.
14. **Leave the knowledge base where it is**, at `intent/knowledge-base/`. It stays in the kit and is
    never installed into a project. There is no reason to move it.
15. **Leave `mental-models/product-manager/` where it is** too. It is the owner's build output and
    the historical record of how the model came to be. It is **not** the kit's model copy — step 10
    is. Do not delete it, do not move it, do not merge the two folders.
16. **Write `README.md`.** It must say, in plain words:
    - the kit is never operated, and no command is ever run inside it
    - `build`, `init`, `update` and `check` belong to the live setup only
    - the live setup is the truth, and the kit is rebuilt to match it
    - the payload is absent on purpose, and why
    - the kit's own `pman.mjs` will not run from here — it imports a payload the kit does not ship.
      That is expected, not a defect.
    - **the mental model was built by the owner and is finished** — `live-global/mental-model/` is a
      copy of it, not a thing this kit produces
    - how to build the live setup from the kit, step by step, and how to copy changes back
17. **Do not patch the import** in the kit's copy to make it loadable. Reference code stays reference
    code.
18. **No `lib/lib/` anywhere.**

---

## Part 4 — Git

19. **One `.gitignore`, at the repo root.** The kit does not carry its own.
20. **Remove `product-management/` from the root `.gitignore`** so the kit is tracked. It is a
    reference implementation now, like video and ontology. Fix the count in that file's comment —
    three kits are committed, nine are still held out.
21. Commit only when the owner says so.

---

## Part 5 — What the agent is made of

These are decisions, and the owner can overturn any of them before the Builder starts.

- **1 identity** — `agent/product-management-agent.md`. Who the agent is and where to look. It carries
  **no procedure**, and it names **no other agent**. Everything it does lives in a skill.
- **7 skills, one per letter of CIRCLES** — `product-management-comprehend`, `-identify`, `-report`,
  `-cut`, `-list`, `-evaluate`, `-summarize`. CIRCLES is a real, published method (Comprehend,
  Identify, Report, Cut, List, Evaluate, Summarize) and it is the method this agent works from.
- **0 commands.** The agent advises; it does not act on the product. There is no tool to wrap until
  there is a real action to wrap. Ontology ships zero commands for the same reason. Add one when there
  is something for it to do.
- **The method lives in the skills, not the identity.** Converting CIRCLES into something else must
  mean editing skills, never the identity.
- **Recommend, do not decide.** The agent's output is a recommendation with its reasoning and its
  sources. That rule goes in a skill.
- **The model is the owner's, already built.** This plan places it and never writes it. v10 §6 is
  plain: mental models are built separately, by the owner. Nobody on this task generates, extends,
  improves, or re-derives a single model file.
- **The model is thinking only, no linking** (v10 §5). It never tells the agent what to do or who to
  contact. That is a property of the finished model — the Builder verifies it, does not enforce it by
  editing.
- `pman check` counts what is actually there. The plan does **not** fix the model's file count in
  advance; the README prints what `check` reports.

---

## What is deliberately not done

| Thing | Why not |
|---|---|
| **Building or rewriting the mental model** | **The owner built it and it is finished.** v10 §6: mental models are built separately, by the owner. This plan places it and stops |
| Running anything in the kit | The kit is not operated. Ever. |
| Writing an engine from scratch | Ontology's is right there and is the closer fit |
| Shipping the payload in the kit | Nothing would read it, and it is the proven source of false states |
| Adding a `.gitignore` to the kit | One file governs the repo, at the root |
| Installing the knowledge base into projects | It is source material that stood behind the model, not instructions |
| Moving or deleting `mental-models/product-manager/` | It is the owner's build output and the record of how the model came to be |
| Moving the knowledge base | It is already in the right place |
| Pinning the kit's version to `1.0.0` | A version labels real content; a pinned one would invent one |
| Rewriting report history | Only pointers into things that no longer exist get corrected |
| Committing | Owner's call |

---

## How we will know it worked

1. `pman build` reads the live setup and writes `lib/master.mjs`, and running it twice changes the
   **file**, not just the version number.
2. `pman init` on a fresh folder installs the identity, the seven skills and the model, and creates an
   empty data folder.
3. `pman update` refuses an older payload over a newer install, leaves the files untouched when it
   refuses, and `--force` cannot get past it.
4. `pman check` reports the live setup and the payload agree, and writes nothing.
5. The live setup has the identity, the seven skills and the model. The kit's `live-global/` matches it
   by content, including all 11 model files.
6. **The model arrived intact.** All 11 files are byte-identical between the owner's
   `mental-models/product-manager/` and the live global's `.mental-model/product-management/`. A diff
   that shows anything is a failure, not a tidy-up opportunity.
7. The kit has no payload and no duplicate, and no `lib/lib/` anywhere.
8. The kit README says all seven things in step 16.
9. **No model file was written by the Builder.** Every model file's timestamp predates this task, or
   matches the copy. Say in the report that none was authored.
10. The model carries thinking only — no instructions, no "contact X", no procedure, no linking. This
    is checked, not edited.
11. One `.gitignore` in the repo, at the root. The kit is tracked. `openspec validate --all` passes.
