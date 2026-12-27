// NUGA Skin Clinic — South Carolina pages: home, menu & pricing, Grand Opening offer.
// Settings: locations.ts · Prices: sc-menu.ts
import { useEffect } from "react";
import { getLang, L, type Lang } from "./i18n";
import { SCNav, SCFooter, SCStickyBar, bookProps } from "./Layout";
import MenuPopup from "./MenuPopup";
import { SC, SC_SPECIAL, specialIsLive, upcomingDays, formatDay, track, SC_AREA } from "./locations";
import { SC_MENU, SC_MENU_PDF, SC_SIGNATURE, SC_TAGLINE, scFoot, scPrice, scPricesFor, scTreatments } from "./sc-menu";

const BASE = "/south-carolina";

function useReveal() {
  useEffect(() => {
    document.body.classList.add("has-scbar");
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    // links like /south-carolina#treatments: scroll once the section exists
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
    }
    return () => { io.disconnect(); document.body.classList.remove("has-scbar"); };
  }, []);
}

const TXT = {
  en: {
    tag: "Premium Korean Medical Aesthetics",
    years: "13 Years of Experience",
    appt: "By Appointment Only",
    area: "Indian Land / Fort Mill",
    open: "GRAND OPENING – JANUARY 2027",
    accepting: "Now Accepting Appointments",
    book: "BOOK NOW", viewTx: "VIEW TREATMENTS", viewPrice: "VIEW PRICING", callText: "CALL OR TEXT", directions: "GET DIRECTIONS",
    aboutEyebrow: "About NUGA",
    aboutTitle: "Korean medical aesthetics, now in South Carolina.",
    about: [
      "NUGA Skin Clinic brings 13 years of experience in Korean medical aesthetics to South Carolina.",
      "Our approach combines advanced aesthetic technologies, personalized consultations, and customized treatment plans designed around each client's individual skin concerns and aesthetic goals.",
      "Experience premium Korean medical aesthetics in the Greater Charlotte area.",
    ],
    pillars: [
      ["13 Years", "Of experience in Korean medical aesthetics"],
      ["Medical Team", "A medical doctor and nurse practitioner"],
      ["1:1 Consultations", "A plan built around your skin and goals"],
      ["Premium Devices", "Ultherapy PRIME, Thermage FLX, UltraClear"],
      ["Korean Techniques", "K-beauty skin-care expertise"],
      ["Treatment Programs", "Professional skin-care and treatment plans"],
    ],
    txEyebrow: "Signature Treatments", txTitle: "Our signature devices.",
    from: "From", details: "Details",
    catsTitle: "Full treatment menu",
    cats: [
      ["lifting", "Lifting & Tightening", "Ultherapy PRIME · Thermage FLX · Eye Thermage"],
      ["laser", "Laser Skin Treatments", "HELIOS · Clear + Brilliant · UltraClear"],
      ["relaxers", "Injectables & Skin Boosters", "Wrinkle relaxers · REJURAN · SKINVIVE · Radiesse"],
    ],
    daysEyebrow: "Clinic Days", daysTitle: "January 2027 clinic days.", daysNote: "By appointment only. New dates are added regularly.",
    contactEyebrow: "Contact & Location", contactTitle: "Visit us in Fort Mill.",
    address: "Address", phone: "Call or Text", hours: "Hours", hoursVal: "By appointment only", location: "Location",
    call: "Call", text: "Text", map: "NUGA Skin Clinic South Carolina location",
    priceEyebrow: "Treatment Menu & Pricing", priceTitle: "South Carolina menu.",
    viewOffer: "View Grand Opening offer",
    specialsTitle: "Grand Opening offer.",
    noOffer: "Our next offer is coming soon. Book a consultation to hear about current promotions.",
  },
  ko: {
    tag: "프리미엄 한국 메디컬 에스테틱",
    years: "13년의 경험",
    appt: "예약제 운영",
    area: "인디언 랜드 / 포트밀",
    open: "그랜드 오프닝 – 2027년 1월",
    accepting: "지금 예약 받습니다",
    book: "예약하기", viewTx: "시술 보기", viewPrice: "가격 보기", callText: "전화 · 문자", directions: "길찾기",
    aboutEyebrow: "누가 소개",
    aboutTitle: "한국 메디컬 에스테틱, 이제 사우스캐롤라이나에서.",
    about: [
      "누가스킨클리닉이 13년간 쌓아 온 한국 메디컬 에스테틱 경험을 사우스캐롤라이나에 선보입니다.",
      "첨단 미용 장비, 1:1 맞춤 상담, 그리고 고객 한 분 한 분의 피부 고민과 목표에 맞춘 시술 계획으로 관리합니다.",
      "샬럿 인근에서 프리미엄 한국 메디컬 에스테틱을 경험해 보세요.",
    ],
    pillars: [
      ["13년의 경험", "한국 메디컬 에스테틱 경력"],
      ["전문 의료진", "의사와 전문간호사가 함께하는 진료"],
      ["1:1 맞춤 상담", "피부 고민과 목표에 맞춘 계획"],
      ["프리미엄 장비", "울쎄라 프라임 · 써마지 FLX · 울트라클리어"],
      ["한국의 피부미용 기술", "K-뷰티 피부 관리 노하우"],
      ["전문 시술 프로그램", "체계적인 피부 관리 · 시술 계획"],
    ],
    txEyebrow: "대표 시술", txTitle: "시그니처 장비",
    from: "시작가", details: "자세히",
    catsTitle: "전체 시술 메뉴",
    cats: [
      ["lifting", "리프팅 · 탄력", "울쎄라 프라임 · 써마지 FLX · 아이 써마지"],
      ["laser", "레이저 피부 시술", "헬리오스 · 클리어 앤 브릴리언트 · 울트라클리어"],
      ["relaxers", "주사 · 스킨부스터", "보툴리눔 톡신 · 리쥬란 · 스킨바이브 · 레디어스"],
    ],
    daysEyebrow: "진료일", daysTitle: "2027년 1월 진료일", daysNote: "예약제로 운영합니다. 진료일은 계속 추가됩니다.",
    contactEyebrow: "오시는 길", contactTitle: "포트밀에서 만나요",
    address: "주소", phone: "전화 · 문자", hours: "운영", hoursVal: "예약제 운영", location: "위치",
    call: "전화", text: "문자", map: "누가스킨클리닉 사우스캐롤라이나 위치",
    priceEyebrow: "시술 메뉴 · 가격", priceTitle: "사우스캐롤라이나 시술 가격",
    viewOffer: "그랜드 오프닝 이벤트 보기",
    specialsTitle: "그랜드 오프닝 이벤트",
    noOffer: "다음 이벤트를 준비 중입니다. 상담을 예약하시면 진행 중인 프로모션을 안내해 드립니다.",
  },
};

