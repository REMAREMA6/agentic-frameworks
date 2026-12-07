import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "mm-judge-runner-test-"));
const checkId = "fixture-check-001";

function run(script, args, env, cwd = temp) {
  const result = spawnSync(process.execPath, [path.join(scriptDir, script), ...args], {
    cwd,
    env: { ...process.env, ...env },
    encoding: "utf8"
  });
  return result;
}

const request = {
  check_id: checkId,
  basis: { content: "A cited decision basis.", citations: [{ path: "source.md", line_start: 4, line_end: 6 }] },
  declaration: { scope: "Test scope", goal: "Test goal", reason: "Test reason" },
  instruction: "Test instruction",
  work_report: "Test work record",
  source_pointer: { path: "source.md", line_start: 4, line_end: 6 },
  source_material: "4: exact line four\n5: exact line five\n6: exact line six",
  brain_context: { acting_agent_brain: null, workspace_brain: null, unrelated_verdict: "must not be forwarded" }
};

const prepared = run("prepare.mjs", [], {
  REQUEST_JSON: JSON.stringify(request),
  EXPECTED_CHECK_ID: checkId
});
assert.equal(prepared.status, 0, prepared.stderr || prepared.stdout);

const trace = JSON.parse(fs.readFileSync(path.join(temp, "judge-inputs/judge-traceability.json"), "utf8"));
const cognitive = JSON.parse(fs.readFileSync(path.join(temp, "judge-inputs/judge-cognitive-content.json"), "utf8"));
const domain = JSON.parse(fs.readFileSync(path.join(temp, "judge-inputs/judge-domain-relevance.json"), "utf8"));

assert.ok(trace.basis && trace.declaration && trace.work_report && trace.source_pointer && trace.source_material);
assert.ok(cognitive.basis && cognitive.declaration && cognitive.work_report && cognitive.source_material);
assert.ok(domain.declaration && domain.instruction && domain.work_report);
assert.equal("basis" in domain, false);
assert.equal("source_pointer" in cognitive, false);
assert.deepEqual(Object.keys(trace.brain_context).sort(), ["acting_agent_brain", "workspace_brain"]);
assert.equal("unrelated_verdict" in trace.brain_context, false);

// Verify a retry rebuilds the original request from three independently stored input packages.
const sourceInputs = path.join(temp, "source-inputs");
for (const [folder, filename, payload] of [
  ["traceability", "judge-traceability.json", {
    check_id: checkId, declaration: request.declaration, work_report: request.work_report,
    brain_context: { acting_agent_brain: null, workspace_brain: null }, basis: request.basis,
    source_pointer: request.source_pointer, source_material: request.source_material
  }],
  ["cognitive", "judge-cognitive-content.json", {
    check_id: checkId, declaration: request.declaration, work_report: request.work_report,
    brain_context: { acting_agent_brain: null, workspace_brain: null }, basis: request.basis,
    source_material: request.source_material
  }],
  ["domain", "judge-domain-relevance.json", {
    check_id: checkId, declaration: request.declaration, work_report: request.work_report,
    brain_context: { acting_agent_brain: null, workspace_brain: null }, instruction: request.instruction
  }]
]) {
  const dir = path.join(sourceInputs, folder);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), JSON.stringify(payload));
}
const rebuilt = run("prepare.mjs", [], {
  REQUEST_JSON: JSON.stringify({ check_id: checkId, source_run_id: 12345 }),
  EXPECTED_CHECK_ID: checkId
});
assert.equal(rebuilt.status, 0, rebuilt.stderr || rebuilt.stdout);
const rebuiltTrace = JSON.parse(fs.readFileSync(path.join(temp, "judge-inputs/judge-traceability.json"), "utf8"));
const rebuiltCognitive = JSON.parse(fs.readFileSync(path.join(temp, "judge-inputs/judge-cognitive-content.json"), "utf8"));
const rebuiltDomain = JSON.parse(fs.readFileSync(path.join(temp, "judge-inputs/judge-domain-relevance.json"), "utf8"));
assert.deepEqual(rebuiltTrace.basis, request.basis);
assert.deepEqual(rebuiltCognitive.basis, request.basis);
assert.equal(rebuiltTrace.source_pointer.path, "source.md");
assert.equal(rebuiltDomain.instruction, request.instruction);
assert.equal("basis" in rebuiltDomain, false);

const inputRoot = path.join(temp, "downloaded");
const outputRoot = path.join(temp, "report");
const judges = ["judge-traceability", "judge-cognitive-content", "judge-domain-relevance"];
for (const judge of judges) {
  const dir = path.join(inputRoot, judge, checkId);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify({
    check_id: checkId,
    judge,
    verdict: "PASS",
    reason: "Fixture judge passed.",
    artifact_path: judge + "/" + checkId + "/" + judge + ".md"
  }));
}

let aggregated = run("aggregate.mjs", [inputRoot, outputRoot], { CHECK_ID: checkId });
assert.equal(aggregated.status, 0, aggregated.stderr || aggregated.stdout);
let report = JSON.parse(fs.readFileSync(path.join(outputRoot, "gate-report.json"), "utf8"));
assert.equal(report.gate_status, "PASS");
assert.equal(run("assert-pass.mjs", [path.join(outputRoot, "gate-report.json")], {}).status, 0);

const cognitiveResult = path.join(inputRoot, "judge-cognitive-content", checkId, "result.json");
const changed = JSON.parse(fs.readFileSync(cognitiveResult, "utf8"));
changed.verdict = "FAIL";
changed.reason = "Fixture disagreement.";
fs.writeFileSync(cognitiveResult, JSON.stringify(changed));
aggregated = run("aggregate.mjs", [inputRoot, outputRoot], { CHECK_ID: checkId });
report = JSON.parse(fs.readFileSync(path.join(outputRoot, "gate-report.json"), "utf8"));
assert.equal(report.gate_status, "USER_DECISION_REQUIRED");
assert.notEqual(run("assert-pass.mjs", [path.join(outputRoot, "gate-report.json")], {}).status, 0);

fs.rmSync(path.join(inputRoot, "judge-domain-relevance", checkId, "result.json"));
aggregated = run("aggregate.mjs", [inputRoot, outputRoot], { CHECK_ID: checkId });
report = JSON.parse(fs.readFileSync(path.join(outputRoot, "gate-report.json"), "utf8"));
assert.equal(report.gate_status, "BLOCKED");

console.log("Runner contract tests passed: judge-specific inputs, no verdict leakage, unanimous pass, disagreement, and missing-result blocking.");
