import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "performance-reports");
const command = process.argv[2];
const port = process.env.PERF_PORT || "3033";
const label = process.env.PERF_LABEL || "current";
if (!/^[a-zA-Z0-9_-]+$/.test(label)) throw new Error("Invalid PERF_LABEL");

function run(args, env = {}) {
  return new Promise((resolveRun, reject) => {
    const child = spawn(process.execPath, args, {
      cwd: root, stdio: "inherit", env: { ...process.env, ...env },
    });
    child.on("error", reject);
    child.on("exit", (code, signal) => code === 0 ? resolveRun() : reject(new Error(`Command failed: ${signal || code}`)));
  });
}

function summarize() {
  mkdirSync(output, { recursive: true });
  const reports = readdirSync(output).filter(name => name.endsWith(".json")).sort();
  const rows = [];
  for (const filename of reports) {
    const report = JSON.parse(readFileSync(resolve(output, filename), "utf8"));
    if (!report.lighthouseVersion) continue;
    const audits = report.audits;
    const score = key => Math.round((report.categories[key]?.score ?? 0) * 100);
    const value = id => audits[id]?.numericValue ?? 0;
    rows.push(`| ${filename} | ${score("performance")} | ${score("accessibility")} | ${(value("largest-contentful-paint") / 1000).toFixed(1)} | ${Math.round(value("total-blocking-time"))} | ${value("cumulative-layout-shift").toFixed(3)} | ${Math.round(value("total-byte-weight") / 1024)} |`);
    const quote = value => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const requests = audits["network-requests"]?.details?.items ?? [];
    const csv = [["url", "type", "priority", "start_ms", "end_ms", "transfer_bytes", "status"],
      ...requests.map(item => [item.url, item.resourceType, item.priority, item.networkRequestTime, item.networkEndTime, item.transferSize, item.statusCode])]
      .map(row => row.map(quote).join(",")).join("\n");
    writeFileSync(resolve(output, filename.replace(/\.json$/, "-waterfall.csv")), csv + "\n");
  }
  const markdown = "# Local production Lighthouse reports\n\nSynthetic measurements; compare matching URLs, profiles and Lighthouse versions. Use several runs for decisions.\n\n| Report | Performance | Accessibility | LCP (s) | TBT (ms) | CLS | KiB |\n|---|---:|---:|---:|---:|---:|---:|\n" + rows.join("\n") + "\n";
  writeFileSync(resolve(output, "summary.md"), markdown);
  console.log(markdown);
}

if (command === "build" || command === "start") {
  await run([resolve(root, "node_modules/next/dist/bin/next"), command, ...(command === "start" ? ["-p", port] : [])], { NEXT_DIST_DIR: ".next-perf" });
} else if (command === "audit") {
  mkdirSync(output, { recursive: true });
  const suppliedCli = process.env.LIGHTHOUSE_CLI;
  const npmCli = process.env.npm_execpath?.endsWith("npm-cli.js")
    ? process.env.npm_execpath : resolve(dirname(process.execPath), "node_modules/npm/bin/npm-cli.js");
  if (!suppliedCli && !existsSync(npmCli)) throw new Error("Run with npm run perf:audit or set LIGHTHOUSE_CLI to lighthouse/cli/index.js.");
  const prefix = suppliedCli ? [suppliedCli] : [npmCli, "exec", "--yes", "--package=lighthouse@13.6.0", "--", "lighthouse"];
  const base = process.env.PERF_BASE_URL || `http://localhost:${port}`;
  const routes = [["home", "/en"], ["slots", "/en/slots"], ["lottery", "/en/lottery"], ["results", "/en/lottery/results"], ["promotions", "/en?layer=hub&hub=promotions"]];
  const runs = Number(process.env.PERF_RUNS || "3");
  if (!Number.isInteger(runs) || runs < 1 || runs > 10) throw new Error("PERF_RUNS must be 1–10.");
  for (const [name, path] of routes) {
    for (const profile of name === "home" ? ["mobile", "desktop"] : ["mobile"]) {
      for (let attempt = 1; attempt <= runs; attempt++) {
        await run([...prefix, new URL(path, base).href, "--chrome-flags=--headless --disable-gpu", "--only-categories=performance,accessibility,best-practices,seo", "--output=json", "--output=html", `--output-path=${resolve(output, `${label}-${name}-${profile}-${attempt}`)}`, "--quiet", ...(profile === "desktop" ? ["--preset=desktop"] : [])]);
      }
    }
  }
  summarize();
} else if (command === "report") {
  summarize();
} else {
  throw new Error("Usage: node scripts/performance.mjs build|start|audit|report");
}
