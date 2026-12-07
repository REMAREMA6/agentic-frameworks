# AGENTS.md

## Working repo — GitHub, directly

From now on, we work on the GitHub repo **directly**:

- Repo: `REMAREMA6/agentic-frameworks`
- URL: https://github.com/REMAREMA6/agentic-frameworks
- Account: `REMAREMA6` (not `lordwhitefire`)
- Default branch: `main`

The local folder `/home/lordwhitefire/agentic-frameworks` is **not** the
source of truth and is kept empty to save space. Do not rely on a local
copy, and do not recreate a full local clone unless the owner asks.

## How to work

1. Check the current state on GitHub first (`gh repo view`, `git ls-remote`).
2. Make changes against the GitHub repo (`main`).
3. Push the change to GitHub.
4. Verify the remote HEAD after pushing and report what changed.


## Mental Model judge execution

When the Mental Model Agent reaches a phase gate in this repository, use the GitHub Actions judge runner documented in tools/mental-model-judges/README.md.

- Prepare a request JSON for the specific check and invoke: node tools/mental-model-judges/dispatch.mjs path/to/request.json branch-name.
- Use the three existing judge definitions and their brain-precedence skills from this repository; do not rewrite their questions.
- Follow the user-approved individual judge contracts: Traceability receives basis, declaration, work report and source pointers; Cognitive Content receives basis, declaration and work report; Domain Relevance receives declaration, caller instruction and work report.
- Each judge runs in its own GitHub Actions job and receives only its own input package. Never pass another judge's verdict to a judge.
- Tinsel Alpha (stealth/tinsel-alpha) is the required model. The workflow reads its API credential from the KILOCODE_MODEL_FOR_JUDGES Actions secret.
- The host running the Mental Model Agent needs a separate GitHub credential with Actions read/write permission. The dispatcher checks GH_TOKEN or GITHUB_TOKEN, then falls back to an authenticated GitHub CLI session (gh auth token).
- The workflow must exist on the repository's default branch before workflow_dispatch can be used.
- Treat missing or invalid judge results as BLOCKED. Only three PASS verdicts produce a PASS gate. Any disagreement goes to the user; never use majority voting.
- Do not proceed to the next Mental Model phase until the consolidated gate report says PASS.
- Keep the Cybersecurity Kit source catalogue read-only. Store reconstruction artifacts under cybersecurity/mental-model/.
