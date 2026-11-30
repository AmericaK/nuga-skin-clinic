// Keeps <head> in sync with the current page in the browser.
// The same values are written into the HTML at build time (see vite.config.ts),
// so crawlers that don't run JavaScript still see the correct tags.
import { metaFor } from "./seo";

function setMeta(selector: string, attr: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function applyHead(pathname: string) {
  const m = metaFor(pathname);
  if (!m) return;
  document.title = m.title;
  document.documentElement.lang = m.lang;
  setMeta('meta[name="description"]', "content", m.description);
  setMeta('link[rel="canonical"]', "href", m.canonical);
  setMeta('meta[property="og:url"]', "content", m.canonical);
  setMeta('meta[property="og:title"]', "content", m.title);
  setMeta('meta[property="og:description"]', "content", m.description);
  setMeta('meta[name="twitter:title"]', "content", m.title);
  setMeta('meta[name="twitter:description"]', "content", m.description);

  let s = document.getElementById("route-jsonld");
  if (!s) {
    s = document.createElement("script");
    s.id = "route-jsonld";
    s.setAttribute("type", "application/ld+json");
    document.head.appendChild(s);
  }
  s.textContent = JSON.stringify(m.jsonld);
}
