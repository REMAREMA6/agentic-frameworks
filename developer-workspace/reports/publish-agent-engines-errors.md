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
