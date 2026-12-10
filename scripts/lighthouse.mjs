// Lighthouse mobile sobre las URLs dadas (por defecto el sitio local). Uso: node scripts/lighthouse.mjs [url...]
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";
const urls = process.argv.slice(2).length ? process.argv.slice(2) : ["http://localhost:4173/", "http://localhost:4173/en/"];
mkdirSync(".lighthouse", { recursive: true });
for (const [i, url] of urls.entries()) {
  const out = `.lighthouse/report-${i}.json`;
  execFileSync("npx", ["-y", "lighthouse@12", url, "--quiet", `--chrome-path=${chromium.executablePath()}`, "--chrome-flags=--headless=new", "--output=json", `--output-path=${out}`], { stdio: "ignore", shell: true });
  const r = JSON.parse(readFileSync(out, "utf8"));
  const s = Object.fromEntries(Object.entries(r.categories).map(([k, c]) => [k, Math.round(c.score * 100)]));
  const a = r.audits;
  console.log(url, JSON.stringify(s), `LCP ${a["largest-contentful-paint"].displayValue} · TBT ${a["total-blocking-time"].displayValue} · CLS ${a["cumulative-layout-shift"].displayValue}`);
}
