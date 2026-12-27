// One-month pop-up: South Carolina treatment menu (settings: SC_POPUP in locations.ts)
import { useEffect, useState } from "react";
import { type Lang, L } from "./i18n";
import { SC, SC_POPUP, popupIsLive, todayET, track } from "./locations";
import { SC_MENU_PDF } from "./sc-menu";

const KEY = "nuga_sc_popup_hidden_on";

export default function MenuPopup({ lang, onSC = false }: { lang: Lang; onSC?: boolean }) {
  const [open, setOpen] = useState(false);
  const ko = lang === "ko";

  useEffect(() => {
    if (!popupIsLive()) return;
    let hiddenToday = false;
    try { hiddenToday = localStorage.getItem(KEY) === todayET(); } catch { /* private mode etc. */ }
    if (hiddenToday) return;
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
          <p className="mpop__eyebrow">{ko ? "사우스캐롤라이나 지점 그랜드 오프닝" : "Now Open in South Carolina"}</p>
          <p className="mpop__title">{ko ? "2027년 1월 · 포트밀 / 인디언 랜드" : "Grand Opening · January 2027"}</p>
        </div>
        <div className="mpop__img">
          <img src={SC_POPUP.image} alt={ko ? "누가스킨클리닉 사우스캐롤라이나 시술 메뉴와 가격" : "NUGA Skin Clinic South Carolina treatment menu and prices"} />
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
