/* Builds one page per project (e.g. hors-service.html) from assets/js/projects.js.
   Run:  node build.js
   On GitHub this runs by itself after every push (see .github/workflows/build.yml).
   Each page has its own title, description and preview image, so links look good
   when shared on WhatsApp, LinkedIn, Facebook or Signal, and Google can read them. */

const fs = require("fs");
const path = require("path");

const SITE_URL = "https://cezze-sys.github.io/website";   // change this when you have your own domain
const ROOT = __dirname;
const IMG = "assets/img/";
const TYPES = { performance: "Performance", video: "Video & installation", workshop: "Workshops", research: "Research" };

global.window = {};
require(path.join(ROOT, "assets/js/projects.js"));
const all = window.PROJECTS || [];
const list = all.filter(p => !p.hidden);

const esc = s => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paras = p => (Array.isArray(p.text) ? p.text : [p.text || p.summary]).filter(Boolean);
const credit = p => [p.with ? "with " + p.with : "", p.role || ""].filter(Boolean).join(" · ");
const linkList = links => !links || !links.length ? "" :
  `<ul class="links">${links.map(l => /^https?:/.test(l.url)
    ? `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`
    : `<li><a href="${esc(l.url)}">${esc(l.label)} →</a></li>`).join("")}</ul>`;

function ogImage(p) {
  const og = `assets/og/${p.slug}.jpg`;
  if (fs.existsSync(path.join(ROOT, og))) return og;
  return p.image ? IMG + p.image : "assets/og/default.jpg";
}

function page(p, i) {
  const prev = list[i - 1], next = list[i + 1];
  const desc = p.summary || paras(p)[0] || "";
  const eyebrow = [String(p.year)].concat((p.type || []).map(t => TYPES[t])).join(" · ");
  const imgs = p.images || [];

  let hero = "";
  if (p.videoFile) hero = `<figure class="hero"><video src="assets/video/${esc(p.videoFile)}" poster="${p.image ? IMG + esc(p.image) : ""}" controls playsinline preload="metadata"></video></figure>`;
  else if (p.image) hero = `<figure class="hero"><img src="${IMG + esc(p.image)}" alt="${esc(p.title)}"></figure>`;

  const side = imgs.length === 1 ? `<figure class="side"><img src="${IMG + esc(imgs[0])}" alt="" loading="lazy"></figure>` : "";
  const body = `<div class="prose${side ? " prose-wrap" : ""}">${side}
      ${paras(p).map(t => `<p>${esc(t)}</p>`).join("\n      ")}
      ${p.quote ? `<blockquote><p>${esc(p.quote.text)}</p>${p.quote.by ? `<cite>${esc(p.quote.by)}</cite>` : ""}</blockquote>` : ""}
      ${p.credits ? `<p class="credits">Made by ${esc(p.credits)}</p>` : ""}
      ${linkList(p.links)}
    </div>`;

  const embeds = [
    p.video ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(p.video)}" title="${esc(p.title)}" allow="fullscreen; picture-in-picture" loading="lazy"></iframe></div>` : "",
    p.vimeo ? `<div class="video"><iframe src="https://player.vimeo.com/video/${esc(p.vimeo)}?dnt=1" title="${esc(p.title)}" allow="fullscreen; picture-in-picture" loading="lazy"></iframe></div>` : "",
    imgs.length > 1 ? `<div class="extras">${imgs.map(s => `<figure><img src="${IMG + esc(s)}" alt="" loading="lazy"></figure>`).join("")}</div>` : ""
  ].join("\n    ");

  const url = `${SITE_URL}/${p.slug}.html`;
  const og = `${SITE_URL}/${ogImage(p)}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} · Cesar Vromman</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Cesar Vromman">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${og}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/apple-icon-180x180.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@300;400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css">
  <script src="assets/js/projects.js" defer></script>
  <script src="assets/js/site.js" defer></script>
</head>
<body>
<!-- Built by build.js from assets/js/projects.js. Edit projects.js, not this file. -->
<header id="site-header"></header>
<main>
  <article class="project" id="project" data-static="${esc(p.slug)}"${p.chat ? ` data-chat="${esc(p.chat)}"` : ""}>
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1>${esc(p.title)}</h1>
    ${credit(p) ? `<p class="credit">${esc(credit(p))}</p>` : ""}
    ${p.award ? `<p class="award">★ ${esc(p.award)}</p>` : ""}
    ${hero}
    ${body}
    ${embeds}
    <nav class="pager">
      ${prev ? `<a href="${prev.slug}.html">← ${esc(prev.title)}</a>` : "<span></span>"}
      <a href="works.html">All work</a>
      ${next ? `<a href="${next.slug}.html">${esc(next.title)} →</a>` : "<span></span>"}
    </nav>
  </article>
</main>
<footer id="site-footer"></footer>
</body>
</html>
`;
}

// remove pages of projects that no longer exist (only files this script made)
const MARK = "Built by build.js";
for (const f of fs.readdirSync(ROOT)) {
  if (!f.endsWith(".html")) continue;
  const full = path.join(ROOT, f);
  const txt = fs.readFileSync(full, "utf8");
  if (txt.includes(MARK) && !list.some(p => p.slug + ".html" === f)) fs.unlinkSync(full);
}
list.forEach((p, i) => fs.writeFileSync(path.join(ROOT, p.slug + ".html"), page(p, i)));

// sitemap for search engines
const pages = ["", "works.html", "workinprogress.html", "about.html", "contact.html"].concat(list.map(p => p.slug + ".html"));
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(u => `  <url><loc>${SITE_URL}/${u}</loc></url>`).join("\n") + `\n</urlset>\n`);

console.log(`Built ${list.length} project pages + sitemap.xml`);
