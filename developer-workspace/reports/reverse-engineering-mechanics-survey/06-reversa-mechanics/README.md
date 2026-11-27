# Reversa — mechanic register

_Empty until the mechanic entries are assembled from the [Reversa reading log](../05-reversa-log/). No entry is written before the file that supports it has been read and logged, and no end-of-survey compression pass is allowed._

## Entry template (from the survey plan, section 10)

### M-<nn> — <name>

- **Repo:**
- **Source read:** URL plus commit or date
- **Where it lives:** file and function
- **What the repo says it does:**
- **What the code actually does:**
- **Inputs:**
- **Outputs:**
- **Assumptions:**
- **Dependencies:**
- **Failure handling:**
- **Real mechanism or prompt/doc:**
- **Our method step:**
- **Fit:**
- **Conflict:**
- **Confidence:** E0 / E1 / E2
- **How the reverse-engineering agent would try it:**
- **Evidence from actual use:** empty until tried
- **Decision:** Use / Reference / Try / Reject / Park

## Decision rules (from the survey plan, section 8)

- **Use** — real, fits our method, low adaptation. Requires E2 and owner approval.
- **Reference** — real, fits, but needs adaptation. Use it as a pattern, not a dependency.
- **Try** — plausible but unverified. Hand it to the reverse-engineering agent for a real test.
- **Reject** — not a mechanic, not relevant, too coupled, or unsafe.
- **Park** — unclear; needs a second read.

No “Use” without E2 and owner approval.
