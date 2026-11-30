import { useEffect } from "react";
import { PRICE_SECTIONS, priceSectionsFor, priceFootnote, formatPriceLang } from "./price-menu";
import { treatmentsFor } from "./treatments-ko";
import { getLang, ui, L } from "./i18n";
import { Nav, Footer, Rail } from "./Layout";

// Section id → treatment page to link from the section title
const SECTION_LINK: Record<string, string> = {
  thermage: "/treatments/thermage",
  ultherapy: "/treatments/ultherapy",
  ultraclear: "/treatments/ultraclear",
  microneedle: "/treatments/potenza",
  laser: "/treatments/laser",
  lifting: "/treatments/laser",
  relaxers: "/treatments/injectables",
  boosters: "/treatments/injectables",
  facials: "/treatments/facials",
  iv: "/treatments/injectables",
};

// Individual lines (English names) that have their own page
const ITEM_LINK: Record<string, string> = {
  "Eye Thermage": "/treatments/eye-thermage",
  "Clear + Brilliant": "/treatments/clear-brilliant",
  "Pico Toning": "/treatments/pico",
};

export default function Pricing() {
  const lang = getLang(window.location.pathname);
  const T = ui(lang);
  const sections = priceSectionsFor(lang);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const groups: { key: "aesthetic" | "iv"; label: string }[] = [
    { key: "aesthetic", label: T.aesthetic },
    { key: "iv", label: T.iv },
  ];

  return (
    <>
      <Nav lang={lang} />

      <section className="section subpage">
        <div className="wrap">
          <div className="section__head section__head--center reveal">
            <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.priceMenu}</p>
            <h1 className="section__title">{T.priceTitle}</h1>
            <p className="deals__sub">{priceFootnote(lang)}</p>
          </div>

          {groups.map((g) => (
            <div key={g.key} style={{ marginTop: 40 }}>
              <div className="solgroup__label"><span>{g.label}</span></div>
              <div className="price-grid">
                {sections.map((s, si) => ({ s, en: PRICE_SECTIONS[si] })).filter(({ s }) => s.menu === g.key).map(({ s, en }) => (
                  <div className="price-card reveal" key={s.id} id={s.id}>
                    <h2 className="price-card__title">
                      {SECTION_LINK[s.id] ? <a href={L(SECTION_LINK[s.id], lang)}>{s.title}</a> : s.title}
                    </h2>
                    {s.intro && <p className="price-card__intro">{s.intro}</p>}
                    <ul className="tx-prices tx-prices--compact">
                      {s.items.map((p, ii) => {
                        const link = ITEM_LINK[en.items[ii].name];
                        return (
                          <li className="tx-price" key={p.name + (p.note || "")}>
                            <span className="tx-price__name">
                              {link ? <a href={L(link, lang)}>{p.name}</a> : p.name}
                              {p.note && <small>{p.note}</small>}
                            </span>
                            <span className="tx-price__dots" aria-hidden />
                            <span className="tx-price__val">{formatPriceLang(p, lang)}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="about__cta reveal" style={{ marginTop: 56, textAlign: "center" }}>
            <a className="btn btn--solid" href={L("/contact", lang)}>{T.freeConsult}</a>
          </div>
        </div>
      </section>

      {/* TREATMENT LINKS */}
      <section className="section section--soft">
        <div className="wrap">
          <div className="section__head section__head--center reveal">
            <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.learnMore}</p>
            <h2 className="section__title">{T.exploreTx}</h2>
          </div>
          <div className="tx-others reveal">
            {treatmentsFor(lang).map((o) => (
              <a className="tx-others__card" key={o.slug} href={L(`/treatments/${o.slug}`, lang)}>
                <img src={o.img} alt={o.name} />
                <span className="tx-others__scrim" aria-hidden />
                <span className="tx-others__name">{o.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer lang={lang} />
      <Rail />
    </>
  );
}
