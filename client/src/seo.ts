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
import { SC } from "./locations";
import { SC_MENU, scFoot, scPrice, scPricesFor, scTreatments } from "./sc-menu";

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

type TxOpts = { root: string; providerId: string; prices: PriceItem[]; area: string[]; region: string; homeName: string; footnote: string };

function treatmentMeta(t: Treatment, lang: Lang, o?: TxOpts): PageMeta {
  const base = `${o ? o.root : ""}/treatments/${t.slug}`;
  const path = L(base, lang);
  const url = abs(path);
  const k = K[lang];
  const T = ui(lang);
  const title = t.seoTitle || `${t.name} | ${lang === "ko" ? SITE.nameKo : SITE.name}`;
  const description = t.seoDescription || t.summary;
  const prices = o ? o.prices : pricesForLang(t.slug, lang);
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
    provider: { "@id": o ? o.providerId : BUSINESS_ID },
    areaServed: (o ? o.area : SITE.areaServed).map((c) => ({ "@type": "City", name: `${c}, ${o ? o.region : "GA"}` })),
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
      { name: o ? o.homeName : k.home, path: L(o ? o.root : "/", lang) },
      { name: k.treatments, path: L((o ? o.root : "") + "/#services", lang).replace("/south-carolina/#", "/south-carolina#") },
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
      .join("")}</ul><p>${esc(o ? o.footnote : priceFootnote(lang))}</p>`;
  if (t.clinicResults?.length) b += `<h2>${k.results}</h2><ul>${li(t.clinicResults.map((r) => r.caption))}</ul>`;
  if (t.faq?.length) b += `<h2>${k.faq}</h2>${t.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}`;
  b += o ? scNavLinks(lang) : navLinks(lang);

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

// ---------------------------------------------------------------------------
// SOUTH CAROLINA location pages
// ---------------------------------------------------------------------------
const SC_ROOT = "/south-carolina";
const SC_ID = `${SITE.url}${SC_ROOT}#business`;

function scNavLinks(lang: Lang) {
  const ko = lang === "ko";
  return `<nav><h2>${ko ? "사우스캐롤라이나 시술" : "South Carolina treatments"}</h2><ul>${scTreatments(lang)
    .map((t) => `<li><a href="${L(`${SC_ROOT}/treatments/${t.slug}`, lang)}">${esc(t.name)}</a></li>`)
    .join("")}<li><a href="${L(SC_ROOT + "/pricing", lang)}">${ko ? "시술 메뉴 · 가격" : "Treatment Menu & Pricing"}</a></li><li><a href="${L(
    SC_ROOT + "/specials",
    lang
  )}">${ko ? "오픈 이벤트" : "Special Offers"}</a></li><li><a href="${SC.booking}">${ko ? "온라인 예약" : "Book Now"}</a></li><li><a href="${L(
    "/",
    lang
  )}">${ko ? "애틀랜타 지점" : "Atlanta, Georgia location"}</a></li></ul></nav><p>${esc(ko ? SC.nameKo : SC.name)} · ${esc(SC.street)}, ${SC.city}, ${
    SC.region
  } ${SC.zip} · ${ko ? "전화 · 문자" : "Call or Text"} <a href="${SC.phoneHref}">${SC.phoneDisplay}</a> · ${ko ? "예약제 운영" : "By appointment only"}</p>`;
}

function scBusiness(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": SC_ID,
    name: SC.name,
    alternateName: "누가스킨클리닉 사우스캐롤라이나",
    description:
      lang === "ko"
        ? "포트밀 / 인디언 랜드의 프리미엄 한국 메디컬 에스테틱 클리닉. 울쎄라 프라임, 써마지 FLX, 울트라클리어, 클리어 앤 브릴리언트, 헬리오스 레이저 토닝."
        : "Premium Korean medical aesthetics in Fort Mill / Indian Land, South Carolina, near Charlotte: Ultherapy PRIME, Thermage FLX, UltraClear, Clear + Brilliant and HELIOS laser toning.",
    url: abs(SC_ROOT),
    image: abs("/og.jpg"),
    telephone: "+1-470-294-1507",
    priceRange: "$$$",
    address: { "@type": "PostalAddress", streetAddress: SC.street, addressLocality: SC.city, addressRegion: SC.region, postalCode: SC.zip, addressCountry: "US" },
    areaServed: SC.areaServed.map((c) => ({ "@type": "City", name: c })),
    parentOrganization: { "@id": BUSINESS_ID },
    potentialAction: { "@type": "ReserveAction", target: SC.booking, name: "Book Now" },
    ...(SC.instagram || SC.googleBusiness ? { sameAs: [SC.instagram, SC.googleBusiness].filter(Boolean) } : {}),
  };
}

