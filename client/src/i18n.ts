// ===========================================================================
// LANGUAGE — English at "/", Korean at "/ko".
//   /treatments/thermage  ⇄  /ko/treatments/thermage
// Pure functions (no browser APIs) so the build-time prerender can use them.
// ===========================================================================
export type Lang = "en" | "ko";

export function getLang(pathname: string): Lang {
  return pathname === "/ko" || pathname.startsWith("/ko/") ? "ko" : "en";
}

/** "/ko/treatments/thermage" → "/treatments/thermage" ; "/ko" → "/" */
export function stripLang(pathname: string): string {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/ko") return "/";
  if (p.startsWith("/ko/")) return p.slice(3);
  return p;
}

/** Build a link for a language. Accepts "/contact", "/#services", "/". */
export function L(path: string, lang: Lang): string {
  if (lang === "en") return path;
  if (path === "/") return "/ko";
  if (path.startsWith("/#")) return "/ko" + path.slice(1);
  return "/ko" + path;
}

/** Korean particle by final consonant: josa("울쎄라 프라임", "이란", "란") → "울쎄라 프라임이란" */
export function josa(word: string, withBatchim: string, without: string): string {
  const c = word.trim().slice(-1).charCodeAt(0);
  const has = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 !== 0 : false;
  return word + (has ? withBatchim : without);
}

