"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ExploreSection } from "@/components/ExploreSection";
import { studioSpaces } from "@/data/content";

const sets = studioSpaces.find((space) => space.slug === "podcast")!.gallery;
const AUTO_ADVANCE_MS = 8000;

export function RoomsJourney() {
  const [index, setIndex] = useState(0);
  function step(delta: number) {
    setIndex((current) => (current + delta + sets.length) % sets.length);
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % sets.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [index]);

  return (
    <>
      <ExploreSection />
      <section className="sets" aria-label="Podcast studio sets" aria-roledescription="carousel">
        <div className="sets-caption">
          <p className="eyebrow">Podcast Sthalam</p>
          <h2>One studio, three sets</h2>
        </div>
        <div className="set-stage">
          {sets.map((set, i) => (
            <Image key={set.src} src={set.src} alt={set.alt} aria-hidden={i !== index} data-active={i === index} fill sizes="100vw" />
          ))}
          <div className="set-content">
            <h3 aria-live="polite" aria-atomic="true">{sets[index].title}</h3>
            <Link href="/spaces/podcast" className="pill">Explore the studio</Link>
          </div>
          <div className="carousel-controls">
            <button type="button" className="pill" aria-label="Previous set" onClick={() => step(-1)}>←</button>
            <button type="button" className="pill" aria-label="Next set" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </section>
    </>
  );
}
