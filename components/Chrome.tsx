"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import StaggeredMenu from "@/components/StaggeredMenu";
import { bookingHref, site } from "@/data/content";

const links = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "Spaces", ariaLabel: "Go to spaces", link: "#story" },
  { label: "About", ariaLabel: "Learn about Sthalam", link: "#about" },
  { label: "FAQ", ariaLabel: "View frequently asked questions", link: "#faq" },
  { label: "Contact", ariaLabel: "Book on WhatsApp", link: bookingHref() },
];

const socialItems = [
  { label: "Instagram", link: site.instagramHref },
  { label: "WhatsApp", link: bookingHref() },
];

export function Chrome({ space }: { space?: string }) {
  const header = useRef<HTMLElement>(null);
  const booking = bookingHref(space);
  const menuItems = links.map((l) => ({
    ...l,
    link: l.link === "/" ? "/" : space ? `/${l.link}` : l.link,
  }));

  useEffect(() => {
    const bar = header.current;
    const stage = document.getElementById("hero");
    const logo = bar?.querySelector<HTMLElement>(".masthead-logo");
    if (!bar || !stage || !logo || space) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let scale = 1;
    let last = -1;
    const update = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / distance));
      if (progress === last) return;
      last = progress;
      const t = motion.matches ? Number(progress > 0.35) : progress;
      logo.style.transform = `translate(-50%, -50%) translateY(${distance * (1 - t)}px) scale(${1 - (1 - scale) * t})`;
      stage.style.setProperty("--expansion", String(t));
      bar.classList.toggle("compact", t === 1);
    };
    const measure = () => {
      const offset = stage.querySelector<HTMLElement>(".logo-space")?.offsetHeight ?? 0;
      distance = Math.max(1, offset / 2 - 16);
      scale = 78 / logo.offsetWidth;
      last = -1;
      update();
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, [space]);

  return (
    <header ref={header} className={`masthead${space ? " detail compact" : ""}`}>
      <div className="masthead-menu">
        <StaggeredMenu
          position="left"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#ffffff"
          openMenuButtonColor="#ffffff"
          changeMenuColorOnOpen={true}
          colors={["#0a3f52", "#125e78"]}
          logoUrl="/logo/sthalam-menu-logo-transparent.png"
          accentColor="#ffffff"
        />
      </div>
      <Link href={space ? "/" : "#hero"} aria-label="Sthalam Studio Floors home" className="masthead-logo">
        <Image src="/logo/sthalam-on-brand.svg" alt={site.fullName} width={820} height={470} unoptimized preload />
      </Link>
      <div className="utilities">
        <a className="pill booking" href={booking} target="_blank" rel="noopener noreferrer" aria-label={`Book ${space ?? "a studio"} on WhatsApp`}>
          Book now
          <span aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M3 13 13 3M3 3h10v10" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
