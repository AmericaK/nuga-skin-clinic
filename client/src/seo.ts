// ===========================================================================
// SEO — per-page <title>, meta description, canonical URL, hreflang and
// structured data, for English ("/") and Korean ("/ko").
// Pure data (no browser APIs) so it runs in two places:
//   1) at build time (vite.config.ts → prerender) to write real HTML per page
//      — this is what Google, Bing, ChatGPT and Perplexity crawlers read
//   2) in the browser (head.ts) to keep the <head> correct
// ===========================================================================
import type { Treatment } from "./treatments";
import { treatmentsFor } from "./treatments-ko";
import { priceSectionsFor, priceFootnote, formatPriceLang, pricesForLang, type PriceItem } from "./price-menu";
import { type Lang, L, ui } from "./i18n";

export const SITE = {
  url: "https://www.nugamedispa.com",
  name: "Nuga Skin Clinic",
  nameKo: "누가스킨클리닉",
  phone: "+1-770-687-2545",
  phoneDisplay: "(770) 687-2545",
  street: "2005 Boggs Rd NW #101",
  city: "Duluth",
  region: "GA",
  zip: "30096",
  sameAs: [
    "https://www.instagram.com/nugaskinclinic/",
    "https://www.facebook.com/nugabeautyskincare/",
  ],
  areaServed: ["Duluth", "Suwanee", "Johns Creek", "Alpharetta", "Lawrenceville", "Buford", "Atlanta"],
};

const BUSINESS_ID = `${SITE.url}/#business`;

export type PageMeta = {
  path: string;            // full path incl. /ko prefix
  lang: Lang;
  title: string;
  description: string;
  canonical: string;
  alternates: { en: string; ko: string }; // absolute URLs for hreflang
  image: string;
  jsonld: object[];
  bodyHtml: string;        // crawler-readable content placed inside #root at build time
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p: string) => (p.startsWith("http") ? p : SITE.url + p);

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

function offer(i: PriceItem, url: string, lang: Lang) {
  if (i.price === null) return null;
  return {
    "@type": "Offer",
    name: i.note ? `${i.name} (${i.note})` : i.name,
    price: String(i.price),
    priceCurrency: "USD",
    url,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: i.price,
      priceCurrency: "USD",
      ...(i.unit ? { unitText: i.unit === "unit" ? "per unit" : "per session" } : {}),
      valueAddedTaxIncluded: false,
    },
    description: lang === "ko" ? "시작 가격이며, 최종 가격은 상담 시 확정됩니다." : "Starting price; final price confirmed at consultation.",
  };
}

const K = {
  en: {
    home: "Home", treatments: "Treatments", pricing: "Pricing", about: "About", book: "Book a consultation",
    device: (c: string, b: string, u: string, auth: boolean) =>
      `Device by ${esc(c)}. <a href="${esc(u)}" rel="noopener">Official ${esc(b)} website</a>.${auth ? ` Nuga Skin Clinic is an authorized ${esc(b)} provider.` : ""}`,
    glance: "At a glance", goodFor: "Good for", areas: "Treatment areas", results: "Results at Nuga Skin Clinic",
    faq: "Frequently asked questions",
  },
  ko: {
    home: "홈", treatments: "시술 안내", pricing: "가격", about: "소개", book: "상담 예약",
    device: (c: string, b: string, u: string, auth: boolean) =>
      `${esc(c)} 장비. <a href="${esc(u)}" rel="noopener">${esc(b)} 공식 홈페이지</a>.${auth ? ` 누가스킨클리닉은 ${esc(b)} 공식 인증 시술처입니다.` : ""}`,
    glance: "한눈에 보기", goodFor: "이런 분께 추천", areas: "시술 부위", results: "누가스킨클리닉 실제 사례",
    faq: "자주 묻는 질문",
  },
};

