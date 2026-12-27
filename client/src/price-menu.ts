import type { Lang } from "./i18n";
// ===========================================================================
// PRICE MENU — single source of truth for every price on the site.
// Used by: /pricing page, the "Pricing" block on each treatment page,
// and the Offer data in each page's structured data (Schema.org).
//
// To change a price: edit the number here only. Everything else updates.
//   price : starting price in USD (null = "ask at consultation")
//   unit  : "unit" → "/ unit",  "session" → "/ session"
//   plus  : true → shows "$180+"
//   slugs : treatment pages (client/src/treatments.ts slug) that show this line
// ===========================================================================
export type PriceItem = {
  name: string;
  note?: string;
  price: number | null;
  unit?: "unit" | "session";
  plus?: boolean;
  priceText?: string; // shown instead of a number (e.g. "per mole · depends on size")
  slugs?: string[];
};

export type PriceSection = {
  id: string;
  title: string;
  menu: "aesthetic" | "iv";
  intro?: string;
  items: PriceItem[];
};

export const PRICE_SECTIONS: PriceSection[] = [
  {
    id: "thermage",
    title: "Thermage FLX",
    menu: "aesthetic",
    items: [
      { name: "Thermage FLX — 600 shots", price: 2000, slugs: ["thermage"] },
      { name: "Thermage FLX — 900 shots", price: 2500, slugs: ["thermage"] },
      { name: "Eye Thermage", note: "450 shots", price: 1500, slugs: ["eye-thermage", "thermage"] },
    ],
  },
  {
    id: "ultherapy",
    title: "Ultherapy Prime",
    menu: "aesthetic",
    items: [
      { name: "Ultherapy Prime — 300 shots", price: 1200, slugs: ["ultherapy"] },
      { name: "Ultherapy Prime — 600 shots", price: 2000, slugs: ["ultherapy"] },
      { name: "Ultherapy Prime — 900 shots", note: "Upper + lower face + neck", price: 2800, slugs: ["ultherapy"] },
    ],
  },
  {
    id: "ultraclear",
    title: "UltraClear",
    menu: "aesthetic",
    items: [
      { name: "UltraClear Clear", note: "Brightening", price: 850, slugs: ["ultraclear"] },
      { name: "UltraClear Ultra", note: "Pores, scars & wrinkles", price: 1500, slugs: ["ultraclear"] },
      { name: "UltraClear Coring", note: "Lifting, tightening & rejuvenation", price: 2500, slugs: ["ultraclear"] },
      { name: "UltraClear Scar Care", note: "Post-surgery scar care", price: 350, unit: "session", slugs: ["ultraclear"] },
    ],
  },
  {
    id: "microneedle",
    title: "RF Microneedling",
    menu: "aesthetic",
    items: [
      { name: "Potenza", price: 500, slugs: ["potenza"] },
      { name: "Scarlet", price: 350, slugs: ["laser"] },
    ],
  },
  {
    id: "laser",
    title: "Laser Treatments",
    menu: "aesthetic",
    items: [
      { name: "Clear + Brilliant", price: 500, unit: "session", slugs: ["clear-brilliant"] },
      { name: "Pico Toning", price: 350, slugs: ["pico"] },
      { name: "CO₂ Fractional Laser", price: 180, slugs: ["laser"] },
      { name: "Blue Toning", price: 180, slugs: ["laser"] },
      { name: "Skin Tag Removal", price: 180, plus: true, slugs: ["laser"] },
      { name: "Mole Removal", price: null, priceText: "Per mole · depends on size", slugs: ["laser"] },
      { name: "Tattoo Removal", price: 350, plus: true, slugs: ["laser", "pico"] },
    ],
  },
  {
    id: "lifting",
    title: "Lifting Care",
    menu: "aesthetic",
    items: [
      { name: "Oligio", note: "600 shots", price: 800, slugs: ["laser"] },
      { name: "Shurink Universe", note: "700 shots", price: 800, slugs: ["laser"] },
      { name: "InMode Forma Plus + Mini FX", price: 700, slugs: ["laser"] },
      { name: "Diamond RF Lifting", price: 350, slugs: ["laser"] },
      { name: "PDO Thread Lift", note: "Full face", price: 3000, slugs: ["injectables"] },
    ],
  },
  {
    id: "acne",
    title: "Acne Care",
    menu: "aesthetic",
    items: [
      { name: "Noble Laser", price: 250, slugs: ["laser"] },
      { name: "Acne Extraction", price: 200, slugs: ["facials"] },
      { name: "Acne Injection", note: "Inflammation injection", price: 100, slugs: ["injectables"] },
    ],
  },
  {
    id: "relaxers",
    title: "Wrinkle Relaxers",
    menu: "aesthetic",
    intro: "Priced per unit. Your provider recommends the number of units at consultation.",
    items: [
      { name: "Korean Botulinum Toxin", price: 7, unit: "unit", slugs: ["injectables"] },
      { name: "Xeomin", price: 10, unit: "unit", slugs: ["injectables"] },
      { name: "Allergan BOTOX® Cosmetic", price: 15, unit: "unit", slugs: ["injectables"] },
    ],
  },
  {
    id: "boosters",
    title: "Skin Boosters & Volume",
    menu: "aesthetic",
    items: [
      { name: "Hyaluronic Mulgwang (Glass-Skin) Booster", price: 400 },
      { name: "Exosome", price: 600 },
      { name: "PDRN", price: 600 },
      { name: "Skin Botox", price: 500 },
      { name: "V-line Botox", price: 500 },
      { name: "Rejuran Healer", price: 600 },
      { name: "Rejuran i", note: "Eye", price: 500 },
      { name: "Rejuran S", note: "Scar", price: 500 },
      { name: "Re2O", price: 850 },
      { name: "Re2O Fine", price: 850 },
      { name: "Juvelook Skin Booster", price: 850 },
      { name: "Juvelook Volume", price: 850 },
      { name: "SKINVIVE™ by JUVÉDERM®", price: 850 },
      { name: "Sculptra®", price: 850 },
      { name: "GOURI", price: 850 },
      { name: "NCTF 135 HA", price: 500 },
      { name: "klárdie Brightening Booster", price: 500 },
      { name: "Belotero®", price: 850 },
      { name: "Radiesse®", note: "Calcium-based", price: 850 },
      { name: "PRP", price: 600 },
      { name: "Fat Burning Injection", price: 350 },
      { name: "V-OLET", note: "Fat burning", price: 600 },
    ].map((i) => ({ ...i, slugs: ["injectables"] })),
  },
  {
    id: "facials",
    title: "Facials & Lymphatic",
    menu: "aesthetic",
    intro:
      "Tailored to your skin on the day — HydraFacial, Sono, LDM, high/mid-frequency, LED light therapy, oxygen therapy, vitamin C care, meridian massage and acne care.",
    items: [{ name: "Customized Facial Care", price: 180, unit: "session", slugs: ["facials"] }],
  },
  {
    id: "iv",
    title: "IV Therapy",
    menu: "iv",
    items: [
      { name: "Glutathione", note: "Skin-brightening antioxidant", price: 200 },
      { name: "Myers' Cocktail", note: "Magnesium, calcium, vitamin C, B1, B2, B3, B5, B6, B12", price: 200 },
      { name: "Energy Boost", note: "Glutamine, arginine, ornithine, lysine, citrulline, methylcobalamin, B1, B2, B3, B5, B6", price: 200 },
      { name: "Inner Beauty", note: "Biotin, vitamin C, B1, B2, B3, B5, B6", price: 200 },
      { name: "Weight Loss", note: "Taurine, methylcobalamin, B1, B2, B3, B5, B6 — glutathione add-on recommended", price: 200 },
      { name: "Hangover", note: "Ondansetron, B1, B2, B3, B5, B6, magnesium, zinc, manganese, copper", price: 200 },
      { name: "Immune Booster", note: "High-dose vitamin C, zinc, B1, B2, B3, B5, B6", price: 200 },
      { name: "Pain Relief", note: "Migraine & headache — ketorolac, magnesium, calcium, vitamin C, B1, B2, B3, B5, B6", price: 200 },
    ].map((i) => ({ ...i, slugs: ["injectables"] })),
  },
  {
    id: "iv-addons",
    title: "IV Add-ons",
    menu: "iv",
    items: [
      { name: "Vitamin C 1g", price: 50 },
      { name: "Biotin", price: 50 },
      { name: "Methylcobalamin B12", price: 50 },
      { name: "Boost Metabolism", price: 60 },
      { name: "Anti-Nausea", price: 60 },
      { name: "Pain Relief", price: 60 },
      { name: "Glutathione", price: 150 },
    ],
  },
];

