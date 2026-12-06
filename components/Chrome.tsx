"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { closing, dossierTabs, site } from "@/data/content";

export type DossierTabKey = (typeof dossierTabs)[number]["key"];

interface ChromeProps {
  dossierOpen: boolean;
  dossierTab: DossierTabKey;
  onOpenDossier: (tab?: DossierTabKey) => void;
  onCloseDossier: () => void;
  onChangeDossierTab: (tab: DossierTabKey) => void;
}

export function Chrome({
  dossierOpen,
  dossierTab,
  onOpenDossier,
  onCloseDossier,
  onChangeDossierTab,
}: ChromeProps) {
  const [topLight, setTopLight] = useState(false);
  const [bottomLight, setBottomLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setScrolled(window.scrollY > 80);

      const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
      const topProbe = 36;
      const bottomProbe = window.innerHeight - 40;
      let isTopLight = false;
      let isBottomLight = false;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= topProbe && rect.bottom >= topProbe) {
          isTopLight = sec.dataset.theme === "light";
        }
        if (rect.top <= bottomProbe && rect.bottom >= bottomProbe) {
          isBottomLight = sec.dataset.theme === "light";
        }
      });

      setTopLight(isTopLight);
      setBottomLight(isBottomLight);
    };

    checkTheme();
    window.addEventListener("scroll", checkTheme, { passive: true });
    window.addEventListener("resize", checkTheme);
    return () => {
      window.removeEventListener("scroll", checkTheme);
      window.removeEventListener("resize", checkTheme);
    };
  }, []);

  useEffect(() => {
    if (!dossierOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseDossier();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dossierOpen, onCloseDossier]);

  const activeTabObj = dossierTabs.find((t) => t.key === dossierTab) ?? dossierTabs[0];

  return (
    <>
      <header className={`rg-topbar${topLight ? " is-light" : ""}`}>
        <a href="#story" className="rg-topbar__left">
          Spaces
        </a>
        <a href="#hero" className="rg-topbar__center">
          {site.name}
        </a>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rg-topbar__right"
        >
          Contact
        </a>
      </header>

      <div className="rg-bottombar">
        <span
          className={`rg-scrollCue${bottomLight ? " is-light" : ""}${scrolled ? " is-hidden" : ""}`}
          aria-hidden="true"
        >
          (Scroll)
        </span>

        <div className={`rg-dock${bottomLight ? " is-light" : ""}`}>
          <a
            className="rg-dockBtn"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${closing.cta}. ${site.whatsappNumber}`}
          >
            <WhatsAppIcon />
            <span>{closing.cta}</span>
          </a>

          <button
            type="button"
            className="rg-dockMenu"
            aria-label="Open studio kit and navigation"
            onClick={() => onOpenDossier("floor")}
          >
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M0 1.5H14M0 8.5H9" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>

      {dossierOpen ? (
        <div
          className="rg-drawerBackdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Studio kit and house terms"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseDossier();
          }}
        >
          <aside className="rg-drawer">
            <div className="rg-drawer__head">
              <h2 className="rg-drawer__title">Studio Dossier</h2>
              <button
                type="button"
                className="rg-drawer__close"
                aria-label="Close dossier"
                onClick={onCloseDossier}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>

            <nav className="rg-drawer__nav" aria-label="Page sections">
              <a href="#hero" onClick={onCloseDossier}>
                01 Opening
              </a>
              <a href="#story" onClick={onCloseDossier}>
                02 Rooms
              </a>
              <a href="#collections" onClick={onCloseDossier}>
                03 Collections
              </a>
              <a href="#book" onClick={onCloseDossier}>
                04 Book
              </a>
            </nav>

            <div className="rg-drawer__tabs" role="tablist" aria-label="Studio details">
              {dossierTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={tab.key === dossierTab}
                  className={`rg-drawer__tab${tab.key === dossierTab ? " is-active" : ""}`}
                  onClick={() => onChangeDossierTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <ul className="rg-drawer__list">
              {activeTabObj.items.map((item) => (
                <li className="rg-drawer__row" key={item.name}>
                  <span>{item.name}</span>
                  <span className="rg-drawer__val">{item.value}</span>
                </li>
              ))}
            </ul>

            <p className="rg-drawer__note">{activeTabObj.note}</p>

            <a
              className="rg-drawer__cta"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>
                {closing.cta} · {site.whatsappNumber}
              </span>
            </a>
          </aside>
        </div>
      ) : null}
    </>
  );
}
