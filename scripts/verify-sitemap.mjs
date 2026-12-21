import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const sitemapPath = resolve("public/sitemap.xml");
const sitemap = readFileSync(sitemapPath, "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\\/loc>/g)].map((match) => match[1]);
if (!urls.length) throw new Error("Sitemap contains no URLs.");

const missing = [];
const canonicalErrors = [];
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const relative = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
  const file = resolve("dist", `.${relative}`);
  if (!existsSync(file)) {
    missing.push(url);
    continue;
  }
  const html = readFileSync(file, "utf8");
  const canonical = html.match(/<link\\s+rel=["']canonical["']\\s+href=["']([^"']+)["']/i)?.[1];
  if (canonical && canonical !== url) canonicalErrors.push(`${url} -> ${canonical}`);
}
if (missing.length) throw new Error(`Sitemap URLs missing built HTML:\\n${missing.join("\\n")}`);
if (canonicalErrors.length) throw new Error(`Canonical URL mismatches:\\n${canonicalErrors.join("\\n")}`);
console.log(`PASS: ${urls.length} sitemap URLs resolve to built HTML and canonical URLs are consistent where declared.`);
