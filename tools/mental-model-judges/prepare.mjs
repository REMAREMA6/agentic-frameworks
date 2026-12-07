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
