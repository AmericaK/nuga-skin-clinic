// ===========================================================================
// NUGA SKIN CLINIC — SOUTH CAROLINA location settings.
// Everything the clinic may need to change for the SC branch lives here:
// contact info, the booking link, clinic days, the Grand Opening offer and
// which sections are switched on. Prices are in sc-menu.ts.
// ===========================================================================

export const SC = {
  name: "NUGA Skin Clinic – South Carolina",
  nameKo: "누가스킨클리닉 – 사우스캐롤라이나",
  street: "1218 Rosemont Drive, Suites 102 & 103",
  city: "Fort Mill",
  region: "SC",
  zip: "29707",
  area: "Indian Land / Fort Mill, South Carolina",
  phoneDisplay: "470-294-1507",
  phoneHref: "tel:+14702941507",
  smsHref: "sms:+14702941507",

  // ALL "Book Now" buttons on South Carolina pages go here (never the Atlanta booking).
  booking: "https://booking.mangomint.com/nugaskinclinic/sc",

  directions: "https://www.google.com/maps/dir/?api=1&destination=1218+Rosemont+Drive+Suite+102,+Fort+Mill,+SC+29707",
  mapEmbed: "https://www.google.com/maps?q=1218+Rosemont+Drive,+Fort+Mill,+SC+29707&output=embed",

  // Fill these in when the official accounts are confirmed — the links appear automatically.
  instagram: "", // e.g. "https://www.instagram.com/nugaskinclinic_sc/"
  googleBusiness: "", // Google Business Profile / Maps link for the SC location

  // Clinic days (by appointment only). Add, remove or change dates here: "YYYY-MM-DD".
  clinicDays: ["2027-01-10", "2027-01-11", "2027-01-24", "2027-01-25"],

  // Areas served (used for local search)
  areaServed: ["Fort Mill", "Indian Land", "Ballantyne", "South Charlotte", "Charlotte", "Waxhaw", "Rock Hill"],

  // Sections that wait for confirmed materials. Switch to true once approved.
  showProviders: false, // provider photos, English names, credentials
  showResults: false, // SC client before & after photos (with consent)
  showAuthorizedBadge: false, // "Authorized provider" badge — confirm the SC location is registered with each manufacturer
};

// Grand Opening offer. It hides by itself after `endDate`; set `active: false` to hide it sooner.
export const SC_SPECIAL = {
  active: true,
  endDate: "2027-01-31",
  en: {
    eyebrow: "Grand Opening Special",
    headline: "20% OFF Selected Treatments",
    perks: [
      "Complimentary Rejuran Skin Booster ($600 value) for the first 30 qualifying package purchasers",
      "Complimentary Collagen Mask during the opening month",
    ],
    fine: "Offer valid January 2027. Eligible treatments, packages and gift conditions are confirmed at consultation. Cannot be combined with other offers.",
  },
  ko: {
    eyebrow: "그랜드 오프닝 스페셜",
    headline: "선택 시술 20% 할인",
    perks: [
      "패키지 구매 고객 선착순 30명께 리쥬란 스킨부스터 무료 증정 ($600 상당)",
      "오픈 기간 중 콜라겐 마스크 무료 제공",
    ],
    fine: "2027년 1월 한정. 할인 대상 시술, 패키지 및 증정 조건은 상담 시 안내해 드립니다. 다른 할인과 중복 적용되지 않습니다.",
  },
};

/** Today's date as "YYYY-MM-DD" in US Eastern time (the clinic's time zone), not UTC. */
export function todayET(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function specialIsLive(now = new Date()): boolean {
  if (!SC_SPECIAL.active) return false;
  return todayET(now) <= SC_SPECIAL.endDate;
}

/** "2027-01-10" → "Sun, Jan 10" / "1월 10일 (일)" */
export function formatDay(iso: string, lang: "en" | "ko"): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const wd = dt.getUTCDay();
  if (lang === "ko") return `${m}월 ${d}일 (${"일월화수목금토"[wd]})`;
  const W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][wd];
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${W}, ${M} ${d}`;
}

export function upcomingDays(now = new Date()): string[] {
  const t = todayET(now);
  return SC.clinicDays.filter((d) => d >= t);
}

/** Send a booking/contact click to Google Analytics / Tag Manager when installed. */
export function track(event: string, params: Record<string, string> = {}) {
  try {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };
    if (typeof w.gtag === "function") w.gtag("event", event, { location: "south_carolina", ...params });
    if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, location: "south_carolina", ...params });
  } catch {
    /* analytics must never break the page */
  }
}

// Pop-up on the home pages (Atlanta + South Carolina) announcing the SC menu.
// Shows from startDate through endDate (US Eastern), then disappears by itself.
// Visitors can choose "Don't show again today". Set active: false to turn it off early.
export const SC_POPUP = {
  active: true,
  startDate: "2026-12-27",
  endDate: "2027-01-31",
  image: "/nuga-sc-menu-popup.jpg",
};

export function popupIsLive(now = new Date()): boolean {
  const t = todayET(now);
  return SC_POPUP.active && t >= SC_POPUP.startDate && t <= SC_POPUP.endDate;
}

// "Fort Mill area" section on the SC home: who is close by, in both states.
// mi = straight-line distance from the clinic (computed from map coordinates).
// min = typical drive time, our estimate — please check against Google Maps and adjust.
export type AreaPlace = { en: string; ko: string; mi: number; min: string };
export const SC_AREA: { nc: AreaPlace[]; sc: AreaPlace[] } = {
  nc: [
    { en: "Ballantyne", ko: "밸런타인", mi: 3.4, min: "5–10" },
    { en: "Pineville", ko: "파인빌", mi: 5.1, min: "10–15" },
    { en: "Waxhaw", ko: "왁스호", mi: 9.6, min: "20" },
    { en: "Matthews", ko: "매튜스", mi: 11.4, min: "20–25" },
    { en: "Uptown Charlotte", ko: "샬럿 업타운", mi: 15.1, min: "25–30" },
    { en: "Charlotte Airport (CLT)", ko: "샬럿 공항 (CLT)", mi: 14.6, min: "25–30" },
  ],
  sc: [
    { en: "Indian Land", ko: "인디언 랜드", mi: 2.7, min: "5" },
    { en: "Downtown Fort Mill", ko: "포트밀 다운타운", mi: 3.8, min: "10–15" },
    { en: "Tega Cay", ko: "테가 케이", mi: 8.5, min: "20" },
    { en: "Rock Hill", ko: "록힐", mi: 10.2, min: "20–25" },
  ],
};
