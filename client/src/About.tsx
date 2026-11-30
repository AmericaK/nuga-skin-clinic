import { useEffect, useState } from "react";
import { getLang, L } from "./i18n";
import { Nav, Footer, Rail } from "./Layout";

/*
   NUGA SKIN CLINIC — About
   Fill-in values:
   - Team video : client/public/team.mp4 (autoplay, muted, loop). Poster: team-poster.jpg
   - STAFF[].photo : each staff photo, e.g. "/staff-amy.jpg".
   - STAFF[].role / bio : title & short bio. Use facts only.
*/


// Korean role/bio text (same order as STAFF)
const STAFF_KO = [
  { role: "대표", bio: "누가스킨클리닉을 이끌며 팀 전체의 관리 기준을 세우고 시술과 운영을 총괄합니다." },
  { role: "의사 (Medical Doctor)", bio: "클리닉 담당 의사로서 의료적 평가와 진료를 총괄합니다." },
  { role: "전문간호사 (Nurse Practitioner)", bio: "전문간호사로서 시술 상담과 맞춤 관리 계획을 담당합니다." },
  { role: "정규간호사 (Registered Nurse)", bio: "정규간호사로서 안전하고 세심한 시술을 책임집니다." },
];

const TXT = {
  en: {
    eyebrow: "About", title: "The hands behind your skin.",
    lead: "At Nuga Skin Clinic, Seoul-grade technique meets one-on-one care. Our specialists work with medical-grade devices and a treatment plan built around your skin — not a menu.",
    teamAlt: "The Nuga Skin Clinic team", teamEyebrow: "Our team", teamTitle: "One team, one standard of care.",
    teamLead: "Every member of Nuga is trained to the same standard: listen first, treat with precision, and follow through. That consistency is why families return, year after year.",
    meet: "Meet the specialists", specialists: "Our specialists.", book: "Book a consultation",
  },
  ko: {
    eyebrow: "소개", title: "당신의 피부를 책임지는 손길.",
    lead: "누가스킨클리닉에서는 서울 수준의 기술과 1:1 맞춤 관리가 만납니다. 전문 의료진이 의료용 장비로, 정해진 메뉴가 아닌 고객님의 피부에 맞춘 시술 계획을 세웁니다.",
    teamAlt: "누가스킨클리닉 팀", teamEyebrow: "우리 팀", teamTitle: "하나의 팀, 하나의 관리 기준.",
    teamLead: "누가의 모든 구성원은 같은 기준으로 일합니다. 먼저 듣고, 정밀하게 시술하고, 끝까지 책임집니다. 그 꾸준함이 가족 단위 고객이 해마다 다시 찾는 이유입니다.",
    meet: "전문 의료진 소개", specialists: "전문 의료진", book: "상담 예약하기",
  },
};

// Real staff info + photos. Bios are factual, role-based.
const STAFF = [
  {
    name: "Amy Byun",
    role: "Owner",
    bio: "Leads Nuga Skin Clinic, setting the standard of care for the whole team and overseeing treatment and operations.",
    photo: "/about1.jpg",
  },
  {
    name: "Soo Namgoong",
    role: "Medical Doctor",
    bio: "Oversees medical assessment and care as the clinic's physician.",
    photo: "/about4.jpg",
  },
  {
    name: "Sumi Kwak",
    role: "Nurse Practitioner",
    bio: "Leads treatment consultations and personalized care plans as a Nurse Practitioner.",
    photo: "/about2.jpg",
  },
  {
    name: "Jane Jung",
    role: "Registered Nurse",
    bio: "Ensures safe, attentive treatment as a Registered Nurse.",
    photo: "/about3.jpg",
  },
];

export default function About() {
  const lang = getLang(window.location.pathname);
  const X = TXT[lang];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const initial = (name: string) => (name.match(/[A-Za-z]/)?.[0] ?? "N").toUpperCase();

  return (
    <>
      {/* NAV */}
      <Nav lang={lang} scrolled={scrolled} />

      {/* ================= INTRO ================= */}
      <section className="section subpage">
        <div className="wrap">
          <div className="about__intro reveal">
            <p className="eyebrow section__eyebrow">{X.eyebrow}</p>
            <h1 className="section__title">{X.title}</h1>
            <p className="about__lead">{X.lead}</p>
          </div>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="section section--dark">
        <div className="wrap">
          <div className="team">
            <div className="team__photo reveal">
              <img
                className="team__img"
                src="/team-poster.jpg"
                alt={X.teamAlt}
                loading="lazy"
              />
            </div>
            <div className="team__text reveal">
              <p className="eyebrow section__eyebrow" style={{ color: "var(--gold-deep)" }}>{X.teamEyebrow}</p>
              <h2 className="section__title">{X.teamTitle}</h2>
              <p className="about__lead" style={{ color: "rgba(28,27,26,0.72)" }}>
                {X.teamLead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STAFF ================= */}
      <section className="section">
        <div className="wrap">
          <div className="section__head reveal">
            <p className="eyebrow section__eyebrow">{X.meet}</p>
            <h2 className="section__title">{X.specialists}</h2>
          </div>

          <div className="staff__grid">
            {STAFF.map((s, i) => (
              <article className="staff__card reveal" key={i}>
                <div className="staff__photo">
                  {s.photo ? (
                    <img className="staff__img" src={s.photo} alt={s.name} />
                  ) : (
                    <span className="staff__initial">{initial(s.name)}</span>
                  )}
                </div>
                <h3 className="staff__name">{s.name}</h3>
                <p className="staff__role">{lang === "ko" ? STAFF_KO[i].role : s.role}</p>
                <p className="staff__bio">{lang === "ko" ? STAFF_KO[i].bio : s.bio}</p>
              </article>
            ))}
          </div>

          <div className="about__cta reveal">
            <a className="btn btn--solid" href={L("/contact", lang)}>{X.book}</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer lang={lang} />

      <Rail />
    </>
  );
}
