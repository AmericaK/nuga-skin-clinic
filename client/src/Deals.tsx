import { useEffect } from "react";
import { DEALS } from "./deals";
import { getLang, L } from "./i18n";
import { Nav, Footer, Rail } from "./Layout";

export default function Deals() {
  const lang = getLang(window.location.pathname);
  const ko = lang === "ko";
  const BOOKING_URL = L("/contact", lang);
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* NAV */}
      <Nav lang={lang} />

      {/* HEADER */}
      <section className="section subpage">
        <div className="wrap">
          <div className="section__head section__head--center reveal">
            <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{ko ? "이벤트" : "Special Deals"}</p>
            <h1 className="section__title">{ko ? "진행 중인 이벤트" : "Current promotions."}</h1>
            <p className="deals__sub">{ko ? "새로운 이벤트가 정기적으로 업데이트됩니다. 예약이 한정되어 있으니 서둘러 주세요." : "New offers are added regularly — book early, spots are limited."}</p>
          </div>

          {DEALS.length > 0 ? (
            <div className="deals-grid reveal">
              {DEALS.map((d, i) => (
                <a className="deal-card" key={i} href={BOOKING_URL}>
                  <img src={d.img} alt={d.title || `Deal ${i + 1}`} loading="lazy" />
                  {d.title && <span className="deal-card__title">{d.title}</span>}
                </a>
              ))}
            </div>
          ) : (
            <p className="deals__empty reveal">{ko ? "새 이벤트를 준비 중입니다. 곧 다시 확인해 주세요." : "New deals are on the way — check back soon."}</p>
          )}

          <div className="about__cta reveal" style={{ marginTop: 48 }}>
            <a className="btn btn--solid" href={BOOKING_URL}>{ko ? "상담 예약하기" : "Book a consultation"}</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer lang={lang} />

      <Rail />
    </>
  );
}
