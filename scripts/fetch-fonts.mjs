/**
 * Downloads the exact font subsets the site uses and base64-inlines them, so
 * the single-file build keeps its typography offline. Writes artifacts/fonts.css
 * (partial @font-face rules only) — run by scripts/build-single.mjs.
 */
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const FAMILIES = [
  "family=Anton",
  "family=IBM+Plex+Sans:wght@400;600;700",
  "family=IBM+Plex+Sans+Arabic:wght@400;500;700",
].join("&");

const KEEP = /\/\* (latin|latin-ext|arabic) \*\//;

const css = await (
  await fetch(`https://fonts.googleapis.com/css2?${FAMILIES}&display=swap`, {
    headers: { "User-Agent": UA },
  })
).text();

// Split into comment-delimited blocks and keep only the subsets we need.
const blocks = css.split(/(?=\/\* )/).filter((b) => KEEP.test(b.slice(0, 40)));

const cache = new Map();
const out = [];

for (const block of blocks) {
  const url = /url\((https:\/\/[^)]+\.woff2)\)/.exec(block)?.[1];
  if (!url) continue;
  if (!cache.has(url)) {
    const buf = Buffer.from(
      await (await fetch(url, { headers: { "User-Agent": UA } })).arrayBuffer(),
    );
    cache.set(url, `data:font/woff2;base64,${buf.toString("base64")}`);
  }
  out.push(block.replace(url, cache.get(url)).trim());
}

await mkdir(path.join(process.cwd(), "artifacts"), { recursive: true });
const target = path.join(process.cwd(), "artifacts", "fonts.css");
await writeFile(target, out.join("\n") + "\n");
const kb = (Buffer.byteLength(out.join("\n")) / 1024).toFixed(0);
console.log(`Fonts: ${out.length} faces, ${cache.size} files, ${kb} KB`);
