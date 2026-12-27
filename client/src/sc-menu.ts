// ===========================================================================
// SOUTH CAROLINA — treatment menu & prices (separate from Atlanta's price-menu.ts).
// Change a price here and the SC pricing page, SC treatment pages and their
// structured data all update.
//   unit: "unit" → "/ unit"   slugs: SC treatment pages that show this line
// ===========================================================================
import type { Lang } from "./i18n";
import { treatmentsFor } from "./treatments-ko";
import type { Treatment } from "./treatments";

export type SCItem = { en: string; ko: string; note?: { en: string; ko: string }; price: number; unit?: "unit"; slugs?: string[] };
export type SCSection = { id: string; en: string; ko: string; items: SCItem[] };

const n = (en: string, ko: string) => ({ en, ko });

// Order and wording follow the clinic's SC Treatment Menu (PDF, Dec 2026).
export const SC_MENU: SCSection[] = [
  {
    id: "lifting",
    en: "Lifting & Tightening",
    ko: "리프팅 · 탄력",
    items: [
      { en: "Ultherapy PRIME", ko: "울쎄라 프라임", note: n("600 shots", "600샷"), price: 2000, slugs: ["ultherapy"] },
      { en: "Ultherapy PRIME", ko: "울쎄라 프라임", note: n("300 shots", "300샷"), price: 1200, slugs: ["ultherapy"] },
      { en: "Thermage FLX", ko: "써마지 FLX", note: n("900 shots", "900샷"), price: 2500, slugs: ["thermage"] },
      { en: "Thermage FLX", ko: "써마지 FLX", note: n("600 shots", "600샷"), price: 2000, slugs: ["thermage"] },
      { en: "Eye Thermage FLX", ko: "아이 써마지 FLX", price: 1500, slugs: ["eye-thermage", "thermage"] },
    ],
  },
  {
    id: "laser",
    en: "Laser Skin Treatments",
    ko: "레이저 피부 시술",
    items: [
      { en: "Clear + Brilliant", ko: "클리어 앤 브릴리언트", note: n("1 session", "1회"), price: 500, slugs: ["clear-brilliant"] },
      { en: "HELIOS Laser Toning", ko: "헬리오스 레이저 토닝", note: n("1 session", "1회"), price: 200, slugs: ["helios"] },
      { en: "HELIOS Laser Toning", ko: "헬리오스 레이저 토닝", note: n("6 sessions", "6회"), price: 1000, slugs: ["helios"] },
      { en: "UltraClear — Clear", ko: "울트라클리어 — 클리어", note: n("Whitening Care", "미백 케어"), price: 850, slugs: ["ultraclear"] },
      { en: "UltraClear — Ultra", ko: "울트라클리어 — 울트라", note: n("Pore, Scar & Wrinkle Care", "모공 · 흉터 · 주름 케어"), price: 1500, slugs: ["ultraclear"] },
      { en: "UltraClear — Coring", ko: "울트라클리어 — 코어링", note: n("Lifting, Tightening & Overall Rejuvenation", "리프팅 · 탄력 · 전체 재생"), price: 2500, slugs: ["ultraclear"] },
    ],
  },
  {
    id: "relaxers",
    en: "Wrinkle Relaxers",
    ko: "주름 개선 (보툴리눔 톡신)",
    items: [
      { en: "Korean botulinum toxin", ko: "국산 보툴리눔 톡신", note: n("per unit", "유닛당"), price: 7, unit: "unit" },
      { en: "Xeomin", ko: "제오민", note: n("per unit", "유닛당"), price: 10, unit: "unit" },
      { en: "Allergan BOTOX® Cosmetic (U.S.)", ko: "엘러간 BOTOX® 코스메틱 (미국)", note: n("per unit", "유닛당"), price: 15, unit: "unit" },
    ],
  },
  {
    id: "boosters",
    en: "Skin Boosters & Volume",
    ko: "스킨부스터 · 볼륨",
    items: [
      { en: "Radiesse®", ko: "레디어스", price: 850 },
      { en: "Belotero®", ko: "벨로테로", price: 850 },
      { en: "SKINVIVE™ by JUVÉDERM®", ko: "스킨바이브 (쥬비덤)", price: 850 },
      { en: "REJURAN® Healer", ko: "리쥬란 힐러", note: n("1 syringe", "1시린지"), price: 600 },
      { en: "REJURAN® s (Scar)", ko: "리쥬란 S (흉터)", note: n("1 syringe", "1시린지"), price: 500 },
      { en: "REJURAN® i (Eye)", ko: "리쥬란 아이 (눈가)", note: n("1 syringe", "1시린지"), price: 500 },
      { en: "Elravie Re2O", ko: "Elravie Re2O", note: n("1 session", "1회"), price: 850 },
      { en: "GOURI", ko: "GOURI", price: 850 },
      { en: "NCTF 135 HA", ko: "NCTF 135 HA", price: 500 },
      { en: "klárdie", ko: "klárdie", price: 500 },
    ],
  },
];

