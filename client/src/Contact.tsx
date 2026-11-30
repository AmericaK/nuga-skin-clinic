import { useEffect, useState } from "react";
import { getLang } from "./i18n";
import { Nav, Footer, Rail } from "./Layout";

/*
   NUGA SKIN CLINIC — Contact / Booking
   Submits to  POST /api/contact  ->  Express + Resend  ->  seon0807@gmail.com
   (See server contact route file for the backend handler.)
*/

const CONFIG = {
  phone: "(770) 687-2545",
  phoneHref: "tel:+17706872545",
  address: "2005 Boggs Rd NW #101, Duluth, GA 30096",
  INSTAGRAM: "https://www.instagram.com/nugaskinclinic/",
  FACEBOOK: "https://www.facebook.com/nugabeautyskincare/",
  MAP: "https://www.google.com/maps?q=2005+Boggs+Rd+NW+%23101,+Duluth,+GA+30096&output=embed",
};

// value = what the clinic receives by email (kept in English); ko = label on the Korean page
const TREATMENT_OPTIONS = [
  { value: "Thermage FLX", ko: "써마지 FLX" },
  { value: "Eye Thermage", ko: "아이 써마지" },
  { value: "Ultherapy Prime", ko: "울쎄라 프라임" },
  { value: "UltraClear", ko: "울트라클리어" },
  { value: "Potenza RF", ko: "포텐자" },
  { value: "Clear + Brilliant", ko: "클리어 앤 브릴리언트" },
  { value: "Pico Laser", ko: "피코 레이저" },
  { value: "Laser Treatments", ko: "레이저 시술" },
  { value: "Injectables", ko: "주사 시술" },
  { value: "Facials & Lymphatic", ko: "페이셜 · 림프 관리" },
];

const TXT = {
  en: {
    fillIn: "Please fill in your name, email, and message.",
    failed: "Sorry — something went wrong sending your request. Please call us at (770) 687-2545 or email seon0807@gmail.com.",
    eyebrow: "Book & Contact", title: "Let\u2019s get you booked.",
    lead: "Tell us what you\u2019re interested in and we\u2019ll get back to you to confirm your appointment. Prefer to talk? Call",
    name: "First name", email: "Email", phone: "Phone", which: "Which treatment are you interested in?",
    msg: "Write a message", msgPh: "When would you like to come in? Any questions?",
    sending: "Sending…", submit: "Submit", thanks: "Thank you — your request has been sent. We\u2019ll be in touch shortly.",
    callUs: "Call us", visitUs: "Visit us", hours: "Hours", hoursVal: ["Mon–Sat: 9:30 AM – 6:30 PM", "Sun: Closed"],
  },
  ko: {
    fillIn: "이름, 이메일, 메시지를 입력해 주세요.",
    failed: "죄송합니다. 요청을 보내는 중 문제가 발생했습니다. (770) 687-2545로 전화 주시거나 seon0807@gmail.com으로 이메일 주세요.",
    eyebrow: "예약 · 문의", title: "상담을 예약하세요.",
    lead: "관심 있는 시술을 알려 주시면 예약 확인을 위해 연락드리겠습니다. 전화 상담을 원하시면",
    name: "이름", email: "이메일", phone: "전화번호", which: "관심 있는 시술을 선택해 주세요",
    msg: "메시지", msgPh: "원하시는 방문 날짜나 궁금한 점을 적어 주세요.",
    sending: "보내는 중…", submit: "보내기", thanks: "감사합니다. 요청이 접수되었습니다. 곧 연락드리겠습니다.",
    callUs: "전화 문의", visitUs: "오시는 길", hours: "영업시간", hoursVal: ["월–토: 오전 9:30 – 오후 6:30", "일: 휴무"],
  },
};

type Status = "idle" | "sending" | "ok" | "err";