export const PRICE_FOOTNOTE =
  "Prices are starting prices and may vary after consultation. Your provider confirms your plan and final price before treatment.";

export function formatPrice(i: PriceItem): string {
  if (i.price === null) return i.priceText || "Ask at consultation";
  const n = "$" + i.price.toLocaleString("en-US");
  if (i.plus) return n + "+";
  if (i.unit === "unit") return n + " / unit";
  if (i.unit === "session") return n + " / session";
  return n;
}

export function pricesFor(slug: string): PriceItem[] {
  return PRICE_SECTIONS.flatMap((s) => s.items.filter((i) => i.slugs?.includes(slug)));
}

// ---------------------------------------------------------------------------
// KOREAN labels for the price menu (/ko/pricing and Korean treatment pages).
// Brand names stay in English where clients search them that way.
// ---------------------------------------------------------------------------

const KO_SECTION: Record<string, { title: string; intro?: string }> = {
  thermage: { title: "써마지 FLX" },
  ultherapy: { title: "울쎄라 프라임" },
  ultraclear: { title: "울트라클리어" },
  microneedle: { title: "RF 마이크로니들링" },
  laser: { title: "레이저 시술" },
  lifting: { title: "리프팅 케어" },
  acne: { title: "여드름 관리" },
  relaxers: { title: "주름 개선 (보툴리눔 톡신)", intro: "유닛당 가격입니다. 필요한 유닛 수는 상담 시 의료진이 안내해 드립니다." },
  boosters: { title: "스킨부스터 · 볼륨" },
  facials: { title: "페이셜 · 림프 관리", intro: "그날의 피부 상태에 맞춰 진행합니다 — 하이드라페이셜, 소노, LDM, 고 · 중주파, LED, 산소, 비타민C, 경락 마사지, 여드름 관리." },
  iv: { title: "수액 (IV) 테라피" },
  "iv-addons": { title: "수액 추가 옵션" },
};

