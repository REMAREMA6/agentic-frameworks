# Error log — the publish-agent-engines pass

Recorded so they are not repeated, and so a later reader can see what actually happened rather than a
tidied version. Each entry: what was seen, what I concluded, what was true, what it cost.

## E1 (2026-11-03) — a 404 read as "the publish failed". It was a typo in the command. I mis-diagnosed
twice and caused two failed runs.

**What was seen.** `npm install … @lordwhiteire/judge-domain-relevance` →
`404 … npm package "judge-domain-relevance" does not exist under owner "lordwhiteire"`. Two other judges
installed cleanly in the same session.

**What I concluded.** That the GitHub Actions run had not fired — that the tag had reached GitHub before
the workflow was on the default branch. I asked the owner to delete and re-push the tag, then again after
the first retry.

**What was true.** The owner's command was missing an `f`: `lordwhiteire` instead of
`lordwhiteire`. The package had been published by run #1 and had never moved. Copilot's reading was right
and mine was wrong: runs #2 and #3 existed only because of my re-push instructions, and they failed with
**409 conflict** — a version already published — which was itself the clearest evidence the first run had
succeeded.

**What it cost.** Two failed workflow runs, two wasted rounds, and the owner's time. The correct install
(`lordwhiteire`) worked first try.

**The rule, now written into every recipe:**
1. **A 404's URL is evidence. Read the scope it names before concluding anything about the publish** —
   an owner mismatch prints as "does not exist under owner", which is indistinguishable at a glance from
   "not published".
2. **Never delete and re-push a tag to "fix" a 404.** A re-push is a second publish; a version cannot be
   published twice, so it 409s. The first move is the Actions log — if a run succeeded, the package is
   there and the problem is on the install side.
3. **After pushing a tag, wait for the run to finish green before installing.** A 404 during the run means
   "not yet", not "failed".
4. **A partial-scope 404 across a batch of otherwise-identical installs points at that one command**, not
   at the pipeline — two judges installed while the third 404'd, which should have ruled out the workflow
   immediately.

## E2 (2026-11-03) — a hash that read "CHANGED" because the hashing script was wrong. Nothing had changed.

**What was seen.** `~/.local/bin` reported 63 entries and a different digest; minutes later the live
opencode config reported 3000 files and a different digest, where the baseline held 4345.

**What was true.** Both were my own measurement bugs:
- the first snapshot counted two **dangling symlinks** that the baseline snapshot had skipped;
- the second keyed files by **basename**, so same-named files overwrote each other (4345 real files
  collapsed to 3000 unique names) — which also explains the different digest.

Re-hashed correctly (keyed by relative path, unreadable entries excluded), both trees are **unchanged**:
opencode config 4345 files `0a2697c7358d94f6`, `~/.local/bin` 61 files `4f8150938b7bd3c8`.

**The rule, now mine:** a no-clash hash must be taken **the same way both times** — keyed by relative path
from the tree root, unreadable entries excluded, and the entry count printed beside the digest so a
method change is visible instead of silent. When a hash says CHANGED, the first suspect is the hasher, not
the owner's files — and the second check is a listing, not a re-run of the same script.

## E3 (2026-11-04) — my own typo in the package scope, published as a 403 that reads like permissions

**What was seen.** openspec-architect's first publish failed: **403 Forbidden — "owner not found"** for
`@lordwhiteire/openspec-architect`.

**What was true.** The package name was missing an `f`: `lordwhiteire` instead of `lordwhitefire`. The
repository is `lordwhiteire`, so GitHub answered "owner not found" — indistinguishable at a glance from a
permissions problem, and it wasted a diagnosis on the wrong thing (the workflow's `packages: write` was
fine all along).

**How far it had spread.** Found by grepping the engines rather than trusting the one failure:
- `openspec-architect/package.json` — **both** `name` and `repository.url` wrong (the blocker);
- `video-editing-agent/package.json` — `repository.url` wrong (metadata only; its name was right, which is
  why it had published and installed cleanly);
- `openspec-architect/RECIPE.md` and the kit's `BUILD.md` — the recipe naming the wrong scope;
- **every engine repo's git committer name** — `lordwhiteire`, including one "fix" attempt of mine that
  re-typed the typo and set it again.

**What fixed it, and why that way.** The correct login was taken from GitHub itself
(`ssh -T git@github.com` → `Hi lordwhitefire!`), never typed by hand — because the failure mode is
precisely that I cannot reliably type this string. Package names, repository URLs, recipes and committer
names were all corrected from that one derived value.

**The rule, now in the engine contract:** before any push,
`grep -c lordwhiteire <engine>/package.json <engine>/RECIPE.md <engine>/README.md` must print **0**, and the
committer name is set from GitHub's greeting, not from me. A 403 "owner not found" on publish means the
scope is misspelled — check the name before touching permissions.

**Also mine, recorded:** I tagged `video-editing-agent` as `v1.0.1` while its `package.json` still said
`1.0.0`; caught by printing both before handing over, and fixed by amending.
