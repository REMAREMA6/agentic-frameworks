# The seven bakes — shape and differences (task 2)

Recorded 2026-11-01 by reading `~/.config/opencode/<engine>/lib/bake.mjs` and `bin/<cmd>.mjs`.
**Recorded, not harmonised.** Nothing here was changed; the harmonising question belongs to the owner.

## The common shape (all seven)

1. **An ES module exporting one function** — `bake(liveGlobal)` — whose argument is a *path* to a config
   root holding `agent/`, `skills/` and (where the agent has one) `.mental-model/`.
2. **The source of truth is the machine's live global**, `os.homedir()/.config/opencode`, overridable by
   `<PREFIX>_LIVE_GLOBAL` (six of seven; `video-editing-agent` has no such export). The bake never reads
   the kit — `bin/om.mjs` says so in its own header.
3. **It waits for the identity file** plus the skill directories whose names match the engine's prefix, and
   it *fails loudly with a hint* when something is missing or an unknown key appears. Five of seven check
   for a hollow (frontmatter-less or truncated) `SKILL.md`.
4. **The output is a generated `lib/master.mjs`** holding a `STAMPED` object (the payload: identity, the
   skills, and any mental-model files as `[rel, kind, content]`) — plus a `MODEL` array. `lib/master.mjs`
   exists on disk in all seven.
5. **The version is stamped by the CLI, not the bake.** `bin/<cmd>.mjs` reads `PKG.version` into
   `<ENG>_VERSION` and writes `generatedBy: "<version>"` into the emitted files' frontmatter (the video
   engine appends an HTML comment instead). The bake never touches the counter.
6. **The CLI's `build` verb owns the counter:** bake → `nextVersion()` (patch bump) → rewrite
   `package.json` (`om.mjs:754`) → bake again, so a failed bake leaves the counter alone.
7. **Every `package.json` is `{name, version, private: true, type, description, bin, main}`** — unscoped,
   no `repository`, no `license`, no `files`, no README anywhere in the seven engine folders.

| engine | package name | version | payload it builds | reads model | reads commands | guards |
|---|---|---|---|---|---|---|
| `decision` | `decision-agent` | 1.0.3 | IDENTITY, SKILL[{2 named keys}], `MODEL = []` by design | no | no | missing/unknown/SKILL.md |
| `judge-traceability` | `judge-traceability` | 1.0.1 | IDENTITY, BRAIN_PRECEDENCE_SKILL | no | no | missing/unknown/SKILL.md |
| `judge-cognitive-content` | `judge-cognitive-content` | 1.0.4 | IDENTITY, BRAIN_PRECEDENCE_SKILL | no | no | + hollow/truncation |
| `judge-domain-relevance` | `judge-domain-relevance` | 1.0.1 | IDENTITY, BRAIN_PRECEDENCE_SKILL | no | no | + hollow/truncation |
| `ontology-manager` | `ontology-manager` | 1.0.8 | IDENTITY + 3 skills under named keys + model walked (text/base64) | yes | no | missing/unknown/SKILL.md |
| `product-management-agent` | `product-management-agent` | 1.0.3 | IDENTITY + 7 skills (one per CIRCLES letter) + model walked | yes | no | missing/unknown/SKILL.md |
| `video-editing-agent` | **`video-editing`** | 1.0.15 | IDENTITY, `SKILLS[]`, `COMMANDS[]` (10), model as `[rel,"utf8",c]`, `SKILL_EXCLUDE` | yes | **yes** | SKILL.md/exists only — **loosest** |

## The differences that matter for this pass

- **`video-editing-agent` is the odd one out** and the reason it goes first in the loop (task 10): a
  positional payload instead of keyed objects, it also bakes `commands/`, ships skill `references/` files,
  has no `<PREFIX>_LIVE_GLOBAL` export, no existence checks, and its bake crashes with a raw
  `ENOENT` instead of the graceful hint the others give.
- **`judge-traceability` lacks the hollow-`SKILL.md` check** that the other two judges gained after a
  truncation bug — a difference, recorded, not fixed here.
- **Two package names do not match their folders** — `video-editing-agent`/`video-editing` and
  `decision`/`decision-agent` — so neither can take a repo named after its folder without a decision.
- **The judges carry a 2-file install** (identity + brain-precedence skill); their kits hold hundreds of
  eval artefacts that are correctly *not* baked.
- **The mental model is walked and appended with a stamp** in ontology and product-management, but written
  **verbatim** in video-editing; `decision` and the judges carry none by design (documented in-code).

## What this means for the plan (stated, not acted on)

The common shape is a *good* machine pointed at the wrong input: all seven read the machine's live global
rather than the kit. The plan's task 4 feeds the **kit** into that machine instead of rewriting it — which
is what the owner granted. The unpublishable packaging (`private: true`, unscoped, no README, no
`files`) is the pilot's task 6, not this record's.

## Not checked here

- Whether any bake produces a correct payload at runtime (the separate read-only engine check of
  2026-11-01 covers behaviour; this record covers shape).
- The kit-side `engine/` copies, whose `lib/` holds only `bake.mjs` — recorded in the gap table.