const KO_NAME: Record<string, string> = {
  "Thermage FLX — 600 shots": "써마지 FLX 600샷",
  "Thermage FLX — 900 shots": "써마지 FLX 900샷",
  "Eye Thermage": "아이 써마지",
  "Ultherapy Prime — 300 shots": "울쎄라 프라임 300샷",
  "Ultherapy Prime — 600 shots": "울쎄라 프라임 600샷",
  "Ultherapy Prime — 900 shots": "울쎄라 프라임 900샷",
  "UltraClear Clear": "울트라클리어 클리어",
  "UltraClear Ultra": "울트라클리어 울트라",
  "UltraClear Coring": "울트라클리어 코어링",
  "UltraClear Scar Care": "울트라클리어 스카 케어",
  Potenza: "포텐자",
  Scarlet: "스칼렛",
  "Clear + Brilliant": "클리어 앤 브릴리언트",
  "Pico Toning": "피코 토닝",
  "CO₂ Fractional Laser": "CO₂ 프랙셔널 레이저",
  "Blue Toning": "블루 토닝",
  "Skin Tag Removal": "쥐젖 제거",
  "Mole Removal": "점 제거",
  "Tattoo Removal": "문신 제거",
  Oligio: "올리지오",
  "Shurink Universe": "슈링크 유니버스",
  "InMode Forma Plus + Mini FX": "인모드 포마 플러스 + 미니 FX",
  "Diamond RF Lifting": "다이아몬드 RF 리프팅",
  "PDO Thread Lift": "PDO 실리프팅",
  "Noble Laser": "노블 레이저",
  "Acne Extraction": "여드름 압출",
  "Acne Injection": "여드름 주사",
  "Korean Botulinum Toxin": "국산 보툴리눔 톡신",
  Xeomin: "제오민",
  "Allergan BOTOX® Cosmetic": "엘러간 BOTOX® 코스메틱",
  "Hyaluronic Mulgwang (Glass-Skin) Booster": "히알루론산 물광주사",
  Exosome: "엑소좀",
  PDRN: "PDRN (연어주사)",
  "Skin Botox": "스킨 보톡스",
  "V-line Botox": "V라인 보톡스",
  "Rejuran Healer": "리쥬란 힐러",
  "Rejuran i": "리쥬란 아이",
  "Rejuran S": "리쥬란 S",
  "Juvelook Skin Booster": "쥬베룩 스킨부스터",
  "Juvelook Volume": "쥬베룩 볼륨",
  "SKINVIVE™ by JUVÉDERM®": "스킨바이브 (쥬비덤)",
  "Sculptra®": "스컬트라",
  "NCTF 135 HA": "NCTF 135 HA",
  "klárdie Brightening Booster": "klárdie 미백 부스터",
  "Belotero®": "벨로테로",
  "Radiesse®": "레디어스",
  PRP: "PRP",
  "Fat Burning Injection": "지방분해 주사",
  "Customized Facial Care": "맞춤 페이셜 케어",
  Glutathione: "글루타치온 (백옥주사)",
  "Myers' Cocktail": "마이어스 칵테일",
  "Energy Boost": "에너지 충전",
  "Inner Beauty": "이너뷰티",
  "Weight Loss": "슬림 다이어트",
  Hangover: "숙취 해소",
  "Immune Booster": "면역 강화",
  "Pain Relief": "통증 완화",
  "Vitamin C 1g": "비타민 C 1g",
  Biotin: "비오틴",
  "Methylcobalamin B12": "메틸코발라민 B12",
  "Boost Metabolism": "지방 연소",
  "Anti-Nausea": "울렁거림 완화",
};