function navLinks(lang: Lang) {
  const k = K[lang];
  return `<nav><h2>${k.treatments}</h2><ul>${treatmentsFor(lang)
    .map((t) => `<li><a href="${L(`/treatments/${t.slug}`, lang)}">${esc(t.name)}</a></li>`)
    .join("")}<li><a href="${L("/pricing", lang)}">${k.pricing}</a></li><li><a href="${L("/about", lang)}">${k.about}</a></li><li><a href="${L(
    "/contact",
    lang
  )}">${k.book}</a></li><li><a href="${lang === "en" ? "/ko" : "/"}" hreflang="${lang === "en" ? "ko" : "en"}">${
    lang === "en" ? "한국어" : "English"
  }</a></li></ul></nav><p>${lang === "ko" ? SITE.nameKo : SITE.name} · ${esc(SITE.street)}, ${SITE.city}, ${SITE.region} ${SITE.zip} · <a href="tel:+17706872545">${SITE.phoneDisplay}</a></p>`;
}

const alts = (base: string) => ({ en: abs(base), ko: abs(L(base, "ko")) });

function treatmentMeta(t: Treatment, lang: Lang): PageMeta {
  const base = `/treatments/${t.slug}`;
  const path = L(base, lang);
  const url = abs(path);
  const k = K[lang];
  const T = ui(lang);
  const title = t.seoTitle || `${t.name} | ${lang === "ko" ? SITE.nameKo : SITE.name}`;
  const description = t.seoDescription || t.summary;
  const prices = pricesForLang(t.slug, lang);
  const offers = prices.map((p) => offer(p, url, lang)).filter(Boolean);

  const service: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: t.name,
    serviceType: t.name,
    description: t.about,
    inLanguage: lang,
    url,
    image: abs(t.img),
    provider: { "@id": BUSINESS_ID },
    areaServed: SITE.areaServed.map((c) => ({ "@type": "City", name: `${c}, GA` })),
  };
  if (t.manufacturer) {
    service.brand = { "@type": "Brand", name: t.manufacturer.brand, url: t.manufacturer.url };
    service.additionalProperty = [
      { "@type": "PropertyValue", name: "Device manufacturer", value: t.manufacturer.company },
      { "@type": "PropertyValue", name: "Authorized provider", value: t.authorizedProvider ? "Yes" : "No" },
    ];
  }
  if (offers.length) service.offers = offers;

  const jsonld: object[] = [
    service,
    breadcrumb([
      { name: k.home, path: L("/", lang) },
      { name: k.treatments, path: L("/#services", lang) },
      { name: t.name, path },
    ]),
  ];
  if (t.faq?.length)
    jsonld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });

  const li = (arr: string[]) => arr.map((x) => `<li>${esc(x)}</li>`).join("");
  let b = `<h1>${esc(t.name)}</h1><p>${esc(t.summary)}</p><p>${esc(t.about)}</p>`;
  if (t.whatIs) b += `<h2>${esc(T.whatIs(t.name))}</h2><p>${esc(t.whatIs)}</p>`;
  if (t.manufacturer) b += `<p>${k.device(t.manufacturer.company, t.manufacturer.brand, t.manufacturer.url, !!t.authorizedProvider)}</p>`;
  if (t.facts?.length)
    b += `<h2>${k.glance}</h2><ul>${t.facts.map((f) => `<li><strong>${esc(f.label)}:</strong> ${esc(f.value)}</li>`).join("")}</ul>`;
  b += `<h2>${k.goodFor}</h2><ul>${li(t.goodFor)}</ul>`;
  if (t.benefits?.length) b += `<h2>${esc(T.why(t.name))}</h2><ul>${li(t.benefits)}</ul>`;
  if (t.treatmentAreas?.length) b += `<h2>${k.areas}</h2><ul>${li(t.treatmentAreas)}</ul>`;
  if (t.deviceGroups)
    t.deviceGroups.forEach((g) => {
      b += `<h2>${esc(g.concern)}</h2>`;
      g.devices.forEach((d) => (b += `<h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p>`));
    });
  if (prices.length)
    b += `<h2>${esc(T.pricingTitle(t.name))}</h2><ul>${prices
      .map((p) => `<li>${esc(p.name)}${p.note ? ` (${esc(p.note)})` : ""}: ${esc(formatPriceLang(p, lang))}</li>`)
      .join("")}</ul><p>${esc(priceFootnote(lang))}</p>`;
  if (t.clinicResults?.length) b += `<h2>${k.results}</h2><ul>${li(t.clinicResults.map((r) => r.caption))}</ul>`;
  if (t.faq?.length) b += `<h2>${k.faq}</h2>${t.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;
  b += navLinks(lang);

  return { path, lang, title, description, canonical: url, alternates: alts(base), image: abs(t.img), jsonld, bodyHtml: b };
}

function simplePage(base: string, lang: Lang, title: string, description: string, h1: string, text: string): PageMeta {
  const path = L(base, lang);
  return {
    path,
    lang,
    title,
    description,
    canonical: abs(path),
    alternates: alts(base),
    image: abs("/og.jpg"),
    jsonld: [breadcrumb([{ name: K[lang].home, path: L("/", lang) }, ...(base === "/" ? [] : [{ name: h1, path }])])],
    bodyHtml: `<h1>${esc(h1)}</h1><p>${esc(text)}</p>${navLinks(lang)}`,
  };
}

function pricingMeta(lang: Lang): PageMeta {
  const base = "/pricing";
  const path = L(base, lang);
  const url = abs(path);
  const sections = priceSectionsFor(lang);
  const h1 = lang === "ko" ? "시술 가격 안내" : "Treatment Pricing";
  let b = `<h1>${h1}</h1><p>${esc(priceFootnote(lang))}</p>`;
  sections.forEach((s) => {
    b += `<h2>${esc(s.title)}</h2>${s.intro ? `<p>${esc(s.intro)}</p>` : ""}<ul>${s.items
      .map((i) => `<li>${esc(i.name)}${i.note ? ` (${esc(i.note)})` : ""}: ${esc(formatPriceLang(i, lang))}</li>`)
      .join("")}</ul>`;
  });
  b += navLinks(lang);
  const catalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${url}#catalog`,
    name: lang === "ko" ? "누가스킨클리닉 가격표" : "Nuga Skin Clinic price menu",
    inLanguage: lang,
    url,
    itemListElement: sections.map((s) => ({
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.items.map((i) => offer(i, url, lang)).filter(Boolean),
    })),
  };
  return {
    path,
    lang,
    title:
      lang === "ko"
        ? "가격 안내 | 써마지 · 울쎄라 · 울트라클리어 | 누가스킨클리닉"
        : "Pricing | Thermage, Ultherapy, UltraClear & More | Nuga Skin Clinic",
    description:
      lang === "ko"
        ? "애틀랜타 둘루스 누가스킨클리닉 시술 가격 — 써마지 FLX, 울쎄라 프라임, 울트라클리어, 포텐자, 보톡스, 스킨부스터, 페이셜, 수액 테라피 시작 가격."
        : "Starting prices for Thermage FLX, Ultherapy Prime, UltraClear, Potenza, Botox, skin boosters, facials and IV therapy at Nuga Skin Clinic in Duluth, GA.",
    canonical: url,
    alternates: alts(base),
    image: abs("/og.jpg"),
    jsonld: [catalog, breadcrumb([{ name: K[lang].home, path: L("/", lang) }, { name: K[lang].pricing, path }])],
    bodyHtml: b,
  };
}

