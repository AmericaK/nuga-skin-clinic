// Build-time prerender (runs after `vite build`).
// For every page it writes a real HTML file with the correct <title>, meta
// description, canonical URL, Open Graph tags, structured data (JSON-LD) and
// readable page content inside #root. React replaces that content on load, so
// visitors see the normal site; crawlers (Google, Bing, ChatGPT/OAI-SearchBot,
// Perplexity) get real content without running JavaScript.
// Also writes sitemap.xml and robots.txt.
import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { allPages, SITE } from "./src/seo";

const escAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(template: string, m: ReturnType<typeof allPages>[number]) {
  let html = template;
  const rep = (re: RegExp, value: string) => {
    if (!re.test(html)) throw new Error(`[prerender] tag not found: ${re}`);
    html = html.replace(re, value);
  };
  rep(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(m.title)}</title>`);
  rep(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${escAttr(m.description)}" />`);
  rep(/<link rel="canonical"[^>]*\/>/, `<link rel="canonical" href="${m.canonical}" />`);
  rep(/<meta property="og:url"[^>]*\/>/, `<meta property="og:url" content="${m.canonical}" />`);
  rep(/<meta property="og:title"[^>]*\/>/, `<meta property="og:title" content="${escAttr(m.title)}" />`);
  rep(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${escAttr(m.description)}" />`);
  rep(/<meta name="twitter:title"[^>]*\/>/, `<meta name="twitter:title" content="${escAttr(m.title)}" />`);
  rep(/<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${escAttr(m.description)}" />`);
  rep(/<html lang="en">/, `<html lang="${m.lang}">`);
  if (m.lang === "ko") html = html.replace('<meta property="og:type"', '<meta property="og:locale" content="ko_KR" />\n    <meta property="og:type"');
  const hreflang =
    `<link rel="alternate" hreflang="en" href="${m.alternates.en}" />\n` +
    `    <link rel="alternate" hreflang="ko" href="${m.alternates.ko}" />\n` +
    `    <link rel="alternate" hreflang="x-default" href="${m.alternates.en}" />`;
  const ld = JSON.stringify(m.jsonld).replace(/</g, "\\u003c");
  rep(/<\/head>/, `  ${hreflang}\n    <script type="application/ld+json" id="route-jsonld">${ld}</script>\n  </head>`);
  rep(/<div id="root"><\/div>/, `<div id="root"><main class="prerender">${m.bodyHtml}</main></div>`);
  return html;
}

export default function prerender(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "nuga-prerender",
    apply: "build",
    configResolved(c) {
      config = c;
    },
    closeBundle() {
      const out = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(out, "index.html"), "utf8");
      const pages = allPages();
      for (const m of pages) {
        const file = m.path === "/" ? "index.html" : `${m.path.slice(1)}.html`;
        const dest = path.join(out, file);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, render(template, m));
      }
      // 404 page: plain template (no canonical claim, not indexed)
      fs.writeFileSync(
        path.join(out, "404.html"),
        template
          .replace(/<link rel="canonical"[^>]*\/>/, '<meta name="robots" content="noindex" />')
          .replace(/<title>[\s\S]*?<\/title>/, "<title>Page not found | Nuga Skin Clinic</title>")
      );

      const today = new Date().toISOString().slice(0, 10);
      const urls = pages
        .map((m) => {
          const base = m.path.replace(/^\/ko(?=\/|$)/, "") || "/";
          const pr = base === "/" ? "1.0" : base.startsWith("/treatments/") ? "0.9" : "0.7";
          return (
            `  <url><loc>${m.canonical}</loc><lastmod>${today}</lastmod><priority>${pr}</priority>` +
            `<xhtml:link rel="alternate" hreflang="en" href="${m.alternates.en}"/>` +
            `<xhtml:link rel="alternate" hreflang="ko" href="${m.alternates.ko}"/></url>`
          );
        })
        .join("\n");
      fs.writeFileSync(
        path.join(out, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
      );
      fs.writeFileSync(
        path.join(out, "robots.txt"),
        [
          "# All search engines and AI search crawlers (Googlebot, Bingbot,",
          "# OAI-SearchBot, PerplexityBot, etc.) are welcome.",
          "User-agent: *",
          "Allow: /",
          "Disallow: /api/",
          "",
          `Sitemap: ${SITE.url}/sitemap.xml`,
          "",
        ].join("\n")
      );
      console.log(`[prerender] wrote ${pages.length} pages + 404.html, sitemap.xml, robots.txt`);
    },
  };
}
