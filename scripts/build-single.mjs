/**
 * Builds artifacts/pizza-slice.html — one self-contained file (CSS, JS, fonts
 * and icon inlined) that opens straight from a phone's file browser with no
 * server, no link and no login.
 *
 * Usage: node scripts/build-single.mjs [--no-fonts]
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
if (!existsSync(dist)) {
  console.error("dist/ is missing — run `vp run build` first.");
  process.exit(1);
}

const strip = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// function replacers matter: minified JS contains `$&` and `$'` sequences.
const swap = (source, re, next) => source.replace(re, () => next);

let html = await readFile(path.join(dist, "index.html"), "utf8");

const jsPath = /src="(\/assets\/index-[^"]+\.js)"/.exec(html)?.[1];
const cssPath = /href="(\/assets\/index-[^"]+\.css)"/.exec(html)?.[1];
if (!jsPath || !cssPath) {
  console.error("Could not find the built JS/CSS in dist/index.html.");
  process.exit(1);
}

// The bundle contains literal "</script>" text; left as-is it would close the
// inline tag early and the app would never boot. The escaped form is equivalent
// inside a string literal in JS.
const js = (
  await readFile(path.join(root, dist.slice(root.length + 1), jsPath.slice(1)), "utf8")
).replace(/<\/script/gi, "<\\/script");
const css = await readFile(path.join(root, dist.slice(root.length + 1), cssPath.slice(1)), "utf8");
const icon = await readFile(path.join(dist, "favicon.svg"), "utf8");
const touch = null; // the PNG is 90 KB of base64 inside one attribute: skip it
                     // offline, the SVG icon covers it

let fonts = "";
const fontsFile = path.join(root, "artifacts", "fonts.css");
if (!process.argv.includes("--no-fonts") && existsSync(fontsFile)) {
  fonts = await readFile(fontsFile, "utf8");
}

// Everything hosting-specific goes; the page must stand alone offline.
html = swap(html, /<link rel="stylesheet"[^>]*>/g, "");
html = swap(html, /<meta property="og:image"[^>]*>/g, "");
html = swap(html, /<link rel="preconnect"[^>]*>/g, "");
html = swap(html, /<link[^>]*fonts\.googleapis\.com[^>]*>/g, "");
html = swap(html, /<link[^>]*fonts\.gstatic\.com[^>]*>/g, "");
// Inline scripts must be executed in document order, so the app script belongs
// where the original tag was: at the end of <body>. Put the CSS in the head,
// then drop this module tag and append a plain <script> after the root div.
// Mark the document so CSS hides the live map iframe (its embed script loads
// over the network) and shows the drawn map card instead.
html = swap(html, /<html lang="en">/, '<html lang="en" class="standalone">');
html = swap(
  html,
  /<link rel="icon"[^>]*>/,
  `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}">`,
);
html = swap(html, /<link rel="apple-touch-icon"[^>]*>/g, "");
html = swap(
  html,
  /<\/head>/,
  `    <style>\n${fonts}\n${css}\n    </style>\n    <!-- Single-file preview build. Menu prices and hours are samples. -->\n  </head>`,
);
html = swap(
  html,
  new RegExp(`<script type="module"[^>]*src="${strip(jsPath)}"[^>]*></script>`),
  "",
);
// classic script, not type="module": Safari refuses to run module scripts from
// file:// URLs, which is how this file reaches the owner's phone.
html = swap(html, /<\/body>/, `  <script>\n${js}\n</script>\n  </body>`);

if (html.includes(jsPath) || html.includes(cssPath)) {
  console.error("Inlining failed — the output still points at /assets.");
  process.exit(1);
}

// Guard: encoded URIs and markup must never end up as visible text (that shows
// up as a wall of "DATA:IMAGE/SVG+XML..." across the page).
const head = html.slice(0, html.indexOf("<body"));
const body = html.slice(html.indexOf("<body"));
const visible = body
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/<style[\s\S]*?<\/style>/g, "")
  .replace(/<[^>]+>/g, " ");
if (/data:image|%3Csvg|href=|aria-label=|xmlns=/i.test(visible)) {
  console.error("Guard failed: markup is leaking into visible text. Aborting.");
  process.exit(1);
}
const headBare = head
  .replace(/<style[\s\S]*?<\/style>/g, "")
  .replace(/<script[\s\S]*?<\/script>/g, "")
  .replace(/<link[^>]*>/g, "");
if (/data:image/i.test(headBare)) {
  console.error("Guard failed: an encoded URI escaped its tag in <head>.");
  process.exit(1);
}

await mkdir(path.join(root, "artifacts"), { recursive: true });
const out = path.join(root, "artifacts", "pizza-slice.html");
await writeFile(out, html);
console.log(
  `Wrote artifacts/pizza-slice.html — ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB` +
    (fonts ? " (fonts embedded)" : " (system fonts)"),
);
