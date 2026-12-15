import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "..", "public");

const HOST = "www.staniax.pl";
const KEY = "7f4c9a2e6b1d8035e4a71c92b06d38f1";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const indexXml = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf-8");
const subSitemaps = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const urls = [];
for (const smUrl of subSitemaps) {
  const fname = smUrl.split("/").pop();
  const xml = fs.readFileSync(path.join(publicDir, fname), "utf-8");
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    urls.push(m[1]);
  }
}
const urlList = [...new Set(urls)];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

const bodyText = await res.text();
console.log(`[IndexNow] Submitted ${urlList.length} URLs -> HTTP ${res.status}`, bodyText || "(OK)");
if (res.status >= 400) {
  process.exitCode = 1;
}
