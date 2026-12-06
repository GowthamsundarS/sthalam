"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { closing, site } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export function ClosingPlate() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".rg-close .rg-hairline", {
        scaleY: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(site.whatsappNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="book"
      className="rg-close"
      ref={root}
      data-theme="dark"
      aria-labelledby="close-title"
    >
      <div className="rg-close__inner">
        <span className="rg-hairline" aria-hidden="true" />
        <h2 id="close-title" className="rg-close__title">
          <span>{closing.headingLine1}</span>
          <span>{closing.headingLine2}</span>
        </h2>

        <div className="rg-close__actions">
          <a
            className="rg-close__cta"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>
              {closing.cta} · {site.whatsappNumber}
            </span>
          </a>

          <button
            type="button"
            className="rg-close__copyBtn"
            onClick={copyNumber}
            aria-label="Copy WhatsApp phone number"
          >
            {copied ? "Copied" : "Copy number"}
          </button>
        </div>

        <p className="rg-close__meta">
          {closing.address} · {site.hours}
        </p>

        <footer className="rg-close__foot">
          <Image
            className="rg-close__logo"
            src="/logo/sthalam-bone.svg"
            alt="Sthalam Studio Floors"
            width={820}
            height={470}
            unoptimized
          />
          <p>© {new Date().getFullYear()} Sthalam Studio Floors</p>
        </footer>
      </div>
    </section>
  );
}
