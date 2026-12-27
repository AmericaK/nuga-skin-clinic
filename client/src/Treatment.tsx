import { useEffect } from "react";
import { treatmentsFor } from "./treatments-ko";
import { pricesForLang, formatPriceLang, priceFootnote } from "./price-menu";
import { getLang, ui, L } from "./i18n";
import { Nav, Footer, Rail, SCNav, SCFooter, SCStickyBar, bookProps, type Loc } from "./Layout";
import { scTreatments, scPricesFor, scPrice, scFoot } from "./sc-menu";
import { SC } from "./locations";

function Media({ src, label, className }: { src?: string; label: string; className?: string }) {
  if (!src) return <div className={`tx-ph ${className || ""}`} data-label={label} />;
  return (
    <div className={`tx-ph ${className || ""}`} data-label={label}>
      <img src={src} alt={label} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
    </div>
  );
}

export default function Treatment({ slug, loc = "atl" }: { slug: string; loc?: Loc }) {
  const isSC = loc === "sc";
  const lang = getLang(window.location.pathname);
  const T = ui(lang);
  const LIST = isSC ? scTreatments(lang) : treatmentsFor(lang);
  const t = LIST.find((x) => x.slug === slug);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    if (isSC) document.body.classList.add("has-scbar");
    return () => { io.disconnect(); document.body.classList.remove("has-scbar"); };
  }, [t, isSC]);

  if (!t) {
    return (
      <div style={{ minHeight: "60vh", display: "grid", placeItems: "center", textAlign: "center", padding: 40 }}>
        <div>
          <p style={{ fontFamily: "var(--f-display)", fontSize: 28 }}>{T.notFound}</p>
          <p style={{ marginTop: 12 }}><a href={L("/", lang)} style={{ color: "var(--gold-deep)" }}>{T.home}</a></p>
        </div>
      </div>
    );
  }

  // related treatments first (internal linking), then the rest
  const rel = t.related || [];
  const others = LIST.filter((x) => x.slug !== slug).sort(
    (a, b) => (rel.includes(a.slug) ? rel.indexOf(a.slug) : 99) - (rel.includes(b.slug) ? rel.indexOf(b.slug) : 99)
  );
  // price rows for this location
  const prices = isSC
    ? scPricesFor(t.slug).map((i) => ({ name: i[lang], note: i.note?.[lang], val: scPrice(i, lang) }))
    : pricesForLang(t.slug, lang).map((p) => ({ name: p.name, note: p.note, val: formatPriceLang(p, lang) }));
  // SC: the "authorized provider" claim waits until each manufacturer lists the SC location
  const authorized = !!t.authorizedProvider && (!isSC || SC.showAuthorizedBadge);
  const base = isSC ? "/south-carolina" : "";
  const book = (where: string) => (isSC ? bookProps(`treatment_${t.slug}_${where}`) : { href: L("/contact", lang) });
  const benefits = t.benefits && t.benefits.length ? t.benefits : t.goodFor;

  return (
    <>
      {/* NAV */}
      {isSC ? <SCNav lang={lang} /> : <Nav lang={lang} />}

      {/* HERO */}
      <section className="tx-hero subpage">
        <div className="wrap tx-hero__grid">
          <div className="reveal">
            <p className="eyebrow">{T.treatment}</p>
            <h1 className="tx-hero__title">{t.name}</h1>
            <p className="tx-hero__summary">{t.summary}</p>
            {authorized && t.manufacturer && (
              <p className="tx-badge">
                <span aria-hidden>✓</span> {T.authorized(t.manufacturer.brand)}
              </p>
            )}
            <div className="tx-hero__cta">
              <a className="btn btn--solid" {...book("hero")}>{isSC ? (lang === "ko" ? "예약하기" : "Book Now") : T.bookConsult}</a>
              <a className="btn btn--ghost" href={isSC ? L("/south-carolina", lang) + "#treatments" : L("/#services", lang)}>{T.allTreatments}</a>
            </div>
          </div>
          <div className="tx-hero__img reveal"><img src={t.img} alt={t.name} /></div>
        </div>
      </section>

      {/* AT A GLANCE */}
      {t.facts && t.facts.length > 0 && (
        <section className="tx-facts-wrap">
          <div className="wrap">
            <dl className="tx-facts reveal">
              {t.facts.map((f) => (
                <div className="tx-fact" key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="tx-note" style={{ textAlign: "center", marginTop: 14 }}>
              {T.glanceNote}
            </p>
          </div>
        </section>
      )}

      {/* RESULTS AT NUGA (our own patients, with consent) */}
      {t.clinicResults && t.clinicResults.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section__head section__head--center reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.realResults}</p>
              <h2 className="section__title">{T.ourPatients}</h2>
            </div>
            <div className="tx-clinic reveal">
              {t.clinicResults.map((r) => (
                <figure className="tx-clinic__item" key={r.img}>
                  <img src={r.img} alt={lang === "ko" ? `누가스킨클리닉 ${t.name} 전후 사진 — ${r.caption}` : `${t.name} before and after at Nuga Skin Clinic — ${r.caption}`} loading="lazy" />
                  <figcaption><span>{T.before}</span><span>{T.after}</span></figcaption>
                  <p className="tx-clinic__cap">{r.caption}</p>
                </figure>
              ))}
            </div>
            <p className="tx-note" style={{ textAlign: "center", marginTop: 22 }}>
              {T.clinicNote}
            </p>
          </div>
        </section>
      )}

      {!t.deviceGroups && (<>
      {/* WHAT IS */}
      <section className="section">
        <div className={`wrap${t.deviceImg ? " tx-split" : ""}`}>
          <div className="reveal" style={t.deviceImg ? undefined : { maxWidth: 760 }}>
            <h2 className="tx-h2">{T.whatIs(t.name)}</h2>
            <p className="tx-p">{t.whatIs || t.about}</p>
          </div>
          {t.deviceImg && (
            <div>
              <Media src={t.deviceImg} label={t.name} className="tx-ph--square reveal" />
              {t.deviceImgCaption && <p className="tx-note" style={{ marginTop: 10 }}>* {t.deviceImgCaption}</p>}
            </div>
          )}
        </div>
      </section>

      {/* WHY */}
      <section className="section section--soft">
        <div className="wrap tx-split tx-split--rev">
          <div className="reveal">
            <h2 className="tx-h2">{T.why(t.name)}</h2>
            <p className="tx-p" style={{ marginBottom: 18 }}>{T.reasons}</p>
            <ul className="tx-benefits">
              {benefits.map((bnf) => (<li key={bnf}>{bnf}</li>))}
            </ul>
          </div>
          {t.whyImg ? (
            <div className="tx-why-img reveal"><img src={t.whyImg} alt={t.name} loading="lazy" /></div>
          ) : (
            <div className="tx-ph tx-ph--wide reveal">
              <img src={t.img} alt={t.name} loading="lazy" />
            </div>
          )}
        </div>
      </section>

      {/* TREATMENT AREAS */}
      {t.treatmentAreas && t.treatmentAreas.length > 0 && (
        <section className="section section--soft">
          <div className="wrap">
            <div className="section__head section__head--center reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.areas}</p>
              <h2 className="section__title">{T.whereHelp(t.name)}</h2>
            </div>
            <div className="tx-areas reveal">
              {t.treatmentAreas.map((a) => (<span className="tx-area" key={a}>{a}</span>))}
            </div>
          </div>
        </section>
      )}

      {/* CLINICAL RESULTS */}
      {(t.resultsGallery?.length || t.results?.length) ? (
        <section className="section">
          <div className="wrap">
            <div className="section__head section__head--center reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.clinical}</p>
              <h2 className="section__title">{T.beforeAfter}</h2>
            </div>
            {t.resultsGallery?.length ? (
              <div className="tx-gallery reveal">
                {t.resultsGallery.map((im, i) => (
                  <Media key={i} src={im} label="Result" className="tx-ph--portrait" />
                ))}
              </div>
            ) : (
              <div className="tx-results reveal">
                {t.results!.map((grp, gi) => (
                  <div className="tx-result-group" key={gi}>
                    {grp.title && <h3 className="tx-result-title">{grp.title}</h3>}
                    <div className="tx-result-imgs">
                      {grp.imgs.map((im, ii) => (
                        <Media key={ii} src={im} label={lang === "ko" ? "시술 전 / 후" : "Before / After"} className="tx-ph--result" />
                      ))}
                    </div>
                    {grp.caption && <p className="tx-result-cap">{grp.caption}</p>}
                  </div>
                ))}
              </div>
            )}
            <p className="tx-note" style={{ textAlign: "center", marginTop: 22 }}>
              {T.resultNote}
            </p>
          </div>
        </section>
      ) : null}

      {/* BEFORE & AFTER (full-width, uncropped) */}
      {t.beforeAfter && t.beforeAfter.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section__head section__head--center reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.clinical}</p>
              <h2 className="section__title">{T.beforeAfter}</h2>
            </div>
            <div className="tx-ba reveal">
              {t.beforeAfter.map((im, i) => (
                <img key={i} src={im} alt={lang === "ko" ? "시술 전후 사진" : "Before and after"} loading="lazy" className="tx-ba__img"
                  onError={(e) => { e.currentTarget.style.display = "none"; }} />
              ))}
            </div>
            <p className="tx-note" style={{ textAlign: "center", marginTop: 22 }}>
              {T.mfrNote}
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      {t.faq && t.faq.length > 0 && (
        <section className="section section--soft">
          <div className="wrap">
            <div className="section__head section__head--center reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.faq}</p>
              <h2 className="section__title">{T.faqTitle}</h2>
            </div>
            <div className="tx-faq reveal">
              {t.faq.map((f, i) => (
                <details className="tx-faq__item" key={i}>
                  <summary className="tx-faq__q">{f.q}</summary>
                  <p className="tx-faq__a">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      </>)}

      {/* LASER — device groups */}
      {t.deviceGroups && (
        <>
          <section className="section">
            <div className={`wrap${t.deviceImg ? " tx-split" : ""}`}>
              <div className="reveal">
                <h2 className="tx-h2">{t.groupsTitle || T.platforms}</h2>
                <p className="tx-p">{t.about}</p>
              </div>
              {t.deviceImg && <Media src={t.deviceImg} label={t.name} className="tx-ph--square reveal" />}
            </div>
          </section>
          {t.deviceGroups.map((group, gi) => (
            <section className={`section ${gi % 2 === 0 ? "section--soft" : ""}`} key={group.concern}>
              <div className="wrap">
                <div className="section__head section__head--center reveal">
                  <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{group.concern}</p>
                  <h2 className="section__title">{group.heading || T.groupHeading(group.concern)}</h2>
                </div>
                <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {group.devices.map((d) => (
                    <div key={d.name} style={{ display: "flex", flexWrap: "wrap", gap: 30, alignItems: "flex-start", background: "#fff", border: "1px solid rgba(20,18,15,0.08)", borderRadius: 16, padding: 24 }}>
                      <div style={{ flex: "0 0 340px", maxWidth: "100%" }}>
                        {d.img ? (
                          <img src={d.img} alt={d.name} loading="lazy" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: group.imgCover ? "cover" : "contain", display: "block", borderRadius: 12 }} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
                        ) : (
                          <div style={{ width: "100%", aspectRatio: "1 / 1", borderRadius: 12, background: "#f4f1ec" }} />
                        )}
                      </div>
                      <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <h3 className="laser-card__name" style={{ marginTop: 0 }}>{d.name}</h3>
                        <p className="laser-card__desc">{d.desc}</p>
                        {d.link && (
                          <a className="tx-more" href={L(d.link, lang)}>{T.fullDetails}</a>
                        )}
                        {d.howImg && (
                          <div style={{ marginTop: 14 }}>
                            <span style={{ display: "block", fontSize: 11, letterSpacing: ".09em", textTransform: "uppercase", color: "var(--gold-deep)", fontWeight: 700, marginBottom: 8 }}>
                              {T.howItWorks}
                            </span>
                            <img
                              src={d.howImg}
                              alt={`How ${d.name} works`}
                              loading="lazy"
                              style={{ width: "100%", borderRadius: 8, display: "block" }}
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                          </div>
                        )}
                        {d.gallery && d.gallery.length > 0 && (
                          <div style={{ marginTop: 14 }}>
                            <span style={{ display: "block", fontSize: 11, letterSpacing: ".09em", textTransform: "uppercase", color: "var(--gold-deep)", fontWeight: 700, marginBottom: 8 }}>
                              {T.beforeAfter}
                            </span>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                              {d.gallery.map((im, i) => (
                                <img
                                  key={i}
                                  src={im}
                                  alt={`${d.name} result ${i + 1}`}
                                  loading="lazy"
                                  style={{ flex: d.gallery!.length > 1 ? "1 1 30%" : "1 1 100%", minWidth: 120, maxWidth: "100%", borderRadius: 8, display: "block" }}
                                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                                />
                              ))}
                            </div>
                            <p style={{ fontSize: 11, color: "var(--ink-soft, #8a8178)", marginTop: 8 }}>
                              {T.resultsVary}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </>
      )}

      {/* PRICING */}
      {prices.length > 0 && (
        <section className="section" id="pricing">
          <div className="wrap">
            <div className="section__head section__head--center reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.pricingEyebrow}</p>
              <h2 className="section__title">{T.pricingTitle(t.name)}</h2>
            </div>
            <ul className="tx-prices reveal">
              {prices.map((p) => (
                <li className="tx-price" key={p.name + (p.note || "")}>
                  <span className="tx-price__name">
                    {p.name}
                    {p.note && <small>{p.note}</small>}
                  </span>
                  <span className="tx-price__dots" aria-hidden />
                  <span className="tx-price__val">{p.val}</span>
                </li>
              ))}
            </ul>
            <p className="tx-note" style={{ textAlign: "center", marginTop: 18 }}>
              {isSC ? scFoot(lang) : priceFootnote(lang)} <a href={L(base + "/pricing", lang)} style={{ color: "var(--gold-deep)" }}>{T.fullMenu}</a>
            </p>
          </div>
        </section>
      )}

      {/* MANUFACTURER / PROVIDER */}
      {t.manufacturer && (
        <section className="section section--soft">
          <div className="wrap">
            <div className="tx-mfr reveal">
              <p className="eyebrow" style={{ color: "var(--gold-deep)" }}>
                {authorized ? T.authProvider : T.genuine}
              </p>
              <h2 className="tx-h2" style={{ marginTop: 10 }}>
                {T.genuineTitle(t.manufacturer.brand, t.manufacturer.company)}
              </h2>
              <p className="tx-p">
                {authorized
                  ? T.authText(t.manufacturer.brand, t.manufacturer.company)
                  : T.genuineText(t.name, t.manufacturer.company)}
              </p>
              <a className="btn btn--ghost" style={{ marginTop: 22 }} href={t.manufacturer.url} target="_blank" rel="noopener">
                {T.officialSite(t.manufacturer.brand)}
              </a>
            </div>
          </div>
        </section>
      )}

      {/* BOOK CTA */}
      <section className="section section--dark">
        <div className="wrap tx-cta">
          <h2 className="section__title" style={{ color: "var(--ink)" }}>{T.ready}</h2>
          <p style={{ color: "rgba(28,27,26,0.72)", margin: "14px 0 26px", fontSize: 17 }}>
            {T.readySub}
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn btn--solid" {...book("cta")}>{T.bookNow}</a>
            <a className="btn btn--ghost" href={isSC ? SC.phoneHref : "tel:+17706872545"}>{isSC ? (lang === "ko" ? `전화 · 문자 ${SC.phoneDisplay}` : `Call or Text ${SC.phoneDisplay}`) : T.call}</a>
          </div>
        </div>
      </section>

      {/* OTHER TREATMENTS */}
      <section className="section">
        <div className="wrap">
          <div className="section__head section__head--center reveal">
            <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{T.more}</p>
            <h2 className="section__title">{T.explore}</h2>
          </div>
          <div className="tx-others reveal">
            {others.map((o) => (
              <a className="tx-others__card" key={o.slug} href={L(`${base}/treatments/${o.slug}`, lang)}>
                <img src={o.img} alt={o.name} />
                <span className="tx-others__scrim" aria-hidden />
                <span className="tx-others__name">{o.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      {isSC ? <><SCFooter lang={lang} /><SCStickyBar lang={lang} /></> : <><Footer lang={lang} /><Rail /></>}
    </>
  );
}
