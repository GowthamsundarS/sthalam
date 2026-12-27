"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type StaggeredMenuItem = {
  label: string;
  ariaLabel?: string;
  link: string;
};

export type StaggeredMenuSocial = {
  label: string;
  link: string;
};

type Props = {
  position?: "left" | "right";
  items: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocial[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  changeMenuColorOnOpen?: boolean;
  colors?: [string, string] | string[];
  logoUrl?: string;
  accentColor?: string;
  className?: string;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
};

export default function StaggeredMenu({
  position = "right",
  items,
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  menuButtonColor = "#fff",
  openMenuButtonColor = "#fff",
  changeMenuColorOnOpen = true,
  colors = ["#B497CF", "#5227FF"],
  logoUrl,
  accentColor = "#ff6b6b",
  className = "",
  onMenuOpen,
  onMenuClose,
}: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        onMenuClose?.();
      }
    };
    const onDown = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) {
        setOpen(false);
        onMenuClose?.();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, onMenuClose]);

  const toggle = () => {
    setOpen((v) => {
      const next = !v;
      if (next) onMenuOpen?.();
      else onMenuClose?.();
      return next;
    });
  };

  const close = () => {
    setOpen(false);
    onMenuClose?.();
  };

  const sideStyle = position === "right" ? { right: 0 } : { left: 0 };

  return (
    <div ref={root} className={`sm-root ${open ? "is-open" : ""} ${className}`} data-position={position}>
      <button
        type="button"
        className="sm-toggle"
        aria-expanded={open}
        aria-controls="staggered-menu-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={toggle}
        style={{ color: open && changeMenuColorOnOpen ? openMenuButtonColor : menuButtonColor }}
      >
        <span className="sm-toggle-line" />
        <span className="sm-toggle-line" />
      </button>

      <div className="sm-panel-wrap" aria-hidden={!open} style={sideStyle}>
        <div className="sm-layers" aria-hidden="true">
          {colors.slice(0, 2).map((c, i) => (
            <span key={i} className="sm-layer" style={{ background: c, transitionDelay: open ? `${i * 0.06}s` : `${(1 - i) * 0.05}s` }} />
          ))}
        </div>
        <div id="staggered-menu-panel" className="sm-panel" style={{ transitionDelay: open ? "0.08s" : "0s" }}>
          <div className="sm-panel-inner">
            <div className="sm-panel-top">
              <Link href="/" className="sm-back" aria-label="Back to home" onClick={close}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                <span>Back to home</span>
              </Link>
              {logoUrl ? (
                <div className="sm-logo">
                  <Image src={logoUrl} alt="Sthalam Studio Floors" width={260} height={150} unoptimized />
                </div>
              ) : null}
            </div>
            <nav className="sm-nav" aria-label="Main menu">
              <ul className="sm-list">
                {items.map((item, i) => {
                  const internal = item.link.startsWith("/") || item.link.startsWith("#");
                  const Comp: any = internal ? Link : "a";
                  const externalProps = !internal ? { target: "_blank", rel: "noopener noreferrer" } : {};
                  return (
                    <li key={item.link + item.label} className="sm-item-wrap">
                      <Comp
                        className="sm-item"
                        href={item.link}
                        aria-label={item.ariaLabel || item.label}
                        onClick={close}
                        style={{ transitionDelay: open ? `${0.18 + i * 0.05}s` : "0s" }}
                        {...externalProps}
                      >
                        {displayItemNumbering && (
                          <span className="sm-num" style={{ color: accentColor }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        )}
                        <span className="sm-label">{item.label}</span>
                      </Comp>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {displaySocials && socialItems.length > 0 && (
              <div className="sm-socials">
                <p className="sm-socials-title" style={{ color: accentColor }}>Follow</p>
                <ul className="sm-socials-list">
                  {socialItems.map((s, i) => (
                    <li key={s.label} style={{ transitionDelay: open ? `${0.35 + i * 0.04}s` : "0s" }}>
                      <a className="sm-social" href={s.link} target="_blank" rel="noopener noreferrer" onClick={close}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
