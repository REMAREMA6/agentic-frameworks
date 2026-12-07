import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const [requestFile, refArg, outputArg] = process.argv.slice(2);
const repo = process.env.MM_JUDGE_REPOSITORY ?? "REMAREMA6/agentic-frameworks";
const ref = refArg ?? process.env.MM_JUDGE_REF ?? "main";
let token = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN;

function fail(message) {
  console.error(message);
  process.exit(1);
}
if (!requestFile) fail("Usage: node tools/mental-model-judges/dispatch.mjs <request.json> [ref] [output-directory]");
if (!token) {
  try {
    token = execFileSync("gh", ["auth", "token"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    token = "";
  }
}
if (!token) fail("Provide GH_TOKEN/GITHUB_TOKEN or authenticate the GitHub CLI with gh auth login. This GitHub credential is separate from KILOCODE_MODEL_FOR_JUDGES.");

const request = JSON.parse(fs.readFileSync(requestFile, "utf8"));
const checkId = request.check_id;
if (typeof checkId !== "string" || !/^[A-Za-z0-9._-]{1,80}$/.test(checkId)) fail("request.json must contain a safe check_id.");
const requestJson = JSON.stringify(request);
if (requestJson.length > 65000) fail("The request exceeds the workflow_dispatch input limit. Reduce the supplied evidence package before dispatching.");

const apiRoot = "https://api.github.com/repos/" + repo;
const headers = {
  "Authorization": "Bearer " + token,
  "Accept": "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json"
};
async function github(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { ...headers, ...(options.headers ?? {}) } });
  if (!response.ok) fail("GitHub API request failed (HTTP " + response.status + ") for " + url.replace(apiRoot, "repository API") + ".");
  if (response.status === 204) return null;
  return response.json();
}

const workflowPath = "mental-model-judges.yml";
const startedAt = Date.now();
const runTitle = "Mental Model Judges: " + checkId;

await github(apiRoot + "/actions/workflows/" + workflowPath + "/dispatches", {
  method: "POST",
  body: JSON.stringify({ ref, inputs: { check_id: checkId, request_json: requestJson } })
});
console.log("Dispatched " + runTitle + " on " + ref + ". Waiting for independent judge jobs...");

let run = null;
const deadline = Date.now() + 20 * 60 * 1000;
while (Date.now() < deadline) {
  const query = new URL(apiRoot + "/actions/workflows/" + workflowPath + "/runs");
  query.searchParams.set("branch", ref);
  query.searchParams.set("event", "workflow_dispatch");
  query.searchParams.set("per_page", "30");
  const data = await github(query.toString());
  run = (data.workflow_runs ?? [])
    .filter(item => item.display_title === runTitle && new Date(item.created_at).getTime() >= startedAt - 60000)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0] ?? null;
  if (run?.status === "completed") break;
  await new Promise(resolve => setTimeout(resolve, 5000));
}
if (!run || run.status !== "completed") fail("Timed out waiting for the judge workflow to complete.");

const artifactData = await github(apiRoot + "/actions/runs/" + run.id + "/artifacts");
const artifact = (artifactData.artifacts ?? []).find(item => item.name === "mental-model-gate-report" && !item.expired);
if (!artifact) fail("The workflow completed but did not publish the gate-report artifact.");

const archiveResponse = await fetch(artifact.archive_download_url, {
  headers: { "Authorization": "Bearer " + token, "Accept": "application/vnd.github+json" }
});
if (!archiveResponse.ok) fail("Could not download the gate-report artifact (HTTP " + archiveResponse.status + ").");
const zipBytes = Buffer.from(await archiveResponse.arrayBuffer());
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "mental-model-judges-"));
const zipPath = path.join(tempDir, "results.zip");
const outputDir = path.resolve(outputArg ?? path.join("judge-results", checkId));
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(zipPath, zipBytes);
try {
  execFileSync("unzip", ["-q", zipPath, "-d", outputDir], { stdio: "ignore" });
} catch {
  fail("The result archive was downloaded, but the 'unzip' command is unavailable.");
}

const reportPath = path.join(outputDir, "gate-report.md");
const jsonPath = path.join(outputDir, "gate-report.json");
if (!fs.existsSync(reportPath) || !fs.existsSync(jsonPath)) fail("The artifact did not contain the expected gate report. Extracted files: " + outputDir);
const report = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
console.log("\n" + fs.readFileSync(reportPath, "utf8"));
console.log("Workflow run: " + run.html_url);
console.log("Downloaded judge artifacts: " + outputDir);
if (report.gate_status !== "PASS") process.exitCode = 1;
