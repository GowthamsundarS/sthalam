"use client";

import Image from "next/image";
import Link from "next/link";
import { studioReel } from "@/data/content";

export function ExploreSection() {
  return (
    <section
      id="story"
      className="cr-section"
      data-theme="dark"
      aria-label="Sthalam studio spaces"
    >
      <div className="cr-list">
        {studioReel.items.map((space, idx) => (
          <Link
            key={space.slug}
            href={`/spaces/${space.slug}`}
            aria-label={`${space.title} — View all photos and details`}
            className="cr-card"
          >
            <Image
              src={space.image}
              alt={space.alt}
              fill
              sizes="100vw"
              className="cr-card__img"
              priority={idx === 0}
            />
            <div className="cr-card__scrim" aria-hidden="true" />

            <div className="cr-card__center">
              <h2 className="cr-card__title">{space.title}</h2>
              <p className="cr-card__subtitle">{space.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
