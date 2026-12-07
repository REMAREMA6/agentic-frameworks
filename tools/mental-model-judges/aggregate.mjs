import fs from "node:fs";
import path from "node:path";

const inputRoot = process.argv[2] ?? "downloaded";
const outputRoot = process.argv[3] ?? "out";
const requestedCheckId = process.env.CHECK_ID ?? "unknown-check";
const checkId = /^[A-Za-z0-9._-]{1,80}$/.test(requestedCheckId) ? requestedCheckId : "invalid-check-id";
const judges = ["judge-traceability", "judge-cognitive-content", "judge-domain-relevance"];

function readResult(judge) {
  const resultPath = path.join(inputRoot, judge, checkId, "result.json");
  if (!fs.existsSync(resultPath)) return null;
  try {
    const value = JSON.parse(fs.readFileSync(resultPath, "utf8"));
    if (value.check_id !== checkId || value.judge !== judge || !["PASS", "FAIL"].includes(value.verdict) || typeof value.reason !== "string") return null;
    return value;
  } catch {
    return null;
  }
}

const results = judges.map(judge => ({ judge, result: readResult(judge) }));
const missing = results.filter(item => !item.result).map(item => item.judge);
const verdicts = results.filter(item => item.result).map(item => item.result.verdict);

let status;
if (missing.length) status = "BLOCKED";
else if (verdicts.every(value => value === "PASS")) status = "PASS";
else if (verdicts.every(value => value === "FAIL")) status = "FAIL";
else status = "USER_DECISION_REQUIRED";

const report = {
  check_id: checkId,
  gate_status: status,
  judges: results.map(({ judge, result }) => result ? {
    judge,
    verdict: result.verdict,
    reason: result.reason,
    artifact_path: result.artifact_path
  } : { judge, verdict: "NO_VALID_RESULT", reason: "Judge job failed, was missing, or returned an invalid result." }),
  missing_judges: missing,
  majority_voting: "PROHIBITED",
  generated_at: new Date().toISOString()
};

fs.mkdirSync(outputRoot, { recursive: true });
fs.writeFileSync(path.join(outputRoot, "gate-report.json"), JSON.stringify(report, null, 2) + "\n");
const lines = [
  "# Mental Model Gate Report — " + checkId,
  "",
  "- gate status: **" + status + "**",
  "- model: stealth/tinsel-alpha (Tinsel Alpha)",
  "- execution: three isolated GitHub Actions judge jobs",
  "- majority voting: prohibited",
  "",
  "## Independent verdicts",
  ""
];

for (const item of report.judges) {
  lines.push("### " + item.judge);
  lines.push("- verdict: **" + item.verdict + "**");
  lines.push("- reason: " + item.reason);
  if (item.artifact_path) lines.push("- artifact: " + item.artifact_path);
  lines.push("");
}

if (missing.length) {
  lines.push("## Missing or invalid judge results");
  for (const judge of missing) lines.push("- " + judge);
  lines.push("");
}
if (status === "USER_DECISION_REQUIRED") {
  lines.push("## Required action");
  lines.push("The judges disagree. Present each independent reason and its source evidence to the user. Do not use majority voting.");
} else if (status === "BLOCKED") {
  lines.push("## Required action");
  lines.push("The gate is blocked because at least one valid judge result is missing. Do not treat the gate as passed.");
} else if (status === "FAIL") {
  lines.push("## Required action");
  lines.push("All three judges returned FAIL. Revise the submitted work or ask the user how to proceed.");
} else {
  lines.push("## Required action");
  lines.push("All three judges returned PASS. The item may proceed to the next phase gate.");
}

fs.writeFileSync(path.join(outputRoot, "gate-report.md"), lines.join("\n") + "\n");
console.log("Gate report generated: " + status);