function pagesFor(lang: Lang): PageMeta[] {
  const ko = lang === "ko";
  return [
    ko
      ? simplePage("/", lang,
          "누가스킨클리닉 | 애틀랜타 · 둘루스 한국식 피부과 메디스파",
          "애틀랜타 둘루스 한국식 의료 미용 — 써마지 FLX, 울쎄라 프라임, 울트라클리어, 포텐자, 클리어 앤 브릴리언트, 한국식 페이셜, 보톡스 · 스킨부스터.",
          "누가스킨클리닉 — 애틀랜타 · 둘루스 한국식 의료 미용",
          "한국의 피부 과학과 전문가의 손길이 만나는 곳. 누가스킨클리닉은 조지아주 둘루스에서 써마지 FLX, 울쎄라 프라임, 울트라클리어, 포텐자 RF 마이크로니들링, 클리어 앤 브릴리언트, 피코 레이저, 맞춤 한국식 페이셜, 스킨부스터와 주사 시술을 제공하며 메트로 애틀랜타 전역의 고객을 맞이합니다.")
      : simplePage("/", lang,
          "Nuga Skin Clinic | Korean Med Spa in Duluth & Atlanta, GA",
          "Korean medical aesthetics in Duluth, GA (metro Atlanta): Thermage FLX, Ultherapy Prime, UltraClear, Potenza, Clear + Brilliant, Korean facials and injectables.",
          "Nuga Skin Clinic — Korean Medical Aesthetics in Duluth, GA",
          "Where Korean skin science meets expert hands. Nuga Skin Clinic offers Thermage FLX, Ultherapy Prime, UltraClear, Potenza RF microneedling, Clear + Brilliant, Pico laser, customized Korean facials, skin boosters and injectables in Duluth, Georgia, serving metro Atlanta."),
    ko
      ? simplePage("/about", lang, "소개 | 둘루스 한국식 피부 클리닉 | 누가스킨클리닉",
          "한국식 피부 관리 노하우와 첨단 의료 미용 장비를 갖춘 둘루스 누가스킨클리닉. 의사, 전문간호사, 정규간호사가 함께합니다.",
          "누가스킨클리닉 소개", "누가스킨클리닉은 한국식 피부 관리 철학과 첨단 의료 미용 기술을 조지아주 둘루스에 전합니다.")
      : simplePage("/about", lang, "About Nuga Skin Clinic | Korean Skin Clinic in Duluth, GA",
          "Meet Nuga Skin Clinic — Korean skincare expertise and advanced aesthetic devices in Duluth, GA, serving clients across metro Atlanta.",
          "About Nuga Skin Clinic", "Nuga Skin Clinic brings Korean skincare philosophy and advanced, medical-grade aesthetic technology to Duluth, Georgia."),
    ko
      ? simplePage("/contact", lang, "무료 상담 예약 | 누가스킨클리닉 둘루스",
          "누가스킨클리닉 무료 상담 예약 — 2005 Boggs Rd NW #101, Duluth, GA 30096. 전화 (770) 687-2545.",
          "상담 예약", "피부 고민을 알려 주시면 맞춤 시술 계획을 안내해 드립니다. (770) 687-2545로 전화 주시거나 메시지를 남겨 주세요.")
      : simplePage("/contact", lang, "Book a Free Consultation | Nuga Skin Clinic, Duluth GA",
          "Book a free consultation at Nuga Skin Clinic, 2005 Boggs Rd NW #101, Duluth, GA 30096. Call (770) 687-2545.",
          "Book a Consultation", "Tell us about your skin goals and we will recommend a personalized treatment plan. Call (770) 687-2545 or send a message."),
    ko
      ? simplePage("/deals", lang, "이벤트 | 누가스킨클리닉 둘루스",
          "둘루스 누가스킨클리닉의 진행 중인 피부 시술 이벤트와 한정 프로모션.", "진행 중인 이벤트", "누가스킨클리닉의 한정 이벤트를 확인하세요.")
      : simplePage("/deals", lang, "Special Offers | Nuga Skin Clinic, Duluth GA",
          "Current specials and limited-time offers on skin treatments at Nuga Skin Clinic in Duluth, GA.", "Special Offers", "Current limited-time offers at Nuga Skin Clinic in Duluth, Georgia."),
    pricingMeta(lang),
    ...treatmentsFor(lang).map((t) => treatmentMeta(t, lang)),
  ];
}

export function allPages(): PageMeta[] {
  return [...pagesFor("en"), ...pagesFor("ko")];
}

export function metaFor(pathname: string): PageMeta | undefined {
  const p = pathname.replace(/\/+$/, "") || "/";
  return allPages().find((m) => m.path === p);
}
