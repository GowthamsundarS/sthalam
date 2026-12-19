"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { bookingHref, closing, site } from "@/data/content";

export function ClosingPlate({ space }: { space?: string }) {
  const [copyLabel, setCopyLabel] = useState("Copy number");
  const booking = bookingHref(space);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(site.whatsappNumber);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select the number to copy");
    }
    setTimeout(() => setCopyLabel("Copy number"), 3000);
  }

  return (
    <footer id="book" className="contact">
      <h2>{space ? `Book ${space}` : "Make it your space"}</h2>
      <a className="pill solid book-link" href={booking} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />{closing.cta}
      </a>
      <p className="contact-copy">
        <a href={`tel:${site.whatsappNumber.replaceAll(" ", "")}`}>{site.whatsappNumber}</a>
        {" · "}<button onClick={copyNumber} aria-live="polite" type="button">{copyLabel}</button>
      </p>
      <Link className="footer-logo" href={space ? "/" : "#hero"}>
        <Image src="/logo/sthalam-brand.svg" alt="Sthalam Studio Floors home" width={820} height={470} unoptimized />
      </Link>
      <div className="footer-line">
        <a href={site.mapHref} target="_blank" rel="noopener noreferrer">{closing.address}</a>
        <span>{site.hours} · By appointment</span>
        <span>© {new Date().getFullYear()} {site.fullName}</span>
      </div>
    </footer>
  );
}