function Offer({ lang, light = false }: { lang: Lang; light?: boolean }) {
  const o = SC_SPECIAL[lang];
  return (
    <div className={`sc-offer${light ? " sc-offer--light" : ""}`}>
      <p className="sc-eyebrow">{o.eyebrow}</p>
      <p className="sc-offer__head">{o.headline}</p>
      <ul>{o.perks.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="sc-btns" style={{ marginTop: 26 }}>
        <a className="sc-btn sc-btn--gold" {...bookProps("special")}>{TXT[lang].book}</a>
      </div>
      <p className="sc-offer__fine">{o.fine}</p>
    </div>
  );
}

function Area({ lang }: { lang: Lang }) {
  const ko = lang === "ko";
  const col = (title: string, list: typeof SC_AREA.nc, cls: string) => (
    <div className={"sc-area__col " + cls}>
      <p className="sc-area__state">{title}</p>
      <ul>
        {list.map((p) => (
          <li key={p.en}>
            <span>{ko ? p.ko : p.en}</span>
            <b>{ko ? `차로 약 ${p.min}분` : `~${p.min} min`}</b>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section className="sc-sec sc-sec--white" id="area">
      <div className="wrap">
        <p className="sc-eyebrow">{ko ? "포트밀 · 인디언 랜드" : "Fort Mill · Indian Land"}</p>
        <h2 className="sc-h2">{ko ? "노스·사우스캐롤라이나 어디서든 가까운 곳" : "Minutes from both Carolinas"}</h2>
        <p className="sc-lead">
          {ko
            ? "사우스캐롤라이나 지점은 두 주의 경계 바로 옆, Hwy 160 로즈몬트 파크 상가에 있습니다. 샬럿 남부의 밸런타인·파인빌은 물론 포트밀·인디언 랜드·록힐에서도 가깝고, I-77·I-485·US-521과 이어져 샬럿 시내와 공항에서도 30분 안팎이면 오실 수 있습니다."
            : "Our South Carolina clinic sits right by the state line, in Rosemont Park on Hwy 160. It is close to Ballantyne and Pineville in south Charlotte as well as Fort Mill, Indian Land and Rock Hill, and with I-77, I-485 and US-521 nearby, Uptown Charlotte and the airport are about half an hour away."}
        </p>
        <div className="sc-area reveal">
          <figure className="sc-area__map">
            <picture>
              <source media="(max-width: 600px)" srcSet={`/sc-area-map-${lang}-m.svg`} width={600} height={760} />
              <img src={`/sc-area-map-${lang}.svg`} width={900} height={700} loading="lazy"
              alt={ko ? "누가스킨클리닉 포트밀 지점 위치와 노스캐롤라이나·사우스캐롤라이나 주변 도시 지도" : "Map of NUGA Skin Clinic Fort Mill and nearby towns in North and South Carolina"} />
            </picture>
            <figcaption>{ko ? "점선: 주 경계 · 원: 지점에서 반경 5마일·10마일" : "Dashed line: state line · Circles: 5 and 10 miles from the clinic"}</figcaption>
          </figure>
          <div className="sc-area__lists">
            {col(ko ? "노스캐롤라이나에서" : "From North Carolina", SC_AREA.nc, "is-nc")}
            {col(ko ? "사우스캐롤라이나에서" : "From South Carolina", SC_AREA.sc, "is-sc")}
            <p className="sc-area__note">{ko ? "평소 교통 기준 예상 시간이며, 시간대와 교통 상황에 따라 달라질 수 있습니다." : "Typical drive times; actual times vary with traffic."}</p>
            <a className="sc-btn sc-btn--dark" href={SC.directions} target="_blank" rel="noopener"
              onClick={() => track("directions_click", { placement: "area" })}>{ko ? "길찾기" : "Get directions"}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const X = TXT[lang];
  return (
    <section className="sc-sec" id="contact">
      <div className="wrap">
        <p className="sc-eyebrow">{X.contactEyebrow}</p>
        <h2 className="sc-h2">{X.contactTitle}</h2>
        <div className="sc-contact reveal">
          <dl className="sc-contact__info">
            <dt>{X.address}</dt>
            <dd>{lang === "ko" ? SC.nameKo : SC.name}<br />{SC.street}<br />{SC.city}, {SC.region} {SC.zip}</dd>
            <dt>{X.location}</dt><dd>{X.area}, South Carolina</dd>
            <dt>{X.phone}</dt><dd><a href={SC.phoneHref}>{SC.phoneDisplay}</a></dd>
            <dt>{X.hours}</dt><dd>{X.hoursVal}</dd>
            <div className="sc-contact__btns">
              <a className="sc-btn sc-btn--gold" {...bookProps("contact")}>{X.book}</a>
              <a className="sc-btn sc-btn--dark" href={SC.directions} target="_blank" rel="noopener" onClick={() => track("directions_click", { placement: "contact" })}>{X.directions}</a>
              <a className="sc-btn sc-btn--dark" href={SC.phoneHref} onClick={() => track("call_click", { placement: "contact" })}>{X.call}</a>
              <a className="sc-btn sc-btn--dark" href={SC.smsHref} onClick={() => track("text_click", { placement: "contact" })}>{X.text}</a>
            </div>
            {(SC.instagram || SC.googleBusiness) && (
              <p style={{ marginTop: 16, fontSize: 15 }}>
                {SC.instagram && <a href={SC.instagram} target="_blank" rel="noreferrer">Instagram</a>}
                {SC.instagram && SC.googleBusiness && " · "}
                {SC.googleBusiness && <a href={SC.googleBusiness} target="_blank" rel="noreferrer">Google</a>}
              </p>
            )}
          </dl>
          <iframe className="sc-map" title={X.map} loading="lazy" src={SC.mapEmbed} />
        </div>
      </div>
    </section>
  );
}

export function SCHome() {
  const lang = getLang(window.location.pathname);
  const X = TXT[lang];
  useReveal();
  const tx = scTreatments(lang);
  const days = upcomingDays();
  return (
    <div className="sc">
      <SCNav lang={lang} onHome />

      {/* HERO */}
      <section className="sc-hero">
        <div className="wrap">
          <p className="sc-hero__brand">NUGA SKIN CLINIC</p>
          <h1 className="sc-hero__state">SOUTH CAROLINA</h1>
          <p className="sc-hero__tag">{X.tag}</p>
          <div className="sc-hero__meta"><span>{X.years}</span><span>{X.area}</span><span>{X.appt}</span></div>
          <p className="sc-hero__open">{X.open}<small>{X.accepting}</small></p>
          <div className="sc-btns">
            <a className="sc-btn sc-btn--gold" {...bookProps("hero")}>{X.book}</a>
            <a className="sc-btn" href="#treatments">{X.viewTx}</a>
            <a className="sc-btn" href={L(BASE + "/pricing", lang)}>{X.viewPrice}</a>
            <a className="sc-btn" href={SC.phoneHref} onClick={() => track("call_click", { placement: "hero" })}>{X.callText}: {SC.phoneDisplay}</a>
            <a className="sc-btn" href={SC.directions} target="_blank" rel="noopener" onClick={() => track("directions_click", { placement: "hero" })}>{X.directions}</a>
          </div>
        </div>
      </section>

      {/* GRAND OPENING */}
      {specialIsLive() && (
        <section className="sc-sec sc-sec--black" style={{ paddingTop: 0 }}>
          <div className="wrap"><Offer lang={lang} /></div>
        </section>
      )}

      {/* ABOUT */}
      <section className="sc-sec" id="about">
        <div className="wrap">
          <p className="sc-eyebrow">{X.aboutEyebrow}</p>
          <h2 className="sc-h2">{X.aboutTitle}</h2>
          {X.about.map((p) => <p className="sc-lead" key={p}>{p}</p>)}
          <div className="sc-pillars reveal">
            {X.pillars.map(([b, t]) => <div className="sc-pillar" key={t}><b>{b}</b>{t}</div>)}
          </div>
        </div>
      </section>

      {/* SIGNATURE TREATMENTS */}
      <section className="sc-sec sc-sec--white" id="treatments">
        <div className="wrap">
          <p className="sc-eyebrow">{X.txEyebrow}</p>
          <h2 className="sc-h2">{X.txTitle}</h2>
          <div className="sc-cards">
            {SC_SIGNATURE.map((slug) => {
              const t = tx.find((x) => x.slug === slug)!;
              const prices = scPricesFor(slug).filter((p) => p.slugs?.[0] === slug); // main items only
              const min = prices.length ? Math.min(...prices.map((p) => p.price)) : null;
              return (
                <article className="sc-card reveal" key={slug}>
                  <div className="sc-card__img"><img src={t.img} alt={t.name} loading="lazy" /></div>
                  <div className="sc-card__body">
                    <h3 className="sc-card__name">{t.name}</h3>
                    <p className="sc-card__tag">{SC_TAGLINE[slug][lang]}</p>
                    <p className="sc-card__desc">{t.summary}</p>
                    {min !== null && <p className="sc-card__price">{X.from} <b>${min.toLocaleString("en-US")}</b></p>}
                    <div className="sc-card__acts">
                      <a className="sc-btn sc-btn--gold" {...bookProps(`card_${slug}`)}>{X.book}</a>
                      <a className="sc-btn sc-btn--dark" href={L(`${BASE}/treatments/${slug}`, lang)}>{X.details}</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="sc-h2" style={{ fontSize: 26, marginTop: 64 }}>{X.catsTitle}</h3>
          <div className="sc-cats">
            {X.cats.map(([id, name, sub]) => (
              <a className="sc-cat" key={id} href={L(`${BASE}/pricing#${id}`, lang)}>{name}<small>{sub}</small></a>
            ))}
          </div>
        </div>
      </section>

      {/* CLINIC DAYS */}
      {days.length > 0 && (
        <section className="sc-sec">
          <div className="wrap">
            <p className="sc-eyebrow">{X.daysEyebrow}</p>
            <h2 className="sc-h2">{X.daysTitle}</h2>
            <div className="sc-days">{days.map((d) => <span className="sc-day" key={d}>{formatDay(d, lang)}</span>)}</div>
            <p className="sc-lead" style={{ fontSize: 15 }}>{X.daysNote}</p>
            <div className="sc-btns"><a className="sc-btn sc-btn--gold" {...bookProps("days")}>{X.book}</a></div>
          </div>
        </section>
      )}

      <Area lang={lang} />
      <Contact lang={lang} />
      <SCFooter lang={lang} />
      <SCStickyBar lang={lang} />
      <MenuPopup lang={lang} onSC />
    </div>
  );
}

export function SCPricing() {
  const lang = getLang(window.location.pathname);
  const X = TXT[lang];
  useReveal();
  return (
    <div className="sc">
      <SCNav lang={lang} />
      <section className="sc-sec subpage">
        <div className="wrap">
          <p className="sc-eyebrow">{X.priceEyebrow}</p>
          <h1 className="sc-h2">{X.priceTitle}</h1>
          <p className="sc-lead" style={{ fontSize: 15 }}>{scFoot(lang)}</p>
          <div className="sc-price-grid">
            {SC_MENU.map((s) => (
              <div className="sc-price-card" key={s.id} id={s.id}>
                <h2>{s[lang]}</h2>
                <ul className="tx-prices tx-prices--compact">
                  {s.items.map((i) => {
                    const slug = i.slugs?.[0];
                    return (
                      <li className="tx-price" key={i.en + (i.note?.en || "")}>
                        <span className="tx-price__name">
                          {slug ? <a href={L(`${BASE}/treatments/${slug}`, lang)}>{i[lang]}</a> : i[lang]}
                          {i.note && <small>{i.note[lang]}</small>}
                        </span>
                        <span className="tx-price__dots" aria-hidden />
                        <span className="tx-price__val">{scPrice(i, lang)}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <div className="sc-btns" style={{ marginTop: 40 }}>
            <a className="sc-btn sc-btn--gold" {...bookProps("pricing")}>{X.book}</a>
            <a className="sc-btn sc-btn--dark" href={SC_MENU_PDF} download="NUGA-SC-Treatment-Menu.pdf" onClick={() => track("menu_pdf_download")}>
              {lang === "ko" ? "가격표 PDF 다운로드" : "Download Menu (PDF)"}
            </a>
            {specialIsLive() && <a className="sc-btn sc-btn--dark" href={L(BASE + "/specials", lang)}>{X.viewOffer}</a>}
          </div>
        </div>
      </section>
      <Contact lang={lang} />
      <SCFooter lang={lang} />
      <SCStickyBar lang={lang} />
    </div>
  );
}

export function SCSpecials() {
  const lang = getLang(window.location.pathname);
  const X = TXT[lang];
  useReveal();
  return (
    <div className="sc">
      <SCNav lang={lang} />
      <section className="sc-sec subpage">
        <div className="wrap">
          <p className="sc-eyebrow">{lang === "ko" ? "오픈 이벤트" : "Special Offers"}</p>
          <h1 className="sc-h2" style={{ marginBottom: 34 }}>{X.specialsTitle}</h1>
          {specialIsLive() ? <Offer lang={lang} light /> : <p className="sc-lead">{X.noOffer}</p>}
          <div className="sc-btns" style={{ marginTop: 30 }}>
            <a className="sc-btn sc-btn--dark" href={L(BASE + "/pricing", lang)}>{X.viewPrice}</a>
          </div>
        </div>
      </section>
      <Contact lang={lang} />
      <SCFooter lang={lang} />
      <SCStickyBar lang={lang} />
    </div>
  );
}