const KO_NOTE: Record<string, string> = {
  "450 shots": "450샷",
  "Upper + lower face + neck": "상안면 + 하안면 + 목",
  Brightening: "미백",
  "Pores, scars & wrinkles": "모공 · 흉터 · 주름",
  "Lifting, tightening & rejuvenation": "리프팅 · 탄력 · 재생",
  "Post-surgery scar care": "수술 흉터 관리",
  "600 shots": "600샷",
  "700 shots": "700샷",
  "Full face": "얼굴 전체",
  "Inflammation injection": "염증 주사",
  Eye: "눈가",
  Scar: "흉터",
  "Calcium-based": "칼슘 필러",
  "Fat burning": "지방 분해",
  "Skin-brightening antioxidant": "피부 미백 항산화",
  "Magnesium, calcium, vitamin C, B1, B2, B3, B5, B6, B12": "마그네슘, 칼슘, 비타민 C, B1, B2, B3, B5, B6, B12",
  "Glutamine, arginine, ornithine, lysine, citrulline, methylcobalamin, B1, B2, B3, B5, B6": "글루타민, 아르기닌, 오르니틴, 라이신, 시트룰린, 메틸코발라민, B1, B2, B3, B5, B6",
  "Biotin, vitamin C, B1, B2, B3, B5, B6": "비오틴, 비타민 C, B1, B2, B3, B5, B6",
  "Taurine, methylcobalamin, B1, B2, B3, B5, B6 — glutathione add-on recommended": "타우린, 메틸코발라민, B1, B2, B3, B5, B6 — 글루타치온 추가 권장",
  "Ondansetron, B1, B2, B3, B5, B6, magnesium, zinc, manganese, copper": "온단세트론, B1, B2, B3, B5, B6, 마그네슘, 아연, 망간, 구리",
  "High-dose vitamin C, zinc, B1, B2, B3, B5, B6": "고용량 비타민 C, 아연, B1, B2, B3, B5, B6",
  "Migraine & headache — ketorolac, magnesium, calcium, vitamin C, B1, B2, B3, B5, B6": "편두통 · 두통 — 케토롤락, 마그네슘, 칼슘, 비타민 C, B1, B2, B3, B5, B6",
};

const KO_FOOTNOTE = "가격은 시작가 기준이며, 상담 후 피부 상태에 따라 달라질 수 있습니다. 최종 시술 계획과 가격은 시술 전 의료진이 확정해 드립니다.";

function localizeItem(i: PriceItem, lang: Lang): PriceItem {
  if (lang === "en") return i;
  return {
    ...i,
    name: KO_NAME[i.name] ?? i.name,
    note: i.note ? KO_NOTE[i.note] ?? i.note : undefined,
    priceText: i.priceText ? "개당 · 크기에 따라 상이" : undefined,
  };
}

export function priceSectionsFor(lang: Lang): PriceSection[] {
  if (lang === "en") return PRICE_SECTIONS;
  return PRICE_SECTIONS.map((s) => ({
    ...s,
    title: KO_SECTION[s.id]?.title ?? s.title,
    intro: s.intro ? KO_SECTION[s.id]?.intro ?? s.intro : undefined,
    items: s.items.map((i) => localizeItem(i, lang)),
  }));
}

export function pricesForLang(slug: string, lang: Lang): PriceItem[] {
  return pricesFor(slug).map((i) => localizeItem(i, lang));
}

export function formatPriceLang(i: PriceItem, lang: Lang): string {
  if (lang === "en") return formatPrice(i);
  if (i.price === null) return i.priceText || "상담 시 안내";
  const n = "$" + i.price.toLocaleString("en-US");
  if (i.plus) return n + "~";
  if (i.unit === "unit") return n + " / 유닛";
  if (i.unit === "session") return n + " / 1회";
  return n;
}

export const priceFootnote = (lang: Lang) => (lang === "ko" ? KO_FOOTNOTE : PRICE_FOOTNOTE);
