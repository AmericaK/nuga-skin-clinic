import { useEffect } from "react";
import Home from "./Home";
import About from "./About";
import Treatment from "./Treatment";
import Deals from "./Deals";
import Contact from "./Contact";
import Pricing from "./Pricing";
import { SCHome, SCPricing, SCSpecials } from "./SouthCarolina";
import { applyHead } from "./head";
import { stripLang } from "./i18n";

// Lightweight routing — branch by pathname (server SPA fallback covers all routes).
export default function App() {
  // Mobile hamburger: toggle the menu open/closed across every page (delegated).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const burger = t.closest(".nav__burger");
      if (burger) {
        burger.closest(".nav")?.classList.toggle("is-open");
        return;
      }
      const openNav = document.querySelector(".nav.is-open");
      if (!openNav) return;
      // close when tapping a menu link or anywhere outside the menu
      if (t.closest(".nav__links a") || !t.closest(".nav__links")) {
        openNav.classList.remove("is-open");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Per-page <title>, meta description, canonical URL and structured data
  useEffect(() => { applyHead(window.location.pathname); }, []);

  // "/ko/..." serves the Korean version of the same page
  const path = stripLang(window.location.pathname).replace(/\/+$/, "");
  // South Carolina location
  if (path === "/south-carolina") return <SCHome />;
  if (path === "/south-carolina/pricing") return <SCPricing />;
  if (path === "/south-carolina/specials") return <SCSpecials />;
  if (path.startsWith("/south-carolina/treatments/")) {
    const slug = decodeURIComponent(path.slice("/south-carolina/treatments/".length));
    return <Treatment slug={slug} loc="sc" />;
  }
  if (path === "/about") return <About />;
  if (path === "/deals") return <Deals />;
  if (path === "/contact") return <Contact />;
  if (path === "/pricing") return <Pricing />;
  if (path.startsWith("/treatments/")) {
    const slug = decodeURIComponent(path.slice("/treatments/".length));
    return <Treatment slug={slug} />;
  }
  return <Home />;
}
