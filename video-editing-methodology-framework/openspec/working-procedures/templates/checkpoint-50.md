# Checkpoint-50 — Halfway fill-in template

A coordinator copies this file at the ~50% stop of a tiny-chunk job and fills it in. This is a template: fill in every labeled field and blank line with real numbers; do not invent anything.

## 1. What was done so far

one row per dispatched chunk so far; real token use = measured, never estimated at this point.

| chunk id | items processed | clean | flagged | unresolved | real token use |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |

## 2. Real numbers vs plan

planned items so far: ____   actual items so far: ____

planned tokens so far (half of the Step 1 total estimate): ____   actual tokens so far: ____

divergence (≤ / ≈ / > plan): ____

## 3. Re-estimate

observed rate — clean items per chunk: ____
observed rate — real tokens per chunk: ____
follow-ups the first half generated — flagged redos: ____
follow-ups the first half generated — unresolved retries: ____
remaining work re-estimated at the observed rate: ____ tokens

the observed rate comes from section 1's real numbers, never from the original hope.

## 4. Decision

Select one of the three outcomes, with what each means quoted from the tiny-chunk procedure:

- CONTINUE — re-estimate fits the original budget.
- SPLIT — chunks were denser than estimated — cut chunk size, or send flagged items first to a dedicated read-only pass.
- STOP-AND-ASK — the job's shape was wrong; a human must decide.

Selected outcome: ____

Revised chunk size: ____

Remainder fits remaining budget: ____ (yes/no)

a new chunk dispatches after this only if the re-estimate fits AND the revised chunk size is named.