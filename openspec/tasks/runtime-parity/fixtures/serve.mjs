// Dependency-free static server for the parity fixtures.
//
//   node serve.mjs <root>
//
// Picks a free port from browser-attach (no site port is ever written), prints it, and holds
// it for the whole job. SIGTERM closes it.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pickPort } from "/home/lordwhitefire/.agents/skills/browser-attach/scripts/attach.mjs";

const root = path.resolve(process.argv[2] || ".");
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let file = path.join(root, path.normalize(urlPath).replace(/^(\.\.[/\\])+/, ""));
  if (!file.startsWith(root)) {
    res.writeHead(403).end("forbidden");
    return;
  }
  if (urlPath.endsWith("/")) file = path.join(file, "index.html");
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain" }).end("not found");
      return;
    }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

const port = await pickPort();
server.listen(port, "127.0.0.1", () => {
  console.log(`SERVING ${root}`);
  console.log(`http://127.0.0.1:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
