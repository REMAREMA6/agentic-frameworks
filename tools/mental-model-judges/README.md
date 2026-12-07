# Mental Model GitHub Actions Judge Runner

This runner executes the repository's three existing independent judges using **Tinsel Alpha** through the Kilo Gateway.

It is an execution adapter, not a replacement for the judge definitions or the Mental Model methodology.

## Model and credential

- Model: stealth/tinsel-alpha (Tinsel Alpha)
- Gateway: https://api.kilo.ai/api/gateway
- Endpoint: POST /chat/completions
- GitHub Actions secret: KILOCODE_MODEL_FOR_JUDGES

The Kilo secret is read only by the three judge jobs. It is never written to files, artifacts, or logs.

The local dispatcher also needs a separate GitHub credential with Actions read/write permission. It looks for GH_TOKEN or GITHUB_TOKEN first, then tries the token from an authenticated GitHub CLI session (gh auth token). The Kilo model key cannot authenticate a GitHub Actions dispatch.

## Judge input contracts

The user approved **individual judge contracts**. The runner therefore builds separate packages:

| Judge | Inputs supplied |
|---|---|
| Traceability | Basis, declaration fields, work report, source pointer, supplied source material, brain context |
| Cognitive Content | Basis, declaration fields, work report, supplied source material, brain context |
| Domain Relevance | Declaration fields, caller instruction, work report, brain context |

This is deliberately not one shared generic prompt. Each judge receives only its own package and its own existing agent instructions and brain-precedence skill. No judge receives another judge's verdict.

The shared mental-model-gates skill currently describes a narrower common input set (item plus source pointer). The user's explicit selection of individual judge contracts governs this runner's input adapter. The gate's independence, single-question, disagreement and no-majority-voting rules remain in force. This adapter does not edit the separate Mental Model Agent source repository.

Missing judge inputs are preserved as missing rather than filled with guesses. The relevant judge must apply its own FAIL/missing-basis rules.

## Request format

Create a JSON file with a stable check_id:

~~~json
{
  "check_id": "p1-source-map",
  "basis": {
    "content": "The exact item or basis being evaluated, with its citations.",
    "citations": [
      {
        "path": "path/to/source.md",
        "line_start": 10,
        "line_end": 14,
        "excerpt": "Exact source lines supplied to the judge."
      }
    ]
  },
  "declaration": {
    "scope": "Declared scope",
    "goal": "Declared goal",
    "reason": "Why the work was undertaken",
    "citations": []
  },
  "instruction": "The task instruction given to the acting agent.",
  "work_report": "A concise record of what the acting agent actually did.",
  "source_pointer": {
    "path": "path/to/source.md",
    "line_start": 10,
    "line_end": 14
  },
  "source_material": "Optional exact source excerpts, preserving line numbers.",
  "brain_context": {
    "acting_agent_brain": null,
    "workspace_brain": null
  }
}
~~~

Use the exact basis, declaration and work record for the evaluation. Do not add an extractor's private reasoning trail or another judge's result. For traceability, include the exact cited source lines in the basis and/or source material when available. Do not fabricate source excerpts.

The brain_context fields represent only brain material actually supplied or declared for the workspace. Use null when absent; the runner does not invent a substitute.

The request is limited to 65,000 JSON characters by the dispatcher because it is passed as a GitHub workflow_dispatch input.

## Run from the Mental Model Agent's host

The workflow must first be present on the repository's default branch. Then, from the workspace:

~~~bash
node tools/mental-model-judges/dispatch.mjs path/to/request.json main
~~~

If GitHub CLI is not authenticated, set a token with repository Actions read/write permission:

~~~bash
export GH_TOKEN="<repo-scoped GitHub token>"
node tools/mental-model-judges/dispatch.mjs path/to/request.json main
~~~

Optionally provide a third argument for the local result directory:

~~~bash
node tools/mental-model-judges/dispatch.mjs path/to/request.json main ./judge-results/p1-source-map
~~~

The dispatcher waits for the workflow, downloads the final artifact, prints the gate report, and exits non-zero unless the gate status is PASS.

For a workflow caller, use workflow_call and pass KILOCODE_MODEL_FOR_JUDGES explicitly (or use secrets: inherit where appropriate).

## Gate outcomes

- PASS: all three judges returned PASS.
- FAIL: all three judges returned FAIL.
- USER_DECISION_REQUIRED: the judges disagree. Present each reason and its evidence to the user; do not use majority voting.
- BLOCKED: one or more judge results are missing, invalid, or failed to execute.

Only unanimous PASS allows the phase to proceed. A failed API call, malformed response, missing artifact or absent judge never counts as PASS.

## Test and operational notes

- The three judge jobs run in separate GitHub-hosted runners and download only their own prepared input artifact.
- The Kilo credential is injected only into the judge execution step.
- Model invocation failures are retried for transient HTTP errors, then fail closed.
- Each judge artifact is saved under its own judge-name/check-id path, alongside a one-line return record.
- The final mental-model-gate-report artifact contains the individual verdicts and consolidated gate report.
- Artifact retention: 7 days for individual judge results; 30 days for the consolidated report.
- The runner does not modify source knowledge-base documents or the separate Mental Model Agent repository.

The first end-to-end execution is still required to verify that the repository secret is available, Tinsel Alpha accepts the configured model ID and gateway route, and the artifact round-trip works.
