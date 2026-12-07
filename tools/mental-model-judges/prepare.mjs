import fs from "node:fs";
import path from "node:path";

const requestFile = process.env.REQUEST_FILE ?? "";
let requestText = process.env.REQUEST_JSON ?? "";
if (!requestText && requestFile && fs.existsSync(requestFile)) {
  requestText = fs.readFileSync(requestFile, "utf8");
}
let expectedCheckId = process.env.EXPECTED_CHECK_ID ?? "";

function fail(message) {
  console.error(message);
  process.exit(1);
}

function safeCheckId(value) {
  return typeof value === "string" && /^[A-Za-z0-9._-]{1,80}$/.test(value);
}

let request;
try {
  request = JSON.parse(requestText);
} catch {
  fail("request_json is not valid JSON.");
}

if (request && Number.isSafeInteger(Number(request.source_run_id)) && request.source_run_id !== undefined) {
  const sourceRunId = String(request.source_run_id);
  const tracePath = path.join("source-inputs", "traceability", "judge-traceability.json");
  const cognitivePath = path.join("source-inputs", "cognitive", "judge-cognitive-content.json");
  const domainPath = path.join("source-inputs", "domain", "judge-domain-relevance.json");
  for (const requiredPath of [tracePath, cognitivePath, domainPath]) {
    if (!fs.existsSync(requiredPath)) fail("A required original judge input artifact is missing for source run " + sourceRunId + ".");
  }
  const trace = JSON.parse(fs.readFileSync(tracePath, "utf8"));
  const cognitive = JSON.parse(fs.readFileSync(cognitivePath, "utf8"));
  const domain = JSON.parse(fs.readFileSync(domainPath, "utf8"));
  const commonFields = ["check_id", "declaration", "work_report", "brain_context"];
  for (const field of commonFields) {
    const expected = JSON.stringify(trace[field] ?? null);
    if (JSON.stringify(cognitive[field] ?? null) !== expected || JSON.stringify(domain[field] ?? null) !== expected) {
      fail("Original judge input packages disagree on shared field: " + field + ".");
    }
  }
  if (JSON.stringify(trace.basis ?? null) !== JSON.stringify(cognitive.basis ?? null) ||
      JSON.stringify(trace.source_material ?? null) !== JSON.stringify(cognitive.source_material ?? null)) {
    fail("Original Traceability and Cognitive Content evidence packages do not share the same basis and source material.");
  }
  if (trace.check_id !== request.check_id) fail("Retry config check_id does not match the original source run.");
  request = {
    check_id: trace.check_id,
    declaration: trace.declaration,
    work_report: trace.work_report,
    brain_context: trace.brain_context,
    basis: trace.basis,
    source_pointer: trace.source_pointer,
    source_material: trace.source_material,
    instruction: domain.instruction
  };
}

if (!expectedCheckId) expectedCheckId = request?.check_id ?? "";
if (!safeCheckId(expectedCheckId)) fail("check_id must contain 1-80 letters, numbers, dots, underscores, or hyphens.");
if (!request || request.check_id !== expectedCheckId) fail("The request check_id does not match the workflow check_id.");

const optionalValue = (value, label) => {
  if (value !== undefined && value !== null && !["string", "object"].includes(typeof value)) {
    fail(label + " must be a string, object, array, or null.");
  }
  return value ?? null;
};

let brainContext = null;
if (request.brain_context !== undefined && request.brain_context !== null) {
  if (typeof request.brain_context !== "object" || Array.isArray(request.brain_context)) {
    fail("brain_context must be an object or null.");
  }
  brainContext = {
    acting_agent_brain: optionalValue(request.brain_context.acting_agent_brain, "brain_context.acting_agent_brain"),
    workspace_brain: optionalValue(request.brain_context.workspace_brain, "brain_context.workspace_brain")
  };
}

const common = {
  check_id: expectedCheckId,
  declaration: optionalValue(request.declaration, "declaration"),
  work_report: optionalValue(request.work_report, "work_report"),
  brain_context: brainContext
};

const packages = {
  "judge-traceability": {
    ...common,
    basis: optionalValue(request.basis, "basis"),
    source_pointer: optionalValue(request.source_pointer, "source_pointer"),
    source_material: optionalValue(request.source_material, "source_material")
  },
  "judge-cognitive-content": {
    ...common,
    basis: optionalValue(request.basis, "basis"),
    source_material: optionalValue(request.source_material, "source_material")
  },
  "judge-domain-relevance": {
    ...common,
    instruction: optionalValue(request.instruction, "instruction")
  }
};

fs.mkdirSync("judge-inputs", { recursive: true });
for (const [judge, payload] of Object.entries(packages)) {
  fs.writeFileSync(path.join("judge-inputs", judge + ".json"), JSON.stringify(payload, null, 2) + "\n", { mode: 0o600 });
}
console.log("Prepared three judge-specific packages. No judge verdicts were available at preparation time.");
