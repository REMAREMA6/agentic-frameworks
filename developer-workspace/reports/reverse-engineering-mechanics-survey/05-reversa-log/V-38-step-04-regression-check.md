# V-38 — `agents/reversa/references/step-04-regression-check.md` (semantic regression check)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa/references/step-04-regression-check.md` (read in full).
- **What it is:** a **semantic regression check** that runs only on **re-extractions** — when a Reversa pipeline is executed on a project that has already had at least one `/reversa-coding` cycle. If `_reversa_forward/` or `regression-watch.md` do not exist, the check is silently skipped (except the addendum reconciliation, which still runs).
- **Why it exists:** every `/reversa-coding` leaves a `regression-watch.md` in its feature folder listing rules that must remain true in the next extraction. The re-extraction must check those rules against the newly generated SDD and report regressions. This is Reversa's stated competitive difference from pure-forward frameworks.
- **When it runs:** after the **last agent in the plan** finishes, before the final “extraction complete” message. The trigger is position (last item of `plan.md`), not agent name, because the last agent varies with the optional install selections.
- **Procedure per feature with a watch file:**
  1. Load `regression-watch.md`; read the main table columns: `ID | Origin | Expected rule after change | Verification type | Violation signal`.
  2. For each watch item (not the archived ones), apply the verification type:
     - `presença` (presence): the rule must appear in the new SDD (e.g., `domain.md`) with the same semantic essence.
     - `ausência` (absence): the original rule must **not** appear in the SDD.
     - `redação` (wording): the text was deliberately changed; verify the new version matches the expectation.
     - `confidência` (confidence): the rule is still present, but its confidence (🟢, 🟡, 🔴) must be equal to or higher than the expected one.
  3. Assign a verdict:
     - 🟢 **verde** — expectation matched fully.
     - 🟡 **amarelo** — semantic equivalence but textual difference, or partial evidence. **Default when ambiguous.** Awaits human judgement.
     - 🔴 **vermelho** — expectation not met. A previously confirmed rule became a wounded rule.
  4. Append a dated block to the `## Histórico de re-extrações` section of the same file (newest first, atomic write). The table records `ID | Verdict | Observation`. **Never alter the main table, never recycle IDs, never auto-archive.**
  5. After three consecutive green verdicts and if `setup.json#watch.archive-after` allows, move the item from the main table to the `## Arquivadas` section, keeping the original ID.
- **Writing policy:** atomic write; never rewrite or delete history entries; new block always at the top of the history section.
- **User report:** total features, total watch items, breakdown by verdict, detailed list of reds (ID, feature, rule, reason), detailed list of yellows needing human judgement. **If at least one red:** show a highlighted warning “N semantic regressions detected in previously coded features. Review before proceeding.” If `setup.json#watch.block-on-red` is true, suggest not proceeding with new requirements until each red is triaged. **Reversa only alerts; never auto-blocks.**
- **Addendum reconciliation (runs even when no watch files):** if `_reversa_sdd/addenda/` has `.md` files from `/reversa-sync`, for each addendum whose `## Vigência` section does not already contain a “Superseded by re-extraction of …” line, append that line with the current date. **Append-only, atomic write, never delete or rewrite existing Vigência lines.** Report how many addenda were marked superseded. The reason: addenda are bridges between a forward delivery and the re-extraction; once the extraction is regenerated from current code, the deltas are absorbed into the main artifacts, and consumers should only consider current addenda.
- **Edge case:** if an expected SDD file is missing (partial extraction or lower `doc_level`), record 🟡 with “evidence absent, file not generated in this extraction” and continue.
- **Known gap:** semantic equivalence is subjective; when in doubt, prefer yellow. Red is reserved for rules that disappeared or were explicitly contradicted.
- **What this establishes:** a **watch-list regression discipline** with four verification types, a three-verdict scale (green/yellow/red, yellow on ambiguity), an append-only history, an auto-archive after three greens, a user report that highlights reds but never blocks, and an addendum reconciliation that marks old deltas as absorbed.
- **Inputs / outputs:** reads `_reversa_forward/*/regression-watch.md`, the new `_reversa_sdd/` artifacts, `setup.json` watch config; appends to the watch file's history, updates addenda Vigência, produces a console report.
- **Assumptions and dependencies:** a prior forward cycle existed; the watch file schema is stable; the SDD artifacts are generated; semantic equivalence is judged by the model (no formal proof).
- **Failure handling:** no forward folder or no watch files → skip silently; missing SDD file → yellow with “evidence absent”; IO failure on atomic write → not specified; ambiguous equivalence → yellow; three greens → archive if config allows. The config keys `watch.archive-after` and `watch.block-on-red` are declared but the schema is not shown here.
- **Real mechanism or prompt/doc:** **procedure/doc.** E2. The watch-list file is real; the semantic comparison is model judgement.
- **Relevance to our method:** **very high for any RE engagement that repeats.** This is the structured form of “check that what we found last time is still true”:
  1. A **watch list** written during the forward phase, not during extraction.
  2. Four **verification types** covering presence, absence, wording and confidence.
  3. A **three-verdict scale** where ambiguity defaults to yellow and awaits human triage.
  4. An **append-only history** with timestamps.
  5. **Addendum reconciliation** that absorbs forward deltas into the re-extraction.
  6. **No auto-block** — the tool warns, the human decides.
- **Fit and conflict:** high fit, with four cautions:
  1. **Semantic equivalence is the weak link.** It is model judgement without a formal oracle. Our agent must label every yellow/red with the evidence (or lack thereof) and record the ambiguity.
  2. **The check runs only on re-extraction.** A one-shot RE job does not benefit unless it is explicitly framed as a repeat. Our engagement model should support a “re-engagement” mode that runs this check.
  3. **The `setup.json` config is referenced but not defined here.** The archive-after and block-on-red thresholds must be set and documented before the check runs.
  4. **The yellow default is a policy choice.** It biases toward human triage; a different threshold (e.g., treat yellow as green unless contradicted) would change the alert rate. Our agent should make the threshold explicit.