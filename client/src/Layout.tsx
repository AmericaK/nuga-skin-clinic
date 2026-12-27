// Shared site chrome: navigation (with EN / 한국어 toggle), footer, and the right-side quick-contact rail.
import { type Lang, L, ui, stripLang } from "./i18n";
import { SC, track } from "./locations";

export type Loc = "atl" | "sc";
const SC_BASE = "/south-carolina";

/** Thin bar above the menu: ATLANTA, GEORGIA | SOUTH CAROLINA */
export function LocationBar({ lang, loc }: { lang: Lang; loc: Loc }) {
  return (
    <div className="locbar">
      <div className="wrap locbar__inner">
        <a href={L("/", lang)} className={loc === "atl" ? "is-on" : ""}>ATLANTA, GEORGIA</a>
        <span aria-hidden>|</span>
        <a href={L(SC_BASE, lang)} className={loc === "sc" ? "is-on" : ""}>SOUTH CAROLINA</a>
      </div>
    </div>
  );
}

/** Opens the SC MangoMint booking page (new tab) and records the click. */
export function bookProps(where: string) {
  return {
    href: SC.booking,
    target: "_blank",
    rel: "noopener",
    onClick: () => track("book_now_click", { placement: where }),
  };
}

const SC_UI = {
  en: { about: "About", treatments: "Treatments", pricing: "Menu & Pricing", specials: "Special Offers", contact: "Contact & Location", book: "Book Now" },
  ko: { about: "소개", treatments: "시술 안내", pricing: "시술 메뉴 · 가격", specials: "오픈 이벤트", contact: "오시는 길", book: "예약하기" },
};

function LangToggle({ lang }: { lang: Lang }) {
  return (
    <span className="langtog" role="group" aria-label="Language">
      <a href={lang === "en" ? "#" : altHref(lang)} className={lang === "en" ? "is-on" : ""} hrefLang="en" lang="en"
        onClick={(e) => { if (lang === "en") e.preventDefault(); }}>EN</a>
      <a href={lang === "ko" ? "#" : altHref(lang)} className={lang === "ko" ? "is-on" : ""} hrefLang="ko" lang="ko"
        onClick={(e) => { if (lang === "ko") e.preventDefault(); }}>한국어</a>
    </span>
  );
}

/** South Carolina menu */
export function SCNav({ lang, onHome = false }: { lang: Lang; onHome?: boolean }) {
  const t = SC_UI[lang];
  const home = L(SC_BASE, lang);
  const sec = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
  return (
    <header className="nav is-scrolled nav--sc">
      <LocationBar lang={lang} loc="sc" />
      <div className="wrap nav__inner">
        <a className="brand" href={home}>
          <img className="brand__logo" src="/logo.png" alt={lang === "ko" ? "누가스킨클리닉 사우스캐롤라이나" : "NUGA Skin Clinic South Carolina"} />
        </a>
        <nav className="nav__links">
          <a className="nav__link" href={sec("about")}>{t.about}</a>
          <a className="nav__link" href={sec("treatments")}>{t.treatments}</a>
          <a className="nav__link" href={L(SC_BASE + "/pricing", lang)}>{t.pricing}</a>
          <a className="nav__link" href={L(SC_BASE + "/specials", lang)}>{t.specials}</a>
          <a className="nav__link" href={sec("contact")}>{t.contact}</a>
          <LangToggle lang={lang} />
          <a className="btn btn--solid nav__cta" {...bookProps("nav")}>{t.book}</a>
        </nav>
        <a className="langtog-m" href={altHref(lang)} hrefLang={lang === "en" ? "ko" : "en"}>
          {lang === "en" ? "한국어" : "EN"}
        </a>
        <button className="nav__burger" aria-label={ui(lang).menu}>☰</button>
      </div>
    </header>
  );
}

export function SCFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <div className="foot__brand">
            <img className="brand__logo" src="/logo.png" alt="NUGA Skin Clinic" style={{ height: 54 }} />
            <p className="foot__tag">{lang === "ko" ? "프리미엄 한국 메디컬 에스테틱 — 사우스캐롤라이나" : "Premium Korean Medical Aesthetics — South Carolina"}</p>
          </div>
          <div className="foot__nap">
            {SC.street}, {SC.city}, {SC.region} {SC.zip}<br />
            {lang === "ko" ? "전화 · 문자" : "Call or Text"}: <a href={SC.phoneHref}>{SC.phoneDisplay}</a><br />
            {lang === "ko" ? "예약제 운영" : "By appointment only"}
            {SC.instagram && (<><br /><a href={SC.instagram} target="_blank" rel="noreferrer">Instagram</a></>)}
          </div>
        </div>
        <p className="foot__legal">© 2027 NUGA Skin Clinic · Fort Mill, SC · {lang === "ko" ? <a href={L("/", lang)}>애틀랜타 지점</a> : <a href="/">Atlanta location</a>}</p>
      </div>
    </footer>
  );
}

