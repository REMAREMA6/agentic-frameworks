import fs from "node:fs";

const file = process.argv[2] ?? "out/gate-report.json";
if (!fs.existsSync(file)) {
  console.error("Gate report is missing; the workflow cannot pass.");
  process.exit(1);
}
const report = JSON.parse(fs.readFileSync(file, "utf8"));
if (report.gate_status !== "PASS") {
  console.error("Gate did not pass: " + report.gate_status + ". See the uploaded mental-model-gate-report artifact.");
  process.exit(1);
}
console.log("All three independent judges returned PASS.");
