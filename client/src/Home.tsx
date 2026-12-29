import { useEffect, useState } from "react";
import { treatmentsFor } from "./treatments-ko";
import { getLang, L } from "./i18n";
import { Nav, Footer } from "./Layout";
import MenuPopup from "./MenuPopup";
import { SC } from "./locations";

/* ==========================================================================
   NUGA SKIN CLINIC — Home (v3 · Haoderm reference format)
   White nav + full-bleed hero + deep-green intro + right social rail
   ========================================================================== */
const CONFIG = {
  phone: "(770) 687-2545",
  phoneHref: "tel:+17706872545",
  address: "2005 Boggs Rd NW #101, Duluth, GA 30096",
  BOOKING_URL: "https://www.vagaro.com/nugaskincareclinic",
  INSTAGRAM: "https://www.instagram.com/nugaskinclinic/",
  FACEBOOK: "https://www.facebook.com/nugabeautyskincare/",
  GOOGLE_REVIEWS: "https://www.google.com/maps/search/?api=1&query=Nuga%20Skin%20Clinic%20Duluth%20GA",
  // Hero slideshow: slide image + centered caption. 4s crossfade.
  HERO_SLIDES: [
    { img: "/hero1.JPG", title: "Confident skin starts here", sub: "Where Korean skin science meets expert hands." },
    { img: "/hero2.jpg", title: "Lift and tighten, without surgery", sub: "Ultherapy Prime, Thermage FLX, and UltraClear." },
    { img: "/hero3.jpg", title: "Age beautifully, naturally", sub: "Subtle, natural-looking results, never overdone." },
    { img: "/hero4.jpg", title: "Relax, renew, reveal", sub: "Signature facials and lymphatic care." },
    { img: "/hero5.jpg", title: "Trusted across metro Atlanta", sub: "4.9 stars from 150+ happy clients." },
  ],
  HERO_INTERVAL: 4000,
};

// Korean text for the home page (/ko). Hero images are shared with English.
const HERO_KO = [
  { title: "자신감 있는 피부, 여기서 시작됩니다", sub: "한국의 피부 과학과 전문가의 손길이 만나는 곳." },
  { title: "수술 없이 당기고, 탄력 있게", sub: "울쎄라 프라임 · 써마지 FLX · 울트라클리어" },
  { title: "자연스럽게, 아름답게 나이 들기", sub: "과하지 않은, 자연스러운 결과." },
  { title: "휴식, 재생, 그리고 광채", sub: "시그니처 페이셜과 림프 관리." },
  { title: "메트로 애틀랜타가 신뢰하는 클리닉", sub: "150명 이상의 고객이 남긴 평점 4.9." },
];

const TXT = {
  en: {
    freeConsult: "Free Consultation",
    introH1: "\u2018K-beauty, without the flight\u2019",
    introSub: "Seoul-grade skincare, right here in Duluth.",
    introLead: "Nuga Skin Clinic delivers personalized skincare built on years of clinical experience and medical-grade technology. Every treatment is tailored to your skin — never a fixed menu — so you can restore and maintain healthy, radiant skin.",
    bookConsult: "Book a consultation", explore: "Explore treatments",
    googleRating: "Google Rating", reviews: "Reviews", years: "13 yrs", inDuluth: "In Duluth",
    solTitle: "\u2018Nuga Solutions\u2019", solSub: "Personalized, medical-grade treatments for beauty that starts with healthy skin.",
    signature: "Signature Devices", service: "Treatments & Care", viewMore: "View More",
    revEyebrow: "Why Atlanta trusts Nuga", revTitle: "Results our clients come back for.",
    baTitle: "Real Nuga patients — UltraClear, 4 weeks after one session",
    baCta: "See UltraClear results →",
    revFoot: "From real Google reviews · 4.9★ · 151 reviews", revLink: "Read all reviews on Google →",
    visitUs: "Visit us", visitTitle: "Duluth, Georgia.", address: "Address", phone: "Phone", hours: "Hours",
    monSat: "Mon–Sat", sun: "Sun", closed: "Closed", bookNow: "Book now",
  },
  ko: {
    freeConsult: "무료 상담 예약",
    introH1: "\u2018한국에 가지 않아도, 정통 K-뷰티\u2019",
    introSub: "서울의 피부 관리를 그대로, 둘루스에서.",
    introLead: "누가스킨클리닉은 오랜 임상 경험과 의료용 장비를 바탕으로 맞춤 피부 관리를 제공합니다. 정해진 메뉴가 아니라 고객님의 피부에 맞춰 모든 시술을 설계해, 건강하고 빛나는 피부를 되찾고 유지하도록 돕습니다.",
    bookConsult: "상담 예약하기", explore: "시술 둘러보기",
    googleRating: "구글 평점", reviews: "리뷰", years: "13년", inDuluth: "둘루스에서",
    solTitle: "\u2018누가 솔루션\u2019", solSub: "건강한 피부에서 시작되는 아름다움을 위한 맞춤 의료 미용 시술.",
    signature: "시그니처 장비", service: "시술 · 관리", viewMore: "자세히 보기",
    revEyebrow: "애틀랜타가 누가를 신뢰하는 이유", revTitle: "고객들이 다시 찾는 결과.",
    baTitle: "누가스킨클리닉 실제 고객 — 울트라클리어 1회 시술 4주 후",
    baCta: "울트라클리어 결과 자세히 보기 →",
    revFoot: "실제 구글 리뷰 원문 · 평점 4.9 · 리뷰 151개", revLink: "구글 리뷰 전체 보기 →",
    visitUs: "오시는 길", visitTitle: "조지아주 둘루스", address: "주소", phone: "전화", hours: "영업시간",
    monSat: "월–토", sun: "일", closed: "휴무", bookNow: "예약하기",
  },
};

