"use client";

import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, type StudioSpace } from "@/data/content";

interface SpaceDetailViewProps {
  space: StudioSpace;
  prevSpace: StudioSpace;
  nextSpace: StudioSpace;
}

export function SpaceDetailView({ space, prevSpace, nextSpace }: SpaceDetailViewProps) {
  const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent(
    `Hi Sthalam, I would like to book ${space.title}.`,
  )}`;
  const photoCountLabel = `${String(space.gallery.length).padStart(2, "0")} ${
    space.gallery.length === 1 ? "PHOTO" : "PHOTOS"
  }`;

  return (
    <div className="sp-page">
      <header className="sp-topbar">
        <Link href="/#story" className="sp-topbar__back">
          ← All spaces
        </Link>
        <Link href="/" className="sp-topbar__brand">
          {site.name}
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="sp-topbar__contact"
        >
          Book
        </a>
      </header>

      <main id="main">
        <section className="sp-hero" aria-labelledby="space-title">
          <div className="sp-shell">
            <p className="sp-eyebrow">
              {site.location} · {photoCountLabel}
            </p>
            <h1 id="space-title" className="sp-title">
              {space.title}
            </h1>
            <p className="sp-subtitle">{space.subtitle}</p>
            <p className="sp-desc">{space.description}</p>
            <div className="sp-actions">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-cta"
              >
                <WhatsAppIcon />
                <span>Book {space.title} on WhatsApp</span>
              </a>
              <Link href="/#story" className="sp-ctaGhost">
                View all spaces
              </Link>
            </div>
          </div>
        </section>

        <section className="cr-section" aria-label={`${space.title} photographs`}>
          <div className="cr-list">
            {space.gallery.map((photo, idx) => (
              <figure key={photo.src} className="cr-card sp-figureCard">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  className="cr-card__img"
                  priority={idx === 0}
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="sp-specs" aria-labelledby="specs-heading">
          <div className="sp-shell">
            <div className="sp-specs__grid">
              <div>
                <p className="sp-eyebrow">Included setup</p>
                <h2 id="specs-heading" className="sp-specs__title">
                  Ready in {space.title}
                </h2>
              </div>
              <ul className="sp-specs__list">
                {space.specs.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <nav className="sp-pager" aria-label="Other studio spaces">
              <Link href={`/spaces/${prevSpace.slug}`} className="sp-pager__link">
                <span className="sp-pager__dir">Previous space</span>
                <span className="sp-pager__name">← {prevSpace.title}</span>
              </Link>
              <Link href={`/spaces/${nextSpace.slug}`} className="sp-pager__link sp-pager__link--right">
                <span className="sp-pager__dir">Next space</span>
                <span className="sp-pager__name">{nextSpace.title} →</span>
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
}