/** Mobile: fixed bar at the bottom of every SC page */
export function SCStickyBar({ lang }: { lang: Lang }) {
  const ko = lang === "ko";
  return (
    <div className="scbar" role="navigation" aria-label="Quick actions">
      <a className="scbar__book" {...bookProps("mobile_bar")}>{ko ? "예약하기" : "BOOK NOW"}</a>
      <a href={SC.phoneHref} onClick={() => track("call_click", { placement: "mobile_bar" })}>{ko ? "전화" : "Call"}</a>
      <a href={SC.smsHref} onClick={() => track("text_click", { placement: "mobile_bar" })}>{ko ? "문자" : "Text"}</a>
      <a href={SC.directions} target="_blank" rel="noopener" onClick={() => track("directions_click", { placement: "mobile_bar" })}>{ko ? "길찾기" : "Directions"}</a>
    </div>
  );
}

/** Same page in the other language (keeps #hash). */
function altHref(lang: Lang) {
  const base = stripLang(window.location.pathname);
  const hash = window.location.hash || "";
  const target = lang === "en" ? (base === "/" ? "/ko" : "/ko" + base) : base;
  return target + hash;
}

export function Nav({ lang, scrolled = true, onHome = false }: { lang: Lang; scrolled?: boolean; onHome?: boolean }) {
  const t = ui(lang);
  // On the home page, section links are in-page anchors
  const sec = (id: string) => (onHome ? `#${id}` : L(`/#${id}`, lang));
  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <LocationBar lang={lang} loc="atl" />
      <div className="wrap nav__inner">
        <a className="brand" href={onHome ? "#top" : L("/", lang)}>
          <img className="brand__logo" src="/logo.png" alt={lang === "ko" ? "누가스킨클리닉" : "Nuga Skin Clinic"} />
        </a>
        <nav className="nav__links">
          <a className="nav__deal" href={L("/deals", lang)}>{t.deals}</a>
          <a className="nav__link" href={sec("services")}>{t.services}</a>
          <a className="nav__link" href={L("/pricing", lang)}>{t.pricing}</a>
          <a className="nav__link" href={sec("reviews")}>{t.results}</a>
          <a className="nav__link" href={L("/about", lang)}>{t.about}</a>
          <a className="nav__link" href={sec("visit")}>{t.visit}</a>
          <a className="nav__link" href={L("/contact", lang)}>{t.contact}</a>
          <span className="langtog" role="group" aria-label="Language">
            <a href={lang === "en" ? "#" : altHref(lang)} className={lang === "en" ? "is-on" : ""} hrefLang="en" lang="en"
              onClick={(e) => { if (lang === "en") e.preventDefault(); }}>EN</a>
            <a href={lang === "ko" ? "#" : altHref(lang)} className={lang === "ko" ? "is-on" : ""} hrefLang="ko" lang="ko"
              onClick={(e) => { if (lang === "ko") e.preventDefault(); }}>한국어</a>
          </span>
          <a className="btn btn--solid nav__cta" href={L("/contact", lang)}>{t.book}</a>
        </nav>
        {/* Mobile: compact language switch next to the menu button */}
        <a className="langtog-m" href={altHref(lang)} hrefLang={lang === "en" ? "ko" : "en"}>
          {lang === "en" ? "한국어" : "EN"}
        </a>
        <button className="nav__burger" aria-label={t.menu}>☰</button>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = ui(lang);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__grid">
          <div className="foot__brand">
            <img className="brand__logo" src="/logo.png" alt={lang === "ko" ? "누가스킨클리닉" : "Nuga Skin Clinic"} style={{ height: 54 }} />
            <p className="foot__tag">{t.tagline}</p>
          </div>
          <div className="foot__nap">
            2005 Boggs Rd NW #101, Duluth, GA 30096<br /><a href="tel:+17706872545">(770) 687-2545</a><br />{t.hours}
          </div>
        </div>
        <p className="foot__legal">{t.rights}</p>
      </div>
    </footer>
  );
}

export function Rail() {
  return (
    <div className="rail" aria-label="Quick contact">
      <a href="tel:+17706872545" aria-label="Call"><svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .7-.2 1L6.6 10.8z"/></svg></a>
      <a href="https://www.instagram.com/nugaskinclinic/" target="_blank" rel="noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.3.6.4 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.3-1.3.4-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.3-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.3 1.3-.4 2.3-.5C9 2 9.3 2 12 2zm0 3.4a6.6 6.6 0 100 13.2 6.6 6.6 0 000-13.2zm0 1.8a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zm5.3-3.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg></a>
      <a href="https://www.facebook.com/nugabeautyskincare/" target="_blank" rel="noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 9h2.5l.3-3H14V4.5c0-.8.2-1.3 1.4-1.3H17V.6C16.7.5 15.7.5 14.6.5 12.3.5 11 1.8 11 4.3V6H8.5v3H11v9h3V9z"/></svg></a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Top"><svg viewBox="0 0 24 24"><path d="M12 8l-6 6 1.4 1.4L12 10.8l4.6 4.6L18 14z"/></svg></button>
    </div>
  );
}