const REVIEWS = [
  { quote: "I've been coming for five years. Amy always takes careful time with me and only recommends what I actually need.", by: "Hyewon K. · Microneedling · Google" },
  { quote: "Drove 4 hours from Florida for an authentic Korean facial. Loved it — we'll be back.", by: "Gabrielle H. · Google" },
  { quote: "We started with Thermage and have been happy ever since. Our whole family comes here — a place we trust.", by: "Young Sook K. · Thermage · Google" },
];

function Rail() {
  return (
    <div className="rail" aria-label="Quick contact">
      <a href={CONFIG.phoneHref} aria-label="Call">
        <svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .7-.2 1L6.6 10.8z"/></svg>
      </a>
      <a href={CONFIG.INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.3.6.4 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.3-1.3.4-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.3-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.3 1.3-.4 2.3-.5C9 2 9.3 2 12 2zm0 1.8c-2.7 0-3 0-4 .1-.8 0-1.2.2-1.5.3-.4.1-.6.3-.9.6-.3.3-.5.5-.6.9-.1.3-.3.7-.3 1.5-.1 1-.1 1.3-.1 4s0 3 .1 4c0 .8.2 1.2.3 1.5.1.4.3.6.6.9.3.3.5.5.9.6.3.1.7.3 1.5.3 1 .1 1.3.1 4 .1s3 0 4-.1c.8 0 1.2-.2 1.5-.3.4-.1.6-.3.9-.6.3-.3.5-.5.6-.9.1-.3.3-.7.3-1.5.1-1 .1-1.3.1-4s0-3-.1-4c0-.8-.2-1.2-.3-1.5-.1-.4-.3-.6-.6-.9-.3-.3-.5-.5-.9-.6-.3-.1-.7-.3-1.5-.3-1-.1-1.3-.1-4-.1zm0 3.1a5.1 5.1 0 110 10.2 5.1 5.1 0 010-10.2zm0 1.8a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6zm5.3-3.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
      </a>
      <a href={CONFIG.FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook">
        <svg viewBox="0 0 24 24"><path d="M14 9h2.5l.3-3H14V4.5c0-.8.2-1.3 1.4-1.3H17V.6C16.7.5 15.7.5 14.6.5 12.3.5 11 1.8 11 4.3V6H8.5v3H11v9h3V9z"/></svg>
      </a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Top">
        <svg viewBox="0 0 24 24"><path d="M12 8l-6 6 1.4 1.4L12 10.8l4.6 4.6L18 14z"/></svg>
      </button>
    </div>
  );
}

export default function Home() {
  const lang = getLang(window.location.pathname);
  const X = TXT[lang];
  const TREATMENTS = treatmentsFor(lang);
  const slides = CONFIG.HERO_SLIDES.map((s, i) => (lang === "ko" ? { ...s, ...HERO_KO[i] } : s));
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);

  // Hero slideshow (auto-advance every 4s)
  useEffect(() => {
    const t = setInterval(
      () => setSlide((s) => (s + 1) % CONFIG.HERO_SLIDES.length),
      CONFIG.HERO_INTERVAL
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // If we arrived with a hash (e.g. clicking "Services" from another page),
  // scroll to that section once it has rendered. Retries cover late layout/images.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const NAV = 96;
    let tries = 0;
    const go = () => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - NAV;
        window.scrollTo({ top: y, behavior: "auto" });
      } else if (tries++ < 12) {
        setTimeout(go, 80);
      }
    };
    requestAnimationFrame(go);
    const t = setTimeout(go, 350);
    window.addEventListener("load", go, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("load", go); };
  }, []);

  return (
    <>
      {/* ===== NAV ===== */}
      <Nav lang={lang} scrolled={scrolled} onHome />

      {/* ===== HERO (5-image crossfade slideshow, 4s) ===== */}
      <section id="top" className="herofull">
        {CONFIG.HERO_SLIDES.map((s, i) => (
          <img
            key={s.img}
            src={s.img}
            alt=""
            aria-hidden={i !== slide}
            className={`herofull__img${i === slide ? " is-active" : ""}`}
          />
        ))}
        <div className="herofull__scrim" aria-hidden />
        <div className="herofull__overlay">
          <div className="herofull__text" key={slide}>
            <h2 className="herofull__title">{slides[slide].title}</h2>
            <p className="herofull__sub">{slides[slide].sub}</p>
          </div>
          <a className="btn herofull__cta" href={L("/contact", lang)}>{X.freeConsult}</a>
        </div>
        <div className="herofull__dots">
          {CONFIG.HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={i === slide ? "is-on" : ""}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ===== GREEN INTRO ===== */}
      <section className="intro">
        <nav className="locpick" aria-label={lang === "ko" ? "지점 선택" : "Choose a location"}>
          <a className="locpick__card is-here" href={L("/", lang)} aria-current="page">
            <span className="locpick__k">{lang === "ko" ? "애틀랜타" : <><span className="lp-l">Atlanta, Georgia</span><span className="lp-s">Atlanta, GA</span></>}</span>
            <span className="locpick__v">{lang === "ko" ? <><span className="lp-l">둘루스 본점 · 현재 보고 계신 지점</span><span className="lp-s">둘루스 본점</span></> : <><span className="lp-l">Duluth · You are here</span><span className="lp-s">Duluth · You are here</span></>}</span>
          </a>
          <a className="locpick__card" href={L("/south-carolina", lang)}>
            <span className="locpick__k">{lang === "ko" ? "사우스캐롤라이나" : "South Carolina"} <em>{lang === "ko" ? "NEW" : "NEW"}</em></span>
            <span className="locpick__v">{lang === "ko" ? <><span className="lp-l">포트밀 · 2027년 1월 오픈 →</span><span className="lp-s"><em className="lp-new">NEW</em>포트밀 · 1월 오픈 →</span></> : <><span className="lp-l">{SC.city} · Opening January 2027 →</span><span className="lp-s"><em className="lp-new">NEW</em>{SC.city} →</span></>}</span>
          </a>
        </nav>
        <div className="intro__inner reveal">
          <h1 className="intro__h1">{X.introH1}</h1>
          <p className="intro__sub">{X.introSub}</p>
          <p className="intro__lead">{X.introLead}</p>
          <div className="intro__cta">
            <a className="btn btn--solid" href={L("/contact", lang)}>{X.bookConsult}</a>
            <a className="btn btn--ghost" href="#services">{X.explore}</a>
          </div>
          <div className="intro__trust">
            <div className="intro__stat"><b>4.9★</b><span>{X.googleRating}</span></div>
            <span className="intro__div" aria-hidden />
            <div className="intro__stat"><b>150+</b><span>{X.reviews}</span></div>
            <span className="intro__div" aria-hidden />
            <div className="intro__stat"><b>{X.years}</b><span>{X.inDuluth}</span></div>
          </div>
        </div>
      </section>

      {/* ===== TREATMENTS (Haoderm 'Solution' style masonry) ===== */}
      <section className="section" id="services">
        <div className="wrap">
          <div className="solhead reveal">
            <h2 className="solhead__title">{X.solTitle}</h2>
            <p className="solhead__sub">{X.solSub}</p>
          </div>

          {[
            { key: "signature", label: X.signature },
            { key: "service", label: X.service },
          ].map((group) => (
            <div className="solgroup reveal" key={group.key}>
              <div className="solgroup__label"><span>{group.label}</span></div>
              <div className="solrow">
                {TREATMENTS.filter((t) => t.tier === group.key).map((t) => (
                  <a className="solcard" key={t.name} href={L(`/treatments/${t.slug}`, lang)}>
                    <img src={t.img} alt={t.name} />
                    <span className="solcard__scrim" aria-hidden />
                    <div className="solcard__body">
                      <h3 className="solcard__name">&lsquo;{t.name}&rsquo;</h3>
                      <span className="solcard__btn">{X.viewMore} <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h12M13 6l6 6-6 6"/></svg></span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== REVIEWS (green) ===== */}
      <section className="section section--dark" id="reviews">
        <div className="wrap">
          <div className="section__head section__head--center reveal">
            <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{X.revEyebrow}</p>
            <h2 className="section__title">{X.revTitle}</h2>
          </div>
          {/* Real patient before & after (consent on file, eyes obscured) */}
          <div className="home-ba reveal">
            <p className="home-ba__title">{X.baTitle}</p>
            <div className="home-ba__grid">
              <a href={L("/treatments/ultraclear", lang)}><img src="/ultraclear-nuga-1.jpg" alt={X.baTitle} loading="lazy" /></a>
              <a href={L("/treatments/ultraclear", lang)}><img src="/ultraclear-nuga-2.jpg" alt={X.baTitle} loading="lazy" /></a>
            </div>
            <a className="tx-more" href={L("/treatments/ultraclear", lang)}>{X.baCta}</a>
          </div>

          <div className="rev__grid reveal">
            {REVIEWS.map((r, i) => (
              <blockquote className="rev__card" key={i}>
                <div className="rev__stars" aria-hidden>★★★★★</div>
                <p className="rev__quote">{r.quote}</p>
                <cite className="rev__by">{r.by}</cite>
              </blockquote>
            ))}
          </div>
          <div className="rev__foot reveal">
            <p style={{ color: "rgba(247,243,238,0.7)", fontSize: 15 }}>{X.revFoot}</p>
            <a href={CONFIG.GOOGLE_REVIEWS} target="_blank" rel="noreferrer">{X.revLink}</a>
          </div>
        </div>
      </section>

      {/* ===== VISIT ===== */}
      <section className="section" id="visit">
        <div className="wrap">
          <div className="visit__grid">
            <div className="visit__nap reveal">
              <div className="section__head">
                <p className="eyebrow section__eyebrow">{X.visitUs}</p>
                <h2 className="section__title">{X.visitTitle}</h2>
              </div>
              <div className="visit__row"><span className="visit__label">{X.address}</span><span className="visit__val">{CONFIG.address}</span></div>
              <div className="visit__row"><span className="visit__label">{X.phone}</span><span className="visit__val"><a href={CONFIG.phoneHref}>{CONFIG.phone}</a></span></div>
              <div className="visit__row">
                <span className="visit__label">{X.hours}</span>
                <dl className="visit__hours"><dt>{X.monSat}</dt><dd>9:30 AM – 6:30 PM</dd><dt>{X.sun}</dt><dd>{X.closed}</dd></dl>
              </div>
              <div className="visit__row"><a className="btn btn--solid" href={L("/contact", lang)}>{X.bookNow}</a></div>
              <div className="visit__social">
                <a href={CONFIG.INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.3.6.4 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.3-1.3.4-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.3-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.3 1.3-.4 2.3-.5C9 2 9.3 2 12 2zm0 3.4a6.6 6.6 0 100 13.2 6.6 6.6 0 000-13.2zm0 1.8a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zm5.3-3.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
                  <span>Instagram</span>
                </a>
                <a href={CONFIG.FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M14 9h2.5l.3-3H14V4.5c0-.8.2-1.3 1.4-1.3H17V.6C16.7.5 15.7.5 14.6.5 12.3.5 11 1.8 11 4.3V6H8.5v3H11v9h3V9z"/></svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", gap: 12 }}>
                <a href={CONFIG.INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"
                  style={{ width: 42, height: 42, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--ink, #2e2a24)", color: "#fff" }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.3.6.4 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.3-1.3.4-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.3-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.3 1.3-.4 2.3-.5C9 2 9.3 2 12 2zm0 3.4a6.6 6.6 0 100 13.2 6.6 6.6 0 000-13.2zm0 1.8a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zm5.3-3.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
                </a>
                <a href={CONFIG.FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"
                  style={{ width: 42, height: 42, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--ink, #2e2a24)", color: "#fff" }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14 9h2.5l.3-3H14V4.5c0-.8.2-1.3 1.4-1.3H17V.6C16.7.5 15.7.5 14.6.5 12.3.5 11 1.8 11 4.3V6H8.5v3H11v9h3V9z"/></svg>
                </a>
              </div>
              <iframe className="visit__map" title="Nuga Skin Clinic location" loading="lazy"
                src="https://www.google.com/maps?q=2005+Boggs+Rd+NW+%23101,+Duluth,+GA+30096&output=embed" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <Footer lang={lang} />
      <MenuPopup lang={lang} />

      <Rail />
    </>
  );
}
