// Writes sitemap.xml and robots.txt for every page pre-rendered into build/client.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import site from "../src/site.config.json" with { type: "json" };

const SITE_URL = site.url;
const OUT = "build/client";

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name === "index.html") {
      const path = relative(OUT, dir).split(sep).join("/");
      pages.push(path ? `/${path}` : "/");
    }
  }
};
walk(OUT);
pages.sort();

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(join(OUT, "sitemap.xml"), sitemap);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`sitemap.xml: ${pages.length} pages`);
