// Gera o HTML de cada página depois do build (conteúdo visível para robôs sem JavaScript).
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");
const template = readFileSync(join(dist, "index.html"), "utf8");
const { render, pages } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const O = "https://www.joanaschultz.com.br";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const setMeta = (h, re, tag) => (re.test(h) ? h.replace(re, tag) : h.replace("</head>", `${tag}\n</head>`));

for (const p of pages) {
  const { title, description, path, noindex, jsonLd } = p.seo;
  const url = O + path;
  let h = template;
  h = h.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  h = setMeta(h, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`);
  h = setMeta(h, /<meta name="robots"[^>]*>/, `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`);
  h = setMeta(h, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  h = setMeta(h, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  h = setMeta(h, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  h = setMeta(h, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`);
  h = setMeta(h, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  h = setMeta(h, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(description)}" />`);
  if (jsonLd) h = h.replace("</head>", `<script type="application/ld+json" id="ld-page">${JSON.stringify(jsonLd).replace(/</g, "\u003c")}</script>\n</head>`);
  h = h.replace(/<noscript>[\s\S]*?<\/noscript>\s*/, "");
  h = h.replace('<div id="root"></div>', `<div id="root">${render(p.url)}</div>`);
  const file = join(dist, p.out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, h);
  console.log("prerender", p.out, `${(h.length / 1024).toFixed(0)} KB`);
}
rmSync(ssr, { recursive: true, force: true });
