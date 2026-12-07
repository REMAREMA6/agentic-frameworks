import fs from "node:fs";
import path from "node:path";

const requestText = process.env.REQUEST_JSON ?? "";
const expectedCheckId = process.env.EXPECTED_CHECK_ID ?? "";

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

if (!safeCheckId(expectedCheckId)) fail("check_id must contain 1-80 letters, numbers, dots, underscores, or hyphens.");
if (request.check_id !== expectedCheckId) fail("The request check_id does not match the workflow check_id.");

const optionalValue = (value, label) => {
  if (value !== undefined && value !== null && !["string", "object"].includes(typeof value)) {
    fail(label + " must be a string, object, array, or null.");
  }
  return value ?? null;
};

const common = {
  check_id: expectedCheckId,
  declaration: optionalValue(request.declaration, "declaration"),
  work_report: optionalValue(request.work_report, "work_report"),
  brain_context: optionalValue(request.brain_context, "brain_context")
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