function scPagesFor(lang: Lang): PageMeta[] {
  const ko = lang === "ko";
  const homeName = ko ? "사우스캐롤라이나" : "South Carolina";
  const page = (sub: string, title: string, description: string, h1: string, text: string, extra: object[] = []): PageMeta => {
    const base = SC_ROOT + sub;
    const path = L(base, lang);
    return {
      path,
      lang,
      title,
      description,
      canonical: abs(path),
      alternates: alts(base),
      image: abs("/og.jpg"),
      jsonld: [scBusiness(lang), ...extra, breadcrumb([{ name: homeName, path: L(SC_ROOT, lang) }, ...(sub ? [{ name: h1, path }] : [])])],
      bodyHtml: `<h1>${esc(h1)}</h1><p>${esc(text)}</p>${scNavLinks(lang)}`,
    };
  };
  const menuText = SC_MENU.map(
    (s) => `${s[lang]}: ` + s.items.map((i) => `${i[lang]}${i.note ? ` (${i.note[lang]})` : ""} ${scPrice(i, lang)}`).join(", ")
  ).join(" · ");
  const opts: TxOpts = {
    root: SC_ROOT,
    providerId: SC_ID,
    prices: [],
    area: SC.areaServed,
    region: "SC",
    homeName,
    footnote: scFoot(lang),
  };
  return [
    page(
      "",
      ko ? "누가스킨클리닉 사우스캐롤라이나 | 포트밀 · 샬럿 한국 메디스파" : "NUGA Skin Clinic South Carolina | Korean Med Spa in Fort Mill & Charlotte",
      ko
        ? "인디언 랜드 / 포트밀의 프리미엄 한국 메디컬 에스테틱. 울쎄라 프라임, 써마지 FLX, 울트라클리어, 헬리오스. 2027년 1월 그랜드 오프닝, 예약제 운영."
        : "Premium Korean medical aesthetics in Indian Land / Fort Mill, SC near Charlotte. Ultherapy PRIME, Thermage FLX, UltraClear, HELIOS. Grand opening January 2027.",
      ko ? "누가스킨클리닉 사우스캐롤라이나 — 프리미엄 한국 메디컬 에스테틱" : "NUGA Skin Clinic South Carolina — Premium Korean Medical Aesthetics",
      ko
        ? "누가스킨클리닉이 13년간 쌓아 온 한국 메디컬 에스테틱 경험을 사우스캐롤라이나에 선보입니다. 2027년 1월 그랜드 오프닝, 예약제로 운영하며 포트밀, 인디언 랜드, 발렌타인, 사우스 샬럿, 왁스호, 록힐 고객을 맞이합니다."
        : "NUGA Skin Clinic brings 13 years of experience in Korean medical aesthetics to South Carolina. Grand opening January 2027, by appointment only, serving Fort Mill, Indian Land, Ballantyne, South Charlotte, Waxhaw and Rock Hill."
    ),
    page(
      "/pricing",
      ko ? "시술 메뉴 · 가격 | 누가스킨클리닉 사우스캐롤라이나" : "Treatment Menu & Pricing | NUGA Skin Clinic South Carolina",
      ko
        ? "누가스킨클리닉 사우스캐롤라이나 시술 가격 — 울쎄라 프라임, 써마지 FLX, 울트라클리어, 헬리오스, 보톡스, 스킨부스터."
        : "Prices at NUGA Skin Clinic South Carolina (Fort Mill): Ultherapy PRIME, Thermage FLX, UltraClear, HELIOS laser toning, wrinkle relaxers and skin boosters.",
      ko ? "시술 메뉴 · 가격" : "Treatment Menu & Pricing",
      menuText + " — " + scFoot(lang)
    ),
    page(
      "/specials",
      ko ? "그랜드 오프닝 이벤트 | 누가스킨클리닉 사우스캐롤라이나" : "Grand Opening Special | NUGA Skin Clinic South Carolina",
      ko ? "2027년 1월 그랜드 오프닝 — 선택 시술 20% 할인, 리쥬란 스킨부스터 증정." : "January 2027 Grand Opening: 20% off selected treatments and a complimentary Rejuran skin booster for qualifying packages.",
      ko ? "그랜드 오프닝 이벤트" : "Grand Opening Special",
      ko ? "선택 시술 20% 할인 · 패키지 구매 고객 선착순 30명 리쥬란 스킨부스터 증정 · 오픈 기간 콜라겐 마스크 무료" : "20% off selected treatments · complimentary Rejuran Skin Booster ($600 value) for the first 30 qualifying package purchasers · complimentary collagen mask during the opening month"
    ),
    ...scTreatments(lang).map((t) => {
      const prices: PriceItem[] = scPricesFor(t.slug).map((i) => ({ name: i[lang], note: i.note?.[lang], price: i.price }));
      const m = treatmentMeta(t, lang, { ...opts, prices });
      m.jsonld.unshift(scBusiness(lang));
      return m;
    }),
  ];
}

export function allPages(): PageMeta[] {
  return [...pagesFor("en"), ...pagesFor("ko"), ...scPagesFor("en"), ...scPagesFor("ko")];
}

export function metaFor(pathname: string): PageMeta | undefined {
  const p = pathname.replace(/\/+$/, "") || "/";
  return allPages().find((m) => m.path === p);
}
