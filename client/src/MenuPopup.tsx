// One-month pop-up: South Carolina treatment menu (settings: SC_POPUP in locations.ts)
import { useEffect, useState } from "react";
import { type Lang, L } from "./i18n";
import { SC, SC_POPUP, popupIsLive, todayET, track } from "./locations";
import { SC_MENU, SC_MENU_PDF, scPrice, scFoot } from "./sc-menu";

const KEY = "nuga_sc_popup_hidden_on";   // "don't show today" (localStorage, date)
const SEEN = "nuga_sc_popup_seen";          // shown once this visit (sessionStorage)

export default function MenuPopup({ lang, onSC = false }: { lang: Lang; onSC?: boolean }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<Lang>(lang); // menu language inside the pop-up
  const ko = lang === "ko";

  useEffect(() => {
    if (!popupIsLive()) return;
    let hiddenToday = false;
    try { hiddenToday = localStorage.getItem(KEY) === todayET(); } catch { /* private mode etc. */ }
    if (hiddenToday) return;
    // Arriving on a section link (/#services, /#reviews, /#visit…) means the visitor chose
    // where to go: don't cover it. And show the pop-up only once per visit.
    if (window.location.hash) return;
    try { if (sessionStorage.getItem(SEEN)) return; sessionStorage.setItem(SEEN, "1"); } catch { /* ignore */ }
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const hideToday = () => {
    try { localStorage.setItem(KEY, todayET()); } catch { /* ignore */ }
    setOpen(false);
  };

  return (
    <div className="mpop" role="dialog" aria-modal="true" aria-label={ko ? "사우스캐롤라이나 지점 시술 메뉴" : "South Carolina treatment menu"}
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="mpop__box">
        <button className="mpop__x" aria-label={ko ? "닫기" : "Close"} onClick={() => setOpen(false)}>×</button>
        <div className="mpop__head">
          <p className="mpop__eyebrow">{ko ? "사우스캐롤라이나 포트밀 지점" : "Now Open in South Carolina"}</p>
          <p className="mpop__title">{ko ? "2027년 1월 그랜드 오프닝" : "Grand Opening · January 2027"}</p>
        </div>
        <div className="mpop__tabs" role="tablist" aria-label={ko ? "메뉴 언어" : "Menu language"}>
          <button role="tab" aria-selected={view === "en"} className={view === "en" ? "is-on" : ""} onClick={() => setView("en")}>English</button>
          <button role="tab" aria-selected={view === "ko"} className={view === "ko" ? "is-on" : ""} onClick={() => setView("ko")}>한국어</button>
        </div>
        <div className="mpop__img">
          {view === "en" ? (
            <img src={SC_POPUP.image} alt="NUGA Skin Clinic South Carolina treatment menu and prices" />
          ) : (
            <div className="msheet" lang="ko">
              <p className="msheet__brand">NUGA</p>
              <p className="msheet__loc">SKIN CLINIC · 사우스캐롤라이나</p>
              <p className="msheet__h">시술 메뉴</p>
              {SC_MENU.map((sec) => (
                <div key={sec.id} className="msheet__sec">
                  <p className="msheet__cat">{sec.ko}</p>
                  <table><tbody>
                    {sec.items.map((it, i) => (
                      <tr key={i}>
                        <td>{it.ko}</td>
                        <td className="msheet__note">{it.note?.ko ?? ""}</td>
                        <td className="msheet__price">{scPrice(it, "ko")}</td>
                      </tr>
                    ))}
                  </tbody></table>
                </div>
              ))}
              <p className="msheet__foot">{scFoot("ko")}</p>
            </div>
          )}
        </div>
        <div className="mpop__acts">
          <a className="sc-btn sc-btn--gold" href={SC.booking} target="_blank" rel="noopener"
            onClick={() => track("book_now_click", { placement: "popup" })}>{ko ? "SC 지점 예약하기" : "Book Now — SC"}</a>
          {!onSC && <a className="sc-btn sc-btn--dark" href={L("/south-carolina", lang)}>{ko ? "SC 지점 보기" : "Visit SC page"}</a>}
          <a className="sc-btn sc-btn--dark" href={SC_MENU_PDF} download="NUGA-SC-Treatment-Menu.pdf"
            onClick={() => track("menu_pdf_download", { placement: "popup" })}>{ko ? "PDF 다운로드" : "Download PDF"}</a>
        </div>
        <div className="mpop__foot">
          <button onClick={hideToday}>{ko ? "오늘 하루 보지 않기" : "Don't show again today"}</button>
          <button onClick={() => setOpen(false)}>{ko ? "닫기" : "Close"}</button>
        </div>
      </div>
    </div>
  );
}