export const UI = {
  en: {
    deals: "Deals", services: "Services", pricing: "Pricing", results: "Results", about: "About",
    visit: "Visit", contact: "Contact", book: "Book", menu: "Menu",
    tagline: "Seoul-grade skincare in Duluth — trusted devices, expert hands, natural results.",
    hours: "Mon–Sat 9:30 AM–6:30 PM · Sun Closed",
    rights: "© 2026 Nuga Skin Clinic · Duluth, GA. All rights reserved.",
    // treatment page
    treatment: "Treatment", bookConsult: "Book a consultation", allTreatments: "← All treatments",
    authorized: (b: string) => `Authorized ${b} Provider · Duluth, GA`,
    glanceNote: "Typical ranges — your provider confirms timing and number of sessions at consultation.",
    realResults: "Real results at Nuga", ourPatients: "Our patients, before & after.",
    before: "Before", after: "After",
    clinicNote: "* Nuga Skin Clinic patients, shared with consent. Eyes obscured for privacy. Individual results vary.",
    whatIs: (n: string) => `What is ${n}?`, why: (n: string) => `Why ${n}?`,
    reasons: "A few reasons our clients love this treatment:",
    areas: "Treatment areas", whereHelp: (n: string) => `Where ${n} can help.`,
    clinical: "Clinical Results", beforeAfter: "Before & after.",
    resultNote: "* Individual results vary. Photos are for illustration; your plan is set at consultation.",
    mfrNote: "* Individual results vary. Photos courtesy of the manufacturer; your plan is set at consultation.",
    faq: "FAQ", faqTitle: "Frequently asked questions.",
    platforms: "Our laser & RF platforms",
    groupHeading: (c: string) => (c === "Lifting" ? "Lift & tighten." : c === "Brightening" ? "Brighten & even out." : "Clear & resurface."),
    howItWorks: "How it works", resultsVary: "* Individual results vary.",
    fullDetails: "Full details & pricing →",
    pricingEyebrow: "Pricing", pricingTitle: (n: string) => `${n} pricing.`, fullMenu: "See the full price menu →",
    authProvider: "Authorized provider", genuine: "Genuine device",
    genuineTitle: (b: string, c: string) => `Genuine ${b} by ${c}`,
    authText: (b: string, c: string) => `Nuga Skin Clinic is an authorized ${b} provider. Treatments are performed on the genuine ${c} system.`,
    genuineText: (n: string, c: string) => `We use the genuine ${n} system by ${c}.`,
    officialSite: (b: string) => `Learn more at the official ${b} site ↗`,
    ready: "Ready to start?", readySub: "Book a consultation and we'll build a plan around your skin.",
    bookNow: "Book now", call: "Call (770) 687-2545",
    more: "More", explore: "Explore other treatments.",
    notFound: "Treatment not found", home: "← Home",
    // pricing page
    priceMenu: "Price menu", priceTitle: "Treatment pricing.", aesthetic: "Aesthetic treatments", iv: "IV therapy",
    freeConsult: "Book a free consultation", learnMore: "Learn more", exploreTx: "Explore treatments.",
  },
  ko: {
    deals: "이벤트", services: "시술 안내", pricing: "가격", results: "후기", about: "소개",
    visit: "오시는 길", contact: "문의", book: "예약", menu: "메뉴",
    tagline: "둘루스에서 만나는 서울 수준의 피부 관리 — 검증된 장비, 전문가의 손길, 자연스러운 결과.",
    hours: "월–토 오전 9:30–오후 6:30 · 일요일 휴무",
    rights: "© 2026 누가스킨클리닉 · Duluth, GA. All rights reserved.",
    treatment: "시술 안내", bookConsult: "상담 예약하기", allTreatments: "← 전체 시술 보기",
    authorized: (b: string) => `${b} 공식 인증 시술처 · 둘루스`,
    glanceNote: "일반적인 범위입니다. 시술 시간과 횟수는 상담 시 의료진이 안내해 드립니다.",
    realResults: "누가스킨클리닉 실제 사례", ourPatients: "실제 고객 전후 사진",
    before: "시술 전", after: "시술 후",
    clinicNote: "* 누가스킨클리닉 고객의 동의를 받아 게재했으며, 개인정보 보호를 위해 눈 부위를 가렸습니다. 결과는 개인에 따라 다릅니다.",
    whatIs: (n: string) => `${josa(n, "이란", "란")}?`, why: (n: string) => `${josa(n, "을", "를")} 선택하는 이유`,
    reasons: "고객들이 이 시술을 선택하는 이유:",
    areas: "시술 부위", whereHelp: (n: string) => `${n} 시술 가능 부위`,
    clinical: "임상 결과", beforeAfter: "시술 전후 사진",
    resultNote: "* 결과는 개인에 따라 다릅니다. 사진은 참고용이며, 시술 계획은 상담 후 결정됩니다.",
    mfrNote: "* 결과는 개인에 따라 다릅니다. 제조사 제공 사진이며, 시술 계획은 상담 후 결정됩니다.",
    faq: "자주 묻는 질문", faqTitle: "자주 묻는 질문",
    platforms: "보유 레이저 · RF 장비",
    groupHeading: (c: string) => (c === "리프팅" ? "당기고 탄력 있게." : c === "미백 · 톤" ? "맑고 고른 피부톤." : "깨끗하고 매끈하게."),
    howItWorks: "시술 원리", resultsVary: "* 결과는 개인에 따라 다릅니다.",
    fullDetails: "자세히 보기 · 가격 →",
    pricingEyebrow: "가격", pricingTitle: (n: string) => `${n} 가격`, fullMenu: "전체 가격표 보기 →",
    authProvider: "공식 인증 시술처", genuine: "정품 장비",
    genuineTitle: (b: string, c: string) => `${c} 정품 ${b}`,
    authText: (b: string, c: string) => `누가스킨클리닉은 ${b} 공식 인증 시술처입니다. ${c}의 정품 장비로 시술합니다.`,
    genuineText: (n: string, c: string) => `${c}의 정품 ${n} 장비로 시술합니다.`,
    officialSite: (b: string) => `${b} 공식 홈페이지에서 더 알아보기 ↗`,
    ready: "지금 상담을 시작하세요", readySub: "상담을 예약하시면 고객님의 피부에 맞춘 시술 계획을 세워 드립니다.",
    bookNow: "예약하기", call: "전화 (770) 687-2545",
    more: "더 보기", explore: "다른 시술 둘러보기",
    notFound: "시술 정보를 찾을 수 없습니다", home: "← 홈으로",
    priceMenu: "가격표", priceTitle: "시술 가격 안내", aesthetic: "피부 · 미용 시술", iv: "수액 (IV) 테라피",
    freeConsult: "무료 상담 예약하기", learnMore: "자세히 보기", exploreTx: "시술 둘러보기",
  },
};

export type UIText = typeof UI.en;
export const ui = (lang: Lang): UIText => UI[lang] as UIText;