/** Printable menu (PDF) offered for download on the SC pricing page */
export const SC_MENU_PDF = "/nuga-sc-treatment-menu.pdf";

export const scFoot = (lang: Lang) =>
  lang === "ko"
    ? "가격은 시작가 기준이며, 상담 후 피부 상태에 따라 달라질 수 있습니다. 최종 시술 계획과 가격은 시술 전 의료진이 확정해 드립니다."
    : "Prices are starting prices and may vary after consultation. Your provider confirms your plan and final price before treatment.";

export function scPrice(i: SCItem, lang: Lang): string {
  const n = "$" + i.price.toLocaleString("en-US");
  return n;
}

export const scPricesFor = (slug: string) => SC_MENU.flatMap((s) => s.items.filter((i) => i.slugs?.includes(slug)));

// ---------------------------------------------------------------------------
// SC treatment pages. Content is shared with Atlanta; HELIOS is SC-only.
// ---------------------------------------------------------------------------
export const SC_SIGNATURE = ["ultherapy", "thermage", "ultraclear", "clear-brilliant", "helios"];
export const SC_SLUGS = ["ultherapy", "thermage", "eye-thermage", "ultraclear", "clear-brilliant", "helios"];

// Card titles under each signature treatment (from the clinic's request)
export const SC_TAGLINE: Record<string, { en: string; ko: string }> = {
  ultherapy: { en: "Non-Surgical Ultrasound Lifting", ko: "수술 없는 초음파 리프팅" },
  thermage: { en: "Radiofrequency Skin Tightening", ko: "고주파 피부 탄력" },
  ultraclear: { en: "Advanced Laser Skin Resurfacing", ko: "첨단 레이저 리서페이싱" },
  "clear-brilliant": { en: "Laser Skin Rejuvenation", ko: "레이저 피부 재생" },
  helios: { en: "Pigmentation & Skin Tone Care", ko: "색소 · 피부톤 관리" },
  "eye-thermage": { en: "Eyelid & Eye-Area Tightening", ko: "눈꺼풀 · 눈가 탄력" },
};

const HELIOS: Record<Lang, Treatment> = {
  en: {
    slug: "helios",
    tier: "signature",
    name: "HELIOS Laser Toning",
    img: "/t-laser.jpg",
    col: 1,
    summary: "Pigmentation & skin tone care.",
    about:
      "Personalized laser toning treatments for clients concerned about uneven skin tone, pigmentation and overall skin clarity. A consultation is recommended to determine an appropriate treatment plan.",
    goodFor: ["Uneven skin tone", "Pigmentation", "Overall skin clarity"],
    seoTitle: "HELIOS Laser Toning in Fort Mill & Charlotte | NUGA Skin Clinic",
    seoDescription:
      "HELIOS laser toning for pigmentation and uneven skin tone at NUGA Skin Clinic South Carolina (Fort Mill / Indian Land). From $200 per session.",
  },
  ko: {
    slug: "helios",
    tier: "signature",
    name: "헬리오스 레이저 토닝",
    img: "/t-laser.jpg",
    col: 1,
    summary: "색소 · 피부톤 관리.",
    about:
      "고르지 않은 피부톤, 색소, 전반적인 피부 맑기가 고민인 분들을 위한 맞춤 레이저 토닝 시술입니다. 적합한 시술 계획을 위해 상담을 먼저 받으시기를 권합니다.",
    goodFor: ["고르지 않은 피부톤", "색소", "전반적인 피부 맑기"],
    seoTitle: "포트밀 · 샬럿 헬리오스 레이저 토닝 | 누가스킨클리닉 SC",
    seoDescription:
      "색소와 고르지 않은 피부톤을 위한 헬리오스 레이저 토닝 — 누가스킨클리닉 사우스캐롤라이나(포트밀 / 인디언 랜드). 1회 $200부터.",
  },
};

