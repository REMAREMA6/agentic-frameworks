# publish-agent-engines — decisions settled by grilling (the owner's rulings)

Recorded: 2026-11-01 · Task: `openspec/tasks/publish-agent-engines/task.md` (read-only for me)
Where my work lives: `developer-workspace/` — the owner ruled no further writes into `openspec/`.
Status: **frontier closed.** These are the owner's answers, not my inferences.

## Ruling 2 (2026-11-01) — how the build happens, and it supersedes my plan

The owner's ruling, given after I twice proposed pointing a build setting at the kit. Recorded in his
sense, not mine:

> **The kit contains everything you need to build. When you come, you take the materials, you read the
> instructions, and then you build. There is no function to run. You are the one doing the building.**

What that means, exactly:

1. **The kit holds materials + a written recipe.** The recipe is instructions for an agent to follow:
   "the identity file is at `live-global/agent/<name>.md`; put it in the engine's `payload/agent/`", and
   so on. Every path is **relative to the kit's own folder**.
2. **The agent builds by hand, following the recipe.** No bake function runs, no build script executes,
   no setting is pointed at the kit. My earlier proposal — setting `<PREFIX>_LIVE_GLOBAL` to the kit — is
   dead: that is "holding the cow while milking it"; it only works while I stand there.
3. **No hardcoded location anywhere.** Absolute paths are forbidden in the recipe, because
   agentic-frameworks is meant to be **forked to another machine** and an absolute path breaks the moment
   it is. If a recipe cannot be followed on a fresh clone from its own folder alone, the recipe is wrong.
4. **Consequence for the plan:** task 4 becomes "write the recipe into the kit, then assemble the engine
   by hand following it" — not "prove a build script reads the kit". The proof is that the recipe contains
   no absolute path (verified by search) and that a fresh reading of it reproduces the same file list.
5. **The kit never becomes functional.** The existing `bake.mjs` files stay exactly as they are; they are
   not rewritten, and no new runnable build code is added to any kit.

## The corrected model — the kit is NOT the engine

I had this backwards and the owner corrected it. The whole setup rests on it:

| thing | what it is | where it lives | runs? |
|---|---|---|---|
| **the kit** | a workspace of materials — identity, skills, mental model, commands, PDFs and evidence — **plus the recipe for building** | `agentic-frameworks/<agent>/` | **never** |
| **the engine (local repo)** | the functional, filtered product built from the kit | `~/engines/<agent-name>/` | yes |
| **the GitHub copy** | the private repo the local repo is pushed to | `github.com/lordwhitefire/<agent-name>` | yes |
| **the installed copy** | what the owner actually works with | opencode / npm global | yes |

The kit is the source of all three. Nothing is ever edited in the live copy, the GitHub copy or the
installed copy — the mixed-up editing in the live copy is exactly what left
`product-management-agent`'s kit behind its own live identity, and that is the failure mode this
whole pass exists to end.

## The flow, in the owner's words made exact

- **New agent:** create the kit here → build the engine → **owner** pushes the repo → **owner**
  installs → works → next.
- **Change an agent:** edit in the kit → rebuild the local engine repo → **owner** pushes →
  **owner** runs the update command.
- The engine is rebuilt from the kit every time. The kit never becomes functional. Materials the
  build needs are *organized* in the kit; they are not *code* in the kit.

## Decisions

| # | decision |
|---|---|
| D1 | **One commit per task** after planning: each task complete and verified → one path-scoped commit, nothing pushed. |
| D2 | **Private** GitHub repo **and private** npm package per agent, one each, owner scope `lordwhiteire`, package `@lordwhitefire/<agent-name>`, registry `npm.pkg.github.com`. |
| D3 | **Plan all sixteen; execute one agent at a time**, stopping to show the owner after each. Nothing half-built sits open. |
| D4 | **The owner does the pushing and the npm work.** I never run `gh repo create`, `git push` or `npm publish`. I prepare, vet, and hand over ready commands. |
| D5 | **All sixteen publish at 1.0.0.** The local version counters (1.0.1–1.0.15) are recorded as deliberately overridden in each engine's README. |
| D6 | **A separate tester agent runs `testing.md` at the end**, independently. My per-agent evidence is the builder's record, not the verdict. |
| D7 | **Everything of mine is written in `developer-workspace/`.** The task file names an openspec report path; the owner's ruling wins and the divergence is stated in the report header. |
| D8 | **Evidence per agent** = the command plus its key output lines, one file per agent under `developer-workspace/`. |
| D9 | **push needs no token** — an SSH key already authenticates as `lordwhiteire`. **publish needs exactly one token** with `write:packages`, held in the environment only, never in `~/.npmrc` and never in a file. `npm login` was considered and rejected for exactly that reason: for GitHub Packages it writes the same token into `~/.npmrc`. |

## What goes into the engine package

Identity + skills + engine code + **the mental model, filtered, where one exists** + **commands,
where they exist**. The bulk materials — PDFs, evidence, eval artefacts — stay in the kit and are
**not** published. The exact file list and the size are shown to the owner before the pilot is
pushed.

## What the engine check found (the reason the pass has real work in it)

Read-only investigation of the seven existing engines, 2026-11-01. Recorded, not acted on:

1. **All seven build from the wrong source.** Every bake reads `~/.config/opencode` (the machine's
   live global), not the kit. The kit is a stale photocopy. The spec demands kit-sourced builds.
2. **None is publishable.** `private: true`, unscoped names, no README, no `repository`/`license`/
   `files`.
3. **`product-management-agent` installs a stale identity** (baked Oct 2, live rewritten Oct 7 with
   "Plan first, always"). Its own `check` reports DRIFT. This is the mixed-up-setup symptom.
4. **Two name mismatches** (folder `decision` vs package `decision-agent`; folder
   `video-editing-agent` vs package `video-editing`).
5. **No install-date stamp, no per-workspace chooser record, and `update`/`init` overwrite hand
   edits silently** — the three things the refresh verb must fix.
6. **A fresh machine cannot rebuild**: kit `live-global/` trees are shaped so the build can't read
   them; five kits are untracked in git; `lib/master.mjs` is missing from every kit's engine folder.

Per-engine verdict: ontology-manager *partly*, decision *partly*, video-editing-agent *partly*,
judges ×3 *partly*, product-management-agent *no* (stale). None delivers the plan's job.

## The three kit repairs (permission: granted)

The only changes allowed inside the kits, hashed before and after each:

1. the folder the build reads, named where the build looks;
2. `product-management`'s kit identity copy brought level with the live, currently-working version;
3. the build recipe written into the kit (so the how is recorded where the materials are).

## Still to settle during execution, not guessed

- the exact shape of the thin kit-side builder (proved on the pilot first);
- the pilot's package file list and size, shown to the owner before the push;
- the refresh verb's exact prompts, proved against a real version bump at the close.
