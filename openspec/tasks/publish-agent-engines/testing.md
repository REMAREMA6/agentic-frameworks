# publish-agent-engines — Testing Task

You are testing a build you did **not** do. A builder took sixteen agents — the twelve architecture
agents plus Content Creator, Designer, Developer and Scraper — gave each a built engine at
`~/engines/<agent-name>/`, its own private GitHub repo, a private npm package on GitHub Packages, and
proved install-with-stamp plus per-workspace activation on a machine. **AlphaX Mini was excluded by the
owner's ruling and must appear nowhere in the build's artefacts — only in its records as deferred.**

Work from this testing task, the builder's report, the change at
`openspec/changes/publish-agent-engines/`, and the actual machine — form your own expectation before you
read the builder's result, and check what the machine and the files actually do. Every check ends
**pass**, **fail** or **NOT RUN** — a NOT RUN is never a pass and carries its reason.

The decisive checks are **Check 1** (no nested repos), **Check 2** (the token stays out of everything),
**Check 3** (the install is real), **Check 4** (stamps are real), **Check 5** (kits unchanged),
**Check 7** (AlphaX untouched) and **Check 9** (the refresh refuses silent overwrite).

## Checks — run each and record pass/fail with evidence

**Check 1 — engines live where they must, nested nowhere (B1).** `~/engines/` exists and is **not** a git
repository. Each `~/engines/<agent-name>/` is its own standalone git repository. No git repository exists
anywhere inside agentic-frameworks (`find` for `.git` directories under it — zero). Sixteen engine
folders exist at close, named after their agents.

**Check 2 — no credential anywhere it must not be (B2).** With no token in the environment, a publish
refuses and the previous published version (or nothing) stays the newest thing that exists. Search the
engine repos, the packages, agentic-frameworks and the task folder for a token-shaped string — none. The
`~/.npmrc` on machines that install carries the registry line and the token, and it is the only place a
credential lives.

**Check 3 — the install is real, not a claim (B3).** On a scratch profile or second location, with the
one-line `~/.npmrc` setup performed once, `npm install -g @<owner>/<agent-name>` succeeds and the agent
is live: identity file present in the agent folder, skills present in the skills folder, engine on the
PATH and runnable. Do this for at least the pilot and two others of different shapes — one engine-carrying,
one kit-only agent, one of the four extras.

**Check 4 — the stamp is real (B4).** An installed agent's folder carries the package version and install
date, written by the engine. Re-running the install at the same version leaves the stamp's recorded state
unchanged. No stamp anywhere was hand-edited — compare writes' timestamps against the install time.

**Check 5 — kits are byte-for-byte unchanged (B6).** For every one of the sixteen, check the kit in
agentic-frameworks against the state before its build — by hash or `cmp` against the committed baseline,
never by assertion. One changed byte in one kit is a fail, whichever kit it is. The four extras' kits are
new in this pass and each carries, inside itself, the note that it was authored in reverse from the live
identity.

**Check 6 — the repos are engines, not second kits.** Each private repo exists, is named after its agent
under one owner, and holds the engine — the frozen payload, the build that produced it, `package.json`
with correct name/version/bin/main, README — not a copy of the kit. The push came from
`~/engines/<agent-name>/`: confirm each engine folder's remote points at that agent's repo.

**Check 7 — AlphaX Mini is untouched (B7).** No kit, no engine folder, no repo, no package for AlphaX
Mini. `~/alpha-mini/` is as it was — spot-check mtimes against the ruling date. The registry names him as
deferred with the owner's ruling, not as missing or failed. A single file built for him is a fail.

**Check 8 — the chooser and activation per workspace (B5).** One workspace activating one agent of several
installed writes only that agent's files there, and a second workspace activating a different set does the
same, with both activation records readable and neither workspace containing the other's agents.

**Check 9 — the refresh refuses silent overwrite (B8).** After a newer version is published, the refresh
reports the difference and lists what it would rewrite; it waits for confirmation before rewriting a
changed file; and at the same version it refuses to touch a hand edit. Prove each of the three — diff
shown, confirmation required, hand edit safe — by running them, not by reading code.

**Check 10 — the record is complete and honest.** The final report lists, per agent: kit unchanged, repo
pushed, package published, install live, stamp present, activation recorded — each with command output
as evidence — plus what was NOT RUN and what was NOT CHECKED. Anything the builder could not check is
listed, not omitted; nothing that only "should work" is presented as done. `openspec validate --all`
passes.

## How you know it passed

- **Checks 1, 2, 3, 4** are the pipeline: engines stand outside agentic-frameworks, secrets stay in the
  environment, the install is real, and the stamp proves what version is where.
- **Checks 5, 6, 7** are the ownership rules: kits untouched, repos hold engines, AlphaX Mini untouched.
- **Checks 8, 9** are the update path: activation is per workspace and refresh never overwrites silently.
- **Check 10** is the record: evidence, not claims, with NOT RUN and NOT CHECKED named.

## What to write in your report

Per check: pass / fail / NOT RUN, the reason for any NOT RUN, and the evidence you actually saw
(directory listings, `find` output for `.git`, `cmp` results, npm install output, stamp contents,
activation records, refresh runs, search output for tokens). Name anything weaker than the benchmark
says. End with the verdict: what passed, what failed, what was NOT RUN, what was NOT CHECKED — and
whether the owner's shape (one pass, sixteen, AlphaX deferred, kits unmoved) is standing on the machine.

## Where to save your report (IMPORTANT)

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/publish-agent-engines/testing-report.md
```
