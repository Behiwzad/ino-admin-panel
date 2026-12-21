// Writes public/robots.txt and public/sitemap.xml before a build (works for both build modes).
// The sitemap needs the public origin: SITE_ORIGIN=https://example.ir npm run build
// The admin path is deliberately not mentioned here (that would reveal it); its layout sets noindex.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const site = process.env.SITE_ORIGIN?.replace(/\/$/, "");
const base = process.env.PAGES_BASE_PATH ?? "";
const end = process.env.PAGES_BASE_PATH !== undefined ? "/" : "";
const slugs = [...readFileSync("src/components/landing/legal-content.ts", "utf8").matchAll(/^ {2}slug: "([^"]+)"/gm)].map((m) => m[1]);

writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}${base}/sitemap.xml\n` : ""}`);
if (site) {
  const urls = ["/", ...slugs.map((s) => `/${s}${end}`)].map((p) => `  <url><loc>${site}${base}${p}</loc></url>`);
  writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
} else rmSync("public/sitemap.xml", { force: true });
console.log(`seo-files: robots.txt${site ? ` + sitemap.xml (${slugs.length + 1} urls)` : " (no SITE_ORIGIN, sitemap skipped)"}`);