// SC page titles/descriptions (local search for Fort Mill / Indian Land / Charlotte)
const SC_SEO: Record<string, Record<Lang, { t: string; d: string }>> = {
  ultherapy: {
    en: { t: "Ultherapy PRIME in Charlotte & Fort Mill | NUGA Skin Clinic SC", d: "Non-surgical Ultherapy PRIME ultrasound lifting at NUGA Skin Clinic South Carolina, Fort Mill / Indian Land near Charlotte. From $1,200." },
    ko: { t: "샬럿 · 포트밀 울쎄라 프라임 | 누가스킨클리닉 SC", d: "수술 없는 울쎄라 프라임 초음파 리프팅 — 누가스킨클리닉 사우스캐롤라이나 (포트밀 / 인디언 랜드, 샬럿 인근). $1,200부터." },
  },
  thermage: {
    en: { t: "Thermage FLX in Fort Mill & Charlotte | NUGA Skin Clinic SC", d: "Thermage FLX radiofrequency skin tightening at NUGA Skin Clinic South Carolina, Fort Mill / Indian Land near Charlotte. From $2,000." },
    ko: { t: "포트밀 · 샬럿 써마지 FLX | 누가스킨클리닉 SC", d: "써마지 FLX 고주파 피부 탄력 — 누가스킨클리닉 사우스캐롤라이나 (포트밀 / 인디언 랜드, 샬럿 인근). $2,000부터." },
  },
  "eye-thermage": {
    en: { t: "Eye Thermage FLX in Fort Mill & Charlotte | NUGA Skin Clinic SC", d: "Eye Thermage FLX for hooded and crepey eyelids at NUGA Skin Clinic South Carolina, Fort Mill near Charlotte. 450 shots from $1,500." },
    ko: { t: "포트밀 · 샬럿 아이 써마지 | 누가스킨클리닉 SC", d: "처진 눈꺼풀 · 눈가 주름을 위한 아이 써마지 FLX — 누가스킨클리닉 사우스캐롤라이나. 450샷 $1,500부터." },
  },
  ultraclear: {
    en: { t: "UltraClear Laser in Charlotte & Fort Mill | NUGA Skin Clinic SC", d: "UltraClear laser skin resurfacing for scars, pores and tone at NUGA Skin Clinic South Carolina, Fort Mill near Charlotte. From $850." },
    ko: { t: "샬럿 · 포트밀 울트라클리어 레이저 | 누가스킨클리닉 SC", d: "흉터 · 모공 · 피부톤을 위한 울트라클리어 레이저 리서페이싱 — 누가스킨클리닉 사우스캐롤라이나. $850부터." },
  },
  "clear-brilliant": {
    en: { t: "Clear + Brilliant in Fort Mill & Charlotte | NUGA Skin Clinic SC", d: "Clear + Brilliant gentle laser skin rejuvenation at NUGA Skin Clinic South Carolina, Fort Mill / Indian Land near Charlotte. $500." },
    ko: { t: "포트밀 · 샬럿 클리어 앤 브릴리언트 | 누가스킨클리닉 SC", d: "부드러운 레이저 피부 재생, 클리어 앤 브릴리언트 — 누가스킨클리닉 사우스캐롤라이나. $500." },
  },
};

/** Treatments offered in South Carolina (shared content + SC-only HELIOS, SC SEO). */
export function scTreatments(lang: Lang): Treatment[] {
  const base = treatmentsFor(lang);
  return SC_SLUGS.map((slug) => {
    if (slug === "helios") return HELIOS[lang];
    const t = base.find((x) => x.slug === slug)!;
    const seo = SC_SEO[slug]?.[lang];
    return {
      ...t,
      name: slug === "ultherapy" && lang === "en" ? "Ultherapy PRIME" : t.name,
      clinicResults: undefined, // Atlanta client photos stay on Atlanta pages
      deviceGroups: undefined,
      seoTitle: seo?.t ?? t.seoTitle,
      seoDescription: seo?.d ?? t.seoDescription,
    };
  });
}