export default function Contact() {
  const lang = getLang(window.location.pathname);
  const X = TXT[lang];
  const [scrolled, setScrolled] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [treatments, setTreatments] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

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

  const toggleTreatment = (t: string) =>
    setTreatments((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (!firstName.trim() || !email.trim() || !message.trim()) {
      setStatus("err");
      setErrMsg(X.fillIn);
      return;
    }
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, email, phone, treatments, message: lang === "ko" ? `[한국어 페이지에서 접수]\n${message}` : message }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json().catch(() => ({}));
      if (data && data.ok === false) throw new Error(data.error || "Send failed");
      setStatus("ok");
      setFirstName(""); setEmail(""); setPhone(""); setTreatments([]); setMessage("");
    } catch (err) {
      setStatus("err");
      setErrMsg(X.failed);
    }
  }

  return (
    <>
      {/* NAV */}
      <Nav lang={lang} scrolled={scrolled} />

      {/* HEADER */}
      <section className="section subpage">
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: 720 }}>
            <p className="eyebrow section__eyebrow">{X.eyebrow}</p>
            <h1 className="section__title">{X.title}</h1>
            <p className="about__lead">
              {X.lead} <a href={CONFIG.phoneHref} style={{ color: "var(--gold-deep)" }}>{CONFIG.phone}</a>.
            </p>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cform__grid">
            {/* FORM */}
            <form className="reveal" onSubmit={handleSubmit} noValidate>
              <div className="cfield">
                <label className="cfield__label" htmlFor="cf-name">{X.name} <span>*</span></label>
                <input id="cf-name" className="cinput" type="text" value={firstName}
                  onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" />
              </div>

              <div className="cform__row">
                <div className="cfield">
                  <label className="cfield__label" htmlFor="cf-email">{X.email} <span>*</span></label>
                  <input id="cf-email" className="cinput" type="email" value={email}
                    onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                </div>
                <div className="cfield">
                  <label className="cfield__label" htmlFor="cf-phone">{X.phone}</label>
                  <input id="cf-phone" className="cinput" type="tel" value={phone}
                    onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="(770) 000-0000" />
                </div>
              </div>

              <div className="cfield">
                <label className="cfield__label">{X.which}</label>
                <div className="cchecks">
                  {TREATMENT_OPTIONS.map((t) => (
                    <label className="ccheck" key={t.value}>
                      <input type="checkbox" checked={treatments.includes(t.value)} onChange={() => toggleTreatment(t.value)} />
                      <span>{lang === "ko" ? t.ko : t.value}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="cfield">
                <label className="cfield__label" htmlFor="cf-msg">{X.msg} <span>*</span></label>
                <textarea id="cf-msg" className="ctextarea" value={message}
                  onChange={(e) => setMessage(e.target.value)} placeholder={X.msgPh} />
              </div>

              <button type="submit" className="btn btn--solid cform__submit" disabled={status === "sending"}>
                {status === "sending" ? X.sending : X.submit}
              </button>

              {status === "ok" && (
                <p className="cnote" style={{ color: "var(--gold-deep)" }}>
                  {X.thanks}
                </p>
              )}
              {status === "err" && (
                <p className="cnote" style={{ color: "#b23b3b" }}>{errMsg}</p>
              )}
            </form>

            {/* INFO */}
            <aside className="reveal">
              <div className="cinfo__row">
                <p className="cinfo__label">{X.callUs}</p>
                <p className="cinfo__val"><a href={CONFIG.phoneHref} style={{ color: "var(--ink)" }}>{CONFIG.phone}</a></p>
              </div>
              <div className="cinfo__row">
                <p className="cinfo__label">{X.visitUs}</p>
                <p className="cinfo__val">{CONFIG.address}</p>
              </div>
              <div className="cinfo__row">
                <p className="cinfo__label">{X.hours}</p>
                <p className="cinfo__val" style={{ fontSize: 16, lineHeight: 1.8 }}>
                  {X.hoursVal[0]}<br />{X.hoursVal[1]}
                </p>
              </div>
              <div className="cinfo__row" style={{ display: "flex", gap: 12 }}>
                <a href={CONFIG.INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"
                  style={{ width: 42, height: 42, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--ink)", color: "#fff" }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.7.2 2.3.5.6.2 1.1.5 1.6 1 .5.5.8 1 1 1.6.3.6.4 1.3.5 2.3.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.7-.5 2.3-.2.6-.5 1.1-1 1.6-.5.5-1 .8-1.6 1-.6.3-1.3.4-2.3.5-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.7-.2-2.3-.5-.6-.2-1.1-.5-1.6-1-.5-.5-.8-1-1-1.6-.3-.6-.4-1.3-.5-2.3C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.7.5-2.3.2-.6.5-1.1 1-1.6.5-.5 1-.8 1.6-1 .6-.3 1.3-.4 2.3-.5C9 2 9.3 2 12 2zm0 3.4a6.6 6.6 0 100 13.2 6.6 6.6 0 000-13.2zm0 1.8a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zm5.3-3.1a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
                </a>
                <a href={CONFIG.FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"
                  style={{ width: 42, height: 42, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--ink)", color: "#fff" }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14 9h2.5l.3-3H14V4.5c0-.8.2-1.3 1.4-1.3H17V.6C16.7.5 15.7.5 14.6.5 12.3.5 11 1.8 11 4.3V6H8.5v3H11v9h3V9z"/></svg>
                </a>
              </div>
              <iframe className="cmap" title="Nuga Skin Clinic location" loading="lazy" src={CONFIG.MAP} />
            </aside>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer lang={lang} />

      <Rail />
    </>
  );
}
